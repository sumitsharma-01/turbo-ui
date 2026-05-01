import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "../..");

export const config = {
  storybookUrl: process.env.STORYBOOK_URL || "http://localhost:6006",
  concurrency: 4,

  // Paths
  rootDir,
  outputDir: path.join(__dirname, "output"),
  cacheDir: path.join(__dirname, "output/cache"),

  // Existing generated docs (prerequisite: npm run generate-docs)
  propsSource: path.join(rootDir, "docs/generated/components.json"),
  examplesSource: path.join(rootDir, "docs/generated/examples.json"),

  // Stories glob for filesystem fallback
  storiesGlob: "packages/components/**/*.stories.tsx",

  // Storybook theme to apply when rendering stories
  theme: "cars24",

  // AI enrichment
  enrichment: {
    model: "claude-sonnet-4-20250514" as const,
    maxConcurrent: 5,
    delayBetweenBatchesMs: 200,
  },

  // Search UI
  ui: {
    title: "Turbo UI Component Catalog",
    storybookBaseUrl: "https://turbo-ui.qac24svc.dev",
  },
};

export type Config = typeof config;
