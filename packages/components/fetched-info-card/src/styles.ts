import { cva } from "class-variance-authority";

export const fetchedInfoCardVariants = cva(
  "flex flex-col items-start overflow-hidden rounded-120 border-[0.5px] border-gray-300 w-336",
  {
    variants: {},
    defaultVariants: {},
  },
);

export const headerRowVariants = cva(
  "bg-gray-50 flex gap-80 items-center px-120 py-80 w-full",
);

export const itemVariants = cva(
  "bg-white border-t-[0.5px] border-gray-300 flex gap-0 items-center px-120 py-80 w-full",
);
