# DLS Catalog - Visual Component Crawler & Search UI

Crawls every Storybook story, captures screenshots, extracts metadata, enriches with AI-generated descriptions, and serves a searchable visual catalog.

## Prerequisites

- Node 20+
- Storybook running locally (`npm run dev-storybook` from repo root)
- `ANTHROPIC_API_KEY` env var set (for AI enrichment step)

## Quick Start

```bash
# 1. Start Storybook in another terminal
npm run dev-storybook

# 2. Run the full pipeline
npm run catalog:generate

# 3. Launch the search UI
npm run catalog:dev
```

## Pipeline Steps

Each step can be run independently:

| Script                     | What it does                                         |
| -------------------------- | ---------------------------------------------------- |
| `npm run generate-docs`    | Extracts component props + examples (prerequisite)   |
| `npm run catalog:crawl`    | Screenshots every story + extracts DOM metadata      |
| `npm run catalog:merge`    | Merges props, examples, and crawler data             |
| `npm run catalog:enrich`   | AI-generates descriptions, keywords, categories      |
| `npm run catalog:dev`      | Launches the search UI dev server (port 3456)        |
| `npm run catalog:build-ui` | Builds static search UI to `tools/dls-catalog/dist/` |
| `npm run catalog:generate` | Runs the full pipeline (except UI build)             |

## Configuration

Edit `tools/dls-catalog/catalog.config.ts`:

- `storybookUrl` - Storybook URL (default: `http://localhost:6006`)
- `concurrency` - Parallel browser pages (default: 4)
- `screenshotTimeout` - Per-story timeout (default: 15s)
- `theme` - Storybook theme for screenshots (default: `cars24`)
- `enrichment.model` - Claude model for AI enrichment

## Output Files

All generated in `tools/dls-catalog/output/` (gitignored):

- `screenshots/` - PNG screenshot per story
- `crawler-results.json` - Raw crawler output
- `catalog-pre-enrichment.json` - Merged catalog before AI
- `catalog.json` - Final enriched catalog
- `cache/` - AI enrichment cache (speeds up re-runs)

## Environment Variables

```bash
ANTHROPIC_API_KEY=sk-ant-...   # Required for AI enrichment
STORYBOOK_URL=http://localhost:6006  # Override Storybook URL
```

Copy `.env.example` to `.env` and fill in your values.

## Architecture

```
tools/dls-catalog/
  src/
    crawler/         # Playwright-based screenshot + DOM extraction
    props/           # Merges existing components.json with crawler data
    enrich/          # Claude API enrichment with caching
    ui/              # React + Fuse.js search interface
```

The crawler reuses the existing `docs/generated/components.json` (from `npm run generate-docs`) for prop data, avoiding duplication of the react-docgen-typescript setup.
