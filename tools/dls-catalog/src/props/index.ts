import fs from "fs";
import path from "path";
import { config } from "../../catalog.config.ts";
import { log, readJson, writeJson } from "../utils.ts";
import { mergeCatalog } from "./merge.ts";
import type { CrawlerResultsFile, ComponentsJson, ExamplesJson } from "../types.ts";

async function main() {
  log("=== Props Merger ===");

  // Check prerequisites
  const crawlerResultsPath = path.join(config.outputDir, "crawler-results.json");

  if (!fs.existsSync(config.propsSource)) {
    console.error(
      `\nERROR: ${config.propsSource} not found.\n` +
        `Run 'npm run generate-docs' first to generate component metadata.\n`
    );
    process.exit(1);
  }

  if (!fs.existsSync(crawlerResultsPath)) {
    console.error(
      `\nERROR: ${crawlerResultsPath} not found.\n` +
        `Run the crawler first: npm run --prefix tools/dls-catalog crawl\n`
    );
    process.exit(1);
  }

  // Read all input files
  log("Reading component props...");
  const componentsJson = readJson<ComponentsJson>(config.propsSource);
  log(`  ${componentsJson.components.length} components with props`);

  log("Reading examples...");
  let examplesJson: ExamplesJson = { examples: [] };
  if (fs.existsSync(config.examplesSource)) {
    examplesJson = readJson<ExamplesJson>(config.examplesSource);
    log(`  ${examplesJson.examples.length} components with examples`);
  }

  log("Reading crawler results...");
  const crawlerResults = readJson<CrawlerResultsFile>(crawlerResultsPath);
  log(`  ${crawlerResults.results.length} story results`);

  // Merge everything
  log("Merging catalog...");
  const catalog = mergeCatalog(crawlerResults, componentsJson, examplesJson);

  // Write output
  const outputPath = path.join(config.outputDir, "catalog-pre-enrichment.json");
  writeJson(outputPath, catalog);

  // Summary
  const withStories = catalog.filter((c) => c.stories.length > 0).length;
  const withProps = catalog.filter((c) => Object.keys(c.props).length > 0).length;
  const totalStories = catalog.reduce((sum, c) => sum + c.stories.length, 0);

  log("=== Merge Complete ===");
  log(`Components:        ${catalog.length}`);
  log(`With stories:      ${withStories}`);
  log(`With props:        ${withProps}`);
  log(`Total stories:     ${totalStories}`);
  log(`Output:            ${outputPath}`);
}

main().catch((err) => {
  console.error("Merge failed:", err);
  process.exit(1);
});
