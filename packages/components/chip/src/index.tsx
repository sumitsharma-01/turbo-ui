/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import {
  chipVariants,
  labelVariants,
  iconVariants,
  descriptionVariants,
} from "./styles";

export interface ChipProps {
  /** The text label to display */
  label?: string;
  /** Unique identifier for the chip */
  id?: string;
  /** Top icon displayed above label (optional) */
  topIcon?: string;
  /** Leading icon as string */
  leadingIcon?: string;
  /** Trailing icon as string */
  trailingIcon?: string;
  /** Description text displayed below label (optional) */
  description?: string;
  /** Whether the chip is in active/selected state */
  active?: boolean;
  /** Whether the chip is disabled */
  disabled?: boolean;
  /** Size variant of the chip */
  size?: "default" | "medium" | "large";
  /** Theme variant of the chip */
  chipTheme?: "Red" | "Yellow" | "Green" | "Neutral" | "Outline";
  /** Click handler called when chip is clicked */
  onChipClick?: (id: string) => void;
  /** Additional CSS classes */
  className?: string;
  variant?: "default" | "inverse" | "translucent";
  /** Whether to show the border around the chip */
  showBorder?: boolean;
  isOpenedInIframe?: boolean;
  /** Optional custom image loader for topIcon/leadingIcon/trailingIcon when they are image URLs */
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

// Helper function to check if a string is an image URL
const isImageUrl = (str: string): boolean => {
  if (!str) return false;
  if (str.includes("://") || str.startsWith("//")) return true;
  if (str.startsWith("/")) return true;
  const imageExtensions = [
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".svg",
    ".webp",
    ".bmp",
  ];
  return imageExtensions.some((ext) => str.toLowerCase().endsWith(ext));
};

const Chip: React.FC<ChipProps> = ({
  label = "Chip label",
  id = "",
  topIcon,
  leadingIcon,
  trailingIcon,
  description,
  active = false,
  disabled = false,
  size = "default",
  chipTheme,
  onChipClick,
  className,
  variant = "default",
  showBorder = true,
  isOpenedInIframe = false,
  ImageLoader,
}) => {
  const handleClick = () => {
    if (!disabled && onChipClick) {
      onChipClick(id);
    }
  };

  return (
    <button
      type="button"
      className={cn(
        chipVariants({
          active,
          disabled,
          size,
          variant,
          chipTheme,
        }),
        "flex-col",
        "clickBlur",
        !showBorder && "border-0",
        className,
      )}
      onClick={handleClick}
      disabled={disabled}
    >
      {/* Layer 1: Top Icon (optional) */}
      {topIcon && (
        <>
          {isImageUrl(topIcon) ? (
            ImageLoader ? (
              <ImageLoader
                src={topIcon}
                alt="top-icon"
                fill={false}
                width={64}
                height={64}
                className={cn(
                  iconVariants({
                    active,
                    disabled,
                    size,
                    variant,
                    chipTheme,
                  }),
                )}
              />
            ) : (
              <img
                src={topIcon}
                alt="top-icon"
                className={cn(
                  iconVariants({
                    active,
                    disabled,
                    size,
                    variant,
                    chipTheme,
                  }),
                )}
              />
            )
          ) : (
            <span
              className={cn(
                iconVariants({
                  active,
                  disabled,
                  size,
                  variant,
                  chipTheme,
                }),
                "icon",
                `icon-${topIcon}`,
                `${topIcon}`,
              )}
            />
          )}
        </>
      )}

      {/* Layer 2: Leading Icon + Label + Trailing Icon */}
      <div className="flex items-center gap-60">
        {leadingIcon && (
          <>
            {isImageUrl(leadingIcon) ? (
              ImageLoader ? (
                <ImageLoader
                  src={leadingIcon}
                  alt="leading-icon"
                  fill={false}
                  width={64}
                  height={64}
                  className={cn(
                    iconVariants({
                      active,
                      disabled,
                      size,
                      variant,
                    }),
                  )}
                />
              ) : (
                <img
                  src={leadingIcon}
                  alt="leading-icon"
                  className={cn(
                    iconVariants({
                      active,
                      disabled,
                      size,
                      variant,
                    }),
                  )}
                />
              )
            ) : (
              <span
                className={cn(
                  iconVariants({
                    active,
                    disabled,
                    size,
                    variant,
                  }),
                  "icon",
                  `icon-${leadingIcon}`,
                  `${leadingIcon}`,
                )}
              />
            )}
          </>
        )}

        <div
          className={cn(
            labelVariants({
              active,
              disabled,
              size,
              variant,
              chipTheme,
            }),
            isOpenedInIframe && "md:text-fs-130",
          )}
        >
          {label}
        </div>

        {trailingIcon && (
          <>
            {isImageUrl(trailingIcon) ? (
              ImageLoader ? (
                <ImageLoader
                  src={trailingIcon}
                  alt="trailing-icon"
                  fill={false}
                  width={64}
                  height={64}
                  className={cn(
                    iconVariants({
                      active,
                      disabled,
                      size,
                      variant,
                    }),
                  )}
                />
              ) : (
                <img
                  src={trailingIcon}
                  alt="trailing-icon"
                  className={cn(
                    iconVariants({
                      active,
                      disabled,
                      size,
                      variant,
                    }),
                  )}
                />
              )
            ) : (
              <span
                className={cn(
                  iconVariants({
                    active,
                    disabled,
                    size,
                    variant,
                  }),
                  "icon",
                  `icon-${trailingIcon}`,
                  `${trailingIcon}`,
                )}
              />
            )}
          </>
        )}
      </div>

      {/* Layer 3: Description (optional) */}
      {description && (
        <div
          className={cn(
            descriptionVariants({
              disabled,
              size,
            }),
          )}
        >
          {description}
        </div>
      )}
    </button>
  );
};

// Default export
export default Chip;
