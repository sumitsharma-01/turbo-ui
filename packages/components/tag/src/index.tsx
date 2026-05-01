import React from "react";
import { cva } from "class-variance-authority";
import type { Mode } from "@/utils/mode";
import { Modes } from "@/utils/mode";

export const TagTypes = {
  Character: "character",
  Dot: "dot",
} as const;
export type TagType = (typeof TagTypes)[keyof typeof TagTypes];

export const TagSizes = {
  Small: "small",
  Large: "large",
} as const;
export type TagSize = (typeof TagSizes)[keyof typeof TagSizes];

export interface TagProps {
  children: React.ReactNode;
  mode?: Mode;
  size?: TagSize;
  type?: TagType;
}

const tagVariants = cva(
  "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 whitespace-nowrap leading-none rounded-full",
  {
    variants: {
      mode: {
        [Modes.Light]: "bg-red-700 text-white",
        [Modes.Dark]: "bg-slate-200 text-slate-900",
      },
      size: {
        [TagSizes.Small]: "",
        [TagSizes.Large]: "",
      },
      type: {
        [TagTypes.Character]: "",
        [TagTypes.Dot]: "border border-white-500",
      },
    },
    compoundVariants: [
      // Character sizes
      {
        type: TagTypes.Character,
        size: TagSizes.Small,
        class:
          "h-160 md:h-280 text-3xs px-60 md:text-base md:px-80 md:py-[0.125rem]",
      },
      {
        type: TagTypes.Character,
        size: TagSizes.Large,
        class: "h-200 md:h-280 text-xs md:text-base px-80",
      },
      // Dot sizes
      {
        type: TagTypes.Dot,
        size: TagSizes.Small,
        class: "w-120 h-120 p-none",
      },
      {
        type: TagTypes.Dot,
        size: TagSizes.Large,
        class: "w-160 h-160 p-none",
      },
    ],
    defaultVariants: {
      mode: Modes.Light,
      size: TagSizes.Small,
      type: TagTypes.Character,
    },
  },
);

const Tag: React.FC<TagProps> = ({
  children,
  mode = Modes.Light,
  size = TagSizes.Large,
  type = TagTypes.Character,
}) => {
  return (
    <div className={tagVariants({ mode, size, type })}>
      {type === TagTypes.Character ? (
        children
      ) : (
        <span className="sr-only">{children}</span>
      )}
    </div>
  );
};

export default Tag;
