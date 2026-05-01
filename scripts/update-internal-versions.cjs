#!/usr/bin/env node
/*
  Update internal @cspl/* dependency versions across the monorepo to the latest
  versions defined in each package's own package.json.
*/
const fs = require("fs");
const path = require("path");

function readJSON(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    return JSON.parse(content);
  } catch (error) {
    console.error(
      `[update-internal-versions] Failed to read ${filePath}:`,
      error.message,
    );
    return null;
  }
}

function writeJSON(filePath, data) {
  const content = JSON.stringify(data, null, 2) + "\n";
  fs.writeFileSync(filePath, content, "utf8");
}

function findPackages(rootDir) {
  const result = [];
  const componentsDir = path.join(rootDir, "packages", "components");
  const themeDir = path.join(rootDir, "packages", "theme");

  function scan(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir)) {
      const pkgDir = path.join(dir, entry);
      if (!fs.statSync(pkgDir).isDirectory()) continue;
      const pkgJson = path.join(pkgDir, "package.json");
      if (fs.existsSync(pkgJson)) {
        result.push(pkgJson);
      }
    }
  }

  scan(componentsDir);
  scan(themeDir);
  return result;
}

function main() {
  const repoRoot = process.cwd();
  const packageFiles = findPackages(repoRoot);

  // Map package name -> version (from its own package.json)
  const internalVersionMap = new Map();
  for (const pkgPath of packageFiles) {
    const pkg = readJSON(pkgPath);
    if (pkg && pkg.name && pkg.version) {
      internalVersionMap.set(pkg.name, pkg.version);
    }
  }

  let updatedCount = 0;
  const updatedFiles = [];

  for (const pkgPath of packageFiles) {
    const pkg = readJSON(pkgPath);
    if (!pkg) continue;

    let changed = false;
    for (const field of [
      "dependencies",
      "peerDependencies",
      "devDependencies",
    ]) {
      const deps = pkg[field];
      if (!deps) continue;
      for (const depName of Object.keys(deps)) {
        if (!depName.startsWith("@cspl/")) continue;
        const latest = internalVersionMap.get(depName);
        if (!latest) continue; // external or missing in repo
        const desired = `^${latest}`;
        const current = deps[depName];
        if (current !== desired) {
          deps[depName] = desired;
          changed = true;
        }
      }
    }

    if (changed) {
      writeJSON(pkgPath, pkg);
      updatedCount += 1;
      updatedFiles.push(path.relative(repoRoot, pkgPath));
    }
  }

  console.log(
    `[update-internal-versions] Updated ${updatedCount} package.json file(s).`,
  );
  if (updatedFiles.length) {
    console.log(updatedFiles.map((f) => ` - ${f}`).join("\n"));
  }
}

main();
