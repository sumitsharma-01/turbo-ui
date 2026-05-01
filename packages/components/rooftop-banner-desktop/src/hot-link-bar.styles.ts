/* istanbul ignore file */
import { cva } from "class-variance-authority";

export const hotLinkBarContainerVariants = cva(
  "w-full transition-colors duration-700 ease-in-out",
  {
    variants: {
      theme: {
        dark: "",
        light: "",
      },
      isScrolled: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        theme: "dark",
        isScrolled: false,
        class: "bg-brand-blue-300",
      },
      {
        theme: "dark",
        isScrolled: true,
        class: "bg-white-500",
      },
      {
        theme: "light",
        isScrolled: false,
        class: "bg-slate-100",
      },
      {
        theme: "light",
        isScrolled: true,
        class: "bg-white-500",
      },
    ],
    defaultVariants: {
      theme: "dark",
      isScrolled: false,
    },
  },
);

export const hotLinkBarVariants = cva(
  "w-full max-w-[90rem] mx-auto overflow-x-auto px-120 sm:px-400 lg:px-880 h-480 flex items-center gap-6 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
  {
    variants: {
      theme: {
        dark: "",
        light: "",
      },
      isScrolled: {
        true: "justify-center",
        false: "",
      },
    },
    defaultVariants: {
      theme: "dark",
      isScrolled: false,
    },
  },
);

export const hotLinkTextVariants = cva(
  "text-fs-150 font-semibold cursor-pointer flex flex-col items-center gap-1 shrink-0 transition-colors duration-300",
  {
    variants: {
      theme: {
        dark: "",
        light: "",
      },
      isScrolled: {
        true: "my-3",
        false: "",
      },
    },
    compoundVariants: [
      {
        theme: "dark",
        isScrolled: false,
        class: "text-white-500",
      },
      {
        theme: "dark",
        isScrolled: true,
        class: "text-slate-900",
      },
      {
        theme: "light",
        isScrolled: false,
        class: "text-slate-900",
      },
      {
        theme: "light",
        isScrolled: true,
        class: "text-slate-900",
      },
    ],
    defaultVariants: {
      theme: "dark",
      isScrolled: false,
    },
  },
);
