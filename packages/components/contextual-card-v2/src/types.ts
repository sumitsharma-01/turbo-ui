import type React from "react";

/** Configuration for the CTA button appearance */
export interface ButtonConfig {
  /** Visual variant of the button */
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "descriptive"
    | "black"
    | "translucent"
    | "white";
  /** Button size */
  size?: "large" | "medium" | "small" | "xsmall";
  /** Trailing icon identifier */
  trailingIcon?: string;
}

export interface ContextualCardV2Props {
  /** Uppercase highlight text above title */
  highlightText: string;
  /** Main title - Heading 6, up to 2 lines */
  title: string;
  /** Sub text - Body 3 */
  subText: string;
  /** Badge labels */
  badges: string[];
  /** Image URL for the thumbnail */
  imageUrl?: string;
  /** Alt text for image */
  imageAlt?: string;
  /** Identifier tag below image (e.g. "DL2CBF2212"), displayed as • value • */
  identifierTag?: string;
  /** Button label */
  buttonText: string;
  /** Optional button configuration for variant, size, and trailing icon */
  buttonConfig?: ButtonConfig;
  /** Optional image loader component */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  /** Single card (full width) vs slider card (fixed 288px) */
  isSingleCard?: boolean;
  /** Click handler for the card body */
  onCardClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  /** Click handler for the CTA button */
  onCtaClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  /** Show border around the card */
  showBorder?: boolean;
  /** Additional class name */
  className?: string;
}
