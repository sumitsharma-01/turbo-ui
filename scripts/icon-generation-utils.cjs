const fs = require("fs");
const path = require("path");

const THEME_ICON_SOURCES = {
  cars24: {
    selectionFile: path.join("fonts", "cars24", "selection.json"),
    fontsDir: path.join("fonts", "cars24"),
  },
  carsinfo: {
    selectionFile: path.join("fonts", "carsinfo", "selection.json"),
    fontsDir: path.join("fonts", "carsinfo"),
  },
  vehicleinfo: {
    selectionFile: path.join("fonts", "vehicleinfo", "selection.json"),
    fontsDir: path.join("fonts", "vehicleinfo"),
  },
};

const FONT_FILE_EXTENSIONS = [".svg", ".ttf", ".woff"];

function sanitizeIconName(iconName) {
  return iconName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toCssUnicodeEscape(code) {
  return `\\${code.toString(16).toLowerCase()}`;
}

function toJsUnicodeEscape(code) {
  return `\\u${code.toString(16).toLowerCase().padStart(4, "0")}`;
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function loadThemeIconSelections(themeSrcRoot) {
  return Object.entries(THEME_ICON_SOURCES).map(([themeName, sourceConfig]) => {
    const selectionPath = path.join(themeSrcRoot, sourceConfig.selectionFile);

    if (!fs.existsSync(selectionPath)) {
      throw new Error(
        `Missing packaged selection.json for theme "${themeName}" at ${selectionPath}`,
      );
    }

    return {
      themeName,
      sourceConfig,
      selectionPath,
      selection: readJson(selectionPath),
    };
  });
}

function validateUnicodeDuplicates(themeName, icons) {
  const unicodeToName = new Map();
  const duplicates = [];

  icons.forEach((icon) => {
    const name = icon.properties.name;
    const code = icon.properties.code;

    if (unicodeToName.has(code)) {
      duplicates.push({
        code,
        hex: code.toString(16).toLowerCase(),
        icons: [unicodeToName.get(code), name],
      });
    } else {
      unicodeToName.set(code, name);
    }
  });

  if (duplicates.length > 0) {
    const detail = duplicates
      .map(
        (dup) =>
          `  Unicode ${dup.code} (\\${dup.hex}) is used by: ${dup.icons.join(", ")}`,
      )
      .join("\n");
    throw new Error(
      `Unicode duplicates detected in theme "${themeName}" — build cannot continue:\n${detail}`,
    );
  }
}

function validateThemeSelections(themeSelections) {
  const [baseTheme, ...otherThemes] = themeSelections;
  const baseIcons = baseTheme.selection.icons || [];
  const baseIconNames = baseIcons.map((icon) => icon.properties.name);
  const baseIconSet = new Set(baseIconNames);

  themeSelections.forEach((theme) => {
    validateUnicodeDuplicates(theme.themeName, theme.selection.icons || []);
  });

  otherThemes.forEach((theme) => {
    const icons = theme.selection.icons || [];
    const iconNames = icons.map((icon) => icon.properties.name);
    const iconSet = new Set(iconNames);

    if (icons.length !== baseIcons.length) {
      throw new Error(
        `Icon count mismatch for theme "${theme.themeName}": expected ${baseIcons.length}, found ${icons.length}`,
      );
    }

    const missingIcons = baseIconNames.filter(
      (iconName) => !iconSet.has(iconName),
    );
    const extraIcons = iconNames.filter(
      (iconName) => !baseIconSet.has(iconName),
    );

    if (missingIcons.length || extraIcons.length) {
      throw new Error(
        `Theme "${theme.themeName}" icon names do not match Cars24.\nMissing: ${missingIcons.join(", ") || "none"}\nExtra: ${extraIcons.join(", ") || "none"}`,
      );
    }
  });

  return baseIcons.map((icon) => ({
    name: icon.properties.name,
    className: sanitizeIconName(icon.properties.name),
    cssVarName: `--turbo-ui-icon-${sanitizeIconName(icon.properties.name)}`,
  }));
}

function buildThemeCodeMaps(themeSelections, canonicalIcons) {
  return Object.fromEntries(
    themeSelections.map((theme) => {
      const codeMap = Object.fromEntries(
        (theme.selection.icons || []).map((icon) => [
          icon.properties.name,
          icon.properties.code,
        ]),
      );

      canonicalIcons.forEach((icon) => {
        if (!(icon.name in codeMap)) {
          throw new Error(
            `Theme "${theme.themeName}" is missing icon "${icon.name}"`,
          );
        }
      });

      return [theme.themeName, codeMap];
    }),
  );
}

function validateThemeFontAssets(themeSrcRoot) {
  Object.entries(THEME_ICON_SOURCES).forEach(([themeName, sourceConfig]) => {
    const sourceFontsDir = path.join(themeSrcRoot, sourceConfig.fontsDir);

    if (!fs.existsSync(sourceFontsDir)) {
      throw new Error(
        `Missing fonts directory for theme "${themeName}" at ${sourceFontsDir}`,
      );
    }

    FONT_FILE_EXTENSIONS.forEach((extension) => {
      const sourceFile = path.join(sourceFontsDir, `icomoon${extension}`);
      if (!fs.existsSync(sourceFile)) {
        throw new Error(
          `Missing ${path.basename(sourceFile)} for theme "${themeName}"`,
        );
      }
    });
  });
}

module.exports = {
  FONT_FILE_EXTENSIONS,
  THEME_ICON_SOURCES,
  buildThemeCodeMaps,
  loadThemeIconSelections,
  sanitizeIconName,
  toCssUnicodeEscape,
  toJsUnicodeEscape,
  validateThemeFontAssets,
  validateThemeSelections,
  validateUnicodeDuplicates,
};
