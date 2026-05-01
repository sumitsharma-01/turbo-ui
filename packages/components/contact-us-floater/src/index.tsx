"use client";

import React, { useState, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import useScrollDirection from "@/utils/use-scroll-direction";

export interface Redirection {
  action?: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data?: Record<string, unknown>;
  ga?: Record<string, unknown>;
}

export interface Media {
  /** Image URL */
  url: string;
  /** Alt text for the image */
  alt?: string;
  /** Fallback URL if primary URL fails */
  fallbackUrl?: string;
}

const floaterVariants = cva(
  "fixed right-6 z-50 rounded-full overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300 ease-out will-change-transform",
  {
    variants: {
      size: {
        small: "w-7 h-7", // 28x28
        medium: "w-11 h-11", // 44x44
        large: "w-14 h-14", // 56x56
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);

export interface ContactUsFloaterProps
  extends VariantProps<typeof floaterVariants> {
  /** Media configuration for the floater image */
  media: Media;
  /** Size of the floater: small (28x28), medium (44x44), large (56x56) */
  size?: "small" | "medium" | "large";
  /** Redirection configuration for deep linking */
  redirection?: Redirection;
  /** Callback function when floater is clicked */
  onClick?: (redirection?: Redirection) => void;
  /** Whether to move with scroll (same as BottomNav behavior) */
  hideOnScroll?: boolean;
  /** Height of the BottomNav in pixels (default: 61) */
  bottomNavHeight?: number;
  /** Additional CSS classes */
  className?: string;
  /** Optional custom image loader for the floater image */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

// BottomNav height constant (matches the h-[61px] in BottomNav)
const DEFAULT_BOTTOM_NAV_HEIGHT = 61;
// Same threshold as BottomNav
const SCROLL_THRESHOLD = 10;
// Base offset from bottom when BottomNav is hidden
const BASE_BOTTOM_OFFSET = 24; // 6 in tailwind = 24px

const ContactUsFloater: React.FC<ContactUsFloaterProps> = ({
  media,
  size = "medium",
  redirection,
  onClick,
  hideOnScroll = true,
  bottomNavHeight = DEFAULT_BOTTOM_NAV_HEIGHT,
  className,
  ImageLoader,
}) => {
  const [isNavVisible, setIsNavVisible] = useState(true);
  const scrollDirection = useScrollDirection(SCROLL_THRESHOLD);

  useEffect(() => {
    if (hideOnScroll) {
      setIsNavVisible(scrollDirection);
    }
  }, [scrollDirection, hideOnScroll]);

  if (!media?.url) {
    return null;
  }

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (media.fallbackUrl && e.currentTarget.src !== media.fallbackUrl) {
      e.currentTarget.src = media.fallbackUrl;
    }
  };

  const handleClick = () => {
    onClick?.(redirection);
  };

  // Calculate bottom position based on BottomNav visibility
  // When BottomNav is visible: position above it (bottomNavHeight + offset)
  // When BottomNav is hidden: just use base offset
  const bottomPosition = hideOnScroll
    ? isNavVisible
      ? bottomNavHeight + BASE_BOTTOM_OFFSET
      : BASE_BOTTOM_OFFSET
    : bottomNavHeight + BASE_BOTTOM_OFFSET;

  return (
    <button
      onClick={handleClick}
      className={cn(floaterVariants({ size }), className)}
      style={{ bottom: `${bottomPosition}px` }}
      aria-label={media.alt || "Contact us"}
      type="button"
    >
      {ImageLoader ? (
        <ImageLoader
          src={media.url}
          alt={media.alt || "Contact us"}
          fill={false}
          width={size === "small" ? 28 : size === "large" ? 56 : 44}
          height={size === "small" ? 28 : size === "large" ? 56 : 44}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      ) : (
        <img
          src={media.url}
          alt={media.alt || "Contact us"}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      )}
    </button>
  );
};

export default ContactUsFloater;
