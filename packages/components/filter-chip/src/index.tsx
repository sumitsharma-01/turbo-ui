/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import {
  filterChipVariants,
  labelVariants,
  iconContainerVariants,
  captionVariants,
} from "./styles";

type ImageLoaderComponent = React.ComponentType<
  React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
>;

const createImageElement = (
  ImageLoader: ImageLoaderComponent | undefined,
  props: React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
  },
): React.ReactElement => {
  const ImageComponent = ImageLoader || "img";
  return <ImageComponent {...props} />;
};

export interface FilterChipProps {
  /** The main text label to display */
  label?: string;
  /** Optional caption text (shown in smaller font) */
  caption?: string;
  /** Icon name from IcoMoon font (e.g., 'car-filled', 'home-round-door-filled') */
  icon?: string;
  /** Custom icon image URL (alternative to icon font) */
  customIcon?: string;
  /** Whether to show background for the icon */
  showIconBg?: boolean;
  /** Whether the chip is in selected state */
  selected?: boolean;
  /** Inverse theme for dark backgrounds */
  inverse?: boolean;
  /** Whether the chip is disabled */
  disabled?: boolean;
  /** Click handler called when chip is clicked */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Unique identifier */
  id?: string;
  /** Additional CSS classes */
  className?: string;
  /** Custom image loader component */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

// Selected indicator component - cross icon in circle
const SelectedIndicator: React.FC<{ inverse: boolean }> = ({ inverse }) => (
  <div
    className={cn(
      "absolute right-0 top-0 z-10 size-100 rounded-full flex items-center justify-center overflow-hidden",
      inverse ? "bg-white-500" : "bg-brand-blue-300",
    )}
  >
    <i
      className={cn(
        "cross-large-filled text-[0.375rem]",
        inverse ? "text-brand-blue-300" : "text-white-500",
      )}
      aria-hidden="true"
    />
  </div>
);

const FilterChip: React.FC<FilterChipProps> = ({
  label = "T1 H6 med",
  caption,
  icon,
  showIconBg = true,
  selected = false,
  inverse = false,
  disabled = false,
  onClick,
  id,
  className,
  customIcon,
  ImageLoader,
}) => {
  // Determine the state for CVA
  const state = disabled ? "disabled" : selected ? "selected" : "default";
  const theme = inverse ? "inverse" : "normal";

  return (
    <button
      type="button"
      id={id}
      className={cn(
        filterChipVariants({ state, theme }),
        className,
        "clickBlur",
      )}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
    >
      <div className="flex items-center overflow-clip rounded-[inherit] size-full">
        {/* Icon or Custom Icon */}
        {(icon || customIcon) && (
          <div
            className={iconContainerVariants({
              state,
              theme,
              background: showIconBg,
            })}
          >
            {customIcon ? (
              createImageElement(ImageLoader, {
                src: customIcon,
                alt: "",
                className: "w-240 h-240 object-contain",
                "aria-hidden": "true",
              })
            ) : (
              <i
                className={cn(icon, "w-240 h-240 text-fs-240 leading-none")}
                aria-hidden="true"
              />
            )}
          </div>
        )}

        {/* Label and Caption */}
        <div className="flex items-center gap-40 pl-40 min-h-240">
          <div className={labelVariants({ state, theme })}>{label}</div>
          {caption && (
            <div className={captionVariants({ state, theme })}>{caption}</div>
          )}
        </div>
      </div>

      {/* Selected indicator */}
      {selected && <SelectedIndicator inverse={inverse} />}
    </button>
  );
};

// Default export
export default FilterChip;
