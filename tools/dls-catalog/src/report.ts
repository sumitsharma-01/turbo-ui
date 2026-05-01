import path from "path";
import fs from "fs";
import { config } from "../catalog.config.ts";
import type { CrawlerResultsFile } from "./types.ts";

const resultsPath = path.join(config.outputDir, "crawler-results.json");

if (!fs.existsSync(resultsPath)) {
  console.error(`No crawler-results.json found at ${resultsPath}`);
  console.error("Run npm run catalog:crawl first.");
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(resultsPath, "utf-8")) as CrawlerResultsFile;
const { metadata, results } = data;

const failed = results.filter((r) => r.error);
const succeeded = results.filter((r) => !r.error);

// Group failures by component
const byComponent = new Map<string, typeof failed>();
for (const result of failed) {
  const existing = byComponent.get(result.componentName) ?? [];
  existing.push(result);
  byComponent.set(result.componentName, existing);
}

// Header
console.log(`\n${"=".repeat(70)}`);
console.log("  DLS Catalog — Crawl Report");
console.log(`${"=".repeat(70)}`);
console.log(`  Run at:    ${new Date(metadata.timestamp).toLocaleString()}`);
console.log(`  Total:     ${metadata.totalStories}`);
console.log(`  Succeeded: ${succeeded.length}`);
console.log(`  Failed:    ${failed.length}`);
console.log(`${"=".repeat(70)}\n`);

if (failed.length === 0) {
  console.log("✅ All stories captured successfully!\n");
  process.exit(0);
}

// Print failures grouped by component
console.log(`❌ ${failed.length} stories failed across ${byComponent.size} components:\n`);

for (const [componentName, stories] of [...byComponent.entries()].sort()) {
  console.log(`  📦 ${componentName} (${stories.length} failed)`);
  for (const story of stories) {
    // Truncate long errors for readability
    const err = (story.error ?? "unknown error").split("\n")[0].slice(0, 120);
    console.log(`     • ${story.storyName}`);
    console.log(`       ${err}`);
  }
  console.log();
}

// Quick-copy list of just the failed story IDs (useful for retrying)
console.log(`${"─".repeat(70)}`);
console.log("Failed story IDs:");
for (const story of failed) {
  console.log(`  ${story.storyId}`);
}
console.log();

process.exit(1);
