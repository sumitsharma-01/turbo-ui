#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

/**
 * Generate changelog data for Storybook from git history and package.json files
 */

function getPackages() {
  const packagesDir = path.join(__dirname, "../packages");
  const packages = [];

  // Add theme package
  const themeDir = path.join(packagesDir, "theme");
  if (fs.existsSync(themeDir)) {
    const themePackageJson = path.join(themeDir, "package.json");
    if (fs.existsSync(themePackageJson)) {
      const pkg = JSON.parse(fs.readFileSync(themePackageJson, "utf8"));
      packages.push({
        name: pkg.name,
        version: pkg.version,
        path: themeDir,
        type: "theme",
      });
    }
  }

  // Add component packages
  const componentsDir = path.join(packagesDir, "components");
  if (fs.existsSync(componentsDir)) {
    const componentDirs = fs.readdirSync(componentsDir);
    for (const dir of componentDirs) {
      const componentPath = path.join(componentsDir, dir);
      const packageJsonPath = path.join(componentPath, "package.json");

      if (fs.existsSync(packageJsonPath)) {
        const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
        packages.push({
          name: pkg.name,
          version: pkg.version,
          path: componentPath,
          type: "component",
        });
      }
    }
  }

  return packages;
}

function parseChangelogFile(changelogPath) {
  if (!fs.existsSync(changelogPath)) {
    return [];
  }

  const content = fs.readFileSync(changelogPath, "utf8");
  const entries = [];

  // Parse Lerna-generated changelog format
  const lines = content.split("\n");
  let currentEntry = null;

  for (const line of lines) {
    // Match version headers - handle multiple formats
    let versionMatch = null;
    let version = null;
    let date = null;

    // Format 1: "# [0.1.0](link) (2025-01-29)"
    const standardMatch = line.match(
      /^#+ \[?([^\]]+)\]?.*\((\d{4}-\d{2}-\d{2})\)/,
    );
    if (standardMatch) {
      version = standardMatch[1];
      date = standardMatch[2];
      versionMatch = true;
    }

    // Format 2: "## <small>0.8.4 (2025-08-05)</small>"
    const smallTagMatch = line.match(
      /^#+ <small>([^<\s]+)\s+\((\d{4}-\d{2}-\d{2})\)<\/small>/,
    );
    if (smallTagMatch) {
      version = smallTagMatch[1];
      date = smallTagMatch[2];
      versionMatch = true;
    }

    if (versionMatch) {
      if (currentEntry) {
        entries.push(currentEntry);
      }
      // Clean up version string - remove HTML tags and extra formatting
      const cleanVersion = version
        .replace(/<[^>]*>/g, "") // Remove HTML tags
        .replace(/&[^;]+;/g, "") // Remove HTML entities
        .trim() // Remove extra whitespace
        .replace(/^v/, ""); // Remove leading 'v' if present

      currentEntry = {
        version: cleanVersion,
        date: date,
        changes: [],
      };
      continue;
    }

    // Match change entries like "* **scope:** description ([commit](link))"
    const changeMatch = line.match(/^\* \*\*([^:*]+):\*\* (.+)/);
    if (changeMatch && currentEntry) {
      const scope = changeMatch[1];
      const rawDescription = changeMatch[2].replace(/\([^)]+\)$/, "").trim();

      // Clean description and extract hash
      const { cleanDescription, hash } =
        cleanDescriptionAndExtractHash(rawDescription);

      // Determine change type from description or scope
      let type = "chore";
      if (
        cleanDescription.toLowerCase().includes("add") ||
        cleanDescription.toLowerCase().includes("new")
      ) {
        type = "feat";
      } else if (
        cleanDescription.toLowerCase().includes("fix") ||
        cleanDescription.toLowerCase().includes("resolve")
      ) {
        type = "fix";
      } else if (
        scope === "docs" ||
        cleanDescription.toLowerCase().includes("document")
      ) {
        type = "docs";
      }

      currentEntry.changes.push({
        type,
        scope,
        description: cleanDescription,
        hash,
      });
    }

    // Match Lerna-style change entries like "- type: description" or "- type(scope): description"
    const lernaChangeMatch = line.match(/^- ([a-z]+)(?:\(([^)]+)\))?: (.+)/);
    if (lernaChangeMatch && currentEntry) {
      const type = lernaChangeMatch[1];
      const scope = lernaChangeMatch[2] || null;
      const rawDescription = lernaChangeMatch[3]
        .replace(/\([^)]+\)$/, "")
        .trim();

      // Clean description and extract hash
      const { cleanDescription, hash } =
        cleanDescriptionAndExtractHash(rawDescription);

      currentEntry.changes.push({
        type,
        scope,
        description: cleanDescription,
        hash,
      });
    }

    // Match simple bullet points
    const bulletMatch = line.match(/^\* (.+)/);
    if (bulletMatch && currentEntry && !changeMatch && !lernaChangeMatch) {
      const rawDescription = bulletMatch[1].replace(/\([^)]+\)$/, "").trim();

      // Clean description and extract hash
      const { cleanDescription, hash } =
        cleanDescriptionAndExtractHash(rawDescription);

      currentEntry.changes.push({
        type: "chore",
        scope: null,
        description: cleanDescription,
        hash,
      });
    }
  }

  if (currentEntry) {
    entries.push(currentEntry);
  }

  return entries;
}

