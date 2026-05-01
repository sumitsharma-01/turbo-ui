// Toast container/overlay styles - fixed bottom center position
export const toastOverlayVariants =
  "fixed bottom-920 left-1/2 transform -translate-x-1/2 z-9999 pointer-events-none w-max";

// Individual toast styles - black background with white text (maxWidth will be applied dynamically)
export const toastVariants =
  "relative pointer-events-auto flex items-center gap-80 rounded-80 px-140 py-80 shadow-lg bg-slate-900 text-white border border-slate-700";

// Toast content text styles
export const toastTextVariants =
  "flex-1 text-fs-130 font-medium leading-relaxed";

// Icon button styles within toast
export const toastIconButtonVariants =
  "flex items-center justify-center w-200 h-200 rounded-100 cursor-pointer shrink-0 text-slate-300";

// Left icon styles - always clickable
export const toastLeftIconVariants =
  "flex items-center justify-center w-200 h-200 rounded-100 shrink-0 text-slate-300 cursor-pointer";

// Icon styles (for the actual icon elements)
export const toastIconVariants = "text-lg";
