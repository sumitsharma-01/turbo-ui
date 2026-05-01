import { cva } from "class-variance-authority";

export const cardClass = cva(
  "flex flex-col p-120 rounded-2xl bg-white-500 border-[0.5px] border-slate-200 shadow-[0_4px_12px_0_rgba(0,0,0,0.08)]",
);

export const detailItemWrapperClass = cva("flex items-start gap-120");

export const mediaWrapperClass = cva(
  "w-[36px] h-[36px] shrink-0 rounded-xl overflow-hidden relative flex items-center justify-center",
);

export const iconWrapperClass = cva(
  "h-full w-full rounded-lg bg-brand-blue-25 flex items-center justify-center",
);

export const iconClass = cva("text-fs-240");

export const contentWrapperClass = cva("flex flex-col gap-40");

export const titleClass = cva(
  "text-fs-150 leading-tight font-semibold text-slate-900",
);

export const subtitleClass = cva(
  "text-fs-110 leading-snug font-medium text-slate-400",
);

export const dividerClass = cva(
  "my-120 border-t border-dashed border-slate-200",
);

export const ctaWrapperClass = cva(
  "-mx-120 px-120 pt-120 mt-120 border-t border-slate-200 flex flex-col gap-120",
);

export const nativeImageClass = cva(
  "object-cover absolute inset-0 h-full w-full",
);
