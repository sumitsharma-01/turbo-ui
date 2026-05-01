import { cva } from "class-variance-authority";

export const containerClass = cva(
  "flex flex-col items-start gap-120 p-120 w-full sm:px-400 lg:px-880 md:py-240 md:gap-160",
);

export const contentWrapperClass = cva(
  "flex flex-col items-start gap-80 self-stretch md:gap-160",
);

export const cardContainerClass = cva(
  "w-full border border-slate-200 rounded-160 p-120 bg-white flex flex-col gap-80 md:rounded-240 md:p-240 md:gap-160",
);

// Desktop: header section (user + rating) side by side
export const headerSectionClass = cva(
  "flex flex-col gap-80 self-stretch md:flex-row md:items-center md:justify-between md:gap-120",
);

export const userSectionClass = cva(
  "flex justify-center items-center gap-120 self-stretch md:flex-1 md:min-w-0 md:justify-start",
);

export const avatarImageClass = cva(
  "w-320 h-320 rounded-full object-cover shrink-0 md:w-480 md:h-480",
);

export const avatarInitialsClass = cva(
  "w-320 h-320 rounded-full bg-slate-900 flex items-center justify-center shrink-0 md:w-480 md:h-480",
);

export const avatarInitialsTextClass = cva(
  "text-fs-120 font-semibold text-white leading-[1.36] md:text-fs-210",
);

export const userInfoClass = cva("flex-1 min-w-0 flex flex-col gap-40");

export const userTitleClass = cva(
  "text-fs-130 md:text-base md:font-semibold font-medium leading-4 text-slate-900 line-clamp-1 md:font-semibold md:leading-5",
);

export const userDescriptionClass = cva(
  "text-fs-110 md:text-sm font-normal leading-4 text-slate-500 line-clamp-4 md:leading-[21px] flex items-center gap-40",
);

export const ratingSectionClass = cva(
  "flex items-center gap-80 self-stretch md:flex-col md:items-end md:gap-60",
);

export const ratingContainerClass = cva("flex items-center gap-60 md:gap-120");

export const ratingDescriptionClass = cva(
  "text-fs-110 md:text-sm font-normal leading-4 text-slate-500 flex-1 min-w-0 line-clamp-3 md:leading-[21px]",
);

export const bodySectionClass = cva(
  "flex flex-col items-start gap-1 md:gap-2 self-stretch",
);

export const bodyHeaderClass = cva(
  "text-fs-150 font-semibold leading-4 text-slate-900 line-clamp-2 md:text-fs-200 md:leading-6",
);

export const bodyDescriptionWrapperClass = cva(
  "flex flex-col gap-60 md:gap-80",
);

export const bodyDescriptionClass = cva(
  "text-fs-130 font-normal leading-4 text-slate-900 md:text-sm md:leading-[21px]",
  {
    variants: {
      expanded: {
        true: "",
        false: "line-clamp-4",
      },
    },
    defaultVariants: {
      expanded: false,
    },
  },
);

export const helperTextClass = cva(
  "text-fs-110 font-normal leading-4 text-slate-500 md:text-text-sm md:leading-[21px]",
);

export const starRatingContainerClass = cva("flex items-center");

export const starRatingIconClass = cva("text-fs-160 md:text-2xl");

// Divider styles
export const dividerClass = cva("w-full border-b border-slate-200");
