import { cva } from "class-variance-authority";

export const fileUploadCardContainerClass = cva(
  "w-full flex flex-col gap-120 px-120 py-120",
  {
    variants: {
      extraPadding: {
        true: "px-240 py-240",
        false: "",
      },
    },
    defaultVariants: {
      extraPadding: false,
    },
  },
);

export const fileUploadCardTitleClass = cva(
  "text-fs-170 font-semibold text-slate-900 line-clamp-1",
);

export const fileUploadCardSubTitleClass = cva(
  "text-fs-130 font-normal text-slate-500 line-clamp-2",
);

export const fileUploadCardSurfaceClass = cva(
  "rounded-160 border-hairline border-slate-200 bg-white-500 p-120 flex flex-col gap-120",
);

export const fileUploadCardRowClass = cva("flex items-center gap-240");

export const fileUploadCardRowTextWrapClass = cva(
  "flex-1 min-w-0 flex flex-col gap-20",
);

export const fileUploadCardItemTitleWrapClass = cva("flex items-center gap-40");

export const fileUploadCardItemTitleClass = cva(
  "text-fs-150 font-semibold text-slate-900 line-clamp-1",
);

export const fileUploadCardDescriptionClass = cva(
  "text-fs-130 font-normal text-slate-500 line-clamp-2",
);

export const fileUploadCardUploadButtonClass = cva(
  "relative w-800 h-800 overflow-hidden rounded-140 border border-dashed inline-flex items-center justify-center clickBlur",
  {
    variants: {
      variant: {
        pending: "border-brand-blue-300 bg-brand-blue-50",
        uploading: "border-drive-pink-400 bg-drive-pink-50",
        uploaded: "border-drive-pink-400 bg-drive-pink-50",
        rejected: "border-red-700 bg-red-50",
      },
    },
    defaultVariants: {
      variant: "pending",
    },
  },
);

export const fileUploadCardUploadIconClass = cva("text-slate-900");

export const fileUploadCardUploadContentClass = cva(
  "relative z-10 inline-flex flex-col items-center justify-center gap-40",
);

export const fileUploadCardUploadLabelClass = cva(
  "text-fs-90 leading-140 font-medium text-slate-900 line-clamp-1",
);

export const fileUploadCardPreviewMediaClass = cva(
  "absolute inset-0 w-full h-full object-cover",
);

export const fileUploadCardUploadingOverlayClass = cva(
  "absolute inset-0 z-20 bg-white-500/50",
);

export const fileUploadCardUploadingSpinnerClass = cva("text-brand-blue-300");

export const fileUploadCardUploadingSpinnerWrapClass = cva(
  "absolute inset-0 z-30 inline-flex items-center justify-center",
);

export const fileUploadCardPreviewActionClass = cva(
  "absolute bottom-20 right-20 z-20 inline-flex h-280 w-280 items-center justify-center rounded-140 border-2 border-white-500 bg-brand-blue-300",
);

export const fileUploadCardPreviewActionIconClass = cva("text-white-500");

export const fileUploadCardDividerClass = cva(
  "h-0 border-t border-dashed border-slate-300",
);

export const fileUploadCardCtaClass = cva(
  "w-full h-400 rounded-120 bg-brand-blue-300 text-white-500 text-fs-150 font-semibold clickBlur",
);