// TODO: Unused function - remove if not needed
// function getGitTags(packageName) {
//   try {
//     // Get all tags that match this package name pattern
//     const tags = execSync(
//       `git tag --sort=-version:refname | grep -E "^${packageName.replace(
//         '@turbo-ui/',
//         ''
//       )}@|^v?[0-9]" || echo ""`,
//       { encoding: 'utf8', cwd: path.join(__dirname, '..') }
//     );

//     if (!tags.trim()) return [];

//     return tags.trim().split('\n').filter(Boolean);
//   } catch (error) {
//     console.warn(`Could not get git tags for ${packageName}:`, error.message);
//     return [];
//   }
// }

function getGitChanges(packagePath, packageName) {
  try {
    console.log(
      `  Getting git changes for ${packageName} from path: ${packagePath}`,
    );

    // Get all commits that affect this package (including merge commits)
    let gitLog = "";
    try {
      gitLog = execSync(
        `git log --oneline --pretty=format:"%h|%s|%ad|%at|%an|%ae|%D" --date=short --all -- ${packagePath}`,
        { encoding: "utf8", cwd: path.join(__dirname, "..") },
      );
      console.log(
        `  Found ${gitLog.trim().split("\n").filter(Boolean).length} commits for ${packageName}`,
      );
    } catch (error) {
      console.warn(
        `  Could not get git log for ${packageName} at path ${packagePath}:`,
        error.message,
      );
      return [];
    }

    if (!gitLog.trim()) return [];

    const commits = gitLog.trim().split("\n").filter(Boolean);
    const changes = [];

    for (const commit of commits) {
      const [
        hash,
        message,
        dateTime,
        timestamp,
        authorName,
        authorEmail,
        refs,
      ] = commit.split("|");

      // Parse conventional commit format
      const conventionalMatch = message.match(
        /^(feat|fix|docs|style|refactor|test|chore)(\([^)]+\))?: (.+)/,
      );

      // Also handle merge commits
      const mergeMatch = message.match(/^Merge pull request #(\d+)/);

      if (conventionalMatch || mergeMatch) {
        let type, scope, description, prNumber;

        if (conventionalMatch) {
          const [, conventionalType, scopeMatch, conventionalDescription] =
            conventionalMatch;
          type = conventionalType;
          scope = scopeMatch ? scopeMatch.slice(1, -1) : null;
          description = conventionalDescription;
        } else if (mergeMatch) {
          type = "chore";
          scope = "merge";
          description = message;
          prNumber = mergeMatch[1];
        }

        // Extract PR number from description if present (for conventional commits)
        if (!prNumber && description.includes("Merge pull request #")) {
          const prMatch = description.match(/Merge pull request #(\d+)/);
          if (prMatch) {
            prNumber = prMatch[1];
          }
        }

        // Format date and time with validation
        let commitDate;
        try {
          // Use timestamp for accurate time instead of short date format
          // timestamp is in seconds since epoch, convert to milliseconds
          commitDate = new Date(parseInt(timestamp) * 1000);

          if (isNaN(commitDate.getTime())) {
            throw new Error("Invalid timestamp");
          }
        } catch (error) {
          // Fallback to dateTime if timestamp parsing fails
          try {
            if (dateTime.match(/^\d{4}-\d{2}-\d{2}$/)) {
              commitDate = new Date(dateTime + "T00:00:00Z");
            } else {
              commitDate = new Date(dateTime);
            }
            if (isNaN(commitDate.getTime())) {
              throw new Error("Invalid date");
            }
          } catch (fallbackError) {
            continue; // Skip this commit
          }
        }

        // Convert to IST for formatting
        const istDate = new Date(
          commitDate.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
        );
        const formattedDate = istDate.toISOString().split("T")[0]; // YYYY-MM-DD
        const formattedTime = istDate.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }); // HH:MM in IST
        const formattedDateTime = `${formattedDate} ${formattedTime}`;

        // Check if this commit has any tags
        const commitTags = refs
          ? refs
              .split(", ")
              .filter((ref) => {
                if (!ref.startsWith("tag: ")) return false;
                const tag = ref.replace("tag: ", "");

                // Handle both old format (button@version) and new format (@cspl/button@version)
                const oldFormatPattern =
                  packageName.replace("@cspl/", "") + "@";
                const newFormatPattern = packageName + "@";

                return (
                  tag.includes(oldFormatPattern) ||
                  tag.includes(newFormatPattern) ||
                  tag.includes("v")
                );
              })
              .map((ref) => ref.replace("tag: ", ""))
          : [];

        // Clean description and extract hash
        const { cleanDescription, hash: extractedHash } =
          cleanDescriptionAndExtractHash(description);

        changes.push({
          type,
          scope,
          description: cleanDescription,
          hash: extractedHash || hash,
          date: formattedDate,
          time: formattedTime,
          dateTime: formattedDateTime,
          timestamp: parseInt(timestamp),
          tags: commitTags,
          prNumber,
          author: {
            name: authorName,
            email: authorEmail,
          },
        });
      }
    }

    // Also look for merge commits that have tags for this package
    let mergeCommitsWithTags = "";
    try {
      const mergeCommitsOutput = execSync(
        `git log --oneline --pretty=format:"%h|%s|%ad|%at|%an|%ae|%D" --date=short --all --merges`,
        { encoding: "utf8", cwd: path.join(__dirname, "..") },
      );

      if (mergeCommitsOutput.trim()) {
        const lines = mergeCommitsOutput.trim().split("\n");
        const filteredLines = lines.filter((line) => {
          const refs = line.split("|")[6] || "";
          const oldFormatPattern = packageName.replace("@cspl/", "") + "@";
          const newFormatPattern = packageName + "@";
          return (
            refs.includes(oldFormatPattern) || refs.includes(newFormatPattern)
          );
        });
        mergeCommitsWithTags = filteredLines.join("\n");
      }
    } catch (error) {
      console.warn(
        `Could not get merge commits for ${packageName}:`,
        error.message,
      );
    }

    if (mergeCommitsWithTags.trim()) {
      const mergeCommits = mergeCommitsWithTags
        .trim()
        .split("\n")
        .filter(Boolean);

      for (const commit of mergeCommits) {
        const [
          hash,
          message,
          dateTime,
          timestamp,
          authorName,
          authorEmail,
          refs,
        ] = commit.split("|");

        // Format date and time with validation
        let commitDate;
        try {
          // Use timestamp for accurate time instead of dateTime
          // timestamp is in seconds since epoch, convert to milliseconds
          commitDate = new Date(parseInt(timestamp) * 1000);

          if (isNaN(commitDate.getTime())) {
            throw new Error("Invalid timestamp");
          }
        } catch (error) {
          // Fallback to dateTime if timestamp parsing fails
          try {
            commitDate = new Date(dateTime);
            if (isNaN(commitDate.getTime())) {
              throw new Error("Invalid date");
            }
          } catch (fallbackError) {
            console.warn(`Invalid date for commit ${hash}: ${dateTime}`);
            continue; // Skip this commit
          }
        }

        // Convert to IST for formatting
        const istDate = new Date(
          commitDate.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
        );
        const formattedDate = istDate.toISOString().split("T")[0]; // YYYY-MM-DD
        const formattedTime = istDate.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }); // HH:MM in IST
        const formattedDateTime = `${formattedDate} ${formattedTime}`;

        // Extract tags for this package
        const commitTags = refs
          ? refs
              .split(", ")
              .filter((ref) => {
                if (!ref.startsWith("tag: ")) return false;
                const tag = ref.replace("tag: ", "");

                // Handle both old format (button@version) and new format (@cspl/button@version)
                const oldFormatPattern =
                  packageName.replace("@cspl/", "") + "@";
                const newFormatPattern = packageName + "@";

                return (
                  tag.includes(oldFormatPattern) ||
                  tag.includes(newFormatPattern)
                );
              })
              .map((ref) => ref.replace("tag: ", ""))
          : [];

        if (commitTags.length > 0) {
          changes.push({
            type: "chore",
            scope: "release",
            description: message,
            hash,
            date: formattedDate,
            time: formattedTime,
            dateTime: formattedDateTime,
            timestamp: parseInt(timestamp),
            tags: commitTags,
            author: {
              name: authorName,
              email: authorEmail,
            },
          });
        }
      }
    }

    return changes;
  } catch (error) {
    console.warn(
      `Could not get git changes for ${packageName}:`,
      error.message,
    );
    return [];
  }
}

