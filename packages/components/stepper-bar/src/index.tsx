import React from "react";
import { cn } from "@/utils/cn";
import type { StepperBarProps } from "./types";

const StepperBar: React.FC<StepperBarProps> = ({
  totalSteps,
  completedSteps,
  className,
}) => {
  return (
    <div
      className={cn("flex items-center gap-80 px-120 py-160 w-full", className)}
      data-testid="stepper-bar"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={totalSteps}
      aria-valuenow={completedSteps}
    >
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className="flex-1 h-40 rounded-full bg-brand-blue-50 overflow-hidden"
          data-testid={`stepper-bar-track-${i}`}
        >
          {i < completedSteps && (
            <div className="h-full rounded-full bg-brand-blue-300" />
          )}
        </div>
      ))}
    </div>
  );
};

export { StepperBar };
export type { StepperBarProps };
export default StepperBar;
