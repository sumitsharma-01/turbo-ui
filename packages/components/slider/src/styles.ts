import { cva } from "class-variance-authority";

// Main slider container styles
export const sliderContainerClass = cva([
  // Base layout and behavior
  "flex overflow-x-auto scroll-smooth",
  // Scroll snap behavior
  "snap-x snap-mandatory",
  // Hide scrollbars
  "scrollbar-none [&::-webkit-scrollbar]:hidden",
]);

// Individual slide item styles
export const sliderItemClass = cva(
  [
    // Allow content to take full space
    "relative flex-shrink-0",
  ],
  {
    variants: {
      disableSnap: {
        false: "snap-center",
      },
      cardsPerView12: {
        true: "md:min-w-21",
        false: "",
      },
    },
    defaultVariants: {
      disableSnap: false,
      cardsPerView12: false,
    },
  },
);

// Dots container styles (nav); wrapper handles placement for centering)
export const dotsContainerClass = cva(
  [
    "flex h-3 items-center gap-1 px-4 py-0.5",
    "scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
  ],
  {
    variants: {
      placement: {
        outside: "",
        inside: "",
      },
      scrollable: {
        // Exactly 5 dots visible: 5×dot(w-60) + 4×gap(1) + px-4 = 5×0.375rem + 4×0.25rem + 2rem
        true: "overflow-x-auto overflow-y-hidden max-w-[4.875rem] justify-start flex-nowrap",
        false: "justify-center flex-wrap",
      },
    },
    defaultVariants: {
      placement: "outside",
      scrollable: false,
    },
  },
);

// Wrapper around dots nav: centers the strip and handles placement
export const dotsWrapperClass = cva("flex justify-center", {
  variants: {
    placement: {
      outside: "mt-3",
      inside: "absolute bottom-120 left-0 right-0",
    },
  },
  defaultVariants: {
    placement: "outside",
  },
});

// Individual dot styles
export const dotClass = cva(
  [
    "relative aspect-[1] transition-all duration-200",
    "rounded-full bg-white",
    "hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50",
    "cursor-pointer",
  ],
  {
    variants: {
      active: {
        true: "w-60 h-60 opacity-100",
        false: "w-60 h-60 opacity-40",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

// Control button container styles
export const controlButtonClass = cva(
  ["absolute top-1/2 -translate-y-1/2 z-10"],
  {
    variants: {
      position: {
        left: "left-120",
        right: "right-120",
      },
      showGradient: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        position: "left",
        showGradient: true,
        className:
          "bottom-0 !left-[-0.75rem] pl-3 flex h-full w-[80px] items-center justify-start bg-[linear-gradient(270deg,rgba(255,255,255,0.00)_0%,rgba(255,255,255,0.50)_50.05%,#FFF_100%)]",
      },
      {
        position: "right",
        showGradient: true,
        className:
          "bottom-0 !right-[-0.75rem] pr-3 flex h-full w-[80px] items-center justify-end bg-[linear-gradient(90deg,rgba(255,255,255,0.00)_0%,rgba(255,255,255,0.50)_50.05%,#FFF_100%)]",
      },
    ],
    defaultVariants: {
      showGradient: false,
    },
  },
);

export const gradientIconClassName = cva("", {
  variants: {
    showGradient: {
      true: "text-slate-950 text-2xl flex items-center justify-center h-12 w-12 shrink-0 bg-white-alpha-90 rounded-full",
      false: "text-white",
    },
  },
});