function groupChangesByVersion(changes, packageName) {
  const versionGroups = [];
  let currentVersion = "Unreleased";
  let currentGroup = [];

  // Sort changes by timestamp (newest first)
  const sortedChanges = [...changes].sort((a, b) => b.timestamp - a.timestamp);

  for (const change of sortedChanges) {
    // If this commit has tags, it marks a new version
    if (change.tags && change.tags.length > 0) {
      // Save current group if it has changes and is not unreleased
      if (currentGroup.length > 0 && currentVersion !== "Unreleased") {
        versionGroups.push({
          version: currentVersion,
          date: currentGroup[0]?.date || new Date().toISOString().split("T")[0],
          changes: currentGroup,
        });
      }

      // Start new version group
      const tag = change.tags[0]; // Use the first tag

      // Handle both old format (button@version) and new format (@cspl/button@version)
      const oldFormatPattern = packageName.replace("@cspl/", "") + "@";
      const newFormatPattern = packageName + "@";

      if (tag.includes(newFormatPattern)) {
        currentVersion = tag.replace(newFormatPattern, "").replace(/^v/, "");
      } else if (tag.includes(oldFormatPattern)) {
        currentVersion = tag.replace(oldFormatPattern, "").replace(/^v/, "");
      } else {
        currentVersion = tag.replace(/^v/, "");
      }
      currentGroup = [change];
    } else {
      currentGroup.push(change);
    }
  }

  // Add the final group only if it's not unreleased
  if (currentGroup.length > 0 && currentVersion !== "Unreleased") {
    versionGroups.push({
      version: currentVersion,
      date: currentGroup[0]?.date || new Date().toISOString().split("T")[0],
      changes: currentGroup,
    });
  }

  return versionGroups;
}

