import path from "path";
import fs from "fs";
import { config } from "../../catalog.config.ts";
import { log, readJson, writeJson } from "../utils.ts";
import { launchBrowser, processStories } from "./processor.ts";
import type { CrawlerResultsFile, StoryEntry } from "../types.ts";

async function main() {
  const resultsPath = path.join(config.outputDir, "crawler-results.json");

  if (!fs.existsSync(resultsPath)) {
    console.error(`No crawler-results.json found. Run npm run catalog:crawl first.`);
    process.exit(1);
  }

  const data = readJson<CrawlerResultsFile>(resultsPath);
  const failed = data.results.filter((r) => r.error);

  if (failed.length === 0) {
    log("No failed stories to retry. All stories succeeded!");
    process.exit(0);
  }

  log(`=== Retrying ${failed.length} failed stories ===`);

  // Reconstruct StoryEntry objects from the failed crawler results
  const storiesToRetry: StoryEntry[] = failed.map((r) => ({
    id: r.storyId,
    title: r.storyTitle,
    name: r.storyName,
    componentName: r.componentName,
  }));

  // Health check
  try {
    const resp = await fetch(config.storybookUrl, { signal: AbortSignal.timeout(5000) });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  } catch {
    console.error(`Storybook is not running at ${config.storybookUrl}. Start it first.`);
    process.exit(1);
  }

  const browser = await launchBrowser();
  const retryResults = await processStories(browser, storiesToRetry);
  await browser.close();

  // Patch results: replace old failed entries with new results
  const resultsMap = new Map(data.results.map((r) => [r.storyId, r]));
  for (const result of retryResults) {
    resultsMap.set(result.storyId, result);
  }

  const patchedResults = Array.from(resultsMap.values());
  const nowFailed = patchedResults.filter((r) => r.error).length;
  const nowSucceeded = patchedResults.filter((r) => !r.error).length;

  // Update metadata counts
  const updated: CrawlerResultsFile = {
    metadata: {
      ...data.metadata,
      succeeded: nowSucceeded,
      failed: nowFailed,
      timestamp: Date.now(),
    },
    results: patchedResults,
  };

  writeJson(resultsPath, updated);

  // Summary
  const fixed = failed.length - nowFailed;
  log("=== Retry Complete ===");
  log(`Retried:   ${failed.length}`);
  log(`Fixed:     ${fixed}`);
  log(`Still failing: ${nowFailed}`);

  if (nowFailed > 0) {
    log("\nStill failing:");
    patchedResults
      .filter((r) => r.error)
      .forEach((r) => log(`  - ${r.storyId}: ${r.error?.split("\n")[0]}`));
  }
}

main().catch((err) => {
  console.error("Retry failed:", err);
  process.exit(1);
});
