import fs from "fs";
import path from "path";
import crypto from "crypto";
import { config } from "../../catalog.config.ts";
import { ensureDir } from "../utils.ts";
import type { EnrichmentResult } from "../types.ts";

const CACHE_DIR = config.cacheDir;

/**
 * Generate a cache key from component data.
 */
function cacheKey(componentName: string, propsJson: string, visibleTexts: string[]): string {
  const input = `${componentName}:${propsJson}:${visibleTexts.join(",")}`;
  return crypto.createHash("sha256").update(input).digest("hex");
}

/**
 * Check if enrichment result is cached.
 */
export function getCached(
  componentName: string,
  propsJson: string,
  visibleTexts: string[]
): EnrichmentResult | null {
  const key = cacheKey(componentName, propsJson, visibleTexts);
  const cachePath = path.join(CACHE_DIR, `${key}.json`);

  if (!fs.existsSync(cachePath)) return null;

  try {
    const content = fs.readFileSync(cachePath, "utf-8");
    return JSON.parse(content) as EnrichmentResult;
  } catch {
    return null;
  }
}

/**
 * Save enrichment result to cache.
 */
export function setCache(
  componentName: string,
  propsJson: string,
  visibleTexts: string[],
  result: EnrichmentResult
): void {
  ensureDir(CACHE_DIR);
  const key = cacheKey(componentName, propsJson, visibleTexts);
  const cachePath = path.join(CACHE_DIR, `${key}.json`);
  fs.writeFileSync(cachePath, JSON.stringify(result, null, 2), "utf-8");
}
