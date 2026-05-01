import React from "react";
import { cva } from "class-variance-authority";

export const TagColors = {
  Red: "red",
  Green: "green",
  Neutral: "neutral",
  Brand: "brand",
  Blue: "blue",
  Orange: "orange",
} as const;
export type TagColor = (typeof TagColors)[keyof typeof TagColors];

export const TagPriorities = {
  High: "high",
  Low: "low",
} as const;
export type TagPriority = (typeof TagPriorities)[keyof typeof TagPriorities];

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
  color?: TagColor;
  priority?: TagPriority;
  size?: TagSize;
  type?: TagType;
}

const tagVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-label-4-medium",
  {
    variants: {
      color: {
        red: "",
        green: "",
        neutral: "",
        brand: "",
        blue: "",
        orange: "",
      },
      size: {
        small: "h-16 px-6",
        large: "h-20 px-8",
      },
      priority: {
        high: "text-primary-inverse",
        low: "",
      },
      type: {
        character: "",
        dot: "",
      },
    },
    compoundVariants: [
      // High priority — solid bg
      { color: "red", priority: "high", className: "bg-danger-base" },
      { color: "green", priority: "high", className: "bg-success-base" },
      {
        color: "neutral",
        priority: "high",
        className: "bg-secondary-inverse-hover",
      },
      { color: "brand", priority: "high", className: "bg-brand-base" },
      { color: "blue", priority: "high", className: "bg-info-base" },
      { color: "orange", priority: "high", className: "bg-warning-base" },
      // Low priority — subtle bg + colored text
      {
        color: "red",
        priority: "low",
        className: "bg-danger-subtle text-danger-base",
      },
      {
        color: "green",
        priority: "low",
        className: "bg-success-subtle text-success-base",
      },
      {
        color: "neutral",
        priority: "low",
        className: "bg-tertiary text-primary",
      },
      {
        color: "brand",
        priority: "low",
        className: "bg-brand-subtle text-brand-base",
      },
      {
        color: "blue",
        priority: "low",
        className: "bg-info-subtle text-info-base",
      },
      {
        color: "orange",
        priority: "low",
        className: "bg-warning-subtle text-warning-base",
      },
      // Dot sizes
      { type: "dot", size: "small", className: "w-12 h-12 p-0" },
      { type: "dot", size: "large", className: "w-16 h-16 p-0" },
    ],
    defaultVariants: {
      color: "red",
      size: "small",
      priority: "high",
      type: "character",
    },
  },
);

const Tag: React.FC<TagProps> = ({
  children,
  color = "red",
  priority = "high",
  size = "small",
  type = "character",
}) => {
  return (
    <div className={tagVariants({ color, priority, size, type })}>
      {type === TagTypes.Character ? (
        children
      ) : (
        <span className="sr-only">{children}</span>
      )}
    </div>
  );
};

export default Tag;