function generateChangelogData() {
  const packages = getPackages();
  const changelogData = [];

  for (const pkg of packages) {
    console.log(`Processing ${pkg.name}...`);

    // Always generate from git history to get individual commit date/time information
    const gitChanges = getGitChanges(pkg.path, pkg.name);
    let changelog = [];

    if (gitChanges.length > 0) {
      // Group changes by version using tags
      changelog = groupChangesByVersion(gitChanges, pkg.name);
    } else {
      // Fallback to CHANGELOG.md if no git history
      const changelogPath = path.join(pkg.path, "CHANGELOG.md");
      changelog = parseChangelogFile(changelogPath);
    }

    changelogData.push({
      name: pkg.name,
      currentVersion: pkg.version,
      type: pkg.type,
      changelog: changelog.slice(0, 20), // Limit to 20 most recent entries
    });
  }

  return changelogData;
}

// Function to clean description and extract commit hash
const cleanDescriptionAndExtractHash = (description) => {
  if (!description) return { cleanDescription: "", hash: null };

  // Extract hash from markdown link format [hash](url)
  const hashMatch = description.match(/\[([a-f0-9]{7})\]\([^)]+\)/);
  if (hashMatch) {
    const hash = hashMatch[1];
    const cleanDesc = description
      .replace(/\[([a-f0-9]{7})\]\([^)]+\)/, "")
      .trim();
    // Remove empty parentheses
    const finalDesc = cleanDesc.replace(/\s*\(\s*\)\s*/, "").trim();
    return { cleanDescription: finalDesc, hash };
  }

  // Clean up %s placeholders (common in Lerna publish messages)
  let cleanDesc = description.replace(/%s/g, "");

  // Also clean up any remaining empty parentheses
  cleanDesc = cleanDesc.replace(/\s*\(\s*\)\s*/, "").trim();

  // Clean up extra whitespace
  cleanDesc = cleanDesc.replace(/\s+/g, " ").trim();

  return { cleanDescription: cleanDesc, hash: null };
};

function main() {
  try {
    console.log("🚀 Generating changelog data for Storybook...");

    const changelogData = generateChangelogData();

    // Write the data to a JSON file that Storybook can import
    const outputPath = path.join(__dirname, "../src/docs/changelog-data.json");
    fs.writeFileSync(outputPath, JSON.stringify(changelogData, null, 2));

    console.log(`✅ Generated changelog data: ${outputPath}`);
    console.log(`📦 Processed ${changelogData.length} packages`);

    // Also generate a JavaScript module for easier importing in Storybook
    const jsOutputPath = path.join(__dirname, "../src/docs/changelog-data.js");
    const jsContent = `// Auto-generated changelog data
// Run 'npm run generate-changelog' to update

export const changelogData = ${JSON.stringify(changelogData, null, 2)};

export default changelogData;
`;

    fs.writeFileSync(jsOutputPath, jsContent);
    console.log(`✅ Generated JavaScript module: ${jsOutputPath}`);
  } catch (error) {
    console.error("❌ Error generating changelog data:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { generateChangelogData, getPackages };
