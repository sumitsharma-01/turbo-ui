import { cva } from "class-variance-authority";

export const carPreviewRootClass = cva(
  "flex flex-col gap-80 bg-no-repeat bg-cover w-full",
);

export const carPreviewContainerClass = cva(
  "flex flex-col gap-80 items-center px-160 pt-160",
);

export const carPreviewWrapperClass = cva(
  "flex flex-col gap-80 items-center w-full",
);

export const carPreviewImageClass = cva("w-1800 h-1440 object-contain");

export const carPreviewTitleClass = cva(
  "font-semibold px-240 text-slate-900 text-center w-full",
);
