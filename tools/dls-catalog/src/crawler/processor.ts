import { chromium } from "playwright";
import type { Browser } from "playwright";
import { config } from "../../catalog.config.ts";
import { Semaphore, log } from "../utils.ts";
import { extractDomMetadata } from "./dom-extractor.ts";
import type { StoryEntry, CrawlerResult } from "../types.ts";

export async function launchBrowser(): Promise<Browser> {
  return chromium.launch({ headless: true });
}

export async function processStories(
  browser: Browser,
  stories: StoryEntry[]
): Promise<CrawlerResult[]> {
  const semaphore = new Semaphore(config.concurrency);
  const total = stories.length;

  const promises = stories.map(async (story, index) => {
    await semaphore.acquire();
    try {
      return await processStory(browser, story, index + 1, total);
    } finally {
      semaphore.release();
    }
  });

  return Promise.all(promises);
}

async function processStory(
  browser: Browser,
  story: StoryEntry,
  current: number,
  total: number
): Promise<CrawlerResult> {
  const page = await browser.newPage();
  const storyUrl = `${config.storybookUrl}/iframe.html?id=${story.id}&viewMode=story&globals=theme:${config.theme}`;

  try {
    log(`[${current}/${total}] ${story.id}`);

    await page.goto(storyUrl, {
      waitUntil: "load",
      timeout: 15_000,
    });

    // Fixed render delay — gives React time to paint after load
    await page.waitForTimeout(800);

    const domMetadata = await extractDomMetadata(page);

    return {
      storyId: story.id,
      storyTitle: story.title,
      storyName: story.name,
      componentName: story.componentName,
      domMetadata,
      timestamp: Date.now(),
    };
  } catch (err) {
    const error = (err as Error).message;
    log(`  FAILED: ${error}`);
    return {
      storyId: story.id,
      storyTitle: story.title,
      storyName: story.name,
      componentName: story.componentName,
      domMetadata: {
        rootTagName: "unknown",
        childCount: 0,
        dimensions: { width: 0, height: 0 },
        visibleText: [],
        interactiveElements: [],
        domTreeSummary: "",
        ariaLabels: [],
        dataTestIds: [],
      },
      error,
      timestamp: Date.now(),
    };
  } finally {
    await page.close();
  }
}
