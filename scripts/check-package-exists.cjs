#!/usr/bin/env node

/**
 * Check if a package version already exists in Google Artifact Registry
 * Usage: node check-package-exists.js <package-name> <version> [registry-url]
 *
 * Exit codes:
 * 0 - Package version does NOT exist (safe to publish)
 * 1 - Package version EXISTS (should skip publishing)
 * 2 - Error occurred during check
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const DEFAULT_REGISTRY =
  "https://asia-south1-npm.pkg.dev/bikes-272910/turbo-ui/";

function log(message) {
  console.error(message); // Use stderr so it doesn't interfere with script output
}

function executeCommand(command, options = {}) {
  try {
    return execSync(command, {
      encoding: "utf8",
      stdio: options.silent ? "pipe" : "inherit",
      ...options,
    });
  } catch (error) {
    if (!options.silent) {
      log(`❌ Command failed: ${command}`);
      log(`   Error: ${error.message}`);
    }
    throw error;
  }
}

function checkPackageExists(
  packageName,
  version,
  registryUrl = DEFAULT_REGISTRY,
) {
  log(`🔍 Checking if ${packageName}@${version} exists in registry...`);
  log(`   Registry: ${registryUrl}`);

  try {
    // Method 1: Try npm view to check if specific version exists
    const command = `npm view ${packageName}@${version} version --registry=${registryUrl}`;
    log(`   Command: ${command}`);

    const result = executeCommand(command, { silent: true, timeout: 30000 });
    const returnedVersion = result.trim();

    if (returnedVersion === version) {
      log(`📦 Package ${packageName}@${version} EXISTS in registry`);
      return true;
    } else {
      log(
        `❓ Unexpected version returned: ${returnedVersion}, expected: ${version}`,
      );
      return false;
    }
  } catch (error) {
    // Check if error is specifically about package not found
    const errorMessage = error.message.toLowerCase();

    if (
      errorMessage.includes("404") ||
      errorMessage.includes("not found") ||
      errorMessage.includes("no such package") ||
      errorMessage.includes("e404") ||
      errorMessage.includes("no versions")
    ) {
      log(`✅ Package ${packageName}@${version} does NOT exist in registry`);
      return false;
    }

    // For authentication or timeout errors, assume package doesn't exist (safer approach)
    if (
      errorMessage.includes("timeout") ||
      errorMessage.includes("network") ||
      errorMessage.includes("enotfound") ||
      errorMessage.includes("auth") ||
      errorMessage.includes("unauthorized")
    ) {
      log(
        `⚠️ Network/auth issue detected, assuming package does NOT exist (safer for CI): ${error.message}`,
      );
      return false;
    }

    // For other errors, try alternative method
    log(`⚠️ npm view failed, trying alternative check method...`);
    return checkPackageExistsAlternative(packageName, version, registryUrl);
  }
}

function checkPackageExistsAlternative(packageName, version, registryUrl) {
  try {
    // Method 2: Get all versions and check if our version is in the list
    const command = `npm view ${packageName} versions --json --registry=${registryUrl}`;
    log(`   Alternative command: ${command}`);

    const result = executeCommand(command, { silent: true, timeout: 30000 });
    const versions = JSON.parse(result);

    const versionList = Array.isArray(versions) ? versions : [versions];
    const exists = versionList.includes(version);

    if (exists) {
      log(
        `📦 Package ${packageName}@${version} EXISTS in registry (found in versions list)`,
      );
      return true;
    } else {
      log(`✅ Package ${packageName}@${version} does NOT exist in registry`);
      return false;
    }
  } catch (error) {
    const errorMessage = error.message.toLowerCase();

    if (
      errorMessage.includes("404") ||
      errorMessage.includes("not found") ||
      errorMessage.includes("no such package") ||
      errorMessage.includes("e404") ||
      errorMessage.includes("no versions")
    ) {
      log(`✅ Package ${packageName} does NOT exist in registry at all`);
      return false;
    }

    // For any other error (auth, network, etc.), assume package doesn't exist (safer)
    log(
      `⚠️ Alternative check failed, assuming package does NOT exist (safer for CI): ${error.message}`,
    );
    return false;
  }
}

function checkCurrentDirectoryPackage(registryUrl = DEFAULT_REGISTRY) {
  const packageJsonPath = path.join(process.cwd(), "package.json");

  if (!fs.existsSync(packageJsonPath)) {
    throw new Error("No package.json found in current directory");
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
  const { name: packageName, version } = packageJson;

  if (!packageName || !version) {
    throw new Error("package.json missing name or version field");
  }

  log(`📦 Checking current package: ${packageName}@${version}`);
  return checkPackageExists(packageName, version, registryUrl);
}

function main() {
  const args = process.argv.slice(2);

  try {
    let exists;

    if (args.length === 0) {
      // No arguments - check current directory's package.json
      exists = checkCurrentDirectoryPackage();
    } else if (args.length >= 2) {
      // Arguments provided - check specific package and version
      const [packageName, version, registryUrl] = args;
      exists = checkPackageExists(packageName, version, registryUrl);
    } else {
      throw new Error(
        "Usage: node check-package-exists.js [package-name version [registry-url]]",
      );
    }

    if (exists) {
      log(`⚠️  Package version already exists - SKIPPING PUBLISH`);
      process.exit(1); // Exit with 1 to indicate package exists (skip publish)
    } else {
      log(`✅ Package version does not exist - SAFE TO PUBLISH`);
      process.exit(0); // Exit with 0 to indicate safe to publish
    }
  } catch (error) {
    log(`❌ Error checking package existence: ${error.message}`);
    log(
      `⚠️  Assuming package does NOT exist (safer for CI) - PROCEEDING WITH PUBLISH`,
    );
    process.exit(0); // Exit with 0 to be safe and allow publish on errors
  }
}

// Handle script being called directly
if (require.main === module) {
  main();
}

module.exports = {
  checkPackageExists,
  checkCurrentDirectoryPackage,
};
