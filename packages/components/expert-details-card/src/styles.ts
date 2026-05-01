import { cva } from "class-variance-authority";

export const widgetContainerClass = cva("w-full px-120 py-120");

export const containerClass = cva(
  "w-full bg-white border-[0.5px] border-solid border-slate-200 rounded-160 overflow-clip flex flex-col items-center justify-center",
);

export const widgetHeaderWrapClass = cva("w-full mb-160");

export const contentSectionClass = cva("w-full flex flex-col items-start", {
  variants: {
    hasBottomSection: {
      true: "gap-80 px-120 pt-120 pb-80",
      false: "p-120",
    },
  },
  defaultVariants: {
    hasBottomSection: true,
  },
});

export const profileRowClass = cva("w-full flex items-start gap-120");

export const slotClass = cva(
  "size-400 relative shrink-0 overflow-clip rounded-full flex items-center justify-center border-hairline border-slate-200 bg-[#fbfafa]",
);

export const slotImageClass = cva("size-full object-cover");

export const slotIconWrapClass = cva(
  "size-full inline-flex items-center justify-center",
);

export const slotIconClass = cva("text-drive-pink-400 leading-none");

export const profileContentClass = cva(
  "flex flex-1 min-w-0 flex-col items-start",
);

export const textBlockClass = cva("w-full flex flex-col items-start gap-20");

export const badgeClass = cva(
  "inline-flex items-center gap-40 rounded-full bg-mint-green-50 px-80 py-40",
);

export const badgeMediaClass = cva("size-140 object-contain shrink-0");

export const badgeIconClass = cva("size-140 shrink-0 text-mint-green-900");

export const badgeTextClass = cva(
  "font-medium text-fs-130 leading-180 text-mint-green-900",
);

export const titleClass = cva(
  "w-full font-semibold text-fs-150 leading-180 text-slate-900 line-clamp-1",
);

export const descriptionClass = cva(
  "w-full font-medium text-fs-130 leading-180 text-slate-500 line-clamp-1",
);

export const dividerWrapClass = cva("w-full py-40");

export const dividerLineClass = cva(
  "w-full h-0 border-t border-dashed border-slate-200",
);

export const bottomSectionClass = cva(
  "w-full px-120 pb-120 flex flex-col items-start gap-80",
);

export const infoStripClass = cva("w-full flex items-center gap-60");

export const infoStripIconClass = cva("size-160 shrink-0 text-slate-500");

export const infoStripTextClass = cva(
  "font-medium text-fs-130 leading-180 text-slate-500",
);
