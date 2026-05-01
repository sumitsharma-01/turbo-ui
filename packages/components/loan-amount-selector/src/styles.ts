import { cva } from "class-variance-authority";

export const containerVariants = cva(
  "relative flex items-center justify-center w-full p-40 md:p-80",
  {
    variants: {
      theme: {
        light: "bg-white",
        dark: "bg-slate-900",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// White background ring - always visible with inner shadow
export const grayRingVariants = cva(
  "absolute rounded-full w-full h-full bg-white shadow-[0_2px_6px_5px_rgba(80,80,80,0.05)_inset]",
  {
    variants: {
      theme: {
        light: "bg-white shadow-[0_2px_6px_5px_rgba(80,80,80,0.05)_inset]",
        dark: "bg-slate-700 shadow-[0_2px_6px_5px_rgba(0,0,0,0.3)_inset]",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Outer ring - with proper radial gradients (filled portion) and inner shadow
export const sliderRingVariants = cva(
  "absolute rounded-full w-full h-full shadow-[0_2px_6px_5px_rgba(80,80,80,0.05)_inset]",
  {
    variants: {
      theme: {
        light:
          "[background:radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0)_83.56%,rgba(255,255,255,0.10)_100%),radial-gradient(49.74%_51.65%_at_51.65%_50.17%,#5E4BFF_0%,#4023DF_60.73%,#5A31F4_76%,#6244FF_82.78%,#5434EC_90.05%,#593CE6_98.08%)] shadow-[0_2px_6px_5px_rgba(80,80,80,0.05)_inset]",
        dark: "[background:radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0)_83.56%,rgba(255,255,255,0.10)_100%),radial-gradient(49.74%_51.65%_at_51.65%_50.17%,#5E4BFF_0%,#4023DF_60.73%,#5A31F4_76%,#6244FF_82.78%,#5434EC_90.05%,#593CE6_98.08%)] shadow-[0_2px_6px_5px_rgba(0,0,0,0.3)_inset]",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Inner white circle with drop shadow (outer shadow)
export const innerCircleVariants = cva(
  "absolute rounded-full flex flex-col items-center justify-center bg-white shadow-[0_0_10px_4px_rgba(80,80,80,0.10)]",
  {
    variants: {
      theme: {
        light: "bg-white shadow-[0_0_10px_4px_rgba(80,80,80,0.10)]",
        dark: "bg-slate-900 shadow-[0_0_10px_4px_rgba(0,0,0,0.3)]",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Slider handle - outermost circle (1st layer)
export const sliderHandleOuterVariantsBefore = cva(
  `
    relative rounded-full w-full h-full bg-transparent shadow-none
    before:content-[''] before:absolute before:inset-0 before:rounded-full before:shadow-none
    before:[background:linear-gradient(135deg,#593CE6_0%,#5434EC_50%,#6244FF_100%)]
    before:[background:linear-gradient(135deg,color(display-p3_0.349_0.2353_0.902)_0%,color(display-p3_0.3294_0.2039_0.9255)_50%,color(display-p3_0.3843_0.2667_1)_100%)]
  `,
);

export const sliderHandleOuterVariants = cva(
  "absolute rounded-full w-full h-full [background:linear-gradient(180deg,#E1E1E1_0%,#FFF_100%)] shadow-[0_5px_4px_0_#FFF_inset,0_-3px_4px_0_#D9D9D9_inset]",
  {
    variants: {
      theme: {
        light:
          "[background:linear-gradient(180deg,#E1E1E1_0%,#FFF_100%)] shadow-[0_5px_4px_0_#FFF_inset,0_-3px_4px_0_#D9D9D9_inset]",
        dark: "[background:linear-gradient(180deg,#555_0%,#333_100%)] shadow-[0_5px_4px_0_rgba(255,255,255,0.1)_inset,0_-3px_4px_0_rgba(0,0,0,0.5)_inset]",
      },
    },
    defaultVariants: { theme: "light" },
  },
);

// Slider handle - middle circle (2nd layer)
export const sliderHandleMiddleVariants = cva(
  "absolute rounded-full w-full h-full [background:linear-gradient(180deg,#EDEDED_0%,#FFF_100%)] [background:linear-gradient(180deg,color(display-p3_0.9285_0.9285_0.9285)_0%,color(display-p3_1_1_1)_100%)] shadow-none",
  {
    variants: {
      theme: {
        light:
          "[background:linear-gradient(180deg,#E1E1E1_0%,#FFF_100%)] [background:linear-gradient(180deg,color(display-p3_0.882_0.882_0.882)_0%,color(display-p3_1_1_1)_100%)] shadow-none",

        dark: "[background:linear-gradient(180deg,#555_0%,#333_100%)] [background:linear-gradient(180deg,color(display-p3_0.333_0.333_0.333)_0%,color(display-p3_0.2_0.2_0.2)_100%)] shadow-none",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Slider handle - inner circle (3rd layer)
export const sliderHandleInnerVariants = cva(
  "absolute rounded-full w-full h-full [background:linear-gradient(180deg,#E1E1E1_0%,#FFF_100%)] [background:linear-gradient(180deg,color(display-p3_0.882_0.882_0.882)_0%,color(display-p3_1_1_1)_100%)] shadow-[0_0_2.3px_0_rgba(0,0,0,0.25)] shadow-[0_0_2.3px_0_color(display-p3_0_0_0_/_0.25)]",
  {
    variants: {
      isGrabbing: {
        true: "cursor-grabbing scale-110",
        false: "cursor-grab",
      },
      theme: {
        light:
          "[background:linear-gradient(180deg,#E1E1E1_0%,#FFF_100%)] [background:linear-gradient(180deg,color(display-p3_0.882_0.882_0.882)_0%,color(display-p3_1_1_1)_100%)] shadow-[0_0_2.3px_0_rgba(0,0,0,0.25)] shadow-[0_0_2.3px_0_color(display-p3_0_0_0_/_0.25)]",

        dark: "[background:linear-gradient(180deg,#666_0%,#444_100%)] [background:linear-gradient(180deg,color(display-p3_0.4_0.4_0.4)_0%,color(display-p3_0.266_0.266_0.266)_100%)] shadow-[0_0_2.3px_0_rgba(0,0,0,0.35)] shadow-[0_0_2.3px_0_color(display-p3_0_0_0_/_0.35)]",
      },
    },
    defaultVariants: {
      isGrabbing: false,
      theme: "light",
    },
  },
);

// Container for the handle
export const sliderHandleContainerVariants = cva(
  "absolute select-none touch-none",
  {
    variants: {
      isMounted: {
        true: "transition-all",
        false: "",
      },
    },
    defaultVariants: {
      isMounted: false,
    },
  },
);

// Amount text - 32px Bold Display3, brand-blue-800
// Responsive: smaller on mobile, larger on desktop
export const amountTextVariants = cva(
  "font-bold text-center whitespace-nowrap",
  {
    variants: {
      theme: {
        light: "text-brand-blue-800",
        dark: "text-white",
      },
      size: {
        small: "text-fs-170 md:text-fs-190",
        medium: "text-fs-200 md:text-fs-240",
        large: "text-fs-320 md:text-fs-400",
      },
      isMounted: {
        true: "transition-all",
        false: "",
      },
    },
    defaultVariants: {
      theme: "light",
      size: "medium",
      isMounted: false,
    },
  },
);

// Manual entry button - below amount, with keyboard icon
// Responsive: slightly larger touch target on mobile
export const manualEntryButtonVariants = cva(
  "mt-20 flex flex-col items-center gap-10 border-none bg-transparent cursor-pointer font-semibold text-fs-110 md:text-fs-120",
  {
    variants: {
      theme: {
        light: "text-brand-blue-300 hover:text-brand-blue-400",
        dark: "text-brand-blue-200 hover:text-brand-blue-100",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Underline below manual entry text
export const manualEntryUnderlineVariants = cva("w-full h-[1px]", {
  variants: {
    theme: {
      light: "bg-brand-blue-300",
      dark: "bg-brand-blue-200",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

// Scale marker nodes - positioned in the MIDDLE of the ring
// Active = gray (ahead of gauge), Inactive = hidden/covered by gauge
export const nodeVariants = cva("absolute rounded-full w-1 h-1", {
  variants: {
    isActive: {
      true: "bg-slate-300 ",
      false: "opacity-0",
    },
    theme: {
      light: "",
      dark: "",
    },
    isMounted: {
      true: "transition-colors",
      false: "",
    },
  },
  compoundVariants: [
    {
      isActive: true,
      theme: "dark",
      class: "bg-slate-600",
    },
  ],
  defaultVariants: {
    isActive: false,
    theme: "light",
    isMounted: false,
  },
});

// Gauge container - responsive sizing
export const gaugeContainerVariants = cva("relative mx-auto flex-shrink-0", {
  variants: {
    isMounted: {
      true: "transition-all",
      false: "",
    },
  },
  defaultVariants: {
    isMounted: false,
  },
});

// Chevron icon styling
export const chevronIconVariants = cva("flex flex-col gap-[1px]", {
  variants: {
    theme: {
      light: "[&_path]:stroke-[#9CA3AF]",
      dark: "[&_path]:stroke-slate-400",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});
