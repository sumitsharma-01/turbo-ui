/* istanbul ignore file */

/**
 * Media configuration for images and videos
 * Used across components like FilterCard, VideoBanner, etc.
 */
export interface MediaConfig {
  /** Unique identifier */
  id?: string;
  /** Alt text for accessibility */
  alt?: string;
  /** URL of the image/video thumbnail to display */
  url: string;
  /** Media type - image or video */
  type?: "image" | "video";
  /** Fallback URL if primary URL fails to load */
  fallbackUrl?: string;
  /** Whether to lazy load the media */
  lazy?: boolean;
  /** Video URL - if provided, indicates video content and may show play icon */
  videoUrl?: string;
  /** Background color for the media section (gradient or solid) */
  bgColor?: string;
  /** Secondary background color for gradient */
  bgColorSecondary?: string;
}

/**
 * Text configuration with styling options
 * Used for rich text content across components
 */
export interface TextConfig {
  /** Text content to display */
  text: string;
  /** Text color (hex, rgb, or named color) */
  color?: string;
  /** Whether text should be italicized */
  italics?: boolean;
}

/**
 * Icon configuration
 * Used for icons across components
 */
export interface IconConfig {
  /** Icon name/class (e.g., "play-filled", "close") */
  name?: string;
  /** Icon color (hex, rgb, or named color) */
  color?: string;
  /** Icon URL for custom icon images */
  url?: string;
}
