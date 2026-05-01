#!/usr/bin/env node

const { execSync } = require("child_process");

function main() {
  console.log("🚀 Building packages and preparing for release...\n");

  try {
    // Check if we're in CI environment
    const isCI =
      process.env.CI === "true" || process.env.GITHUB_ACTIONS === "true";
    console.log(`🏗️ Running in CI: ${isCI}`);

    // Build all packages
    console.log("📦 Building packages...");
    execSync("node scripts/build-components.cjs", { stdio: "inherit" });

    // Check if there are any changes to commit
    const gitStatus = execSync("git status --porcelain", { encoding: "utf8" });

    if (gitStatus.trim()) {
      console.log("\n📝 Committing build artifacts...");

      // Add all changes
      execSync("git add .", { stdio: "inherit" });

      // Commit using git directly with environment variable to bypass hooks
      execSync(
        'git commit -m "chore(build): update build artifacts and exports"',
        {
          stdio: "inherit",
          env: { ...process.env, HUSKY: "0" },
        },
      );

      console.log("✅ Build artifacts committed successfully");
    } else {
      console.log("✅ No changes to commit");
    }

    console.log("✅ Build and commit process completed successfully!");
    console.log("📦 Build artifacts committed locally");
  } catch (error) {
    console.error("❌ Error during build and commit:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };
