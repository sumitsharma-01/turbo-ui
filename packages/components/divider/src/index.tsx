import * as React from "react";
import { cn } from "@/utils/cn";

export interface DividerProps {
  text?: string;
  className?: string;
}

const defaultBorderClass = "border-b-slate-200";

export default function Divider({ text, className }: DividerProps) {
  return (
    <React.Fragment>
      {text ? (
        <div className="flex items-center justify-between gap-2 h-120">
          <div
            className={cn("border-b w-full", defaultBorderClass, className)}
          />
          <div className="text-fs-110 font-normal whitespace-nowrap flex-shrink-0">
            {text}
          </div>
          <div
            className={cn(
              "border-b w-full bg-slate-200",
              defaultBorderClass,
              className,
            )}
          />
        </div>
      ) : (
        <div className={cn("border-b w-full", defaultBorderClass, className)} />
      )}
    </React.Fragment>
  );
}
