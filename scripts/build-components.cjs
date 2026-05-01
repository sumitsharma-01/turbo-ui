#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

function copyDirectoryRecursive(sourceDir, destinationDir) {
  if (!fs.existsSync(sourceDir)) {
    return;
  }

  fs.mkdirSync(destinationDir, { recursive: true });

  fs.readdirSync(sourceDir, { withFileTypes: true }).forEach((entry) => {
    const sourcePath = path.join(sourceDir, entry.name);
    const destinationPath = path.join(destinationDir, entry.name);

    if (entry.isDirectory()) {
      copyDirectoryRecursive(sourcePath, destinationPath);
      return;
    }

    fs.copyFileSync(sourcePath, destinationPath);
  });
}

// Get component version from package.json
function getPackageVersion(packagePath) {
  try {
    const packageJsonPath = path.join(packagePath, "package.json");
    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
      return packageJson.version || "0.0.0";
    }
  } catch (error) {
    console.warn(`Warning: Could not read version for ${packagePath}`);
  }
  return "0.0.0";
}

// Simple build order calculation (theme first, then components)
function calculateBuildOrder(packages) {
  const buildOrder = [];

  // Theme always comes first (universal dependency)
  const theme = packages.find((p) => p.name === "theme");
  if (theme) {
    buildOrder.push("theme");
  }

  // Then all other packages
  packages.forEach((pkg) => {
    if (pkg.name !== "theme") {
      buildOrder.push(pkg.name);
    }
  });

  return buildOrder;
}

// Get all packages to build
function getPackagesToBuild() {
  const packages = [];

  // Add theme package (includes both CSS and tokens)
  if (fs.existsSync("packages/theme/src")) {
    const version = getPackageVersion("packages/theme");
    packages.push({
      name: "theme",
      path: "packages/theme",
      type: "mixed", // both CSS and TypeScript
      version,
    });
  }

  // Add component packages
  const componentsDir = "packages/components";
  if (fs.existsSync(componentsDir)) {
    const components = fs
      .readdirSync(componentsDir, { withFileTypes: true })
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);

    components.forEach((component) => {
      const componentPath = `${componentsDir}/${component}`;
      if (fs.existsSync(`${componentPath}/src`)) {
        const version = getPackageVersion(componentPath);
        packages.push({
          name: component,
          path: componentPath,
          type: "component",
          version,
        });
      }
    });
  }

  return packages;
}

// Build TypeScript packages (tokens and components) using Vite
function buildTypeScriptPackage(pkg) {
  console.log(
    `📦 Building ${pkg.name} with Vite (code splitting + minification)...`,
  );

  const distPath = path.join(pkg.path, "dist");

  // Clean dist directory
  if (fs.existsSync(distPath)) {
    fs.rmSync(distPath, { recursive: true });
  }
  fs.mkdirSync(distPath, { recursive: true });

  try {
    // Create temporary Vite config file as ESM (Vite is ESM-only and cannot be required from CJS)
    const tempConfigPath = path.join(pkg.path, "vite.config.temp.mjs");
    const configModulePath = path
      .relative(
        pkg.path,
        path.join(process.cwd(), "scripts", "vite.component.config.mjs"),
      )
      .replace(/\\/g, "/");

    const configContent = `import { createComponentViteConfig } from '${configModulePath}';

const pkg = ${JSON.stringify(pkg)};

export default createComponentViteConfig(pkg);
`;

    fs.writeFileSync(tempConfigPath, configContent);

    // Build with Vite
    console.log(`   🔧 Building with Vite (minified + code split)...`);
    execSync(`npx vite build --config vite.config.temp.mjs`, {
      stdio: "inherit",
      cwd: pkg.path,
    });

    // Generate TypeScript declarations separately
    console.log(`   📝 Generating TypeScript declarations...`);
    createTSBuildConfig(pkg);
    execSync(
      `npx tsc --project ${pkg.path}/tsconfig.build.json --emitDeclarationOnly`,
      {
        stdio: "inherit",
        cwd: process.cwd(),
      },
    );

    // Fix declaration file structure if needed
    const possibleNestedPaths =
      pkg.type === "component"
        ? [
            path.join(distPath, "components", pkg.name, "src"),
            path.join(distPath, "packages", "components", pkg.name, "src"),
          ]
        : [path.join(distPath, "src")];

    let nestedPath = null;
    for (const possiblePath of possibleNestedPaths) {
      if (fs.existsSync(possiblePath)) {
        nestedPath = possiblePath;
        break;
      }
    }

    if (nestedPath) {
      // Move declaration files from nested path to dist root
      const files = fs.readdirSync(nestedPath);
      files.forEach((file) => {
        if (file.endsWith(".d.ts") || file.endsWith(".d.ts.map")) {
          const sourcePath = path.join(nestedPath, file);
          const targetPath = path.join(distPath, file);
          if (fs.statSync(sourcePath).isFile()) {
            fs.copyFileSync(sourcePath, targetPath);
          }
        }
      });

      // Clean up nested directories
      const topLevelDirs = fs.readdirSync(distPath).filter((item) => {
        const itemPath = path.join(distPath, item);
        return fs.statSync(itemPath).isDirectory() && item !== "chunks";
      });

      topLevelDirs.forEach((dir) => {
        fs.rmSync(path.join(distPath, dir), { recursive: true });
      });
    }

    // Post-build minification for library files
    console.log(`   📦 Post-processing with esbuild minification...`);
    const jsFiles = fs
      .readdirSync(distPath)
      .filter((file) => file.endsWith(".js") && !file.endsWith(".map"));

    for (const jsFile of jsFiles) {
      const filePath = path.join(distPath, jsFile);
      try {
        execSync(
          `npx esbuild ${filePath} --minify --outfile=${filePath} --allow-overwrite`,
          {
            stdio: "pipe",
            cwd: process.cwd(),
          },
        );
      } catch (error) {
        console.warn(`   ⚠️  Failed to minify ${jsFile}, continuing...`);
      }
    }

    // Clean up temporary config file
    if (fs.existsSync(tempConfigPath)) {
      fs.unlinkSync(tempConfigPath);
    }

    console.log(`✅ ${pkg.name} built successfully (optimized + minified)`);
  } catch (error) {
    // Clean up temporary config file on error
    const tempConfigPath = path.join(pkg.path, "vite.config.temp.mjs");
    if (fs.existsSync(tempConfigPath)) {
      fs.unlinkSync(tempConfigPath);
    }
    console.error(`❌ Failed to build ${pkg.name}:`, error.message);
    process.exit(1);
  }
}

