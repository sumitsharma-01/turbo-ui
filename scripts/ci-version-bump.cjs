#!/usr/bin/env node
const { execSync } = require("child_process");

function run(cmd) {
  console.log(`$ ${cmd}`);
  execSync(cmd, {
    stdio: "inherit",
    env: { ...process.env, HUSKY: "0" },
  });
}

function runSync(cmd) {
  console.log(`$ ${cmd}`);
  return execSync(cmd, {
    encoding: "utf8",
    stdio: ["pipe", "pipe", "inherit"],
    env: { ...process.env, HUSKY: "0" },
  }).trim();
}

function getBranchNameFromEnv() {
  const refName = process.env.GITHUB_REF_NAME;
  if (refName && !refName.startsWith("pull/")) return refName;

  const headRef = process.env.GITHUB_HEAD_REF;
  if (headRef) return headRef;

  const ref = process.env.GITHUB_REF;
  if (ref && ref.startsWith("refs/heads/"))
    return ref.replace("refs/heads/", "");

  return "";
}

function runVersionBump(useConventional, isBeta) {
  console.log("🏷️  Running version bump…");
  let cmd;
  if (isBeta) {
    cmd =
      "lerna version prerelease --preid beta --conventional-commits --yes --no-push --ignore-scripts";
    console.log("⌛ Beta prerelease bump…");
  } else if (useConventional) {
    cmd =
      "lerna version --conventional-commits --yes --no-push --ignore-scripts";
    console.log("⌛ Conventional bump…");
  } else {
    cmd = "lerna version patch --yes --no-push --ignore-scripts";
    console.log("⌛ Patch bump…");
  }
  run(cmd);
}

function main() {
  console.log("🔍 Debugging version bumping…");
  const isCI =
    process.env.CI === "true" || process.env.GITHUB_ACTIONS === "true";

  // 1. fetch tags & branch
  run("git fetch --tags --all");
  const envBranch = getBranchNameFromEnv();
  const gitBranch = runSync("git branch --show-current");
  const branch = envBranch || gitBranch;
  console.log(
    `Current branch: ${branch || "(unknown)"} (env: ${envBranch || "-"}, git: ${
      gitBranch || "-"
    })`,
  );

  // 2. detect beta branch
  const isBeta = branch === "beta";
  if (isBeta) {
    console.log("🧪 Beta branch detected — will create prerelease versions");
  }

  // 3. format everything first
  console.log("📝 Formatting code before bump");
  run("npm run format");

  // 3b. commit any formatting changes so lerna sees a clean working tree
  const formatStatus = runSync("git status --porcelain");
  if (formatStatus.trim()) {
    console.log("📝 Committing format changes before version bump...");
    run("git add -A");
    run('git commit -m "chore: format code before version bump"');
  }

  // 4. pick the most recent <name>@<semver> tag
  const mostRecentTag =
    runSync(`git tag --list "*@*" --sort=-version:refname | head -1`) ||
    "HEAD~1000";
  console.log(`🔍 Using most recent tag: ${mostRecentTag}`);

  // 5. see if any feat/fix/BREAKING commits exist since then
  //    Note: use multiple --grep flags (OR semantics) to avoid relying on ERE '|' support
  const conventionalLog = runSync(
    `git log --oneline ${mostRecentTag}..HEAD --grep="^feat" --grep="^fix" --grep="^BREAKING"`,
  );
  const hasConventional = !!conventionalLog;
  console.log(`📊 Conventional commits? ${hasConventional}`);

  // 6. bump versions (commit + tag)
  runVersionBump(hasConventional, isBeta);

  // 7. log all tags pointing at HEAD that look like <name>@x.y.z or <name>@x.y.z-beta.N
  console.log("🔖 Retrieving tags pointing at the new commit…");
  const tagOutput = runSync("git tag --points-at HEAD");
  const createdTags = tagOutput
    .split("\n")
    .filter((t) => /^[^/]+@\d+\.\d+\.\d+(-beta\.\d+)?$/.test(t));

  if (createdTags.length) {
    console.log("🏷️ Created tags:");
    createdTags.forEach((t) => console.log(`  - ${t}`));
  } else {
    console.log("⚠️ No semver tags found on HEAD");
  }

  // 8. push commit & tags
  console.log("📤 Pushing commit and tags…");
  if (isCI) {
    if (!branch || branch === "HEAD") {
      throw new Error(
        "Unable to determine branch name in CI; refusing to push ambiguous ref. Ensure GITHUB_REF_NAME is available.",
      );
    }
    run(`git push origin HEAD:refs/heads/${branch}`);
  } else {
    run(`git push origin ${branch}`);
  }
  run("git push origin --tags");

  console.log("✅ CI version bumping complete!");
}

if (require.main === module) {
  main();
}
