/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import {
  filterDropdownVariants,
  labelVariants,
  iconContainerVariants,
  captionVariants,
  chevronVariants,
} from "./styles";

export interface FilterDropdownProps {
  /** The main text label to display */
  label?: string;
  /** Optional caption text (shown in smaller font) */
  caption?: string;
  /** Icon name from IcoMoon font (e.g., 'car-filled', 'home-round-door-filled') */
  icon?: string;
  /** Whether to show background for the icon */
  showIconBg?: boolean;
  /** Whether the dropdown is in selected state */
  selected?: boolean;
  /** Inverse theme for dark backgrounds */
  inverse?: boolean;
  /** Whether the dropdown is disabled */
  disabled?: boolean;
  /** Click handler called when dropdown is clicked */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Additional CSS classes */
  className?: string;
  /** Unique identifier */
  id?: string;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  label = "T1 H6 med",
  caption,
  icon,
  showIconBg = true,
  selected = false,
  inverse = false,
  disabled = false,
  onClick,
  id,
}) => {
  return (
    <button
      type="button"
      id={id}
      className={cn(
        filterDropdownVariants({
          selected,
          inverse,
          disabled,
        }),
        "clickBlur",
      )}
      onClick={onClick}
      disabled={disabled}
    >
      <div className="flex items-center shrink-0">
        {icon && (
          <div
            className={cn(
              iconContainerVariants({
                showIconBg,
                selected,
                inverse,
              }),
              "flex items-center justify-center",
            )}
          >
            <span className={cn("icon", `icon-${icon}`, icon, "w-160 h-160")} />
          </div>
        )}
        <div className="flex items-center gap-20 pl-40">
          <div className={cn(labelVariants({ selected, inverse }))}>
            {label}
          </div>
          {caption && (
            <div className={cn(captionVariants({ inverse }))}>{caption}</div>
          )}
        </div>
      </div>
      <div className="w-240 h-240 flex items-center justify-center shrink-0">
        <svg
          width="8"
          height="5"
          viewBox="0 0 8 5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(chevronVariants({ inverse }))}
        >
          <path
            d="M1 1L4 4L7 1"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </button>
  );
};

// Default export
export default FilterDropdown;
