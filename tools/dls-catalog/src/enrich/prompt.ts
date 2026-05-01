import type { CatalogComponent } from "../types.ts";

const SYSTEM_PROMPT = `You are a design system analyst. You analyze UI component metadata and generate rich, searchable catalog entries.

You will receive component information including its name, props, story variants, visible text, and DOM structure. Your job is to generate structured metadata that helps developers find and understand the right component for their needs.

Always respond with valid JSON matching the requested schema. Be concise but descriptive.`;

/**
 * Build the user prompt for a component enrichment request.
 */
export function buildEnrichmentPrompt(component: CatalogComponent): string {
  // Summarize props (name, type, required, enum values)
  const propsSummary = Object.entries(component.props)
    .slice(0, 30) // Limit to avoid huge prompts
    .map(([name, info]) => {
      let line = `- ${name}: ${info.type}${info.required ? " (required)" : ""}`;
      if (info.enum) line += ` [${info.enum.join(", ")}]`;
      if (info.description) line += ` — ${info.description}`;
      return line;
    })
    .join("\n");

  // Collect visible texts from all stories (deduped)
  const allTexts = new Set<string>();
  for (const story of component.stories) {
    for (const text of story.domMetadata.visibleText) {
      allTexts.add(text);
    }
  }
  const visibleTexts = Array.from(allTexts).slice(0, 20).join(", ");

  // Collect DOM summaries
  const domSummaries = component.stories
    .slice(0, 5)
    .map((s) => `${s.storyName}: ${s.domMetadata.domTreeSummary}`)
    .join("\n");

  // Story names (these represent the variants/states)
  const storyNames = component.stories.map((s) => s.storyName).join(", ");

  // Interactive elements summary
  const interactiveTypes = new Set<string>();
  for (const story of component.stories) {
    for (const el of story.domMetadata.interactiveElements) {
      interactiveTypes.add(el.tag + (el.type ? `[${el.type}]` : ""));
    }
  }

  return `Analyze this UI component and generate catalog metadata.

Component: ${component.displayName}
${propsSummary ? `\nProps:\n${propsSummary}` : "\nNo props documented."}
${storyNames ? `\nStory variants: ${storyNames}` : ""}
${visibleTexts ? `\nVisible text in renders: ${visibleTexts}` : ""}
${domSummaries ? `\nDOM structure samples:\n${domSummaries}` : ""}
${interactiveTypes.size > 0 ? `\nInteractive elements: ${Array.from(interactiveTypes).join(", ")}` : ""}

Respond with a JSON object (no markdown fences) containing:
{
  "description": "1-2 sentence description of what this component does and when to use it",
  "keywords": ["array", "of", "5-10", "searchable", "keywords"],
  "category": "one of: layout | navigation | data-display | data-input | feedback | overlay | media | commerce | utility",
  "sectionType": "one of: hero | card | list | form | modal | banner | table | chart | toolbar | sidebar | header | footer | other",
  "useCases": ["2-3 short use case descriptions"],
  "similarTo": ["1-3 names of well-known UI patterns this resembles, e.g. 'Material UI Chip', 'Ant Design Drawer'"]
}`;
}

export { SYSTEM_PROMPT };
