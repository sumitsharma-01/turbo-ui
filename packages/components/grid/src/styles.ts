import { cva } from "class-variance-authority";

// Layout classes
export const gridLayoutClass = "grid w-full";
export const gridItemClass = "w-full overflow-hidden flex flex-col self-start";
export const gridItemImageClass = cva("w-full h-full md:object-contain", {
  variants: {
    objectProperty: {
      cover: "object-cover",
      contain: "object-contain",
      fill: "object-fill",
      none: "object-none",
      "scale-down": "object-scale-down",
    },
  },
  defaultVariants: {
    objectProperty: "cover",
  },
});
export const gridItemTagOutsideClass = cva("absolute flex items-center", {
  variants: {
    largePadding: {
      true: "top-120 right-120",
      false: "top-80 right-80",
    },
  },
  defaultVariants: {
    largePadding: false,
  },
});

// Content container class
export const gridItemContentClass = cva("p-80", {
  variants: {
    textPlacement: {
      inside: "absolute top-0 left-0 right-0 flex flex-col items-start",
      outside: "relative",
      outsideStart: "relative",
    },
    largePadding: {
      true: "p-120 md:p-6",
      false: "p-2.5 md:p-4.5",
    },
  },
  defaultVariants: {
    textPlacement: "outside",
    largePadding: false,
  },
});

const gridItemTitleClassOutSide = "pt-40 md:pt-120";

// Unified title class that handles all placement and theme combinations
export const gridItemTitleClass = cva("line-clamp-2 font-semibold", {
  variants: {
    textPlacement: {
      inside: "text-start mr-40 w-4/5!",
      outside: gridItemTitleClassOutSide,
      outsideStart: `${gridItemTitleClassOutSide} text-start`,
    },
    textAlignment: {
      center: "text-center",
      left: "text-left",
    },
    itemTheme: {
      light: "text-slate-900",
      dark: "text-white-500",
    },
    size: {
      sm: "text-fs-130 md:text-fs-200",
      md: "text-fs-150 md:text-fs-280",
      xs: "text-fs-130 md:text-fs-200",
      xxs: "text-fs-130 md:text-base",
    },
  },
  compoundVariants: [
    {
      textPlacement: "inside",
      className: "text-start",
    },
    {
      textPlacement: "outsideStart",
      className: "text-start",
    },
    {
      size: "sm",
      textPlacement: "inside",
      className: "line-clamp-2",
    },
    {
      size: "md",
      textPlacement: "inside",
      className: "line-clamp-none",
    },
    {
      size: "xs",
      textPlacement: "inside",
      className: "line-clamp-2 md:font-medium!",
    },
    {
      size: "xxs",
      textPlacement: "inside",
      className: "line-clamp-2",
    },
    {
      size: "sm",
      textPlacement: "outside",
      className: "line-clamp-2",
    },
    {
      size: "md",
      textPlacement: "outside",
      className: "line-clamp-2",
    },
    {
      size: "xs",
      textPlacement: "outside",
      className: "line-clamp-2",
    },
    {
      size: "xxs",
      textPlacement: "outside",
      className: "line-clamp-2",
    },
  ],

  defaultVariants: {
    textPlacement: "outside",
    textAlignment: "center",
    itemTheme: "light",
    size: "sm",
  },
});

// Unified description class that handles all placement and theme combinations
export const gridItemDescriptionClass = cva(
  "text-fs-130 md:text-base md:mt-40 line-clamp-2 md:line-clamp-4 w-full md:max-w-full!",
  {
    variants: {
      textPlacement: {
        inside: "w-4/5!",
        outside: "",
        outsideStart: "text-start",
      },
      textAlignment: {
        center: "text-center",
        left: "text-left",
      },
      itemTheme: {
        light: "text-slate-500",
        dark: "text-white-alpha-80",
      },
    },
    compoundVariants: [
      {
        textPlacement: "inside",
        className: "text-start",
      },
      {
        textPlacement: "outsideStart",
        className: "text-start max-w-full!",
      },
    ],
    defaultVariants: {
      textPlacement: "outside",
      textAlignment: "center",
      itemTheme: "light",
    },
  },
);
