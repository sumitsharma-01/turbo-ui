#!/usr/bin/env node

/**
 * Generate CSS classes and theme overrides for IcoMoon icon packs.
 * Cars24 is the default fallback when no data-theme is set.
 */

const fs = require("fs");
const path = require("path");
const {
  buildThemeCodeMaps,
  loadThemeIconSelections,
  toCssUnicodeEscape,
  validateThemeSelections,
} = require("./icon-generation-utils.cjs");

function buildThemeVariableBlock(
  selector,
  themeName,
  canonicalIcons,
  themeCodeMaps,
) {
  const lines = canonicalIcons.map(
    (icon) =>
      `  ${icon.cssVarName}: "${toCssUnicodeEscape(themeCodeMaps[themeName][icon.name])}";`,
  );

  return `${selector} {
  --turbo-ui-icon-font-family: "icomoon-${themeName}";
${lines.join("\n")}
}
`;
}

function buildIconCSSContent(repoRoot = path.resolve(__dirname, "..")) {
  const themeSrcRoot = path.join(repoRoot, "packages/theme/src");
  const themeSelections = loadThemeIconSelections(themeSrcRoot);
  const canonicalIcons = validateThemeSelections(themeSelections);
  const themeCodeMaps = buildThemeCodeMaps(themeSelections, canonicalIcons);

  let cssContent = `/* Icon Classes - Generated from theme-specific IcoMoon selections */
/* Cars24 is the default fallback when no data-theme is present. */

@font-face {
  font-family: "icomoon-cars24";
  src:
    url("./fonts/cars24/icomoon.woff?v=1.0.0") format("woff"),
    url("./fonts/cars24/icomoon.ttf?v=1.0.0") format("truetype");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "icomoon-carsinfo";
  src:
    url("./fonts/carsinfo/icomoon.woff?v=1.0.0") format("woff"),
    url("./fonts/carsinfo/icomoon.ttf?v=1.0.0") format("truetype");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "icomoon-vehicleinfo";
  src:
    url("./fonts/vehicleinfo/icomoon.woff?v=1.0.0") format("woff"),
    url("./fonts/vehicleinfo/icomoon.ttf?v=1.0.0") format("truetype");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

${buildThemeVariableBlock(':root, [data-theme="cars24"]', "cars24", canonicalIcons, themeCodeMaps)}
${buildThemeVariableBlock('[data-theme="carsinfo"]', "carsinfo", canonicalIcons, themeCodeMaps)}
${buildThemeVariableBlock('[data-theme="vehicleinfo"]', "vehicleinfo", canonicalIcons, themeCodeMaps)}

/* Base icon styles for all icons */
.icon-base {
  font-family: var(--turbo-ui-icon-font-family, "icomoon-cars24") !important;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

`;

  canonicalIcons.forEach((icon) => {
    cssContent += `/* ${icon.name} icon */
.${icon.className} {
  font-family: var(--turbo-ui-icon-font-family, "icomoon-cars24") !important;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.${icon.className}::before {
  content: var(${icon.cssVarName});
}
`;
  });

  cssContent += `
/* Icon Size Utilities */
.icon-xs { font-size: 0.75rem; } /* 12px */
.icon-sm { font-size: 0.875rem; } /* 14px */
.icon-base { font-size: 1rem; } /* 16px */
.icon-lg { font-size: 1.125rem; } /* 18px */
.icon-xl { font-size: 1.25rem; } /* 20px */
.icon-2xl { font-size: 1.5rem; } /* 24px */
.icon-3xl { font-size: 1.875rem; } /* 30px */
.icon-4xl { font-size: 2.25rem; } /* 36px */
.icon-5xl { font-size: 3rem; } /* 48px */
.icon-6xl { font-size: 3.75rem; } /* 60px */
`;

  return {
    canonicalIcons,
    cssContent,
    themeCodeMaps,
  };
}

function generateIconCSS(
  outputPath = path.join(
    __dirname,
    "../packages/theme/src/icons-generated.css",
  ),
) {
  try {
    const { canonicalIcons, cssContent } = buildIconCSSContent();
    fs.writeFileSync(outputPath, cssContent);
    console.log(`✅ Generated CSS saved to: ${outputPath}`);
    console.log(
      `📊 Generated theme-aware CSS for ${canonicalIcons.length} icons`,
    );
    return { iconCount: canonicalIcons.length, outputPath };
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  const outputPath =
    process.argv[2] ||
    path.join(__dirname, "../packages/theme/src/icons-generated.css");
  generateIconCSS(outputPath);
}

module.exports = {
  buildIconCSSContent,
  generateIconCSS,
};