// Build CSS packages (theme)
function buildCSSPackage(pkg) {
  console.log(`📦 Building ${pkg.name}...`);

  const distPath = path.join(pkg.path, "dist");
  const srcPath = path.join(pkg.path, "src/index.css");
  const outputPath = path.join(distPath, "index.css");

  // Clean dist directory
  if (fs.existsSync(distPath)) {
    fs.rmSync(distPath, { recursive: true });
  }
  fs.mkdirSync(distPath, { recursive: true });

  try {
    // Build with PostCSS
    execSync(`npx postcss ${srcPath} -o ${outputPath}`, {
      stdio: "inherit",
      cwd: process.cwd(),
    });

    console.log(`✅ ${pkg.name} built successfully`);
  } catch (error) {
    console.error(`❌ Failed to build ${pkg.name}:`, error.message);
    process.exit(1);
  }
}

// Build mixed packages (both CSS and TypeScript) using Vite
function buildMixedPackage(pkg) {
  console.log(`📦 Building ${pkg.name} (mixed) with Vite...`);

  // Use the same Vite-based build for mixed packages
  buildTypeScriptPackage(pkg);

  // Additionally handle CSS files if present
  const distPath = path.join(pkg.path, "dist");
  const srcPath = path.join(pkg.path, "src");

  try {
    // Process any additional CSS files that Vite might have missed
    if (fs.existsSync(srcPath)) {
      const cssFiles = fs
        .readdirSync(srcPath)
        .filter((file) => file.endsWith(".css"));

      cssFiles.forEach((cssFile) => {
        const sourcePath = path.join(srcPath, cssFile);
        const targetPath = path.join(distPath, cssFile);

        if (!fs.existsSync(targetPath)) {
          console.log(`   🎨 Copying ${cssFile}...`);
          fs.copyFileSync(sourcePath, targetPath);
        }
      });

      // Copy font files (TTF, WOFF, WOFF2, EOT, OTF)
      const fontFiles = fs
        .readdirSync(srcPath)
        .filter((file) => /\.(ttf|woff|woff2|eot|otf)$/i.test(file));

      fontFiles.forEach((fontFile) => {
        const sourcePath = path.join(srcPath, fontFile);
        const targetPath = path.join(distPath, fontFile);

        if (!fs.existsSync(targetPath)) {
          console.log(`   🔤 Copying ${fontFile}...`);
          fs.copyFileSync(sourcePath, targetPath);
        }
      });

      const themedFontsDir = path.join(srcPath, "fonts");
      if (fs.existsSync(themedFontsDir)) {
        const targetFontsDir = path.join(distPath, "fonts");
        console.log(`   🔤 Copying themed font assets...`);
        copyDirectoryRecursive(themedFontsDir, targetFontsDir);
      }
    }

    // Extract CSS variables for Tailwind 4 projects if this is the theme package
    if (pkg.name === "theme") {
      console.log(`   📤 Extracting CSS variables for Tailwind 4...`);
      try {
        execSync("node scripts/extract-css-variables.cjs", {
          stdio: "pipe",
          cwd: process.cwd(),
        });
        console.log(`   ✅ CSS variables extracted successfully`);
      } catch (error) {
        console.warn(`   ⚠️  Failed to extract CSS variables:`, error.message);
      }
    }

    console.log(`✅ ${pkg.name} mixed build completed successfully`);
  } catch (error) {
    console.error(
      `❌ Failed to build mixed package ${pkg.name}:`,
      error.message,
    );
    process.exit(1);
  }
}

