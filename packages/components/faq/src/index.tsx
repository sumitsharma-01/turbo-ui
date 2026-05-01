import { cn } from "@/utils/cn";
import {
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import Accordion from "@cspl/accordion";
import LineTitle from "@cspl/line-title";
import React, { useState } from "react";
import type { FAQItem, FAQProps } from "./types";

const FAQ: React.FC<FAQProps> = ({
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
    item: FAQItem;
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

      {/* FAQ Items */}
      <div className="flex flex-col gap-120" style={gapStyle}>
        {items.map((item: FAQItem, index: number) => {
          const key = `${item.id}-${index}`;
          return (
            <Accordion
              key={key}
              title={item.title}
              description={item.description}
              isOpen={openAccordionId === key}
              onToggle={(willOpen) => {
                toggleHandling({ willOpen, key, item, index });
              }}
              theme={configuration?.theme === "dark" ? "dark" : "light"}
              leadingIcon={item.leadingIcon}
              leadingIconColor={item.leadingIconColor}
            />
          );
        })}
      </div>
    </div>
  );
};

// Export types for external use
export type { FAQData, FAQItem, FAQProps, FAQWidget } from "./types";

// Default export for convenience (still tree-shakable)
export default FAQ;
