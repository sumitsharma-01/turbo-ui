import { cva } from "class-variance-authority";

const stepperVariantColors = {
  active: "bg-brand-blue-300",
  completed: "bg-green-600",
  upcoming: "bg-brand-blue-50",
  error: "bg-red-700",
  warning: "bg-amber-600",
} as const;

export const stepperListClass = cva("flex flex-col items-start w-full");

export const stepperRowClass = cva(
  "flex items-center gap-120 w-full transition-opacity duration-150 ease-in-out",
  {
    variants: {
      size: {
        small: "",
        medium: "",
        large: "",
      },
      visibility: {
        steady: "opacity-100",
        enter: "opacity-0",
        exit: "opacity-0",
      },
    },
    defaultVariants: {
      size: "small",
      visibility: "steady",
    },
  },
);

export const stepperIndicatorColumnClass = cva(
  "flex flex-col items-center self-stretch w-400",
  {
    variants: {
      size: {
        small: "",
        medium: "",
        large: "pb-40",
      },
    },
    defaultVariants: {
      size: "small",
    },
  },
);

export const stepperConnectorClass = cva("w-0.5 flex-1 min-h-40", {
  variants: {
    size: {
      small: "",
      medium: "",
      large: "-mb-40",
    },
    variant: stepperVariantColors,
    hidden: {
      true: "opacity-0",
      false: "",
    },
  },
  defaultVariants: {
    size: "small",
    variant: "active",
    hidden: false,
  },
});

export const stepperDotClass = cva(
  "shrink-0 flex items-center justify-center rounded-full relative",
  {
    variants: {
      size: {
        small: "w-200 h-200",
        medium: "w-200 h-200",
        large: "w-400 h-400 -mb-40",
      },
      variant: {
        active: "bg-brand-blue-300",
        completed: "bg-green-600",
        upcoming: "bg-brand-blue-50",
        error: "bg-red-700",
        warning: "bg-amber-600",
      },
      disabledCircle: {
        true: "bg-transparent",
        false: "",
      },
    },
    defaultVariants: {
      size: "small",
      variant: "active",
      disabledCircle: false,
    },
  },
);

export const stepperDisabledDotInnerClass = cva(
  "relative z-10 w-120 h-120 rounded-full border-2 bg-transparent",
  {
    variants: {
      variant: {
        active: "border-brand-blue-300",
        completed: "border-green-600",
        upcoming: "border-brand-blue-50",
        error: "border-red-700",
        warning: "border-amber-600",
      },
    },
    defaultVariants: {
      variant: "upcoming",
    },
  },
);

export const stepperDisabledDotMarkerClass = cva(
  "absolute left-1/2 w-0.5 h-40 -translate-x-1/2",
  {
    variants: {
      position: {
        top: "top-0",
        bottom: "bottom-0",
      },
      variant: stepperVariantColors,
    },
    defaultVariants: {
      position: "top",
      variant: "upcoming",
    },
  },
);

export const stepperDotInnerClass = cva(
  "w-320 h-320 rounded-full flex items-center justify-center",
  {
    variants: {
      variant: stepperVariantColors,
    },
    defaultVariants: {
      variant: "active",
    },
  },
);

export const stepperIconClass = cva("", {
  variants: {
    variant: {
      active: "text-white-500",
      completed: "text-white-500",
      upcoming: "text-brand-blue-200",
      error: "text-white-500",
      warning: "text-white-500",
    },
  },
  defaultVariants: {
    variant: "active",
  },
});

export const stepperContentClass = cva(
  "flex-1 flex flex-col items-start py-80",
  {
    variants: {
      size: {
        small: "",
        medium: "",
        large: "gap-40",
      },
    },
    defaultVariants: {
      size: "small",
    },
  },
);

export const stepperTextGroupClass = cva("flex flex-col items-start w-full", {
  variants: {
    size: {
      small: "",
      medium: "",
      large: "",
    },
  },
  defaultVariants: {
    size: "small",
  },
});

export const stepperTitleClass = cva("w-full line-clamp-1", {
  variants: {
    size: {
      small: "text-fs-150 leading-180 font-medium",
      medium: "text-fs-150 leading-180 font-medium",
      large: "text-fs-190 leading-230 font-semibold",
    },
    variant: {
      active: "text-slate-900",
      completed: "text-slate-900",
      upcoming: "text-slate-400",
      error: "text-red-700",
      warning: "text-slate-900",
    },
  },
  defaultVariants: {
    size: "small",
    variant: "active",
  },
});

export const stepperMetaClass = cva("w-full line-clamp-1", {
  variants: {
    size: {
      small: "text-fs-110 leading-170 font-normal",
      medium: "text-fs-110 leading-170 font-normal",
      large: "text-fs-130 leading-180 font-medium",
    },
    variant: {
      active: "text-slate-500",
      completed: "text-slate-500",
      upcoming: "text-slate-400",
      error: "text-slate-500",
      warning: "text-slate-500",
    },
  },
  compoundVariants: [
    {
      size: "large",
      variant: "upcoming",
      class: "text-slate-300",
    },
  ],
  defaultVariants: {
    size: "small",
    variant: "active",
  },
});

export const stepperCtaClass = cva(
  "inline-flex items-center gap-20 h-180 text-fs-130 leading-180 font-semibold text-brand-blue-300 clickBlur",
);

export const stepperCtaIconClass = cva("text-brand-blue-300");

export const upperZoneContainerClass = cva(
  "relative flex w-full flex-col items-center mb-120",
);

export const upperZoneTopStripClass = cva(
  "w-full h-[9.5625rem] bg-brand-blue-300",
);

export const upperZoneHeaderClass = cva(
  "absolute top-160 left-120 right-120 flex items-center justify-between",
);

export const upperZoneTitleClass = cva(
  "text-fs-130 font-medium text-brand-blue-100 uppercase line-clamp-1",
);

export const upperZoneToggleClass = cva(
  "inline-flex items-center gap-20 h-180 font-semibold text-white-500 clickBlur",
  {
    variants: {
      size: {
        sm: "text-fs-130",
        md: "text-fs-150",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  },
);

export const upperZoneCardClass = cva(
  "w-full h-full -mt-[6.5625rem] bg-white-500 border border-slate-300 rounded-160 overflow-hidden transition-[height] duration-200 ease-in-out",
);
