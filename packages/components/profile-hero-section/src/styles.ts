import { cva } from "class-variance-authority";

export const containerClass = cva(
  "relative flex w-full flex-col items-start overflow-clip bg-white rounded-t-240",
);

export const profileSectionClass = cva(
  "relative flex w-full flex-col items-center bg-white",
);

export const profileContentClass = cva(
  "relative flex w-full flex-col items-center gap-160 p-120",
);

export const decorativeImageWrapClass = cva(
  "absolute left-1/2 top-0 -translate-x-1/2",
);

export const decorativeImageClass = cva("absolute block size-full");

export const avatarWrapClass = cva("flex w-full flex-col items-center gap-120");

export const thumbnailWrapClass = cva(
  "flex shrink-0 items-center rounded-full p-120 bg-[url('https://static-cdn.cars24.com/qa/cms/2026/04/01/f537261c-d170-4995-925b-0a438a04c49fhero-section-background.svg')] bg-center bg-no-repeat bg-contain",
);

export const avatarRingClass = cva(
  "flex shrink-0 items-end gap-20 rounded-full bg-gradient-to-b from-brand-blue-250 to-brand-blue-300",
);

export const avatarImageWrapClass = cva(
  "relative shrink-0 overflow-hidden rounded-full size-640",
);

export const avatarImageClass = cva(
  "absolute inset-0 size-full rounded-full object-cover",
);

export const avatarInitialClass = cva(
  "flex size-640 shrink-0 items-center justify-center rounded-full bg-slate-200 font-semibold text-fs-200 text-slate-900 uppercase",
);

export const personalDetailsClass = cva(
  "flex w-full flex-col items-center justify-center gap-40 whitespace-nowrap",
);

export const nameClass = cva(
  "shrink-0 overflow-hidden text-ellipsis font-semibold text-fs-150 leading-180 text-slate-900",
);

export const subtitleClass = cva(
  "shrink-0 overflow-hidden text-ellipsis font-normal text-fs-130 leading-180 text-slate-500",
);
