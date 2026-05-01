import fs from "fs-extra";
import { glob } from "glob";
import path from "path";
import { fileURLToPath } from "url";
import * as docgen from "react-docgen-typescript";
import * as babel from "@babel/parser";
import traverse from "@babel/traverse";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SRC_DIR = "packages/components";
const OUT_DIR = "docs/generated";
const COMPONENTS_FILE = "components.json";
const EXAMPLES_FILE = "examples.json";
const TOKENS_FILE = "tokens.json";
const ICONS_FILE = "icons.json";

fs.ensureDirSync(OUT_DIR);

const files = await glob(`${SRC_DIR}/*/src/index.tsx`);

console.log(`Found ${files.length} component files`);

/**
 * Extract enum values from a prop type
 */
function extractEnumValues(propType) {
  if (!propType || !propType.name) return null;

  // Check if it's a union type (e.g., "neutral" | "information" | "feature")
  if (propType.name === "enum" && propType.value) {
    return propType.value.map((v) => v.value.replace(/['"]/g, ""));
  }

  // Check for union types in the raw string
  if (propType.raw && propType.raw.includes("|")) {
    const matches = propType.raw.match(/"([^"]+)"|'([^']+)'/g);
    if (matches) {
      return matches.map((m) => m.replace(/['"]/g, ""));
    }
  }

  return null;
}

/**
 * Parse Storybook stories to extract examples
 */
function parseStoriesFile(storiesPath, componentName) {
  if (!fs.existsSync(storiesPath)) {
    return [];
  }

  const content = fs.readFileSync(storiesPath, "utf8");
  const examples = [];

  try {
    const ast = babel.parse(content, {
      sourceType: "module",
      plugins: ["typescript", "jsx"],
    });

    // Find all exported story objects
    traverse.default(ast, {
      ExportNamedDeclaration(path) {
        const declaration = path.node.declaration;

        if (!declaration) return;

        // Handle: export const StoryName: Story = { ... }
        if (declaration.type === "VariableDeclaration") {
          declaration.declarations.forEach((declarator) => {
            if (
              declarator.id.name !== "default" &&
              declarator.id.name !== "meta" &&
              declarator.init
            ) {
              const storyName = declarator.id.name;
              const example = extractExampleFromStory(
                storyName,
                declarator.init,
                content,
                componentName,
              );
              if (example) {
                examples.push(example);
              }
            }
          });
        }
      },
    });
  } catch (error) {
    console.log(`  Warning: Could not parse stories file: ${error.message}`);
  }

  return examples;
}

/**
 * Extract example content from a story node
 */
function extractExampleFromStory(
  storyName,
  storyNode,
  fullContent,
  componentName,
) {
  try {
    // Convert story name to kebab-case for example name
    const exampleName = storyName
      .replace(/([A-Z])/g, "-$1")
      .toLowerCase()
      .replace(/^-/, "");

    let exampleContent = "";
    let importPaths = [
      `import { ${componentName} } from "@cars24/turbo-ui/components"`,
    ];

    // Try to extract the render function or args
    if (storyNode.type === "ObjectExpression") {
      const renderProp = storyNode.properties.find(
        (p) => p.key && p.key.name === "render",
      );
      const argsProp = storyNode.properties.find(
        (p) => p.key && p.key.name === "args",
      );

      if (renderProp && renderProp.value) {
        // Extract render function body
        const renderFunc = renderProp.value;
        if (
          renderFunc.type === "ArrowFunctionExpression" ||
          renderFunc.type === "FunctionExpression"
        ) {
          const start = renderFunc.body.start;
          const end = renderFunc.body.end;
          let body = fullContent.slice(start, end);

          // If it's a block statement, remove the outer braces and return statement
          if (renderFunc.body.type === "BlockStatement") {
            body = body.replace(/^\s*\{\s*/, "").replace(/\s*\}\s*$/, "");
            body = body.replace(/^\s*return\s+/, "").replace(/;\s*$/, "");
          }

          exampleContent = `export const ${storyName} = () => {\n  return (\n${body
            .split("\n")
            .map((line) => "    " + line)
            .join("\n")}\n  )\n}`;
        }
      } else if (argsProp && argsProp.value) {
        // Generate example from args
        const args = extractArgsFromNode(argsProp.value, fullContent);
        exampleContent = generateExampleFromArgs(
          storyName,
          componentName,
          args,
        );
      }
    }

    if (!exampleContent) return null;

    // Extract additional imports (look for other components used)
    const componentMatches = exampleContent.match(/<([A-Z][a-zA-Z0-9]*)/g);
    if (componentMatches) {
      const usedComponents = new Set(
        componentMatches
          .map((m) => m.slice(1))
          .filter((c) => c !== componentName),
      );
      usedComponents.forEach((comp) => {
        if (!importPaths.some((ip) => ip.includes(comp))) {
          importPaths.push(
            `import { ${comp} } from "@cars24/turbo-ui/components"`,
          );
        }
      });
    }

    return {
      name: exampleName,
      content: exampleContent,
      hasSnippet: false,
      importPaths: importPaths,
      importPath: importPaths[0],
    };
  } catch (error) {
    return null;
  }
}

/**
 * Extract args from an ObjectExpression node
 */
function extractArgsFromNode(node, fullContent) {
  if (node.type !== "ObjectExpression") return {};

  const args = {};
  node.properties.forEach((prop) => {
    if (prop.key && prop.value) {
      const key = prop.key.name || prop.key.value;
      const valueStr = fullContent.slice(prop.value.start, prop.value.end);
      args[key] = valueStr;
    }
  });
  return args;
}

/**
 * Generate example code from args
 */
function generateExampleFromArgs(storyName, componentName, args) {
  const propsStr = Object.entries(args)
    .map(([key, value]) => {
      // Handle JSX elements
      if (value.startsWith("<")) {
        return `${key}={${value}}`;
      }
      // Handle strings
      if (value.startsWith('"') || value.startsWith("'")) {
        return `${key}=${value}`;
      }
      // Handle other values (numbers, booleans, objects)
      return `${key}={${value}}`;
    })
    .join("\n      ");

  return `export const ${storyName} = () => {\n  return (\n    <${componentName}\n      ${propsStr}\n    />\n  )\n}`;
}

/**
 * Generate icons.json from icons.ts file
 */
async function generateIconsJson() {
  try {
    // Read the icons.ts file
    const iconsFile = path.join(__dirname, "../packages/theme/src/icons.ts");
    const iconsContent = fs.readFileSync(iconsFile, "utf8");

    // Extract icon names from the IconName type
    const iconNames = [];
    const typeMatch = iconsContent.match(/export type IconName =\s*([^;]+);/s);
    if (typeMatch) {
      const typeContent = typeMatch[1];
      const matches = typeContent.matchAll(/"([^"]+)"/g);
      for (const match of matches) {
        iconNames.push(match[1]);
      }
    }

    // Define icon sizes
    const iconSizes = [
      { name: "xs", class: "icon-xs", size: "12px" },
      { name: "sm", class: "icon-sm", size: "14px" },
      { name: "base", class: "icon-base", size: "16px", default: true },
      { name: "lg", class: "icon-lg", size: "18px" },
      { name: "xl", class: "icon-xl", size: "20px" },
      { name: "2xl", class: "icon-2xl", size: "24px" },
      { name: "3xl", class: "icon-3xl", size: "30px" },
      { name: "4xl", class: "icon-4xl", size: "36px" },
      { name: "5xl", class: "icon-5xl", size: "48px" },
      { name: "6xl", class: "icon-6xl", size: "60px" },
    ];

    // Create icons data structure
    const icons = {
      description:
        "IcoMoon Icon System - Complete icon library with CSS classes",
      totalIcons: iconNames.length,
      usage: {
        basic: '<i className="car-outline"></i>',
        withSize: '<i className="car-outline icon-2xl"></i>',
        withColor:
          '<i className="car-outline icon-2xl" style={{ color: "#3b82f6" }}></i>',
        typescript: `import { getIconClass, type IconName } from '@cars24/turbo-ui/theme';\n\nconst iconName: IconName = 'car-outline';\nconst className = getIconClass(iconName, 'lg'); // "car-outline icon-lg"`,
      },
      sizes: iconSizes,
      icons: iconNames.map((name) => ({
        name,
        class: name,
        usage: `<i className="${name}"></i>`,
        usageWithSize: `<i className="${name} icon-lg"></i>`,
      })),
    };

    // Write icons to file
    const iconsPath = path.join(OUT_DIR, ICONS_FILE);
    fs.writeJsonSync(iconsPath, icons, { spaces: 2 });

    console.log(`  Generated icons.json with:`);
    console.log(`    - ${icons.totalIcons} icons`);
    console.log(`    - ${icons.sizes.length} size variants`);

    return icons;
  } catch (error) {
    console.error(`  Error generating icons.json: ${error.message}`);
    return null;
  }
}

/**
 * Generate tokens.json from Tailwind theme CSS file
 */
async function generateTokensJson() {
  try {
    // Read the CSS file with @theme directive
    const cssFile = path.join(__dirname, "../packages/theme/src/index.css");
    const cssContent = fs.readFileSync(cssFile, "utf8");

    // Extract tokens from @theme { ... }
    const themeMatch = cssContent.match(/@theme\s*\{([^}]+)\}/s);
    if (!themeMatch) {
      throw new Error("Could not find @theme block in CSS file");
    }

    const themeContent = themeMatch[1];

    // Parse CSS variables (including numbers and uppercase)
    const varPattern = /--([a-zA-Z0-9-]+):\s*([^;]+);/g;
    const variables = {};
    let match;

    while ((match = varPattern.exec(themeContent)) !== null) {
      const [, name, value] = match;
      variables[name] = value.trim();
    }

    // Organize tokens by category
    const tokens = {
      colors: {},
      spacing: {},
      sizing: {},
      borderWidth: {},
      borderRadius: {},
      opacity: {},
      fontSize: {},
      fontWeight: {},
      shadows: {},
      animations: {},
      transitions: {},
    };

    // Process each variable and categorize it
    Object.entries(variables).forEach(([name, value]) => {
      if (name.startsWith("color-")) {
        const colorName = name.replace("color-", "");
        tokens.colors[colorName] = {
          class: `bg-${colorName}`,
          textClass: `text-${colorName}`,
          borderClass: `border-${colorName}`,
          value: value,
        };
      } else if (name.startsWith("spacing-") || name.startsWith("gap-")) {
        const spacingName = name
          .replace("spacing-", "")
          .replace("gap-", "");
        tokens.spacing[spacingName] = {
          paddingClass: `p-${spacingName}`,
          marginClass: `m-${spacingName}`,
          gapClass: `gap-${spacingName}`,
          value: value,
        };
      } else if (name.startsWith("size-")) {
        const sizeName = name.replace("size-", "");
        tokens.sizing[sizeName] = {
          widthClass: `w-${sizeName}`,
          heightClass: `h-${sizeName}`,
          value: value,
        };
      } else if (
        name.startsWith("border-width-") ||
        name.startsWith("stroke-")
      ) {
        const widthName = name
          .replace("border-width-", "")
          .replace("stroke-", "");
        tokens.borderWidth[widthName] = {
          class: `border-${widthName}`,
          value: value,
        };
      } else if (name.startsWith("radius-")) {
        const radiusName = name.replace("radius-", "");
        tokens.borderRadius[radiusName] = {
          class: `rounded-${radiusName}`,
          value: value,
        };
      } else if (name.startsWith("opacity-")) {
        const opacityName = name.replace("opacity-", "");
        tokens.opacity[opacityName] = {
          class: `opacity-${opacityName}`,
          value: value,
        };
      } else if (name.startsWith("font-size-") || name.startsWith("text-")) {
        const fontName = name.replace("font-size-", "").replace("text-", "");
        if (!tokens.fontSize[fontName]) {
          tokens.fontSize[fontName] = {
            class: `text-${fontName}`,
            value: value,
          };
        }
      } else if (name.startsWith("font-weight-")) {
        const weightName = name.replace("font-weight-", "");
        tokens.fontWeight[weightName] = {
          class: `font-${weightName}`,
          value: value,
        };
      } else if (name.startsWith("shadow-")) {
        const shadowName = name.replace("shadow-", "");
        tokens.shadows[shadowName] = {
          class: `shadow-${shadowName}`,
          value: value,
        };
      } else if (name.startsWith("animation-")) {
        const animName = name.replace("animation-", "");
        tokens.animations[animName] = {
          class: `animate-${animName}`,
          value: value,
        };
      } else if (name.startsWith("duration-")) {
        const durationName = name.replace("duration-", "");
        tokens.transitions[`duration-${durationName}`] = {
          class: `duration-${durationName}`,
          value: value,
        };
      } else if (name.startsWith("ease-")) {
        tokens.transitions[name] = {
          class: name,
          value: value,
        };
      }
    });

    // Write tokens to file
    const tokensPath = path.join(OUT_DIR, TOKENS_FILE);
    fs.writeJsonSync(tokensPath, tokens, { spaces: 2 });

    const stats = {
      colors: Object.keys(tokens.colors).length,
      spacing: Object.keys(tokens.spacing).length,
      sizing: Object.keys(tokens.sizing).length,
      fontSize: Object.keys(tokens.fontSize).length,
      borderRadius: Object.keys(tokens.borderRadius).length,
    };

    console.log(`  Generated tokens.json with:`);
    console.log(`    - ${stats.colors} colors`);
    console.log(`    - ${stats.spacing} spacing values`);
    console.log(`    - ${stats.sizing} sizing values`);
    console.log(`    - ${stats.fontSize} font sizes`);
    console.log(`    - ${stats.borderRadius} border radius values`);

    return tokens;
  } catch (error) {
    console.error(`  Error generating tokens.json: ${error.message}`);
    return null;
  }
}

// Create TypeScript parser with options
const tsConfigParser = docgen.withCompilerOptions(
  {
    esModuleInterop: true,
    jsx: 2, // 2 = JsxEmit.React
  },
  {
    shouldExtractLiteralValuesFromEnum: true,
    shouldRemoveUndefinedFromOptional: true,
    propFilter: (prop) => {
      // Filter out props from node_modules
      if (prop.parent) {
        return !prop.parent.fileName.includes("node_modules");
      }
      return true;
    },
  },
);

// Collect all components and examples
const allComponents = [];
const allExamples = [];

for (const file of files) {
  // Extract component name from directory structure
  // e.g., packages/components/badge/src/index.tsx -> badge
  const componentName = file.split(path.sep)[2];

  let componentDocs;
  try {
    componentDocs = tsConfigParser.parse(file);
  } catch (error) {
    console.log(`Skipping ${componentName}: ${error.message}`);
    continue;
  }

  // Handle multiple components in a file - use the first one or the one matching the component name
  if (componentDocs.length === 0) {
    console.log(`Skipping ${componentName}: No components found`);
    continue;
  }

  // Convert kebab-case to PascalCase for matching
  // e.g., "address-card" -> "AddressCard"
  const pascalCaseName = componentName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

  // Try to find the main component (usually matches folder name or is default export)
  let mainComponent = componentDocs.find(
    (doc) =>
      doc.displayName === componentName ||
      doc.displayName === pascalCaseName ||
      doc.displayName.toLowerCase() === componentName.toLowerCase(),
  );

  // If not found, use the first component that's not named "src"
  if (!mainComponent) {
    mainComponent = componentDocs.find((doc) => doc.displayName !== "src");
  }

  // If still not found, use the first component
  if (!mainComponent) {
    mainComponent = componentDocs[0];
  }

  const { displayName, description, props } = mainComponent;
  const normalizedProps = {};

  for (const [key, val] of Object.entries(props || {})) {
    const propInfo = {
      type: val.type?.name || "unknown",
      default: val.defaultValue?.value,
      required: val.required,
      description: val.description || "",
    };

    // Extract enum values if available
    const enumValues = extractEnumValues(val.type);
    if (enumValues && enumValues.length > 0) {
      propInfo.enum = enumValues;
    }

    normalizedProps[key] = propInfo;
  }

  // Use folder name if displayName is "src" or empty
  const finalName =
    !displayName || displayName === "src" ? pascalCaseName : displayName;

  const componentJson = {
    name: finalName,
    description: description || "",
    props: normalizedProps,
    path: file,
  };

  allComponents.push(componentJson);
  console.log(`Processed ${finalName}`);

  // Parse stories file for examples
  const componentDir = path.dirname(file);
  const possibleStoryFiles = [
    path.join(componentDir, `${componentName}.stories.tsx`),
    path.join(componentDir, `${finalName}.stories.tsx`),
    path.join(componentDir, `${finalName.toLowerCase()}.stories.tsx`),
  ];

  let examples = [];
  for (const storyFile of possibleStoryFiles) {
    if (fs.existsSync(storyFile)) {
      console.log(`  Parsing stories from ${path.basename(storyFile)}`);
      examples = parseStoriesFile(storyFile, finalName);
      break;
    }
  }

  if (examples.length > 0) {
    const examplesJson = {
      name: finalName.toLowerCase(),
      snippet: null,
      examples: examples,
    };
    allExamples.push(examplesJson);
    console.log(`  Found ${examples.length} examples for ${finalName}`);
  }
}

// Write all components to a single file
const componentsPath = path.join(OUT_DIR, COMPONENTS_FILE);
fs.writeJsonSync(componentsPath, { components: allComponents }, { spaces: 2 });
console.log(
  `\n✅ Generated components.json with ${allComponents.length} components`,
);

// Write all examples to a single file
const examplesPath = path.join(OUT_DIR, EXAMPLES_FILE);
fs.writeJsonSync(examplesPath, { examples: allExamples }, { spaces: 2 });
console.log(
  `✅ Generated examples.json with ${allExamples.length} component examples`,
);

// Generate tokens.json from theme
console.log(`\n📦 Generating Tailwind tokens...`);
await generateTokensJson();

// Generate icons.json from theme
console.log(`\n🎨 Generating icons...`);
await generateIconsJson();

// ---------------------------------------------------------------------------
// Generate compact markdown summaries from the JSON files
// (Intentionally brief — agents grep JSON for detailed lookups)
// ---------------------------------------------------------------------------

console.log(`\n📝 Generating markdown docs...`);

// Component Catalog (compact)
{
  const sorted = [...allComponents].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const lines = [
    "# Component Catalog",
    "",
    "> Auto-generated. Regenerate with `npm run generate-docs`.",
    "> For detailed props, grep `docs/generated/components.json`.",
    "",
    `**${sorted.length} components** available.`,
    "",
    "| Component | Description | Props |",
    "|---|---|---|",
  ];
  for (const comp of sorted) {
    const propCount = Object.keys(comp.props || {}).length;
    const desc = (comp.description || "—").replace(/\n/g, " ").slice(0, 80);
    lines.push(`| ${comp.name} | ${desc} | ${propCount} |`);
  }
  lines.push("");
  fs.writeFileSync(
    path.join(OUT_DIR, "component-catalog.md"),
    lines.join("\n"),
  );
  console.log(`  ✅ component-catalog.md — ${sorted.length} components`);
}

// Token Reference (compact)
{
  const tokensPath = path.join(OUT_DIR, "tokens.json");
  if (fs.existsSync(tokensPath)) {
    const tokens = fs.readJsonSync(tokensPath);
    const categories = [
      { key: "colors", title: "Colors", classPrefix: "bg-/text-/border-" },
      { key: "spacing", title: "Spacing", classPrefix: "p-/m-/gap-" },
      { key: "sizing", title: "Sizing", classPrefix: "w-/h-" },
      { key: "fontSize", title: "Font Size", classPrefix: "text-" },
      { key: "fontWeight", title: "Font Weight", classPrefix: "font-" },
      { key: "borderRadius", title: "Border Radius", classPrefix: "rounded-" },
      { key: "borderWidth", title: "Border Width", classPrefix: "border-" },
      { key: "opacity", title: "Opacity", classPrefix: "opacity-" },
      { key: "shadows", title: "Shadows", classPrefix: "shadow-" },
      { key: "animations", title: "Animations", classPrefix: "animate-" },
      {
        key: "transitions",
        title: "Transitions",
        classPrefix: "duration-/ease-",
      },
    ];

    const lines = [
      "# Token Reference",
      "",
      "> Auto-generated. Regenerate with `npm run generate-docs`.",
      "> For full values, grep `docs/generated/tokens.json`.",
      "",
      "All token values resolve to `rem` (not px).",
      "",
      "## Summary",
      "",
      "| Category | Count | Class Pattern | Example |",
      "|---|---|---|---|",
    ];

    for (const cat of categories) {
      const data = tokens[cat.key];
      if (!data || Object.keys(data).length === 0) continue;
      const entries = Object.entries(data);
      const firstData = entries[0][1];
      const exampleClass =
        firstData.class ||
        firstData.paddingClass ||
        firstData.widthClass ||
        entries[0][0];
      lines.push(
        `| ${cat.title} | ${entries.length} | \`${cat.classPrefix}\` | \`${exampleClass}\` |`,
      );
    }

    lines.push("", "## Common Tokens", "");

    const spacing = tokens.spacing;
    if (spacing) {
      const common = ["40", "80", "120", "160", "200", "240"];
      lines.push("**Spacing** — `p-{n}`, `m-{n}`, `gap-{n}`:");
      lines.push("");
      lines.push(
        common
          .filter((k) => spacing[k])
          .map((k) => `\`${k}\` (${spacing[k].value})`)
          .join(", "),
      );
      lines.push("");
    }

    const sizing = tokens.sizing;
    if (sizing) {
      lines.push("**Sizing** — `w-{n}`, `h-{n}`:");
      lines.push("");
      lines.push(
        Object.entries(sizing)
          .slice(0, 8)
          .map(([k, v]) => `\`${k}\` (${v.value})`)
          .join(", "),
      );
      lines.push("");
    }

    const fontSize = tokens.fontSize;
    if (fontSize) {
      lines.push("**Font Size** — `text-{name}`:");
      lines.push("");
      lines.push(
        Object.entries(fontSize)
          .map(([, v]) => `\`${v.class}\` (${v.value})`)
          .join(", "),
      );
      lines.push("");
    }

    const radius = tokens.borderRadius;
    if (radius) {
      lines.push("**Border Radius** — `rounded-{n}`:");
      lines.push("");
      lines.push(
        Object.entries(radius)
          .map(([k, v]) => `\`${k}\` (${v.value})`)
          .join(", "),
      );
      lines.push("");
    }

    lines.push("");

    fs.writeFileSync(
      path.join(OUT_DIR, "token-reference.md"),
      lines.join("\n"),
    );
    const totalTokens = categories.reduce(
      (sum, cat) => sum + Object.keys(tokens[cat.key] || {}).length,
      0,
    );
    console.log(`  ✅ token-reference.md — ${totalTokens} tokens`);
  }
}

// Icon Reference (compact)
{
  const iconsPath = path.join(OUT_DIR, "icons.json");
  if (fs.existsSync(iconsPath)) {
    const icons = fs.readJsonSync(iconsPath);
    const lines = [
      "# Icon Reference",
      "",
      "> Auto-generated. Regenerate with `npm run generate-docs`.",
      "> For full details, grep `docs/generated/icons.json`.",
      "",
      `**${icons.totalIcons} icons** available (IcoMoon).`,
      "",
      "## Usage",
      "",
      "```tsx",
      'import { getIconClass } from "@cspl/theme";',
      "",
      "// Basic",
      '<i className="car-outline" />',
      "",
      "// With size helper",
      '<i className={getIconClass("car-outline", "lg")} />',
      "```",
      "",
      "## Sizes",
      "",
      icons.sizes
        .map((s) => `\`${s.name}\` (${s.size})${s.default ? " *default*" : ""}`)
        .join(" | "),
      "",
      "## All Icons",
      "",
    ];

    const names = icons.icons.map((i) => `\`${i.name}\``);
    for (let i = 0; i < names.length; i += 4) {
      lines.push(names.slice(i, i + 4).join(", "));
    }
    lines.push("");

    fs.writeFileSync(path.join(OUT_DIR, "icon-reference.md"), lines.join("\n"));
    console.log(`  ✅ icon-reference.md — ${icons.totalIcons} icons`);
  }
}

console.log(`\n${"=".repeat(60)}`);
console.log(`✅ Generated all documentation in ${OUT_DIR}/`);
console.log(`${"=".repeat(60)}`);
console.log(`\n📊 Summary:`);
console.log(
  `   JSON:     components.json, examples.json, tokens.json, icons.json`,
);
console.log(
  `   Markdown: component-catalog.md, token-reference.md, icon-reference.md`,
);
console.log(`${"=".repeat(60)}\n`);
