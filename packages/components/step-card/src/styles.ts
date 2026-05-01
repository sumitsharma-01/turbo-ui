import { cva } from "class-variance-authority";

/**
 * Main card container styles
 * - White background, rounded corners, subtle shadow
 * - Border: tertiary focus color
 */
export const stepCardContainerClass = cva(
  "relative flex flex-col items-start justify-center w-336 bg-white-500 border border-slate-100 rounded-120",
  {
    variants: {
      showShadow: {
        true: "shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]",
        false: "shadow-none",
      },
    },
    defaultVariants: {
      showShadow: true,
    },
  },
);

/**
 * Inner container with overflow hidden for rounded corners
 */
export const stepCardInnerClass = cva(
  "flex flex-col items-start w-full overflow-hidden rounded-120 pb-120",
);

/**
 * Pre-title bar styles (top bar)
 * - Brand subtle background by default
 * - Centered content with gap
 */
export const stepCardPreTitleClass = cva(
  "flex items-center justify-center gap-40 w-full px-80 py-40 border-b border-white-500 overflow-hidden",
  {
    variants: {
      hasBackground: {
        true: "bg-brand-blue-25",
        false: "bg-transparent",
      },
    },
    defaultVariants: {
      hasBackground: true,
    },
  },
);

/**
 * Pre-title icon styles
 */
export const stepCardPreTitleIconClass = cva(
  "flex items-center justify-center shrink-0 w-160 h-160 text-slate-900",
);

/**
 * Pre-title text styles
 * - Caption size (9px), medium weight
 */
export const stepCardPreTitleTextClass = cva(
  "text-3xs font-medium leading-[14px] text-slate-900 whitespace-nowrap",
);

/**
 * Content area (image, body, banner, CTA)
 * - Gap between image and body: 0.75rem (12px)
 * - CTA has its own margin-top for 1rem spacing
 */
export const stepCardContentClass = cva(
  "flex flex-col items-start gap-120 w-full pt-120 px-120",
);

/**
 * CTA button container
 * - Additional margin to make total gap 1rem from body/banner
 */
export const stepCardCtaClass = cva("w-full mt-40");

/**
 * Top row with image and chevron
 */
export const stepCardTopRowClass = cva("flex items-center gap-100 w-full");

/**
 * Image slot styles
 * - Fixed size: 42px (using tokens w-420 h-420)
 * - Border radius: 8px (rounded-80)
 * - Gap: 10px (gap-100)
 * - Overflow hidden for image containment
 */
export const stepCardImageSlotClass = cva(
  "flex items-center justify-center shrink-0 w-420 h-420 gap-100 rounded-80 overflow-hidden",
);

/**
 * Image slot placeholder styles (when no image provided)
 * - Dashed border with pink accent color
 * - Pink background
 */
export const stepCardImagePlaceholderClass = cva(
  "flex items-center justify-center w-full h-full p-100 border border-dashed border-pink-400 bg-pink-50",
);

/**
 * Image slot placeholder text
 * - Pink text color
 * - Small caption size
 */
export const stepCardImagePlaceholderTextClass = cva(
  "text-pink-700 text-3xs font-normal leading-[14px]",
);

/**
 * Image styles for actual image
 */
export const stepCardImageClass = cva("w-full h-full object-cover");

/**
 * Body section with title, badge, and description
 */
export const stepCardBodyClass = cva("flex flex-col items-start gap-40 w-full");

/**
 * Title row with badge
 */
export const stepCardTitleRowClass = cva("flex items-center gap-80 w-full");

/**
 * Title text styles
 * - Heading 5 (15px), semibold
 */
export const stepCardTitleClass = cva(
  "text-fs-150 font-semibold leading-[18px] text-slate-900 overflow-hidden text-ellipsis whitespace-nowrap",
);

/**
 * Description text styles
 * - Body 1 (13px), regular
 * - Max 2 lines
 */
export const stepCardDescriptionClass = cva(
  "text-fs-130 font-normal leading-[18px] text-slate-500 line-clamp-2",
);

/**
 * Banner slot container
 */
export const stepCardBannerClass = cva("flex items-start w-full", {
  variants: {
    size: {
      small: "h-[40px]",
      medium: "h-[60px]",
      large: "h-[80px]",
    },
  },
  defaultVariants: {
    size: "small",
  },
});

/**
 * Chevron container styles
 * - Right-aligned, vertically centered
 */
export const stepCardChevronClass = cva(
  "flex items-center justify-center shrink-0 ml-auto",
);
