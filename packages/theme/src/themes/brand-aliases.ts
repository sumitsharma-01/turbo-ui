/* istanbul ignore file */
import { semanticAliasReferences } from "../semantic-alias-tokens";

const normalizePrimitiveReferenceToken = (token: string) =>
  token === "base-black"
    ? "base-black-500"
    : token === "base-white"
      ? "base-white-500"
      : token;

const sharedSemanticAliasesFromReferences = Object.entries(
  semanticAliasReferences,
).reduce(
  (acc, [aliasToken, referenceToken]) => {
    const normalizedToken = normalizePrimitiveReferenceToken(referenceToken);
    const isThemeDependentReference =
      normalizedToken.startsWith("brand-") ||
      normalizedToken.startsWith("brand-alt-");

    // Brand-family references must resolve through theme-level vars so they
    // change with [data-theme]. Primitive references continue using --color-*.
    acc[aliasToken] = isThemeDependentReference
      ? `var(--${normalizedToken})`
      : `var(--color-${normalizedToken})`;
    return acc;
  },
  {} as Record<string, string>,
);

const sharedUtilityThemeAliases = {
  "alpha-black-0": "#1A1A1A00",
  "alpha-black-50": "#1A1A1A12",
  "alpha-black-100": "#1A1A1A1A",
  "alpha-black-200": "#1A1A1A26",
  "alpha-black-300": "#1A1A1A47",
  "alpha-black-400": "#1A1A1A5C",
  "alpha-black-500": "#1A1A1A7A",
  "alpha-black-600": "#1A1A1A99",
  "alpha-black-700": "#1A1A1AB3",
  "alpha-black-800": "#1A1A1ABF",
  "alpha-black-900": "#1A1A1ACC",
  "alpha-white-0": "#FFFFFF00",
  "alpha-white-50": "#FFFFFF14",
  "alpha-white-100": "#FFFFFF1A",
  "alpha-white-200": "#FFFFFF26",
  "alpha-white-300": "#FFFFFF4D",
  "alpha-white-400": "#FFFFFF66",
  "alpha-white-500": "#FFFFFF80",
  "alpha-white-600": "#FFFFFF99",
  "alpha-white-700": "#FFFFFFB3",
  "alpha-white-800": "#FFFFFFBF",
  "alpha-white-900": "#FFFFFFCC",
} as const;

export const sharedSemanticAliases = {
  ...sharedSemanticAliasesFromReferences,
  ...sharedUtilityThemeAliases,
} as const;

const cars24ThemeAliases = {
  "brand-50": "#F6F6FF",
  "brand-100": "#E1E3FD",
  "brand-200": "#C8CCFB",
  "brand-300": "#A7ADF8",
  "brand-400": "#8187F5",
  "brand-500": "#4736FE",
  "brand-600": "#351ED8",
  "brand-700": "#2A15AA",
  "brand-800": "#211185",
  "brand-900": "#190E63",
  "brand-950": "#0E073B",
  "brand-alt-50": "#F6F6FF",
  "brand-alt-100": "#E1E3FD",
  "brand-alt-200": "#C8CCFB",
  "brand-alt-300": "#A7ADF8",
  "brand-alt-400": "#8187F5",
  "brand-alt-500": "#4736FE",
  "brand-alt-600": "#351ED8",
  "brand-alt-700": "#2A15AA",
  "brand-alt-800": "#211185",
  "brand-alt-900": "#190E63",
  "brand-alt-950": "#0E073B",
} as const;

const carsinfoThemeAliases = {
  "brand-50": "#E6FFFB",
  "brand-100": "#B4F7EE",
  "brand-200": "#87E8DE",
  "brand-300": "#5CDBD3",
  "brand-400": "#13C2C2",
  "brand-500": "#08979C",
  "brand-600": "#006D75",
  "brand-700": "#004E57",
  "brand-800": "#003C43",
  "brand-900": "#002F37",
  "brand-950": "#002329",
  "brand-alt-50": "#E6FFFB",
  "brand-alt-100": "#B4F7EE",
  "brand-alt-200": "#87E8DE",
  "brand-alt-300": "#5CDBD3",
  "brand-alt-400": "#13C2C2",
  "brand-alt-500": "#08979C",
  "brand-alt-600": "#006D75",
  "brand-alt-700": "#004E57",
  "brand-alt-800": "#003C43",
  "brand-alt-900": "#002F37",
  "brand-alt-950": "#002329",
} as const;

const vehicleinfoThemeAliases = {
  "brand-50": "#F2F5FF",
  "brand-100": "#CFDAFF",
  "brand-200": "#ADBFFF",
  "brand-300": "#8AA3FF",
  "brand-400": "#6888FF",
  "brand-500": "#456DFF",
  "brand-600": "#3D60E0",
  "brand-700": "#3553C2",
  "brand-800": "#2C46A3",
  "brand-900": "#243985",
  "brand-950": "#1C2C66",
  "brand-alt-50": "#F2F5FF",
  "brand-alt-100": "#CFDAFF",
  "brand-alt-200": "#ADBFFF",
  "brand-alt-300": "#8AA3FF",
  "brand-alt-400": "#6888FF",
  "brand-alt-500": "#456DFF",
  "brand-alt-600": "#3D60E0",
  "brand-alt-700": "#3553C2",
  "brand-alt-800": "#2C46A3",
  "brand-alt-900": "#243985",
  "brand-alt-950": "#1C2C66",
} as const;

const teambhpThemeAliases = {
  "brand-50": "#F8FAFC",
  "brand-100": "#F1F5F9",
  "brand-200": "#E2E8F0",
  "brand-300": "#CBD5E1",
  "brand-400": "#94A3B8",
  "brand-500": "#64748B",
  "brand-600": "#475569",
  "brand-700": "#334155",
  "brand-800": "#1F2937",
  "brand-900": "#111827",
  "brand-950": "#020617",
  "brand-alt-50": "#FCF3F3",
  "brand-alt-100": "#FBE0E1",
  "brand-alt-200": "#FAC2C5",
  "brand-alt-300": "#FA9EA3",
  "brand-alt-400": "#FA757B",
  "brand-alt-500": "#FB2C36",
  "brand-alt-600": "#C91D27",
  "brand-alt-700": "#8F2424",
  "brand-alt-800": "#5A221F",
  "brand-alt-900": "#341816",
  "brand-alt-950": "#231311",
} as const;

export const themeAliasesByTheme = {
  cars24: cars24ThemeAliases,
  carsinfo: carsinfoThemeAliases,
  vehicleinfo: vehicleinfoThemeAliases,
  teambhp: teambhpThemeAliases,
} as const;
