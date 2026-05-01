import { cn } from "@/utils/cn";
import {
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import Accordion from "@cspl/accordion";
import Chip from "@cspl/chip";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import React, { useState } from "react";
import type { TabbedFAQItem, TabbedFAQProps } from "./types";
import { Modes } from "@/utils/mode";

const TabbedFAQ: React.FC<TabbedFAQProps> = ({
  widgetHeader,
  configuration,
  tabs,
  className,
  onView,
  onTabChange,
}) => {
  // Set first tab as active by default
  const [activeTabId, setActiveTabId] = useState<string>(
    tabs.length > 0 ? tabs[0].id : "",
  );

  // Determine initial open accordion based on configuration
  const getInitialOpenId = (currentTabId: string) => {
    const currentTab = tabs.find((tab) => tab.id === currentTabId);
    if (
      configuration?.openFirstByDefault &&
      currentTab &&
      currentTab.items.length > 0
    ) {
      return `${currentTab.items[0].id}-0`;
    }
    return null;
  };

  const [openAccordionId, setOpenAccordionId] = useState<string | null>(
    getInitialOpenId(activeTabId),
  );

  const containerStyle = configuration?.backgroundColor
    ? { backgroundColor: configuration.backgroundColor }
    : undefined;

  const gapStyle = configuration?.gap
    ? { gap: `${configuration.gap}px` }
    : undefined;

  const handleTabChange = (tabId: string) => {
    setActiveTabId(tabId);
    setOpenAccordionId(getInitialOpenId(tabId));
    onTabChange?.(tabId);
  };

  const toggleHandling = ({
    willOpen,
    key,
    item,
    index,
    tabId,
  }: {
    willOpen: boolean;
    key: string;
    item: TabbedFAQItem;
    index: number;
    tabId: string;
  }) => {
    setOpenAccordionId(willOpen ? key : null);
    onView?.(item, index, tabId);
  };

  // Get current active tab
  const activeTab = tabs.find((tab) => tab.id === activeTabId);

  return (
    <div
      className={cn(
        widgetContainerClass({
          padding: "default",
          theme: configuration?.theme === Modes.Dark ? Modes.Dark : Modes.Light,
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
            mode={
              configuration?.theme === Modes.Dark ? Modes.Dark : Modes.Light
            }
          />
        </div>
      )}

      {/* Tabs Slider */}
      {tabs.length > 0 && (
        <div className="mb-120 md:mb-180">
          <Slider
            cardsPerView={24}
            gap="12px"
            controls={{
              showControls: true,
              showGradient: false,
              leftIcon: (
                <i
                  className={`chevron-right-outline text-xl -ml-3 rotate-180 rounded-full bg-white-500 p-2 shadow-sm`}
                />
              ),
              rightIcon: (
                <i
                  className={`chevron-right-outline text-xl -mr-3 rounded-full bg-white-500 p-2 shadow-sm`}
                />
              ),
            }}
          >
            {tabs.map((tab) => (
              <Chip
                key={tab.id}
                id={tab.id}
                label={tab.text}
                leadingIcon={tab.icon}
                active={activeTabId === tab.id}
                onChipClick={handleTabChange}
                size="large"
              />
            ))}
          </Slider>
        </div>
      )}

      {/* FAQ Items for Active Tab */}
      {activeTab && (
        <div className="flex flex-col gap-120" style={gapStyle}>
          {activeTab.items.map((item: TabbedFAQItem, index: number) => {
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
                        configuration?.theme === Modes.Dark
                          ? "prose-invert"
                          : "prose-neutral",
                      )}
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  }
                  isOpen={isOpen}
                  onToggle={(willOpen) => {
                    toggleHandling({
                      willOpen,
                      key,
                      item,
                      index,
                      tabId: activeTab.id,
                    });
                  }}
                  theme={
                    configuration?.theme === Modes.Dark
                      ? Modes.Dark
                      : Modes.Light
                  }
                  leadingIcon={item.leadingIcon}
                  leadingIconColor={item.leadingIconColor}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!activeTab && tabs.length > 0 && (
        <div className="text-center py-180 text-neutral-500">
          No FAQ items available for this tab.
        </div>
      )}

      {/* No Tabs State */}
      {tabs.length === 0 && (
        <div className="text-center py-180 text-neutral-500">
          No FAQ tabs available.
        </div>
      )}
    </div>
  );
};

// Export types for external use
export type {
  TabbedFAQData,
  TabbedFAQItem,
  TabbedFAQProps,
  TabbedFAQTab,
  TabbedFAQWidget,
} from "./types";

// Default export for convenience (still tree-shakable)
export default TabbedFAQ;
