#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// Import build functions from the main build script
const {
  getPackagesToBuild,
  buildTypeScriptPackage,
  buildCSSPackage,
  buildMixedPackage,
} = require("./build-components.cjs");

// Load component versions
function loadVersions() {
  const versionsPath = path.join(process.cwd(), "versions.json");
  if (!fs.existsSync(versionsPath)) {
    return { components: {} };
  }
  return JSON.parse(fs.readFileSync(versionsPath, "utf8"));
}

// Find a specific package by name
function findPackage(packageName) {
  const allPackages = getPackagesToBuild();
  return allPackages.find((pkg) => pkg.name === packageName);
}

// Create TypeScript build config for a package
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
        "@/*": ["../../../*"],
      },
    },
    include: ["src/**/*", "../../../src/types/**/*.d.ts"],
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

// Build individual component
function buildComponent(packageName, options = {}) {
  const { skipExports = false, silent = false } = options;

  if (!silent) {
    console.log(`🚀 Building component: ${packageName}\n`);
  }

  const pkg = findPackage(packageName);
  if (!pkg) {
    console.error(`❌ Component "${packageName}" not found`);
    console.log("Available components:");
    const allPackages = getPackagesToBuild();
    allPackages.forEach((p) => {
      console.log(`   • ${p.name} (${p.type})`);
    });
    process.exit(1);
  }

  const versions = loadVersions();
  const version = versions.components[pkg.name] || "0.0.0";

  if (!silent) {
    console.log(`📦 Building ${pkg.name}@${version} (${pkg.type})`);
  }

  try {
    // Build the package based on its type
    if (pkg.type === "ts" || pkg.type === "component") {
      createTSBuildConfig(pkg);
      buildTypeScriptPackage(pkg);
    } else if (pkg.type === "css") {
      buildCSSPackage(pkg);
    } else if (pkg.type === "mixed") {
      buildMixedPackage(pkg);
    }

    if (!silent) {
      console.log(`✅ ${pkg.name} built successfully!`);
    }

    // Update exports unless explicitly skipped
    if (!skipExports) {
      if (!silent) {
        console.log("📝 Updating exports...");
      }
      execSync("node scripts/generate-exports.cjs", {
        stdio: silent ? "pipe" : "inherit",
      });
    }

    if (!silent) {
      console.log(`\n🎉 Component "${packageName}" build complete!`);
      console.log(`📖 Import: import { ... } from '@cspl/${packageName}';`);
      if (pkg.type === "mixed") {
        console.log(`📖 Styles: import '@cspl/${packageName}/styles';`);
      }
    }
    if (packageName === "theme") {
      execSync("node scripts/extract-css-variables.cjs", {
        stdio: silent ? "pipe" : "inherit",
      });
    }
  } catch (error) {
    console.error(`❌ Failed to build ${packageName}:`, error.message);
    process.exit(1);
  }
}

// Main function
function main() {
  const componentName = process.argv[2];

  if (!componentName) {
    console.error("❌ Please provide a component name");
    console.log("Usage: npm run build:component <component-name>");
    console.log("Example: npm run build:component button");
    process.exit(1);
  }

  buildComponent(componentName);
}

if (require.main === module) {
  main();
}

module.exports = { buildComponent, findPackage, createTSBuildConfig };
