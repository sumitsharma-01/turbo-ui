#!/usr/bin/env node

const { execSync } = require("child_process");
const fs = require("fs");

// Timeout for execSync commands - Lerna 7 is generally faster
const COMMAND_TIMEOUT = 45000;

// Helper function to execute commands with timeout and better error handling
function executeCommand(command, options = {}) {
  try {
    console.log(`🔧 Executing: ${command}`);
    const result = execSync(command, {
      encoding: "utf8",
      timeout: COMMAND_TIMEOUT,
      stdio: ["pipe", "pipe", "pipe"],
      cwd: process.cwd(),
      ...options,
    });
    console.log(`✅ Command completed successfully`);
    return result;
  } catch (error) {
    console.log(`❌ Command failed: ${command}`);
    console.log(`   Error code: ${error.status}`);
    console.log(`   Error message: ${error.message}`);
    if (error.stdout) console.log(`   Stdout: ${error.stdout}`);
    if (error.stderr) console.log(`   Stderr: ${error.stderr}`);

    // Special handling for Lerna "no changes" case
    if (command.includes("lerna changed") && error.status === 1) {
      const stderr = error.stderr || "";
      if (stderr.includes("No changed packages found")) {
        console.log("ℹ️  No changed packages found - this is normal");
        return "[]"; // Return empty array for no changes
      }
    }

    throw error;
  }
}

// Use Lerna 7 optimized commands
function getChangedPackages() {
  try {
    console.log("🔍 Getting changed packages with Lerna 7...");

    // First try to check if we're in a git repository
    try {
      execSync("git status", { stdio: "pipe" });
    } catch (gitError) {
      console.log("⚠️  Not in a git repository, using fallback");
      return getFallbackPackages();
    }

    // Lerna 7 has more reliable --json output
    const result = executeCommand("npx lerna changed --json");
    const changedPackages = JSON.parse(result);

    if (changedPackages.length === 0) {
      console.log("📦 No changed packages found - all packages are up to date");
      return [];
    }

    const packageNames = changedPackages.map((pkg) =>
      pkg.name.replace("@cspl/", ""),
    );
    console.log(
      `📦 Found ${packageNames.length} changed packages: ${packageNames.join(", ")}`,
    );
    return packageNames;
  } catch (error) {
    console.log("⚠️  Error getting changed packages:", error.message);
    console.log("🔄 Falling back to building all packages...");
    return getFallbackPackages();
  }
}

function getFallbackPackages() {
  try {
    const result = executeCommand("npx lerna list --json");
    const allPackages = JSON.parse(result);
    const packageNames = allPackages.map((pkg) =>
      pkg.name.replace("@cspl/", ""),
    );
    console.log(
      `📦 Fallback: Building all ${packageNames.length} packages: ${packageNames.join(", ")}`,
    );
    return packageNames;
  } catch (fallbackError) {
    console.log("❌ Fallback also failed:", fallbackError.message);
    // Final fallback: return known packages
    console.log("🚨 Using hardcoded package list as final fallback");
    return ["theme", "button"];
  }
}

function getDependentPackages(changedPackages) {
  if (changedPackages.length === 0) {
    console.log("📦 No changed packages, skipping dependency check");
    return [];
  }

  try {
    console.log("🔍 Getting dependent packages...");
    // Lerna 7 has more reliable --include-dependents
    const result = executeCommand("npx lerna list --include-dependents --json");
    const allPackages = JSON.parse(result);

    // Find packages that depend on changed packages
    const dependents = [];
    for (const pkg of allPackages) {
      const pkgName = pkg.name.replace("@cspl/", "");

      // Check if this package depends on any changed package
      if (pkg.dependencies) {
        for (const dep of Object.keys(pkg.dependencies)) {
          if (dep.startsWith("@cspl/")) {
            const depName = dep.replace("@cspl/", "");
            if (
              changedPackages.includes(depName) &&
              !dependents.includes(pkgName)
            ) {
              dependents.push(pkgName);
              break; // Found a dependency, no need to check more
            }
          }
        }
      }
    }

    console.log(
      `📦 Found ${dependents.length} dependent packages: ${dependents.join(", ")}`,
    );
    return dependents;
  } catch (error) {
    console.log("⚠️  Error getting dependent packages:", error.message);
    console.log("📦 Continuing without dependency analysis");
    return [];
  }
}

function writeTempFiles(allPackagesToBuild) {
  const hasChanges = allPackagesToBuild.length > 0;
  const components = allPackagesToBuild.join(",");

  // Create matrix for CI
  const matrix = hasChanges
    ? { component: allPackagesToBuild }
    : { component: ["skip"] };

  try {
    // Write temp files for CI workflow
    console.log("📝 Writing temp files...");
    fs.writeFileSync("/tmp/has-changes", hasChanges.toString());
    fs.writeFileSync("/tmp/components", components);
    fs.writeFileSync("/tmp/matrix", JSON.stringify(matrix));

    console.log("📄 Temp files written:");
    console.log(`   /tmp/has-changes: ${hasChanges}`);
    console.log(`   /tmp/components: ${components}`);
    console.log(`   /tmp/matrix: ${JSON.stringify(matrix)}`);
  } catch (error) {
    console.log("❌ Error writing temp files:", error.message);
    throw error;
  }
}

function main() {
  console.log("🔍 Determining components to build (Lerna 7 optimized)...");
  console.log(`⏰ Command timeout set to: ${COMMAND_TIMEOUT}ms`);

  const changedPackages = getChangedPackages();
  const dependentPackages = getDependentPackages(changedPackages);

  const allPackagesToBuild = [
    ...new Set([...changedPackages, ...dependentPackages]),
  ];

  // Ensure theme is first if present
  const prioritized = (() => {
    const items = [...allPackagesToBuild];
    const themeIndex = items.indexOf("theme");
    if (themeIndex > 0) {
      items.splice(themeIndex, 1);
      items.unshift("theme");
    }
    return items;
  })();

  if (prioritized.length === 0) {
    console.log("📦 No packages to build");
    writeTempFiles([]);
    return;
  }

  console.log("📦 Packages to build:");
  for (const pkg of prioritized) {
    console.log(`   • ${pkg}`);
  }

  // Write temp files for CI workflow
  writeTempFiles(prioritized);

  // Output as JSON for backward compatibility
  console.log("🎯 Final result:", JSON.stringify(prioritized));
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.log("💥 Script failed with error:", error.message);
    // Write fallback temp files to prevent CI from hanging
    try {
      fs.writeFileSync("/tmp/has-changes", "false");
      fs.writeFileSync("/tmp/components", "");
      fs.writeFileSync("/tmp/matrix", JSON.stringify({ component: ["skip"] }));
      console.log("📄 Fallback temp files written");
    } catch (fallbackError) {
      console.log(
        "❌ Failed to write fallback temp files:",
        fallbackError.message,
      );
    }
    process.exit(1);
  }
}

module.exports = { getChangedPackages, getDependentPackages };
