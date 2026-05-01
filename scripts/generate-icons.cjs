const fs = require("fs");
const path = require("path");
const {
  buildThemeCodeMaps,
  loadThemeIconSelections,
  sanitizeIconName,
  toJsUnicodeEscape,
  validateThemeFontAssets,
  validateThemeSelections,
} = require("./icon-generation-utils.cjs");
const { generateIconCSS } = require("./generate-icon-css.cjs");

const themeSrcRoot = path.join(__dirname, "../packages/theme/src");
const selectionOutputPath = path.join(themeSrcRoot, "selection.json");
const iconsOutputPath = path.join(themeSrcRoot, "icons.ts");
const legacyFontPath = path.join(themeSrcRoot, "icomoon.ttf");

const themeSelections = loadThemeIconSelections(themeSrcRoot);
const canonicalIcons = validateThemeSelections(themeSelections);
const themeCodeMaps = buildThemeCodeMaps(themeSelections, canonicalIcons);

const cars24Selection = themeSelections.find(
  (themeSelection) => themeSelection.themeName === "cars24",
)?.selection;

if (!cars24Selection) {
  throw new Error("Cars24 selection.json could not be loaded");
}

canonicalIcons.sort((a, b) => a.name.localeCompare(b.name));
validateThemeFontAssets(themeSrcRoot);

const generateIconType = () =>
  canonicalIcons.map((icon) => `  | "${icon.name}"`).join("\n");

const generateIconCodes = () =>
  canonicalIcons
    .map(
      (icon) =>
        `  "${icon.name}": "${toJsUnicodeEscape(themeCodeMaps.cars24[icon.name])}",`,
    )
    .join("\n");

const generateIconClasses = () =>
  canonicalIcons
    .map((icon) => `  "${icon.name}": "${sanitizeIconName(icon.name)}",`)
    .join("\n");

const tsContent = `/*
 * IcoMoon Icon System
 * Auto-generated from theme icon sources
 * DO NOT EDIT MANUALLY - Run 'npm run generate:icons' to update
 */

/**
 * All available icon names in the icon font
 */
export type IconName =
${generateIconType()};

/**
 * Icon sizes for consistent sizing across the application
 */
export type IconSize =
  | "xs"
  | "sm"
  | "base"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl";

/**
 * Mapping of icon names to their Cars24 unicode characters.
 * CSS switches unicode/font family automatically for other themes via data-theme.
 */
export const ICON_CODES: Record<IconName, string> = {
${generateIconCodes()}
};

/**
 * Mapping of icon names to their CSS class names
 */
export const ICON_CLASSES: Record<IconName, string> = {
${generateIconClasses()}
};

/**
 * Get the CSS class for an icon
 */
export const getIconClass = (iconName: IconName, size?: IconSize): string => {
  const iconClass = ICON_CLASSES[iconName];
  const sizeClass = size ? \`icon-\${size}\` : "";
  return \`\${iconClass} \${sizeClass}\`.trim();
};

/**
 * Get the Cars24 unicode character for an icon.
 * When rendered in CSS, other themes override unicode and font-family through data-theme.
 */
export const getIconCode = (iconName: IconName): string => {
  return ICON_CODES[iconName];
};

/**
 * All available icon names as an array
 */
export const ICON_NAMES: IconName[] = Object.keys(ICON_CODES) as IconName[];

/**
 * Check if an icon name is valid
 */
export const isValidIconName = (name: string): name is IconName => {
  return name in ICON_CODES;
};

export default {
  ICON_CODES,
  ICON_CLASSES,
  ICON_NAMES,
  getIconClass,
  getIconCode,
  isValidIconName,
};
`;

fs.writeFileSync(selectionOutputPath, JSON.stringify(cars24Selection, null, 2));
fs.writeFileSync(iconsOutputPath, tsContent, "utf-8");
generateIconCSS();
fs.rmSync(legacyFontPath, { force: true });

console.log(`✅ Verified packaged theme selection manifests`);
console.log(`✅ Generated icons.ts with ${canonicalIcons.length} icons`);
console.log(`✅ Verified packaged themed icon fonts`);
console.log(`🧹 Removed legacy single-font asset: ${legacyFontPath}`);
