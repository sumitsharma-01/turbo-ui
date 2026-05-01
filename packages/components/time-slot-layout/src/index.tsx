import React from "react";
import { cn } from "@/utils/cn";
import TimeSlot from "@cspl/time-slot";
import type { WidgetHeader } from "@/utils/widget-header";
import LineTitle from "@cspl/line-title";
import { cva } from "class-variance-authority";

const gridVariants = cva("gap-x-2 gap-y-3", {
  variants: {
    variant: {
      single: "grid grid-cols-4 w-full",
      range: "grid grid-cols-2",
    },
  },
  defaultVariants: {
    variant: "single",
  },
});

export interface TimeSlotLabel {
  text: string;
  variant?: "warning" | "error" | "information";
}

export interface TimeSlotData {
  title: string; // The time (e.g., "8 AM")
  value: string; // The value used for selection (e.g., "08:00")
  label?: TimeSlotLabel; // The badge (e.g., "Filling fast")
  isDisabled?: boolean;
}

export interface TimeSlotSection {
  title?: string;
  subTitle?: string;
  subSections: TimeSlotData[];
}

export interface TimeSlotLayoutProps {
  sections: TimeSlotSection[];
  variant?: "single" | "range";
  selectedTime?: string; // Selected slot title
  widgetHeader?: WidgetHeader;
  onClick?: (
    e: React.MouseEvent,
    slot: TimeSlotData,
    sectionIndex: number,
  ) => void;
}

const TimeSlotLayout: React.FC<TimeSlotLayoutProps> = ({
  sections,
  variant = "single",
  selectedTime,
  widgetHeader,
  onClick,
}) => {
  return (
    <div className="px-120 pt-120">
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="mb-120">
          <LineTitle widgetHeader={widgetHeader} />
        </div>
      )}
      <div className="flex flex-col gap-160">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="flex flex-col gap-20">
            {section.title && (
              <h3 className="text-fs-150 font-medium text-slate-900">
                {section.title}
              </h3>
            )}

            {section?.subTitle && (
              <p className="text-fs-130 font-normal text-slate-500">
                {section.subTitle}
              </p>
            )}
            <div
              className={cn(
                gridVariants({ variant }),
                `${section?.title ? "mt-120" : "mt-0"}`,
              )}
            >
              {section.subSections?.map((slot, slotIndex) => {
                const isSelected = selectedTime === slot.value;

                return (
                  <div className="w-full" key={slotIndex}>
                    <TimeSlot
                      title={slot.title}
                      label={slot.label}
                      selected={isSelected}
                      disabled={slot.isDisabled}
                      onClick={(e) => onClick?.(e, slot, sectionIndex)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeSlotLayout;
export { TimeSlotLayout };
