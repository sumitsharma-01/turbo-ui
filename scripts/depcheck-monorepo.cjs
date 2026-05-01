#!/usr/bin/env node

const { execSync } = require("child_process");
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

// Get all packages in the monorepo
function getPackages() {
  try {
    const result = execSync("npx lerna list --json", { encoding: "utf8" });
    return JSON.parse(result);
  } catch (error) {
    logError("Failed to get packages list");
    throw error;
  }
}

// Run depcheck on a specific package
function runDepcheck(packagePath, packageName) {
  let originalCwd;
  try {
    logInfo(`Checking dependencies for ${packageName}...`);

    // Change to package directory
    originalCwd = process.cwd();
    process.chdir(packagePath);

    // Run depcheck with better error handling
    const result = execSync("npx depcheck --json", {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
    });

    const depcheckResult = JSON.parse(result);

    // Check for issues
    let hasIssues = false;

    if (
      depcheckResult.missing &&
      Object.keys(depcheckResult.missing).length > 0
    ) {
      const filteredMissing = {};
      Object.entries(depcheckResult.missing).forEach(([dep, files]) => {
        // Filter out dependencies that are used from utils directory
        const isUtilsDependency = files.some(
          (file) =>
            file.includes("utils/cn") ||
            file.includes("../../../../utils") ||
            file.includes("dist/utils"),
        );

        if (!isUtilsDependency) {
          filteredMissing[dep] = files;
        } else {
          logInfo(`  ${dep} (ignored - used in utils directory)`);
        }
      });

      if (Object.keys(filteredMissing).length > 0) {
        logError(`${packageName} - Missing dependencies:`);
        Object.entries(filteredMissing).forEach(([dep, files]) => {
          logError(`  ${dep} (used in: ${files.join(", ")})`);
        });
        hasIssues = true;
      }
    }

    if (depcheckResult.unused && depcheckResult.unused.length > 0) {
      logWarning(`${packageName} - Unused dependencies:`);
      depcheckResult.unused.forEach((dep) => {
        // Special handling for theme package and utility packages
        if (dep === "@cspl/theme") {
          logInfo(`  ${dep} (ignored - design system foundation package)`);
        } else if (dep === "clsx" || dep === "tailwind-merge") {
          logInfo(`  ${dep} (ignored - utility package used by cn function)`);
        } else {
          logWarning(`  ${dep}`);
        }
      });
    }

    if (depcheckResult.dependencies && depcheckResult.dependencies.length > 0) {
      logInfo(
        `${packageName} - Dependencies: ${depcheckResult.dependencies.join(", ")}`,
      );
    }

    // Return to original directory
    process.chdir(originalCwd);

    return { hasIssues, result: depcheckResult };
  } catch (error) {
    // Handle case where depcheck outputs valid JSON to stdout but has parser warnings in stderr
    let errorDetails = error.message;
    let depcheckResult = null;

    // Try to parse JSON from stdout even if there was an error
    if (error.stdout) {
      try {
        depcheckResult = JSON.parse(error.stdout);
        logInfo(
          `${packageName} - Depcheck completed with parser warnings (non-critical)`,
        );
      } catch (parseError) {
        // If we can't parse stdout, it's a real error
        errorDetails += `\nSTDOUT: ${error.stdout}`;
      }
    }

    if (error.stderr) {
      errorDetails += `\nSTDERR: ${error.stderr}`;
    }

    // If we successfully parsed the result, continue with analysis
    if (depcheckResult) {
      // Check for issues (same logic as success case)
      let hasIssues = false;

      if (
        depcheckResult.missing &&
        Object.keys(depcheckResult.missing).length > 0
      ) {
        const filteredMissing = {};
        Object.entries(depcheckResult.missing).forEach(([dep, files]) => {
          // Filter out dependencies that are used from utils directory
          const isUtilsDependency = files.some(
            (file) =>
              file.includes("utils/cn") ||
              file.includes("../../../../utils") ||
              file.includes("dist/utils"),
          );

          if (!isUtilsDependency) {
            filteredMissing[dep] = files;
          } else {
            logInfo(`  ${dep} (ignored - used in utils directory)`);
          }
        });

        if (Object.keys(filteredMissing).length > 0) {
          logError(`${packageName} - Missing dependencies:`);
          Object.entries(filteredMissing).forEach(([dep, files]) => {
            logError(`  ${dep} (used in: ${files.join(", ")})`);
          });
          hasIssues = true;
        }
      }

      if (depcheckResult.unused && depcheckResult.unused.length > 0) {
        logWarning(`${packageName} - Unused dependencies:`);
        depcheckResult.unused.forEach((dep) => {
          // Special handling for theme package and utility packages
          if (dep === "@cspl/theme") {
            logInfo(`  ${dep} (ignored - design system foundation package)`);
          } else if (dep === "clsx" || dep === "tailwind-merge") {
            logInfo(`  ${dep} (ignored - utility package used by cn function)`);
          } else {
            logWarning(`  ${dep}`);
          }
        });
      }

      if (
        depcheckResult.dependencies &&
        depcheckResult.dependencies.length > 0
      ) {
        logInfo(
          `${packageName} - Dependencies: ${depcheckResult.dependencies.join(", ")}`,
        );
      }

      // Return to original directory
      process.chdir(originalCwd);
      return { hasIssues, result: depcheckResult };
    }

    // If we couldn't parse the result, it's a real error
    logError(`Failed to run depcheck on ${packageName}:`);
    logError(`  ${errorDetails}`);

    // Make sure we return to original directory even on error
    if (originalCwd) {
      process.chdir(originalCwd);
    }
    return { hasIssues: true, error: errorDetails };
  }
}

