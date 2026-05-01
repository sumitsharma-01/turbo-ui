/** Story discovered from Storybook API or filesystem */
export interface StoryEntry {
  id: string;
  title: string;
  name: string;
  componentName: string;
  importPath?: string;
}

/** Interactive element found in the rendered DOM */
export interface InteractiveElement {
  tag: string;
  type?: string;
  text?: string;
  ariaLabel?: string;
}

/** DOM metadata extracted from a rendered story */
export interface DomMetadata {
  rootTagName: string;
  childCount: number;
  dimensions: { width: number; height: number };
  visibleText: string[];
  interactiveElements: InteractiveElement[];
  domTreeSummary: string;
  ariaLabels: string[];
  dataTestIds: string[];
}

/** Crawler result for a single story */
export interface CrawlerResult {
  storyId: string;
  storyTitle: string;
  storyName: string;
  componentName: string;
  domMetadata: DomMetadata;
  error?: string;
  timestamp: number;
}

/** Prop info from react-docgen-typescript (matches existing components.json shape) */
export interface PropInfo {
  type: string;
  default?: string;
  required: boolean;
  description: string;
  enum?: string[];
}

/** Story entry in the merged catalog */
export interface CatalogStory {
  storyId: string;
  storyName: string;
  domMetadata: DomMetadata;
}

/** Example from existing examples.json */
export interface ExampleEntry {
  name: string;
  content: string;
  importPaths: string[];
}

/** Full catalog entry for a component */
export interface CatalogComponent {
  name: string;
  displayName: string;
  packagePath: string;
  props: Record<string, PropInfo>;
  stories: CatalogStory[];
  examples: ExampleEntry[];

  // AI-enriched fields (null until enrichment runs)
  description?: string;
  keywords?: string[];
  category?: string;
  sectionType?: string;
  useCases?: string[];
  similarTo?: string[];
}

/** AI enrichment output */
export interface EnrichmentResult {
  description: string;
  keywords: string[];
  category: string;
  sectionType: string;
  useCases: string[];
  similarTo: string[];
}

/** Storybook index.json shape (SB7+) */
export interface StorybookIndex {
  v: number;
  entries: Record<
    string,
    {
      id: string;
      title: string;
      name: string;
      importPath: string;
      type: "story" | "docs";
    }
  >;
}

/** Shape of existing components.json */
export interface ComponentsJson {
  components: Array<{
    name: string;
    description: string;
    props: Record<string, PropInfo>;
    path: string;
  }>;
}

/** Shape of existing examples.json */
export interface ExamplesJson {
  examples: Array<{
    name: string;
    snippet: string | null;
    examples: ExampleEntry[];
  }>;
}

/** Crawler results file shape */
export interface CrawlerResultsFile {
  metadata: {
    storybookUrl: string;
    theme: string;
    timestamp: number;
    totalStories: number;
    succeeded: number;
    failed: number;
    durationMs: number;
  };
  results: CrawlerResult[];
}
