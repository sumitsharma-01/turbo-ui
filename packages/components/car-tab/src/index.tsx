/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React from "react";

export interface CarTabProps {
  /** Vehicle registration number displayed in the tab */
  regNumber: string;
  /** Car thumbnail image — consumer provides via ImageLoader or <img> */
  carImage?: React.ReactNode;
  /** Whether this tab is the currently selected vehicle */
  selected?: boolean;
  /** Counter badge (shown only on unselected tabs when > 0) */
  badgeCount?: number;
  /** Click handler for tab selection */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

const carTabVariants = cva(
  [
    "relative inline-flex items-center gap-60 rounded-lg",
    "border cursor-pointer transition-colors duration-200",
    "flex-shrink-0 px-60 py-40",
  ],
  {
    variants: {
      selected: {
        true: "bg-white border-gray-400",
        false: "bg-white-alpha-10 border-white-alpha-20",
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);

const regNumberVariants = cva(
  "text-fs-110 font-semibold leading-none whitespace-nowrap text-center",
  {
    variants: {
      selected: {
        true: "text-lego-color-text-primary-rest",
        false: "text-white",
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);

const dividerVariants = cva("w-px h-[22px] flex-shrink-0", {
  variants: {
    selected: {
      true: "bg-lego-color-surface-secondary-hover",
      false: "bg-white-alpha-30",
    },
  },
  defaultVariants: {
    selected: false,
  },
});

const CarTab: React.FC<CarTabProps> = ({
  regNumber,
  carImage,
  selected = false,
  badgeCount,
  onClick,
  className,
}) => {
  return (
    <button
      type="button"
      className={cn(carTabVariants({ selected }), className)}
      onClick={onClick}
      data-testid="car-tab"
      aria-pressed={selected}
    >
      {/* Inset shadow overlay for selected state */}
      {selected && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-2px_4px_0px_rgba(0,0,0,0.25)]"
        />
      )}

      {/* Car thumbnail (32x20) */}
      {carImage && (
        <div
          className="w-[33px] h-5 flex-shrink-0 overflow-hidden"
          data-testid="car-tab-image"
        >
          {carImage}
        </div>
      )}

      {/* Divider */}
      {carImage && <div className={dividerVariants({ selected })} />}

      {/* Registration number */}
      <span
        className={regNumberVariants({ selected })}
        data-testid="car-tab-reg"
      >
        {regNumber}
      </span>

      {/* Badge overlay (unselected with status) */}
      {!selected && badgeCount != null && badgeCount > 0 && (
        <span
          className="absolute -top-80 -right-80 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#fb2c36] text-white text-[9px] font-medium leading-none"
          data-testid="car-tab-badge"
        >
          {badgeCount > 9 ? "9+" : badgeCount}
        </span>
      )}
    </button>
  );
};

export default CarTab;
