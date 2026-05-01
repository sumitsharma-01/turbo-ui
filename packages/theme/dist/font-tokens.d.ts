/**
 * Typography Design Tokens - Tailwind Naming Convention
 * Font sizes following Tailwind's semantic naming
 */
interface FontSizeToken {
    fontSize: string;
}
type TailwindFontWeightName = "thin" | "extralight" | "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold" | "black";
type TailwindFontSizeName = "4xs" | "3xs" | "2xs" | "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "8xl" | "9xl" | "10xl" | "11xl" | "12xl";
declare const fontWeights: Record<TailwindFontWeightName, number>;
declare const fontSizeTokens: Record<TailwindFontSizeName, FontSizeToken>;
declare const microFontSizeTokens: Record<string, FontSizeToken>;
declare const customFontSizeTokens: Record<string, FontSizeToken>;
declare const allFontSizeTokens: Record<TailwindFontSizeName, FontSizeToken>;
export { fontWeights, fontSizeTokens, customFontSizeTokens, microFontSizeTokens, allFontSizeTokens, };
export type { FontSizeToken, TailwindFontWeightName, TailwindFontSizeName };
declare const _default: {
    fontWeights: Record<TailwindFontWeightName, number>;
    fontSizeTokens: Record<TailwindFontSizeName, FontSizeToken>;
};
export default _default;
//# sourceMappingURL=font-tokens.d.ts.map