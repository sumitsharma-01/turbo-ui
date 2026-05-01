import type React from "react";

export type TextAlignment = "left" | "center" | "right";

export interface BannerImageItem {
  /** Unique identifier for the slide */
  id: string;
  /** Image URL */
  url: string;
  /** Alt text for the image */
  alt: string;
  /** Lazy load the image (default: true for non-first slides) */
  lazy?: boolean;
  /** Optional redirection metadata */
  redirection?: Record<string, unknown>;
  /**
   * Per-slide heading text.
   * When non-empty, overrides the component-level `heading` prop for this slide.
   * Maps from `mediaItem.title.text` in the CMS payload.
   */
  title?: string;
  /**
   * Per-slide subtitle text.
   * When non-empty, overrides the component-level `subtitle` prop for this slide.
   * Maps from `mediaItem.subtitle` in the CMS payload.
   */
  subtitle?: string;
  /**
   * Per-slide CTA button label.
   * When non-empty, renders a translucent button at the bottom of the text overlay.
   * Maps from `mediaItem.text` in the CMS payload (e.g. "Buy now", "Verify now").
   */
  text?: string;
  /**
   * Per-slide text alignment.
   * When provided, it overrides the component-level `textAlignment` for this slide.
   * Maps from `mediaItem.textAlignment` in the CMS payload.
   */
  textAlignment?: TextAlignment;
}

export interface SeoStaticBannerProps {
  /**
   * Array of images for carousel mode.
   * Renders a swipeable SliderCarousel.
   */
  images: BannerImageItem[];
  /** Background color for the banner container */
  backgroundColor?: string;
  /** Heading text overlaid on the banner */
  heading?: string;
  /** Subtitle text shown below the heading */
  subtitle?: string;
  /** Text alignment for heading/subtitle overlay */
  textAlignment?: TextAlignment;
  /** Additional class name for the root container */
  className?: string;
  /**
   * Aspect ratio for carousel mode (e.g. "16/9", "4/3").
   * Only used when `images` is provided. Defaults to "60/37".
   */
  aspectRatioValue?: string;
  /**
   * Fires once per unique slide viewed (carousel mode).
   * Mirrors the `onView` pattern from top-header-space.
   */
  onView?: (image: BannerImageItem, index: number) => void;
  /** Fires on tap/click of a carousel slide or CTA button */
  onItemClick?: (e: React.MouseEvent, image: BannerImageItem) => void;
  /** Custom image loader component (e.g. Next.js Image) */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}
