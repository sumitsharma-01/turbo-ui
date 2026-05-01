import { cva } from "class-variance-authority";

// Root container styles
export const rootClass = cva("w-full px-120");

const secondaryTextModeVariants: Record<string, string> = {
  light: "text-slate-500",
  dark: "text-white-alpha-80",
};

// Card styles - simplified with fixed rounded-lg
export const cardContainerClass = cva(
  "relative w-full overflow-hidden cursor-pointer",
);

export const imageClass = cva("w-full h-full object-cover md:object-contain", {
  variants: {
    cardsPerView12: {
      true: "object-contain",
      false: "object-cover",
    },
  },
  defaultVariants: {
    cardsPerView12: false,
  },
});

export const overlayContainerClass = cva("absolute flex flex-col", {
  variants: {
    textPlacement: {
      inside: "justify-start items-start",
      outside: "items-end",
    },
    largePadding: {
      true: "inset-120 md:inset-180",
      false: "inset-100 md:inset-180",
    },
  },
  defaultVariants: {
    textPlacement: "outside",
    largePadding: false,
  },
});

// Content overlay styles
export const overlayClass = cva("p-80", {
  variants: {
    textPlacement: {
      inside:
        "absolute top-0 left-0 right-0 bg-gradient-to-b from-neutral-900/80 to-transparent flex justify-between items-start",
      outside: "relative mt-80 text-center",
    },
  },
  defaultVariants: {
    textPlacement: "outside",
  },
});

// Shared text placement and theme variants
const textPlacementVariants = {
  inside: "text-start",
  outside: "text-center",
};

const itemThemeVariants: Record<string, string> = {
  light: "text-slate-900",
  dark: "text-white",
};

// Text styles
export const titleClass = cva("line-clamp-2", {
  variants: {
    itemTheme: itemThemeVariants,
    textPlacement: {
      ...textPlacementVariants,
      inside: "text-start font-semibold w-4/5!",
      outside: "font-semibold pt-40",
    },
    textAlignment: {
      center: "text-center",
      left: "text-left",
    },
    size: {
      sm: "text-fs-130", // Mobile: 13px
      md: "text-fs-150", // Mobile: 15px
      xs: "text-fs-150", // Mobile: 17px
    },
    desktopSize: {
      xs: "md:text-base", // Desktop: 16px
      sm: "md:text-fs-200", // Desktop: 16px
      md: "md:text-fs-200", // Desktop: 20px
      lg: "md:text-fs-280", // Desktop: 20px
    },
  },
  compoundVariants: [
    {
      desktopSize: "md",
      textPlacement: "inside",
      className: "text-start line-clamp-2 md:font-medium!",
    },
    {
      desktopSize: "sm",
      textPlacement: "outside",
      className: "line-clamp-2 md:text-base!",
    },
    {
      textPlacement: "inside",
      className: "text-start",
    },
  ],
  defaultVariants: {
    itemTheme: "light",
    textPlacement: "outside",
    textAlignment: "center",
    size: "md",
    desktopSize: "md",
  },
});

export const descriptionClass = cva(
  "text-fs-130 line-clamp-3 md:line-clamp-4 max-w-full!",
  {
    variants: {
      itemTheme: secondaryTextModeVariants,
      textPlacement: {
        inside: "text-start text-slate-500 w-4/5!",
        outside: "",
      },
      textAlignment: {
        center: "text-center",
        left: "text-left",
      },
      size: {
        sm: "text-fs-110", // Mobile: 11px
        md: "text-fs-130", // Mobile: 13px
        xs: "text-fs-130", // Mobile: 15px
      },
      desktopSize: {
        sm: "md:text-base", // Desktop: 16px
        md: "md:text-base", // Desktop: 16px
        lg: "md:text-base", // Desktop: 16px
        xs: "md:text-base", // Desktop: 16px
      },
    },
    compoundVariants: [
      {
        textPlacement: "inside",
        className: "text-start",
      },
    ],
    defaultVariants: {
      itemTheme: "light",
      textPlacement: "outside",
      textAlignment: "center",
      size: "md",
      desktopSize: "md",
    },
  },
);
