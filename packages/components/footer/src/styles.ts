import { cva, type VariantProps } from "class-variance-authority";

// Unified theme colors - single source of truth
const themeColors = {
  variants: {
    theme: {
      light: "bg-slate-100 text-gray-900",
      dark: "bg-black text-white",
    },
  },
  defaultVariants: {
    theme: "light" as const,
  },
} as const;

// Main footer container
export const footerVariants = cva("w-full", themeColors);

// Hero section - inherits theme colors
export const heroSectionVariants = cva("relative w-full", themeColors);

// Removed heroBackgroundVariants - redundant with heroSectionVariants

export const heroContentVariants =
  "relative flex flex-col items-start justify-center gap-2 pl-3 pr-10 py-7";

export const heroTitleVariants = cva(
  "text-7xl font-bold leading-tight tracking-tighter",
  {
    variants: {
      theme: {
        light:
          "bg-gradient-to-t from-brand-blue-300 to-brand-blue-300 bg-clip-text text-transparent",
        dark: "text-white-500",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Removed heroGradientTextVariants - gradient integrated into heroTitleVariants

export const heroSubtitleVariants = cva("text-lg font-medium", {
  variants: {
    theme: {
      light: "text-slate-500",
      dark: "text-brand-blue-200",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

export const footerContainerVariants =
  "flex flex-col w-full items-start gap-6 px-3 py-6 mx-auto";

// Links sections - mobile-only, two columns side by side
export const linksContainerVariants = "w-full grid grid-cols-2 gap-x-4 gap-y-6";

export const linkSectionVariants = "flex flex-col items-start gap-4";

export const sectionTitleVariants = cva(
  "text-lg font-semibold uppercase tracking-wide",
  {
    variants: {
      theme: {
        light: "text-slate-500",
        dark: "text-brand-blue-200",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const linkListVariants = cva("w-full", {
  variants: {
    layout: {
      list: "space-y-3", // Standard vertical list
      grid: "grid grid-cols-2 gap-2", // Grid layout for sections with many links
    },
  },
  defaultVariants: {
    layout: "list",
  },
});

export const linkVariants = cva("block text-sm", {
  // 14px = text-sm
  variants: {
    theme: {
      light: "text-gray-800 hover:text-blue-600",
      dark: "text-white-500 hover:text-brand-blue-200",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

// Remove help-specific variants - will use standard linkSectionVariants, linkListVariants, and linkVariants

// Social media section (reuses linkSectionVariants for consistency)

// Removed socialLinksVariants, socialLinkVariants, containerVariants
// Using simple inline classes instead

// Consolidated divider/border variant
export const dividerVariants = cva("h-px mb-6", {
  variants: {
    theme: {
      light: "bg-gray-200",
      dark: "bg-white-alpha-20",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

// Simplified text variants - removed complex compoundVariants
export const textVariants = cva("", {
  variants: {
    theme: {
      light: "text-gray-600",
      dark: "text-white-500",
    },
    variant: {
      body: "",
      caption: "text-xs", // 12px for copyright
    },
  },
  defaultVariants: {
    theme: "light",
    variant: "body",
  },
});

// Removed iconVariants and interactiveVariants
// Using simple inline classes instead

// Export variant props types
export type FooterVariantProps = VariantProps<typeof footerVariants>;
export type LinkVariantProps = VariantProps<typeof linkVariants>;