// Check for internal package dependencies that might be missing
function checkInternalDependencies(packages) {
  logInfo("Checking for internal package dependencies...");

  const internalPackages = packages.map((pkg) => pkg.name);
  let hasInternalIssues = false;

  packages.forEach((pkg) => {
    const packagePath = pkg.location;
    const packageJsonPath = path.join(packagePath, "package.json");

    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

      // Check dependencies
      const allDeps = {
        ...packageJson.dependencies,
        ...packageJson.peerDependencies,
        ...packageJson.devDependencies,
      };

      Object.entries(allDeps).forEach(([depName, version]) => {
        if (
          depName.startsWith("@cspl/") &&
          !internalPackages.includes(depName)
        ) {
          logError(
            `${pkg.name} - References non-existent internal package: ${depName}`,
          );
          hasInternalIssues = true;
        }
      });
    }
  });

  return hasInternalIssues;
}

// Main function
function main() {
  log("🔍 Running comprehensive dependency check across monorepo...");

  try {
    const packages = getPackages();
    logInfo(`Found ${packages.length} packages`);

    let totalIssues = 0;
    let packagesWithIssues = [];

    // Check each package
    packages.forEach((pkg) => {
      const result = runDepcheck(pkg.location, pkg.name);
      if (result.hasIssues) {
        totalIssues++;
        packagesWithIssues.push(pkg.name);
      }
    });

    // Check internal dependencies
    const hasInternalIssues = checkInternalDependencies(packages);
    if (hasInternalIssues) {
      totalIssues++;
    }

    // Summary
    log("\n" + "=".repeat(60));
    if (totalIssues === 0) {
      logSuccess("🎉 All packages passed dependency validation!");
    } else {
      logError(`Found ${totalIssues} package(s) with dependency issues`);
      if (packagesWithIssues.length > 0) {
        logError(`Packages with issues: ${packagesWithIssues.join(", ")}`);
      }
      logInfo("Run 'npm run depcheck' to see detailed reports");
    }
    log("=".repeat(60));

    // Exit with error code if there are issues
    if (totalIssues > 0) {
      process.exit(1);
    }
  } catch (error) {
    logError(`Script failed: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { runDepcheck, checkInternalDependencies };
