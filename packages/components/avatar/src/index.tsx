import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";

export type AvatarSize = "small" | "medium" | "large" | "xl";

export type AvatarImageLoader = React.ComponentType<
  React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
  }
>;

export interface AvatarProps {
  /** Display name used for fallback initial */
  name?: string;
  /** Optional profile image URL */
  imageUrl?: string | null;
  /** Avatar size */
  size?: AvatarSize;
  /** Additional className */
  className?: string;
  /** Optional image loader component */
  ImageLoader?: AvatarImageLoader;
  /** Theme hook for future compatibility */
  theme?: "light" | "dark";
}

const avatarContainerVariants = cva(
  "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold uppercase select-none",
  {
    variants: {
      size: {
        small: "h-320 w-320 text-fs-130",
        medium: "h-400 w-400 text-fs-150",
        large: "h-500 w-500 text-fs-300",
        // h-640/w-640 don't generate in Tailwind v4 — use size-640 which maps
        // to --size-640 defined in @theme (sets both width & height to 4rem = 64px)
        xl: "size-640 text-fs-400",
      },
      theme: {
        light: "bg-slate-900 text-white",
        dark: "bg-white text-slate-900",
      },
    },
    defaultVariants: {
      size: "large",
      theme: "light",
    },
  },
);

const avatarImageClass = "h-full w-full object-cover";

const Avatar: React.FC<AvatarProps> = ({
  name,
  imageUrl,
  size = "large",
  className,
  ImageLoader,
  theme = "light",
}) => {
  const initial = (() => {
    const trimmed = name?.trim();
    return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
  })();

  const ariaLabel = name?.trim() || "Avatar";
  const Img = ImageLoader ?? "img";

  return (
    <span
      className={cn(avatarContainerVariants({ size, theme }), className)}
      data-testid="avatar-container"
      aria-label={imageUrl ? undefined : ariaLabel}
    >
      {imageUrl ? (
        <Img
          src={imageUrl}
          alt={ariaLabel}
          className={avatarImageClass}
          data-testid="avatar-image"
        />
      ) : (
        <span data-testid="avatar-initial">{initial}</span>
      )}
    </span>
  );
};

export default Avatar;
