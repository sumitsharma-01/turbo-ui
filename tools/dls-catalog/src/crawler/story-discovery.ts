import fs from "fs";
import path from "path";
import { glob } from "glob";
import * as babel from "@babel/parser";
import _traverse from "@babel/traverse";
import { config } from "../../catalog.config.ts";
import { log } from "../utils.ts";
import type { StoryEntry, StorybookIndex } from "../types.ts";

// Handle ESM default import for @babel/traverse
const traverse =
  typeof _traverse === "function"
    ? _traverse
    : (_traverse as { default: typeof _traverse }).default;

/**
 * Discover all stories — tries Storybook API first, falls back to filesystem parsing.
 */
export async function discoverStories(): Promise<StoryEntry[]> {
  log("Discovering stories...");

  const stories = await discoverFromApi();
  if (stories.length > 0) {
    log(`Found ${stories.length} stories from Storybook API`);
    return stories;
  }

  log("API not available, falling back to filesystem parsing...");
  const fsStories = await discoverFromFilesystem();
  log(`Found ${fsStories.length} stories from filesystem`);
  return fsStories;
}

/**
 * Primary: Fetch story index from Storybook's /index.json endpoint (SB7+)
 */
async function discoverFromApi(): Promise<StoryEntry[]> {
  const urls = [
    `${config.storybookUrl}/index.json`,
    `${config.storybookUrl}/stories.json`,
  ];

  for (const url of urls) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
      if (!response.ok) continue;

      const data = (await response.json()) as StorybookIndex;
      if (!data.entries) continue;

      const stories: StoryEntry[] = [];
      for (const entry of Object.values(data.entries)) {
        if (entry.type === "docs") continue; // Skip docs entries

        const titleParts = entry.title.split("/");
        const componentName = titleParts[titleParts.length - 1];

        stories.push({
          id: entry.id,
          title: entry.title,
          name: entry.name,
          componentName,
          importPath: entry.importPath,
        });
      }
      return stories;
    } catch {
      // Try next URL
    }
  }

  return [];
}

/**
 * Fallback: Parse .stories.tsx files from filesystem using Babel AST
 */
async function discoverFromFilesystem(): Promise<StoryEntry[]> {
  const pattern = path.join(config.rootDir, config.storiesGlob);
  const files = await glob(pattern);
  const stories: StoryEntry[] = [];

  for (const file of files) {
    try {
      const content = fs.readFileSync(file, "utf-8");
      const parsed = parseStoryFile(content, file);
      stories.push(...parsed);
    } catch (err) {
      log(`Warning: Could not parse ${path.basename(file)}: ${(err as Error).message}`);
    }
  }

  return stories;
}

/**
 * Parse a single story file to extract meta.title and named exports
 */
function parseStoryFile(content: string, filePath: string): StoryEntry[] {
  const ast = babel.parse(content, {
    sourceType: "module",
    plugins: ["typescript", "jsx"],
  });

  let metaTitle: string | undefined;
  const storyNames: string[] = [];

  traverse(ast, {
    // Find meta title from: const meta = { title: "..." }
    // or: export default { title: "..." }
    ObjectExpression(nodePath) {
      const props = nodePath.node.properties;
      for (const prop of props) {
        if (
          prop.type === "ObjectProperty" &&
          prop.key.type === "Identifier" &&
          prop.key.name === "title" &&
          prop.value.type === "StringLiteral"
        ) {
          metaTitle = prop.value.value;
          break;
        }
      }
    },

    // Find named exports (story definitions)
    ExportNamedDeclaration(nodePath) {
      const declaration = nodePath.node.declaration;
      if (!declaration || declaration.type !== "VariableDeclaration") return;

      for (const declarator of declaration.declarations) {
        if (
          declarator.id.type === "Identifier" &&
          declarator.id.name !== "default" &&
          declarator.id.name !== "meta"
        ) {
          storyNames.push(declarator.id.name);
        }
      }
    },
  });

  // If no title found, derive from file path
  if (!metaTitle) {
    const relativePath = path.relative(
      path.join(config.rootDir, "packages/components"),
      filePath
    );
    const componentDir = relativePath.split(path.sep)[0];
    const pascalCase = componentDir
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("");
    metaTitle = `Components/${pascalCase}`;
  }

  const titleParts = metaTitle.split("/");
  const componentName = titleParts[titleParts.length - 1];

  return storyNames.map((name) => {
    // Convert story name to Storybook ID format
    const titleSlug = metaTitle!
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/\//g, "-");
    const nameSlug = name
      .replace(/([A-Z])/g, "-$1")
      .toLowerCase()
      .replace(/^-/, "")
      .replace(/\s+/g, "-");
    const id = `${titleSlug}--${nameSlug}`;

    return {
      id,
      title: metaTitle!,
      name,
      componentName,
      importPath: filePath,
    };
  });
}
