#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { buildIconCSSContent } = require("./generate-icon-css.cjs");

/**
 * Script to extract CSS variables from Tailwind config and generate a CSS file
 * This allows using the design tokens in Tailwind 4 CSS-first projects
 * and appends theme-aware icon CSS.
 */

async function extractCSSVariables() {
  try {
    console.log("🔍 Extracting CSS variables from Tailwind config...");

    // Import the built tokens from the theme package
    const tokensPath = path.join(__dirname, "../packages/theme/dist/tokens.js");
    const {
      colors,
      spacing,
      sizes,
      borderWidth,
      borderRadius,
      opacity,
      fontFamily,
      fontSize,
      fontWeight,
      letterSpacing,
      lineHeight,
      typographySize,
      typographyStyles,
      keyframes,
      animations,
    } = await import(tokensPath);
    const semanticTokensPath = path.join(
      __dirname,
      "../packages/theme/dist/semantic-tokens.js",
    );
    const {
      THEME_NAMES,
      DEFAULT_THEME,
      themeSemanticTokens,
      semanticTokensToCssVars,
      getBrandOverrides,
    } = await import(semanticTokensPath);

    const { canonicalIcons, cssContent: iconCssContent } = buildIconCSSContent(
      path.join(__dirname, ".."),
    );

    console.log(
      `📊 Found ${Object.keys(colors).length} colors, ${Object.keys(spacing).length} spacing tokens, ${canonicalIcons.length} icons`,
    );

    // Start building the CSS content
    let cssContent = `/*
 * @cspl/theme - CSS Variables for Tailwind 4
 * Auto-extracted from JavaScript Tailwind configuration
 * Icons generated from theme-specific IcoMoon selections
 *
 * Usage in Tailwind 4 projects:
 * @import '@cspl/theme/variables';
 */

@import "tailwindcss";

* {
  line-height: 1.36;
}

@theme {
`;

    // Tokens with a CSS property prefix (bg-, text-, border-, icon-) are
    // intentionally excluded from @theme — adding --color-bg-brand-base would
    // cause Tailwind 4 to generate the doubled-prefix class "bg-bg-brand-base".
    // They are emitted as explicit @layer utilities further below.
    // All other tokens (brand-*, alpha-*) get a --color-{name} alias in @theme
    // so Tailwind utility classes like `text-brand-500` work out of the box.
    const cssPropertyPrefixes = ["bg-", "text-", "border-", "icon-"];
    const hasCssPropertyPrefix = (name) =>
      cssPropertyPrefixes.some((prefix) => name.startsWith(prefix));

    // Add color custom properties
    Object.entries(colors).forEach(([name, value]) => {
      if (typeof value === "string" && !hasCssPropertyPrefix(name)) {
        cssContent += `  --color-${name}: ${value};\n`;
      }
    });

    const defaultSemanticTokens = themeSemanticTokens[DEFAULT_THEME];

    const themeFontFamilies = {
      cars24: "Geist, system-ui, sans-serif",
      carsinfo: "Manrope, system-ui, sans-serif",
      vehicleinfo: "Metropolis, system-ui, sans-serif",
      teambhp: "Geist, system-ui, sans-serif",
    };

    Object.keys(defaultSemanticTokens).forEach((name) => {
      if (!hasCssPropertyPrefix(name)) {
        cssContent += `  --color-${name}: var(--${name});\n`;
      }
    });

    // Emit exact primitive aliases from the source token files as well as
    // Tailwind's --color-* namespace, so both `--amber-500` and
    // `--color-amber-500` resolve.
    Object.entries(colors).forEach(([name, value]) => {
      if (typeof value === "string" && !hasCssPropertyPrefix(name)) {
        cssContent += `  --${name}: var(--color-${name});\n`;
        if (name === "base-black-500") {
          cssContent += `  --base-black: var(--color-${name});\n`;
        }
        if (name === "base-white-500") {
          cssContent += `  --base-white: var(--color-${name});\n`;
        }
      }
    });

    // Add spacing custom properties
    Object.entries(spacing).forEach(([name, value]) => {
      cssContent += `  --spacing-${name}: ${value};\n`;
    });

    Object.entries(spacing).forEach(([name, value]) => {
      cssContent += `  --gap-${name}: ${value};\n`;
    });

    // Add size custom properties
    Object.entries(sizes).forEach(([name, value]) => {
      cssContent += `  --size-${name}: ${value};\n`;
    });

    // Add border width custom properties
    Object.entries(borderWidth).forEach(([name, value]) => {
      cssContent += `  --border-width-${name}: ${value};\n`;
    });

    Object.entries(borderWidth).forEach(([name, value]) => {
      cssContent += `  --stroke-${name}: ${value};\n`;
    });

    // Add border radius custom properties
    Object.entries(borderRadius).forEach(([name, value]) => {
      cssContent += `  --radius-${name}: ${value};\n`;
    });

    // Add opacity custom properties
    Object.entries(opacity).forEach(([name, value]) => {
      cssContent += `  --opacity-${name}: ${value};\n`;
    });

    // Add font size custom properties
    Object.entries(fontSize).forEach(([name, value]) => {
      if (typeof value === "string") {
        // New format: fontSize is a string value
        cssContent += `  --text-${name}: ${value};\n`;
        cssContent += `  --font-size-${name}: ${value};\n`;
      } else if (Array.isArray(value) && value.length >= 1) {
        // Legacy format: fontSize is an array [size, options]
        cssContent += `  --text-${name}: ${value[0]};\n`;
        cssContent += `  --font-size-${name}: ${value[0]};\n`;
        if (value[1] && value[1].letterSpacing) {
          cssContent += `  --letter-spacing-${name}: ${value[1].letterSpacing};\n`;
        }
      }
    });

    Object.entries(fontFamily).forEach(([name, value]) => {
      cssContent += `  --${name}: ${value}, system-ui, sans-serif;\n`;
    });

    Object.entries(typographySize).forEach(([name, value]) => {
      cssContent += `  --${name}: ${value};\n`;
    });

    Object.entries(lineHeight).forEach(([name, value]) => {
      cssContent += `  --${name}: ${value};\n`;
    });

    Object.entries(letterSpacing).forEach(([name, value]) => {
      cssContent += `  --${name}: ${value};\n`;
    });

    // Add font weight custom properties
    Object.entries(fontWeight).forEach(([name, value]) => {
      cssContent += `  --font-weight-${name}: ${value};\n`;
    });

    // Add keyframe custom properties
    Object.entries(keyframes).forEach(([name, keyframe]) => {
      Object.entries(keyframe).forEach(([step, styles]) => {
        Object.entries(styles).forEach(([property, value]) => {
          cssContent += `  --keyframe-${name}-${step}-${property}: ${value};\n`;
        });
      });
    });

    // Add animation custom properties
    Object.entries(animations).forEach(([name, value]) => {
      cssContent += `  --animation-${name}: ${value};\n`;
    });

    const dlsDropShadowTokens = {
      "drop-shadow-xxs": "0 2px 2px 0 rgba(31, 41, 55, 0.04)",
      "drop-shadow-xs":
        "0 4px 4px 0 rgba(31, 41, 55, 0.04), 0 0 4px 0 rgba(31, 41, 55, 0.02)",
      "drop-shadow-sm":
        "0 6px 16px 0 rgba(31, 41, 55, 0.04), 0 2px 8px 0 rgba(31, 41, 55, 0.02)",
      "drop-shadow-md":
        "0 12px 42px 0 rgba(31, 41, 55, 0.04), 0 8px 18px 0 rgba(31, 41, 55, 0.02)",
      "drop-shadow-lg":
        "0 18px 72px -2px rgba(31, 41, 55, 0.06), 0 8px 28px -2px rgba(31, 41, 55, 0.04)",
      "drop-shadow-xl":
        "0 18px 84px -2px rgba(31, 41, 55, 0.08), 0 8px 28px -4px rgba(31, 41, 55, 0.06)",
    };

    // Add shadow custom properties from the fixed DLS v2 shadow scale.
    Object.entries(dlsDropShadowTokens).forEach(([name, value]) => {
      cssContent += `  --${name}: ${value};\n`;
    });

    // Add additional design system tokens
    cssContent += `
  /* Transition Duration Tokens */
  --duration-75: 75ms;
  --duration-100: 100ms;
  --duration-150: 150ms;
  --duration-200: 200ms;
  --duration-300: 300ms;
  --duration-500: 500ms;
  --duration-700: 700ms;
  --duration-1000: 1000ms;

  /* Transition Timing Function Tokens */
  --ease-fluid: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);
  --ease-in-expo: cubic-bezier(0.95, 0.05, 0.795, 0.035);

  /* Line Height Tokens */
  --line-height-130: 1.3;
}

`;
    const semanticCssVarsForTheme = (themeName) => {
      const tokens =
        themeName === DEFAULT_THEME
          ? themeSemanticTokens[themeName]
          : getBrandOverrides(themeName);
      return semanticTokensToCssVars(tokens, "");
    };

    const appendCssVarBlock = (selector, vars) => {
      cssContent += `${selector} {\n`;
      Object.entries(vars).forEach(([name, value]) => {
        cssContent += `  ${name}: ${value};\n`;
      });
      cssContent += `}\n\n`;
    };

    appendCssVarBlock(":root", semanticCssVarsForTheme(DEFAULT_THEME));
    appendCssVarBlock(":root", {
      "--font-family-primary": themeFontFamilies[DEFAULT_THEME],
      "--tw-lego-font": "var(--font-family-primary)",
    });
    THEME_NAMES.filter((themeName) => themeName !== DEFAULT_THEME).forEach(
      (themeName) => {
        appendCssVarBlock(`[data-theme="${themeName}"]`, {
          ...semanticCssVarsForTheme(themeName),
          "--font-family-primary": themeFontFamilies[themeName],
          "--tw-lego-font": "var(--font-family-primary)",
        });
      },
    );

    // Emit explicit @layer utilities for semantic alias tokens whose names
    // contain a CSS property prefix (bg-, text-, border-, icon-).
    // These are intentionally excluded from @theme above because
    // --color-bg-brand-base-alt would generate the doubled-prefix class
    // "bg-bg-brand-base-alt" in Tailwind 4 rather than "bg-brand-base-alt".
    const cssPropertyMap = {
      "bg-": "background-color",
      "text-": "color",
      "border-": "border-color",
      "icon-": "color",
    };

    cssContent += `@layer utilities {\n`;
    Object.keys(defaultSemanticTokens).forEach((name) => {
      const prefix = Object.keys(cssPropertyMap).find((p) =>
        name.startsWith(p),
      );
      if (prefix) {
        const property = cssPropertyMap[prefix];
        cssContent += `  .${name} { ${property}: var(--${name}); }\n`;
      }
    });
    cssContent += `}\n\n`;

    cssContent += `@layer utilities {\n`;
    Object.entries(typographyStyles).forEach(([tokenName, token]) => {
      cssContent += `  .text-style-${tokenName} { font-family: ${token.fontFamily}; font-weight: ${token.fontWeight}; font-size: ${token.fontSize}; line-height: ${token.lineHeight}; letter-spacing: ${token.letterSpacing}; text-transform: ${token.textTransform}; }\n`;
    });
    cssContent += `}\n\n`;

    cssContent += `${iconCssContent}

/* Click Blur Effect - Provides visual feedback on interactive elements */
.clickBlur {
  transition: opacity 0.2s;
  will-change: opacity;
  backface-visibility: hidden;
}

.clickBlur:active {
  opacity: 0.9;
}
`;

    // Write directly to index.css (single file output)
    const outputPath = path.join(__dirname, "../packages/theme/src/index.css");
    fs.writeFileSync(outputPath, cssContent);

    console.log(`✅ Generated complete CSS file: ${outputPath}`);
    console.log(
      `📁 File size: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`,
    );
    console.log(`🎯 Total CSS variables: ${cssContent.split("--").length - 1}`);
    console.log(`🎨 Total icon classes: ${canonicalIcons.length}`);
    console.log(`📦 All content written to single index.css file`);

    return outputPath;
  } catch (error) {
    console.error("❌ Failed to extract CSS variables:", error.message);
    process.exit(1);
  }
}

// Main function
if (require.main === module) {
  extractCSSVariables();
}

module.exports = { extractCSSVariables };
