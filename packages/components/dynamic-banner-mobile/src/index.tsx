import { cn } from "@/utils/cn";
import React from "react";
import type { DynamicBannerMobileProps } from "./types";
import { Modes } from "@/utils/mode";
import LineTitle from "@cspl/line-title";

const DynamicBannerMobile: React.FC<DynamicBannerMobileProps> = ({
  title,
  widgetHeader,
  configuration,
  widgetSlot,
  widgetUrl,
  onWidgetClick,
}) => {
  const theme = configuration?.theme || Modes.Light;
  const backgroundColor = configuration?.backgroundColor || "#ffffff";

  // Convert title to widgetHeader format if title is provided and widgetHeader is not
  const effectiveWidgetHeader = React.useMemo(() => {
    if (widgetHeader) {
      return widgetHeader;
    }
    if (title) {
      return {
        title: title.text,
        subTitle: title.subTitle,
        description: title.description,
      };
    }
    return undefined;
  }, [title, widgetHeader]);

  return (
    <div
      className={cn(
        "w-full cursor-pointer p-4",
        theme === Modes.Dark ? "text-white-500" : "text-slate-900",
      )}
      onClick={onWidgetClick}
      style={{ backgroundColor: backgroundColor }}
    >
      <div className="flex flex-col items-start justify-start gap-4">
        {/* Title Section using LineTitle component */}
        <LineTitle widgetHeader={effectiveWidgetHeader} mode={theme} />

        {/* Widget Section */}
        {(widgetUrl || widgetSlot) && (
          <div
            className="shrink-0 w-full h-95"
            data-testid="dynamic-banner-mobile-content"
          >
            <div className="w-full h-full bg-white-500 rounded-2xl overflow-hidden">
              {widgetUrl ? (
                <iframe
                  src={widgetUrl}
                  className="w-full h-full border-0"
                  title="Widget"
                  data-testid="dynamic-banner-mobile-iframe"
                />
              ) : (
                widgetSlot
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Export types for external use
export type { DynamicBannerMobileProps, Configuration, Title } from "./types";

// Default export
export default DynamicBannerMobile;