// Create TypeScript build config for each package
function createTSBuildConfig(pkg) {
  const configPath = path.join(pkg.path, "tsconfig.build.json");
  const config = {
    compilerOptions: {
      target: "ES2019",
      lib: ["dom", "dom.iterable", "ES2019"],
      allowJs: true,
      skipLibCheck: true,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
      strict: true,
      forceConsistentCasingInFileNames: true,
      module: "ESNext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      isolatedModules: true,
      noEmit: false,
      jsx: pkg.type === "component" ? "react-jsx" : undefined,
      outDir: "./dist",
      declaration: true,
      declarationMap: true,
      sourceMap: true,
      baseUrl: ".",
      paths: {
        "@cspl/theme": ["../../theme/src"],
        "@cspl/*": ["../../components/*/src"],
        "@cspl/*/fallback": ["../../components/*/src/fallback.tsx"],
        "@/*": ["../../../*"],
      },
    },
    include: ["src/**/*"],
    exclude: [
      "src/**/*.test.ts",
      "src/**/*.test.tsx",
      "src/**/*.spec.ts",
      "src/**/*.spec.tsx",
      "src/**/*.stories.ts",
      "src/**/*.stories.tsx",
    ],
  };

  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
}

// Main build function
function main() {
  console.log("🚀 Building all packages...\n");

  // First, generate dynamic exports
  try {
    execSync("node scripts/generate-exports.cjs", { stdio: "inherit" });
    console.log("");
  } catch (error) {
    console.error("❌ Failed to generate exports:", error.message);
    process.exit(1);
  }

  const packages = getPackagesToBuild();

  // Calculate build order from real-time dependency scanning
  const buildOrder = calculateBuildOrder(packages);
  let orderedPackages = packages;

  if (buildOrder.length > 0) {
    console.log(
      `🔗 Using dependency-based build order: ${buildOrder.join(" → ")}\n`,
    );

    // Reorder packages based on dependency order
    orderedPackages = [];
    buildOrder.forEach((pkgName) => {
      const pkg = packages.find((p) => p.name === pkgName);
      if (pkg) {
        orderedPackages.push(pkg);
      }
    });

    // Add any packages not in the build order
    packages.forEach((pkg) => {
      if (!buildOrder.includes(pkg.name)) {
        orderedPackages.push(pkg);
      }
    });
  } else {
    console.log("📦 Using discovery order for build");
  }

  // Filter to only changed components if CHANGED_COMPONENTS is set (beta builds)
  const changedOnly = process.env.CHANGED_COMPONENTS;
  if (changedOnly) {
    const changedList = changedOnly
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    console.log(
      `\n🔍 CHANGED_COMPONENTS set — building only: ${changedList.join(", ")}`,
    );
    orderedPackages = orderedPackages.filter((pkg) =>
      changedList.includes(pkg.name),
    );
    if (orderedPackages.length === 0) {
      console.log(
        "⚠️  No matching packages after filtering — falling back to all packages",
      );
      orderedPackages = packages;
    }
  }

  console.log("📋 Packages to build:");
  orderedPackages.forEach((pkg) => {
    console.log(`   • ${pkg.name}@${pkg.version} (${pkg.type})`);
  });
  console.log("");

  // Create build configs and build packages in dependency order
  orderedPackages.forEach((pkg) => {
    if (pkg.type === "ts" || pkg.type === "component") {
      createTSBuildConfig(pkg);
      buildTypeScriptPackage(pkg);
    } else if (pkg.type === "css") {
      // buildCSSPackage(pkg);
    } else if (pkg.type === "mixed") {
      buildMixedPackage(pkg);
    }
  });

  console.log("\n✅ All packages built successfully!");
  console.log("\n📦 Individual imports available:");
  orderedPackages.forEach((pkg) => {
    if (pkg.type === "css") {
      console.log(`   import '@cspl/${pkg.name}'; // v${pkg.version} (CSS)`);
    } else if (pkg.type === "mixed") {
      console.log(
        `   import { colors, spacing } from '@cspl/${pkg.name}'; // v${pkg.version} (Tokens)`,
      );
      console.log(
        `   import '@cspl/${pkg.name}/styles'; // v${pkg.version} (CSS)`,
      );
    } else {
      console.log(
        `   import { ... } from '@cspl/${pkg.name}'; // v${pkg.version}`,
      );
    }
  });
}

if (require.main === module) {
  main();
}

module.exports = {
  getPackagesToBuild,
  buildTypeScriptPackage,
  buildCSSPackage,
  buildMixedPackage,
};
