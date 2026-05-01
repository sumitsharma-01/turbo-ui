import path from "path";
import { config } from "../../catalog.config.ts";
import { log, writeJson } from "../utils.ts";
import { discoverStories } from "./story-discovery.ts";
import { launchBrowser, processStories } from "./processor.ts";
import type { CrawlerResultsFile } from "../types.ts";

async function main() {
  log("=== DLS Catalog Crawler ===");
  const startTime = Date.now();

  // Health check: verify Storybook is running
  try {
    const resp = await fetch(config.storybookUrl, {
      signal: AbortSignal.timeout(5000),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    log(`Storybook is running at ${config.storybookUrl}`);
  } catch {
    console.error(
      `\nERROR: Storybook is not running at ${config.storybookUrl}\n` +
        `Start it with: npm run dev-storybook\n`
    );
    process.exit(1);
  }

  // Discover stories
  const stories = await discoverStories();
  if (stories.length === 0) {
    console.error("No stories found. Check your Storybook configuration.");
    process.exit(1);
  }

  // Launch browser and process all stories (DOM metadata extraction)
  log(`Processing ${stories.length} stories with concurrency ${config.concurrency}...`);
  const browser = await launchBrowser();

  try {
    const results = await processStories(browser, stories);

    const succeeded = results.filter((r) => !r.error).length;
    const failed = results.filter((r) => r.error).length;
    const durationMs = Date.now() - startTime;

    // Write results
    const output: CrawlerResultsFile = {
      metadata: {
        storybookUrl: config.storybookUrl,
        theme: config.theme,
        timestamp: Date.now(),
        totalStories: stories.length,
        succeeded,
        failed,
        durationMs,
      },
      results,
    };

    const outputPath = path.join(config.outputDir, "crawler-results.json");
    writeJson(outputPath, output);

    // Summary
    log("=== Crawler Complete ===");
    log(`Total:     ${stories.length}`);
    log(`Succeeded: ${succeeded}`);
    log(`Failed:    ${failed}`);
    log(`Duration:  ${(durationMs / 1000).toFixed(1)}s`);
    log(`Output:    ${outputPath}`);

    if (failed > 0) {
      log("\nFailed stories:");
      results
        .filter((r) => r.error)
        .forEach((r) => log(`  - ${r.storyId}: ${r.error}`));
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Crawler failed:", err);
  process.exit(1);
});
