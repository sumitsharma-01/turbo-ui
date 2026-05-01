import React from "react";
import { cn } from "@/utils/cn";
import { dateSlotVariants, labelVariants, dateVariants } from "./styles";

export interface DateSlotProps {
  title?: string;
  subTitle?: string;
  variant?: "default" | "view-all";
  selected?: boolean;
  isDisabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

const DateSlot: React.FC<DateSlotProps> = ({
  title = "Tomorrow",
  subTitle = "20 Aug",
  variant = "default",
  selected = false,
  isDisabled = false,
  onClick,
}) => {
  return (
    <div
      className={cn(
        dateSlotVariants({ variant, selected, disabled: isDisabled }),
      )}
      onClick={isDisabled ? undefined : onClick}
      role={onClick && !isDisabled ? "button" : undefined}
      tabIndex={onClick && !isDisabled ? 0 : undefined}
    >
      {variant === "default" && (
        <>
          <div
            className={cn(labelVariants({ selected, disabled: isDisabled }))}
          >
            {title}
          </div>
          <div className={cn(dateVariants({ selected, disabled: isDisabled }))}>
            {subTitle}
          </div>
        </>
      )}

      {variant === "view-all" && (
        <>
          <span
            className={cn(
              "icon",
              `icon-calendar`,
              `text-brand-blue-300`,
              `w-4 h-4`,
            )}
          />
          <div className="relative w-full font-sans font-normal text-brand-blue-300 text-fs-130 text-center">
            All dates
          </div>
        </>
      )}
    </div>
  );
};

export default DateSlot;
