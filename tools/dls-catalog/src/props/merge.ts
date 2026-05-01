import type {
  CrawlerResultsFile,
  ComponentsJson,
  ExamplesJson,
  CatalogComponent,
  CatalogStory,
  ExampleEntry,
  PropInfo,
} from "../types.ts";
import { componentNameFromTitle } from "../utils.ts";

/**
 * Merge crawler results with existing component props and examples
 * into a unified catalog grouped by component.
 */
export function mergeCatalog(
  crawlerResults: CrawlerResultsFile,
  componentsJson: ComponentsJson,
  examplesJson: ExamplesJson
): CatalogComponent[] {
  // Index props by normalized component name
  const propsMap = new Map<string, { name: string; props: Record<string, PropInfo>; path: string; description: string }>();
  for (const comp of componentsJson.components) {
    propsMap.set(comp.name.toLowerCase(), comp);
  }

  // Index examples by normalized component name
  const examplesMap = new Map<string, ExampleEntry[]>();
  for (const ex of examplesJson.examples) {
    examplesMap.set(ex.name.toLowerCase(), ex.examples);
  }

  // Group crawler results by component name
  const storiesByComponent = new Map<string, CatalogStory[]>();
  const componentTitles = new Map<string, string>(); // componentName -> first title seen

  for (const result of crawlerResults.results) {
    if (result.error) continue; // Skip failed crawls

    const componentName = componentNameFromTitle(result.storyTitle);
    const key = componentName.toLowerCase();

    if (!storiesByComponent.has(key)) {
      storiesByComponent.set(key, []);
      componentTitles.set(key, result.storyTitle);
    }

    storiesByComponent.get(key)!.push({
      storyId: result.storyId,
      storyName: result.storyName,
      domMetadata: result.domMetadata,
    });
  }

  // Build unified catalog
  const catalog: CatalogComponent[] = [];
  const allKeys = new Set([
    ...storiesByComponent.keys(),
    ...propsMap.keys(),
  ]);

  for (const key of allKeys) {
    const propsData = propsMap.get(key);
    const stories = storiesByComponent.get(key) || [];
    const examples = examplesMap.get(key) || [];

    // Derive display name
    const displayName = propsData?.name ||
      (componentTitles.has(key)
        ? componentNameFromTitle(componentTitles.get(key)!)
        : key);

    catalog.push({
      name: key,
      displayName,
      packagePath: propsData?.path || `packages/components/${key}/src/index.tsx`,
      props: propsData?.props || {},
      stories,
      examples,
      // AI-enriched fields set to undefined (filled by enrich step)
      description: propsData?.description || undefined,
    });
  }

  // Sort alphabetically by display name
  catalog.sort((a, b) => a.displayName.localeCompare(b.displayName));

  return catalog;
}
