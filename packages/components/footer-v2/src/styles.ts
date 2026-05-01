import { cva, type VariantProps } from "class-variance-authority";

// Unified theme colors - single source of truth
const themeColors = {
  variants: {
    theme: {
      light: "bg-slate-100 text-gray-900",
      dark: "bg-brand-blue-700 text-white",
    },
  },
  defaultVariants: {
    theme: "light" as const,
  },
} as const;

// Outer wrapper for full-width background
export const footerWrapperVariants = cva("w-full", themeColors);

// Main footer container with max-width
export const footerVariants = cva(
  "w-full max-w-[90rem] mx-auto flex flex-col md:grid md:grid-cols-3 md:items-start px-2 md:px-880",
  {
    variants: {
      theme: {
        light: "",
        dark: "",
      },
    },
    defaultVariants: {
      theme: "light" as const,
    },
  },
);

// Hero section
export const heroSectionVariants = cva("relative w-full", themeColors);

// Left column container for desktop (Hero + Certification + Corporate + Social)
export const leftColumnVariants = cva(
  "flex flex-col md:gap-8 mr-2 md:mr-3",
  themeColors,
);

// Removed heroBackgroundVariants - redundant with heroSectionVariants

export const heroContentVariants =
  "relative flex flex-col items-start justify-center gap-2 pl-3 pr-10 pt-7 pb-3 md:pb-0";

export const heroTitleVariants = cva(
  "text-4xl md:text-7xl font-bold md:font-semibold leading-tight md:leading-[1]! tracking-tighter space-y-2 whitespace-pre-line",
  {
    variants: {
      theme: {
        light: "text-slate-900",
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

export const heroDescriptionVariants = cva(
  "text-lg md:text-lg font-semibold md:font-semibold font-medium whitespace-pre-line mt-2 md:mt-3",
  {
    variants: {
      theme: {
        light: "text-slate-500",
        dark: "text-white-400",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const footerContainerVariants =
  "w-full grid gap-x-6 gap-y-6 \
   grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] \
   xl:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] \
   sm:gap-x-11 sm:gap-y-8 px-3 py-6 mx-auto \
   md:col-span-2 md:row-span-2 md:col-start-2 md:row-start-1 md:justify-end";

export const socialAppVariants = "flex flex-col gap-6 pl-3 md:gap-8";

export const globalSectionVariants = "w-full px-3 py-6 mx-auto md:col-span-3";

export const linkSectionVariants = "flex flex-col items-start gap-3";

export const sectionTitleVariants = cva(
  "text-fs-150 font-semibold md:text-sm md:font-medium tracking-wide",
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

// Consolidated divider/border variant
export const dividerVariants = cva("h-px mb-6", {
  variants: {
    theme: {
      light: "bg-gray-200 md:bg-slate-200",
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
      light: "text-gray-900",
      dark: "text-white-500",
    },
    variant: {
      body: "",
      caption: "text-fs-150 md:text-sm font-normal leading-5", // 15px mobile, 14px desktop
    },
  },
  defaultVariants: {
    theme: "light",
    variant: "body",
  },
});

// Global Section specific variants
export const globalTitleVariants = cva(
  "whitespace-nowrap text-fs-150 md:text-sm font-normal leading-5",
  {
    variants: {
      theme: {
        light: "text-gray-900",
        dark: "text-white-500",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const globalLinkVariants = cva(
  "text-fs-150 md:text-sm hover:opacity-80 flex items-center gap-2",
  {
    variants: {
      theme: {
        light: "text-gray-900 font-normal md:font-medium",
        dark: "text-white-500",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Export variant props types
export type FooterV2VariantProps = VariantProps<typeof footerVariants>;
