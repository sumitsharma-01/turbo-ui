#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

/**
 * Clean up old CHANGELOG.md files since we're using dynamic Storybook changelogs
 */

function findChangelogFiles(dir = "packages") {
  const changelogFiles = [];

  function searchDirectory(currentDir) {
    const items = fs.readdirSync(currentDir);

    for (const item of items) {
      const itemPath = path.join(currentDir, item);
      const stat = fs.statSync(itemPath);

      if (stat.isDirectory() && item !== "node_modules" && item !== "dist") {
        searchDirectory(itemPath);
      } else if (item === "CHANGELOG.md") {
        changelogFiles.push(itemPath);
      }
    }
  }

  if (fs.existsSync(dir)) {
    searchDirectory(dir);
  }

  return changelogFiles;
}

function main() {
  console.log("🧹 Cleaning up old CHANGELOG.md files...");
  console.log("📝 Note: Changelogs are now dynamically generated in Storybook");

  const changelogFiles = findChangelogFiles();

  if (changelogFiles.length === 0) {
    console.log("✅ No CHANGELOG.md files found to clean up");
    return;
  }

  console.log(`\n📋 Found ${changelogFiles.length} changelog files:`);
  changelogFiles.forEach((file) => console.log(`  - ${file}`));

  console.log("\n🗑️  Removing old changelog files...");

  let removedCount = 0;
  for (const file of changelogFiles) {
    try {
      fs.unlinkSync(file);
      console.log(`  ✅ Removed: ${file}`);
      removedCount++;
    } catch (error) {
      console.log(`  ❌ Failed to remove: ${file} - ${error.message}`);
    }
  }

  console.log(`\n🎉 Cleanup complete! Removed ${removedCount} files`);
  console.log("\n💡 To view changelogs now:");
  console.log("   npm run storybook");
  console.log("   → Go to Documentation/Changelog");
  console.log("\n🔄 To update changelog data:");
  console.log("   npm run generate-changelog");
}

if (require.main === module) {
  main();
}

module.exports = { findChangelogFiles };
