#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

// Colors for console output
const colors = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

function log(message, color = "reset") {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logError(message) {
  log(`❌ ${message}`, "red");
}

function logSuccess(message) {
  log(`✅ ${message}`, "green");
}

function logWarning(message) {
  log(`⚠️  ${message}`, "yellow");
}

function logInfo(message) {
  log(`ℹ️  ${message}`, "blue");
}

/**
 * Get all packages in the monorepo by scanning the filesystem
 */
function getPackages() {
  const packagesDir = path.join(__dirname, "..", "packages");
  const packages = [];

  // Scan packages directory
  const scanDirectory = (dir) => {
    if (!fs.existsSync(dir)) {
      return;
    }

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const packagePath = path.join(dir, entry.name);
        const packageJsonPath = path.join(packagePath, "package.json");

        // If this directory has a package.json, it's a package
        if (fs.existsSync(packageJsonPath)) {
          const packageJson = JSON.parse(
            fs.readFileSync(packageJsonPath, "utf8"),
          );
          packages.push({
            name: packageJson.name,
            version: packageJson.version,
            location: packagePath,
          });
        } else {
          // Otherwise, scan subdirectories (for packages/components/*)
          scanDirectory(packagePath);
        }
      }
    }
  };

  scanDirectory(packagesDir);
  return packages;
}

/**
 * Read package.json from a given path
 */
function readPackageJson(packagePath) {
  const packageJsonPath = path.join(packagePath, "package.json");
  if (!fs.existsSync(packageJsonPath)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
}

/**
 * Check if a version range matches an exact version
 */
function isVersionMismatch(declaredVersion, actualVersion) {
  // Remove any semver prefixes like ^, ~, >=, etc.
  const cleanDeclared = declaredVersion.replace(/^[\^~>=<]+/, "");

  // If the declared version (without prefix) doesn't match the actual version, it's a mismatch
  return cleanDeclared !== actualVersion;
}

/**
 * Check for internal package version mismatches
 */
function checkInternalVersions() {
  log("🔍 Checking internal package version consistency...\n");

  const packages = getPackages();
  logInfo(`Found ${packages.length} packages in monorepo\n`);

  // Create a map of package names to their actual versions
  const packageVersionMap = new Map();
  packages.forEach((pkg) => {
    const packageJson = readPackageJson(pkg.location);
    if (packageJson) {
      packageVersionMap.set(packageJson.name, packageJson.version);
    }
  });

  // Track mismatches
  const mismatches = [];
  let packagesChecked = 0;

  // Check each package's dependencies
  packages.forEach((pkg) => {
    const packageJson = readPackageJson(pkg.location);
    if (!packageJson) {
      return;
    }

    packagesChecked++;
    const packageName = packageJson.name;

    // Collect all dependencies to check
    const depsToCheck = [
      { type: "dependencies", deps: packageJson.dependencies || {} },
      { type: "peerDependencies", deps: packageJson.peerDependencies || {} },
    ];

    depsToCheck.forEach(({ type, deps }) => {
      Object.entries(deps).forEach(([depName, declaredVersion]) => {
        // Check if this is an internal package
        if (packageVersionMap.has(depName)) {
          const actualVersion = packageVersionMap.get(depName);

          // Check for version mismatch
          if (isVersionMismatch(declaredVersion, actualVersion)) {
            mismatches.push({
              package: packageName,
              dependencyType: type,
              dependency: depName,
              declaredVersion,
              actualVersion,
            });
          }
        }
      });
    });
  });

  // Report results
  log("=".repeat(80));

  if (mismatches.length === 0) {
    logSuccess(
      `All ${packagesChecked} packages have correct internal dependency versions! 🎉`,
    );
    log("=".repeat(80));
    return 0;
  }

  // Report mismatches
  logError(`Found ${mismatches.length} version mismatch(es):\n`);

  // Group mismatches by package
  const mismatchesByPackage = new Map();
  mismatches.forEach((mismatch) => {
    if (!mismatchesByPackage.has(mismatch.package)) {
      mismatchesByPackage.set(mismatch.package, []);
    }
    mismatchesByPackage.get(mismatch.package).push(mismatch);
  });

  // Display each package's mismatches
  mismatchesByPackage.forEach((packageMismatches, packageName) => {
    log(`\n📦 ${packageName}`, "cyan");
    packageMismatches.forEach((mismatch) => {
      log(`  └─ ${mismatch.dependencyType}:`, "yellow");
      logError(`     ${mismatch.dependency}`);
      log(`     Declared: ${mismatch.declaredVersion}`, "yellow");
      log(`     Actual:   ${mismatch.actualVersion}`, "green");
    });
  });

  log("\n" + "=".repeat(80));
  logError(
    `\n❌ Found version mismatches in ${mismatchesByPackage.size} package(s)`,
  );
  logInfo(
    "💡 Tip: Update the version numbers in package.json to match the actual package versions",
  );
  log("=".repeat(80));

  return 1;
}

/**
 * Main function
 */
function main() {
  try {
    const exitCode = checkInternalVersions();
    process.exit(exitCode);
  } catch (error) {
    logError(`\nScript failed: ${error.message}`);
    console.error(error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { checkInternalVersions, isVersionMismatch };
