import { cva } from "class-variance-authority";

// Container styles
export const containerVariants = cva("flex flex-col gap-20 items-start w-full");

// Header row styles (heading + link button)
export const headerRowVariants = cva(
  "flex items-center justify-between w-full",
);

// Heading styles - Mobile/Heading5 - 15/semibold from Figma
// black (#020618) = slate-950
export const headingVariants = cva("font-semibold text-fs-150 text-slate-950");

// Subheading styles - Mobile/Body2 - 13/regular from Figma
// lego/color/text/brand/primary/rest (#4736fe) = brand-blue-300
export const subheadingVariants = cva(
  "font-normal text-fs-130 text-brand-blue-300 w-full",
);

// Link button wrapper styles
export const linkButtonWrapperVariants = cva("flex items-center shrink-0");
