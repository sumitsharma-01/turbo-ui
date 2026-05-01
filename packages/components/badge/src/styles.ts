/* istanbul ignore file */
import { cva } from "class-variance-authority";
import type { BadgeAppearance, BadgeVariant } from "./types";

export const badgeClass = cva(
  "inline-flex items-center font-medium transition-colors font-geist",
  {
    variants: {
      size: {
        "2xs": "h-190 text-2xs px-40 gap-20",
        xs: "h-240 text-xs px-60 gap-20",
        md: "h-360 text-sm px-120 gap-20",
      },
      borderRadius: {
        none: "rounded-none",
        curve: "",
        full: "rounded-lego-badge-full",
      },
    },
    compoundVariants: [
      { size: "2xs", borderRadius: "curve", class: "rounded-lego-badge-sm" },
      { size: "xs", borderRadius: "curve", class: "rounded-lego-badge-sm" },
      { size: "md", borderRadius: "curve", class: "rounded-lego-badge-lg" },
    ],
    defaultVariants: {
      size: "xs",
      borderRadius: "curve",
    },
  },
);

type ToneAppearanceMap = Record<BadgeVariant, Record<BadgeAppearance, string>>;

const toneAppearanceMap: ToneAppearanceMap = {
  neutral: {
    subtle: "bg-slate-50 text-slate-500",
    solid: "bg-slate-900 text-white-500",
    stroke: "bg-slate-100 text-slate-900 border border-slate-300",
  },
  information: {
    subtle:
      "bg-lego-color-surface-brand-tertairy-rest text-lego-color-text-brand-primary-rest",
    solid: "bg-lego-color-surface-brand-primary-rest text-white-500",
    stroke:
      "bg-lego-color-surface-brand-tertairy-rest text-lego-color-text-brand-primary-rest border border-lego-color-border-brand-primary-focus",
  },
  feature: {
    subtle: "bg-pop-purple-50 text-pop-purple-600",
    solid: "bg-pop-purple-600 text-white-500",
    stroke: "bg-pop-purple-50 text-pop-purple-600 border border-pop-purple-200",
  },
  success: {
    subtle: "bg-mint-green-50 text-mint-green-900",
    solid: "bg-green-600 text-white-500",
    stroke: "bg-mint-green-50 text-mint-green-900 border border-mint-green-800",
  },
  warning: {
    subtle: "bg-amber-50 text-amber-600",
    solid: "bg-amber-500 text-white-500",
    stroke: "bg-amber-50 text-amber-600 border border-amber-200",
  },
  error: {
    subtle: "bg-red-50 text-red-700",
    solid: "bg-red-700 text-white-500",
    stroke: "bg-red-50 text-red-700 border border-red-700",
  },
  "sky-surge": {
    subtle: "bg-sky-surge-50 text-sky-surge-600",
    solid: "bg-sky-surge-600 text-slate-900",
    stroke: "bg-sky-surge-50 text-sky-surge-600 border border-sky-surge-200",
  },
  "drive-pink": {
    subtle: "bg-drive-pink-50 text-drive-pink-500",
    solid: "bg-drive-pink-500 text-white-500",
    stroke: "bg-drive-pink-50 text-drive-pink-500 border border-drive-pink-200",
  },
};

export const getToneAppearanceClasses = (
  tone: BadgeVariant,
  appearance: BadgeAppearance,
): string => {
  return toneAppearanceMap[tone][appearance];
};

export const iconClass = cva("flex-shrink-0 flex items-center justify-center", {
  variants: {
    size: {
      "2xs": "w-120 h-120",
      xs: "w-120 h-120",
      md: "w-160 h-160",
    },
  },
  defaultVariants: {
    size: "xs",
  },
});

export const textClass = cva("line-clamp-1", {
  variants: {
    size: {
      "2xs": "text-fs-110",
      xs: "text-fs-130",
      md: "text-fs-130",
    },
  },
  defaultVariants: {
    size: "xs",
  },
});
