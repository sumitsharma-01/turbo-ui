import Anthropic from "@anthropic-ai/sdk";
import path from "path";
import { config } from "../../catalog.config.ts";
import { log, readJson, writeJson, Semaphore, sleep } from "../utils.ts";
import { getCached, setCache } from "./cache.ts";
import { buildEnrichmentPrompt, SYSTEM_PROMPT } from "./prompt.ts";
import type { CatalogComponent, EnrichmentResult } from "../types.ts";

async function main() {
  log("=== AI Enrichment ===");

  const inputPath = path.join(config.outputDir, "catalog-pre-enrichment.json");
  const catalog = readJson<CatalogComponent[]>(inputPath);
  log(`Loaded ${catalog.length} components`);

  // Group by component (catalog is already grouped, but filter those with data)
  const toEnrich = catalog.filter(
    (c) => c.stories.length > 0 || Object.keys(c.props).length > 0
  );
  log(`${toEnrich.length} components to enrich`);

  // Initialize Anthropic client
  const client = new Anthropic();

  const semaphore = new Semaphore(config.enrichment.maxConcurrent);
  let processed = 0;
  let cacheHits = 0;
  let apiCalls = 0;
  let failures = 0;

  const promises = toEnrich.map(async (component) => {
    await semaphore.acquire();
    try {
      const propsJson = JSON.stringify(component.props);
      const visibleTexts = component.stories.flatMap(
        (s) => s.domMetadata.visibleText
      );

      // Check cache
      const cached = getCached(component.name, propsJson, visibleTexts);
      if (cached) {
        Object.assign(component, cached);
        cacheHits++;
        processed++;
        return;
      }

      // Call Claude API
      const prompt = buildEnrichmentPrompt(component);

      try {
        const response = await client.messages.create({
          model: config.enrichment.model,
          max_tokens: 500,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: prompt }],
        });

        // Extract text content
        const textBlock = response.content.find((b) => b.type === "text");
        if (!textBlock || textBlock.type !== "text") {
          throw new Error("No text in response");
        }

        // Parse JSON (handle potential markdown fences)
        let jsonStr = textBlock.text.trim();
        if (jsonStr.startsWith("```")) {
          jsonStr = jsonStr.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
        }

        const enrichment = JSON.parse(jsonStr) as EnrichmentResult;

        // Validate required fields
        if (!enrichment.description || !enrichment.category) {
          throw new Error("Missing required fields in enrichment response");
        }

        // Apply to component
        Object.assign(component, enrichment);

        // Cache the result
        setCache(component.name, propsJson, visibleTexts, enrichment);
        apiCalls++;
      } catch (err) {
        log(`  FAILED ${component.displayName}: ${(err as Error).message}`);
        failures++;
      }

      processed++;
      if (processed % 10 === 0) {
        log(`Progress: ${processed}/${toEnrich.length} (${cacheHits} cached, ${apiCalls} API calls)`);
      }

      // Rate limit delay
      await sleep(config.enrichment.delayBetweenBatchesMs);
    } finally {
      semaphore.release();
    }
  });

  await Promise.all(promises);

  // Write final catalog
  const outputPath = path.join(config.outputDir, "catalog.json");
  writeJson(outputPath, catalog);

  log("=== Enrichment Complete ===");
  log(`Total:      ${toEnrich.length}`);
  log(`Cache hits: ${cacheHits}`);
  log(`API calls:  ${apiCalls}`);
  log(`Failures:   ${failures}`);
  log(`Output:     ${outputPath}`);
}

main().catch((err) => {
  console.error("Enrichment failed:", err);
  process.exit(1);
});
