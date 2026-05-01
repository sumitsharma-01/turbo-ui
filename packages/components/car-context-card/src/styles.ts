import { cva } from "class-variance-authority";

// export const cardWrapperClass = cva(
//     "relative flex gap-120 px-120 py-80 rounded-2xl border-solid border-[0.5px]"
// );

export const containerClass = cva(
  "relative rounded-2xl border-solid border-[0.5px]",
);

export const cardWrapperClass = cva(
  "relative flex gap-120 px-120 py-80 rounded-bl-2xl rounded-br-2xl",
  {
    variants: {
      hasStrip: {
        true: "border-solid border-t-[0.5px]",
        false: "",
      },
    },
    defaultVariants: {
      hasStrip: false,
    },
  },
);

export const cardContentClass = cva("flex flex-col flex-1 justify-center");

export const cardMediaClass = cva("relative h-600 w-1000 object-cover");

export const mediaTagClass = cva("absolute top-0 right-0 w-[56px] h-[56px]");

export const mediaBaseImageClass = cva("absolute top-0");

export const TitleClass = cva("text-fs-150 font-semibold");

export const SubTitleClass = cva("text-fs-110 font-medium");

export const stripClass = cva(
  "rounded-tl-2xl rounded-tr-2xl text-fs-130 font-semibold px-120 py-60",
);
