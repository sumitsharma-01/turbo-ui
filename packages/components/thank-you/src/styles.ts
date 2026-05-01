import { cva } from "class-variance-authority";

export const contentContainerVariants = cva(
  "relative bg-white flex flex-col items-center overflow-hidden rounded-2xl w-full",
);

export const mediaContainerVariants = cva(
  "bg-white h-[200px] overflow-hidden relative flex flex-col items-center justify-center gap-1 px-8 pt-8 pb-8",
);

export const textContainerVariants = cva(
  "flex flex-col gap-1 items-center justify-center w-full px-6 text-center",
);

export const titleVariants = cva(
  "font-semibold text-fs-170 text-slate-900 text-center w-full whitespace-pre-wrap",
);

export const descriptionVariants = cva(
  "font-medium text-fs-130 text-slate-500 text-center w-full break-words self-stretch",
);

export const bottomTrayVariants = cva(
  "bg-white flex flex-col items-start overflow-clip p-3 relative shadow-[0px_-4px_12px_0px_rgba(0,0,0,0.08)] shrink-0 w-full",
);

export const closeButtonVariants = cva(
  "absolute bg-white flex gap-0 items-center justify-center p-0 right-3 top-3 rounded-full w-8 h-8 z-10",
);
