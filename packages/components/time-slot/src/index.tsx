import React from "react";
import { cn } from "@/utils/cn";
import { timeSlotVariants, labelVariants } from "./styles";
import Badge from "@cspl/badge";

export interface TimeSlotLabel {
  text: string;
  variant?: "warning" | "error" | "information";
}

export interface TimeSlotProps {
  title: string; // The time (e.g., "8 AM")
  label?: TimeSlotLabel; // The badge (e.g., "Filling fast")
  selected?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

const TimeSlot: React.FC<TimeSlotProps> = ({
  title = "8 AM",
  label,
  selected = false,
  disabled = false,
  onClick,
}) => {
  return (
    <div
      className={cn(timeSlotVariants({ selected, disabled }))}
      onClick={disabled ? undefined : onClick}
      role={onClick && !disabled ? "button" : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      aria-disabled={disabled}
      data-testid="time-slot"
    >
      <div
        className={cn(
          labelVariants({ selected, disabled }),
          "flex flex-col items-center",
        )}
        data-testid="time-slot-content"
      >
        {label?.text && (
          <div
            className="absolute -top-3/7 left-1/2 transform -translate-x-1/2 translate-y-1/2"
            data-testid="time-slot-badge"
          >
            <Badge
              text={label.text}
              variant={label.variant || "warning"}
              appearance="subtle"
              size="2xs"
              borderRadius="curve"
            />
          </div>
        )}
        <div className="text-fs-150 font-medium" data-testid="time-slot-title">
          {title}
        </div>
      </div>
    </div>
  );
};

export default TimeSlot;
export { TimeSlot };
