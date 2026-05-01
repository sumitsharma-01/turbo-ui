import { cva } from "class-variance-authority";

export const containerClass =
  "relative flex w-full flex-col items-center justify-center gap-120 text-center";

export const avatarBlockClass =
  "relative isolate flex items-center justify-center";

export const haloVariants = cva(
  "pointer-events-none absolute left-1/2 top-1/2 -z-10 max-w-fit -translate-x-1/2 -translate-y-1/2",
  {
    variants: {
      withRing: {
        true: "h-[124px] w-[124px]",
        false: "h-[108px] w-[108px]",
      },
    },
    defaultVariants: {
      withRing: false,
    },
  },
);

export const ringWrapperVariants = cva(
  "relative inline-flex items-center justify-center rounded-full bg-lego-color-surface-brand-tertiary-rest",
  {
    variants: {
      size: {
        small: "p-80",
        medium: "p-120",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);

export const ringSvgClass =
  "pointer-events-none absolute inset-0 h-full w-full";

export const ringTextClass = "fill-lego-color-text-brand-primary-rest";

export const nameClass =
  "truncate text-fs-150 font-semibold leading-tight text-lego-color-text-primary-rest";

export const subtitleTextClass =
  "truncate text-fs-130 font-normal leading-snug text-lego-color-text-secondary-rest";

export const subtitleLinkClass =
  "truncate text-fs-130 font-semibold leading-snug text-lego-color-text-brand-primary-rest underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lego-color-surface-brand-primary-rest";

export const nameSubtitleGroupClass = "flex flex-col items-center gap-40";
