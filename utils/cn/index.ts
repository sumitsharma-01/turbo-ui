import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Ensure custom font-size tokens like `text-fs-130` are treated as font-size,
 * not as text color, so they don't conflict with classes like `text-slate-900`.
 * */
const isCustomFontSize = (value: string) => /^fs-\d+$/.test(value);

/**
 * Typography recipe utilities are emitted as `.text-style-*` (legacy) or
 * `.text-{label|body|display|heading|caption}-*` (new names).  Tailwind Merge
 * otherwise treats them like text color utilities and drops semantic colors
 * such as `text-primary-inverse` when both are present on a component.
 */
const isTextStyleToken = (value: string) =>
  value.startsWith("style-") ||
  /^(label|body|display|heading|caption)-/.test(value);

/**
 * Recognise semantic `lego-*` tokens so tailwind-merge treats them as the
 * correct class group and merges them with existing classes.
 * e.g. `bg-lego-color-surface-brand-primary-rest` merges with `bg-brand-blue-300`.
 */
const isLegoToken = (value: string) => value.startsWith("lego-");

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [isCustomFontSize, isTextStyleToken]
        }
      ],
      "bg-color": [{ bg: [isLegoToken] }],
      "text-color": [{ text: [isLegoToken] }],
      "border-color": [{ border: [isLegoToken] }],
      "ring-color": [{ ring: [isLegoToken] }],
      "fill": [{ fill: [isLegoToken] }],
      "stroke": [{ stroke: [isLegoToken] }],
      "rounded": [{ rounded: [isLegoToken] }],
    }
  }
});

export function cn(...inputs: Parameters<typeof clsx>) {
  return customTwMerge(clsx(inputs));
}
