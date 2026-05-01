#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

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

// Get all available packages with their versions
function getAvailablePackages() {
  const packages = [];

  // Add theme package (includes both CSS and tokens)
  if (fs.existsSync("packages/theme/src")) {
    const version = getPackageVersion("packages/theme");
    packages.push({ name: "theme", type: "mixed", version });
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
        packages.push({ name: component, type: "component", version });
      }
    });
  }

  return packages;
}

// Create lib directory
function ensureLibDirectory() {
  const libDir = path.join(process.cwd(), "lib");
  if (!fs.existsSync(libDir)) {
    fs.mkdirSync(libDir, { recursive: true });
  }
  return libDir;
}

// Generate main index file
function generateMainIndex(packages) {
  const content = `// Auto-generated index file - DO NOT EDIT MANUALLY
// Generated on: ${new Date().toISOString()}

${packages
  .map((pkg) => {
    if (pkg.type === "mixed") {
      return `// Theme package (v${pkg.version}) - includes tokens and CSS
export * from '../packages/${pkg.name}/dist/index.js';
export { default as ${pkg.name} } from '../packages/${pkg.name}/dist/index.js';`;
    } else {
      return `// ${pkg.name} component (v${pkg.version})
export * from '../packages/components/${pkg.name}/dist/index.js';
export { default as ${pkg.name} } from '../packages/components/${pkg.name}/dist/index.js';`;
    }
  })
  .join("\n\n")}

// Package info
export const packageInfo = {
  ${packages
    .map((pkg) => {
      return `${pkg.name}: { version: '${pkg.version}', type: '${pkg.type}' }`;
    })
    .join(",\n  ")}
};

// Helper to get all available packages
export function getAvailablePackages() {
  return Object.entries(packageInfo).map(([name, info]) => ({
    name,
    version: info.version,
    type: info.type
  }));
}
`;

  return content;
}

// Generate individual package exports
function generatePackageExports(packages) {
  const exports = {};

  packages.forEach((pkg) => {
    // Generate individual export file
    let content;
    if (pkg.type === "mixed") {
      content = `// Auto-generated export for ${pkg.name} (v${pkg.version}) - DO NOT EDIT MANUALLY
export * from '../packages/${pkg.name}/dist/index.js';
export { default } from '../packages/${pkg.name}/dist/index.js';
`;
      exports[`./${pkg.name}`] = `./lib/${pkg.name}.js`;
      exports[`./${pkg.name}/styles`] = `./packages/${pkg.name}/dist/index.css`;
    } else {
      content = `// Auto-generated export for ${pkg.name} (v${pkg.version}) - DO NOT EDIT MANUALLY
export * from '../packages/components/${pkg.name}/dist/index.js';
export { default } from '../packages/components/${pkg.name}/dist/index.js';
`;
      exports[`./${pkg.name}`] = `./lib/${pkg.name}.js`;
      // If a component-specific fallback exists, expose it as a subpath export
      const fallbackTsx = path.join(
        "packages",
        "components",
        pkg.name,
        "src",
        "fallback.tsx",
      );
      const fallbackTs = path.join(
        "packages",
        "components",
        pkg.name,
        "src",
        "fallback.ts",
      );
      if (fs.existsSync(fallbackTsx) || fs.existsSync(fallbackTs)) {
        const rel = fs.existsSync(fallbackTsx) ? fallbackTsx : fallbackTs;
        // Point export directly to source for dev friendliness; Vite will transpile TS/TSX
        exports[`./${pkg.name}/fallback`] = `./${rel}`;
      }
    }

    // Write individual export file
    const exportPath = path.join("lib", `${pkg.name}.js`);
    fs.writeFileSync(exportPath, content);
  });

  return exports;
}

// Update package.json exports
function updatePackageExports(exports) {
  const packagePath = path.join(process.cwd(), "package.json");
  const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));

  // Update exports
  packageJson.exports = {
    ".": "./lib/index.js",
    "./*/styles": "./packages/*/dist/index.css",
    ...exports,
  };

  // Write back to package.json
  fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
}

// Main function
function main() {
  console.log("🚀 Generating dynamic exports...\n");

  const packages = getAvailablePackages();

  console.log("📦 Packages found:");
  packages.forEach((pkg) => {
    console.log(`   • ${pkg.name}@${pkg.version} (${pkg.type})`);
  });
  console.log("");

  // Ensure lib directory exists
  const libDir = ensureLibDirectory();

  // Generate main index
  const mainIndexContent = generateMainIndex(packages);
  fs.writeFileSync(path.join(libDir, "index.js"), mainIndexContent);
  console.log("✅ Generated main index file");

  // Generate individual package exports
  const exports = generatePackageExports(packages);
  console.log(
    `✅ Generated ${Object.keys(exports).length} individual export files`,
  );

  // Update package.json
  updatePackageExports(exports);
  console.log("✅ Updated package.json exports");

  console.log("\n📖 Available imports:");
  packages.forEach((pkg) => {
    if (pkg.type === "mixed") {
      console.log(
        `   import { colors, spacing } from '@cspl/${pkg.name}'; // v${pkg.version}`,
      );
      console.log(
        `   import '@cspl/${pkg.name}/styles'; // v${pkg.version} (CSS)`,
      );
    } else {
      console.log(
        `   import { ${pkg.name} } from '@cspl/${pkg.name}'; // v${pkg.version}`,
      );
    }
  });

  console.log("\n✨ Dynamic exports generated successfully!");
}

if (require.main === module) {
  main();
}

module.exports = { main, getAvailablePackages, generateMainIndex };
