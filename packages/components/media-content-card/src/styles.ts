import { cva } from "class-variance-authority";

// Card container - horizontal layout
export const cardContainerClass = cva(
  "flex flex-row items-center w-[360px] h-[104px] bg-white p-[12px] gap-[24px]",
  {
    variants: {
      interactive: {
        true: "cursor-pointer hover:shadow-md transition-shadow",
        false: "",
      },
    },
    defaultVariants: {
      interactive: false,
    },
  },
);

// Content section (left side) - w-232px h-80px
export const contentSectionClass = cva(
  "flex flex-col justify-center items-start w-[232px] h-[80px] gap-[4px] flex-1",
);

// Text container (title + description)
export const textContainerClass = cva(
  "flex flex-col items-start w-full gap-[2px]",
);

// Title container with optional icon
export const titleContainerClass = cva(
  "flex flex-row items-center w-full gap-[4px]",
);

export const titleIconClass = cva("w-[16px] h-[16px] flex-shrink-0");

export const titleClass = cva(
  "font-semibold text-[17px] leading-[17px] text-[#0D172D] truncate",
);

// Description
export const descriptionClass = cva(
  "font-normal text-[15px] leading-[18px] text-[#5D7590] line-clamp-2 w-full",
);

// Link button container
export const linkButtonContainerClass = cva(
  "flex flex-col justify-center items-center w-auto gap-[4px]",
);

// Link button
export const linkButtonClass = cva(
  "flex flex-row items-center gap-[4px] no-underline",
);

export const linkButtonIconClass = cva("w-[16px] h-[16px] flex-shrink-0");

export const linkButtonTextClass = cva(
  "font-semibold text-[13px] leading-[16px] text-[#4A35FF] truncate",
);

// Link button variants for alignment
export const linkButtonAlignLeftClass = cva(
  "flex flex-row items-center gap-[4px] no-underline",
);

export const linkButtonAlignRightClass = cva(
  "flex flex-row items-center justify-end gap-[4px] no-underline",
);

// Media tile (right side) - 80x80px
export const mediaTileClass = cva(
  "relative flex flex-col justify-center items-center w-[80px] h-[80px] rounded-[14px] flex-shrink-0",
  {
    variants: {
      state: {
        upload: "bg-[#F6F5FF] border border-dashed border-[#4A35FF]",
        loading: "bg-slate-100 border border-solid border-slate-300",
        edit: "bg-[#FFE7F8] border border-dashed border-[#FF2FC4]",
        preview: "bg-[#FFE7F8] border border-dashed border-[#FF2FC4]",
        loaded: "border-0 overflow-hidden",
      },
    },
    defaultVariants: {
      state: "upload",
    },
  },
);

// Media tile slot container
export const mediaTileSlotClass = cva(
  "absolute top-0 left-1/2 transform -translate-x-1/2 w-[80px] h-[80px] flex flex-row justify-center items-center p-[10px] gap-[10px] bg-[#FFE7F8] border border-dashed border-[#FF2FC4] rounded-[14px]",
);

// Overlay action button for Edit/Preview state
export const overlayButtonClass = cva(
  "absolute bottom-0 right-0 w-[28px] h-[28px] bg-[#4A35FF] border-[2px] border-white rounded-[14px] flex items-center justify-center cursor-pointer",
);

// Media tile content container
export const mediaTileContentClass = cva(
  "flex flex-col items-center gap-[6px] w-[80px] rounded-[12px]",
);

export const mediaTileIconClass = cva("w-[20px] h-[20px] flex-shrink-0");

export const mediaTileCaptionClass = cva(
  "font-medium text-[9px] leading-[14px] text-center",
);

export const mediaTileCaptionUploadClass = cva("text-[#0D172D]");

export const mediaTileCaptionEditClass = cva("text-[#FF90DF]");
