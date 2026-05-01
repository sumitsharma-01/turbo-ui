import { cn } from "@/utils/cn";
import {
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import Accordion from "@cspl/accordion";
import LineTitle from "@cspl/line-title";
import React, { useState } from "react";
import type { SEOFAQItem, SEOFAQProps } from "./types";

const SEOFAQ: React.FC<SEOFAQProps> = ({
  widgetHeader,
  configuration,
  items,
  onView,
  className,
}) => {
  // Determine initial open accordion based on configuration
  const getInitialOpenId = () => {
    if (configuration?.openFirstByDefault && items.length > 0) {
      return `${items[0].id}-0`;
    }
    return null;
  };

  const [openAccordionId, setOpenAccordionId] = useState<string | null>(
    getInitialOpenId,
  );

  const containerStyle = configuration?.backgroundColor
    ? { backgroundColor: configuration.backgroundColor }
    : undefined;

  const gapStyle = configuration?.gap
    ? { gap: `${configuration.gap}px` }
    : undefined;

  const toggleHandling = ({
    willOpen,
    key,
    item,
    index,
  }: {
    willOpen: boolean;
    key: string;
    item: SEOFAQItem;
    index: number;
  }) => {
    setOpenAccordionId(willOpen ? key : null);
    onView?.(item, index);
  };

  return (
    <div
      className={cn(
        widgetContainerClass({
          padding: "default",
          theme: configuration?.theme === "dark" ? "dark" : "light",
        }),
        className,
      )}
      style={containerStyle}
    >
      {/* Widget Header */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle
            widgetHeader={widgetHeader}
            mode={configuration?.theme === "dark" ? "dark" : "light"}
          />
        </div>
      )}

      {/* SEO FAQ Items */}
      <div className="flex flex-col gap-120" style={gapStyle}>
        {items.map((item: SEOFAQItem, index: number) => {
          const title = item.title;
          const key = `${item.id}-${index}`;
          const isOpen = openAccordionId === key;

          return (
            <div key={key} className="relative">
              <Accordion
                title={title}
                description={
                  <div
                    className={cn(
                      "prose prose-sm w-full max-w-full prose-a:text-brand-blue-300 prose-p:mb-[8px] prose-p:mt-0 prose-li:mb-[8px] prose-li:mt-0",
                      configuration?.theme === "dark"
                        ? "prose-invert"
                        : "prose-neutral",
                    )}
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                }
                isOpen={isOpen}
                onToggle={(willOpen) => {
                  toggleHandling({ willOpen, key, item, index });
                }}
                theme={configuration?.theme === "dark" ? "dark" : "light"}
                leadingIcon={item?.leadingIcon}
                leadingIconColor={item?.leadingIconColor}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Export types for external use
export type {
  SEOFAQData,
  SEOFAQItem,
  SEOFAQProps,
  SEOFAQWidget,
} from "./types";

// Default export for convenience (still tree-shakable)
export default SEOFAQ;
