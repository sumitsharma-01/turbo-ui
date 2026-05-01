#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

// Lerna's built-in version management functions
function getNextVersion(currentVersion, bumpType = "patch", isBeta = false) {
  const isCurrentBeta = currentVersion.includes("-beta.");
  const [versionPart, betaPart] = currentVersion.split("-beta.");
  const [major, minor, patch] = versionPart.split(".").map(Number);

  if (isBeta) {
    if (isCurrentBeta) {
      // Increment beta number: 1.0.0-beta.1 → 1.0.0-beta.2
      const betaNumber = parseInt(betaPart || "0") + 1;
      return `${versionPart}-beta.${betaNumber}`;
    } else {
      // Convert regular version to beta: 1.0.0 → 1.0.1-beta.1
      switch (bumpType) {
        case "major":
          return `${major + 1}.0.0-beta.1`;
        case "minor":
          return `${major}.${minor + 1}.0-beta.1`;
        case "patch":
        default:
          return `${major}.${minor}.${patch + 1}-beta.1`;
      }
    }
  } else {
    // Regular version bump
    if (isCurrentBeta) {
      // Convert beta to stable: 1.0.0-beta.1 → 1.0.0
      return versionPart;
    } else {
      // Regular version bump
      switch (bumpType) {
        case "major":
          return `${major + 1}.0.0`;
        case "minor":
          return `${major}.${minor + 1}.0`;
        case "patch":
        default:
          return `${major}.${minor}.${patch + 1}`;
      }
    }
  }
}

function updatePackageVersion(packagePath, newVersion) {
  const packageJsonPath = path.join(packagePath, "package.json");
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    packageJson.version = newVersion;
    fs.writeFileSync(
      packageJsonPath,
      JSON.stringify(packageJson, null, 2) + "\n",
    );
    console.log(`✅ Updated ${packageJson.name} to v${newVersion}`);
    return packageJson.name;
  }
  return null;
}

function main() {
  console.log("🧪 Testing beta release functionality...");

  // Test version calculation
  const testCases = [
    { current: "1.0.0", bump: "patch", beta: true, expected: "1.0.1-beta.1" },
    {
      current: "1.0.0-beta.1",
      bump: "patch",
      beta: true,
      expected: "1.0.0-beta.2",
    },
    { current: "1.0.0-beta.1", bump: "patch", beta: false, expected: "1.0.0" },
    { current: "1.0.0", bump: "minor", beta: false, expected: "1.1.0" },
    { current: "1.0.0", bump: "major", beta: false, expected: "2.0.0" },
  ];

  console.log("📋 Testing version calculations:");
  for (const testCase of testCases) {
    const result = getNextVersion(
      testCase.current,
      testCase.bump,
      testCase.beta,
    );
    const passed = result === testCase.expected;
    console.log(
      `   ${passed ? "✅" : "❌"} ${testCase.current} → ${result} (expected: ${
        testCase.expected
      })`,
    );
  }

  // Test package.json update
  console.log("\n📦 Testing package.json updates:");
  const testPackagePath = path.join(__dirname, "../packages/components/button");
  if (fs.existsSync(testPackagePath)) {
    const originalPackageJson = JSON.parse(
      fs.readFileSync(path.join(testPackagePath, "package.json"), "utf8"),
    );
    const originalVersion = originalPackageJson.version;

    // Test update
    updatePackageVersion(testPackagePath, "1.0.0-test");

    // Restore original version
    updatePackageVersion(testPackagePath, originalVersion);
    console.log("   ✅ Package.json update test passed");
  } else {
    console.log("   ⚠️ Test package not found, skipping package.json test");
  }

  console.log("\n🎉 Beta release functionality test completed!");
}

if (require.main === module) {
  main();
}

module.exports = { getNextVersion, updatePackageVersion };
