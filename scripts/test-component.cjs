#!/usr/bin/env node

const { execSync } = require("child_process");
const { findPackage } = require("./build-component.cjs");

// Test individual component
function testComponent(packageName, options = {}) {
  const {
    coverage = false,
    watch = false,
    verbose = false,
    updateSnapshots = false,
  } = options;

  console.log(`🧪 Testing component: ${packageName}\n`);

  const pkg = findPackage(packageName);
  if (!pkg) {
    console.error(`❌ Component "${packageName}" not found`);
    process.exit(1);
  }

  try {
    // Build Jest command
    const jestArgs = [
      "--testPathPatterns",
      `${pkg.path}/src`,
      "--passWithNoTests",
    ];

    if (coverage) jestArgs.push("--coverage");
    if (watch) jestArgs.push("--watch");
    if (verbose) jestArgs.push("--verbose");
    if (updateSnapshots) jestArgs.push("--updateSnapshot");

    const command = `npx jest ${jestArgs.join(" ")}`;

    console.log(`📋 Running tests for ${pkg.name}`);
    console.log(`🔧 Command: ${command}\n`);

    execSync(command, {
      stdio: "inherit",
      cwd: process.cwd(),
    });

    console.log(`\n✅ Tests completed for ${packageName}!`);
  } catch (error) {
    console.error(`❌ Tests failed for ${packageName}`);
    process.exit(1);
  }
}

// Main function
function main() {
  const args = process.argv.slice(2);
  const componentName = args[0];

  // Parse options
  const options = {};
  args.forEach((arg) => {
    if (arg === "--coverage") options.coverage = true;
    if (arg === "--watch") options.watch = true;
    if (arg === "--verbose") options.verbose = true;
    if (arg === "--updateSnapshots") options.updateSnapshots = true;
  });

  if (!componentName || componentName.startsWith("--")) {
    console.error("❌ Please provide a component name");
    console.log("Usage: npm run test:component <component-name> [options]");
    console.log("");
    console.log("Options:");
    console.log("  --coverage        Generate coverage report");
    console.log("  --watch           Watch for changes and re-run tests");
    console.log("  --verbose         Display individual test results");
    console.log("  --updateSnapshots Update test snapshots");
    console.log("");
    console.log("Examples:");
    console.log("  npm run test:component button");
    console.log("  npm run test:component theme --coverage");
    console.log("  npm run test:component button --watch");
    process.exit(1);
  }

  testComponent(componentName, options);
}

if (require.main === module) {
  main();
}

module.exports = { testComponent };
