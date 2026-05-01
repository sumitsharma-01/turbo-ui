import { Actions } from "@/utils/action";
import {
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import type { WidgetHeader } from "@/utils/widget-header";
import Accordion from "@cspl/accordion";
import LineTitle from "@cspl/line-title";
import LinkButton from "@cspl/link-button";
import React, { useState } from "react";

export interface SeoSectionLinkListProps {
  widgetHeader?: WidgetHeader;
  items: SeoSectionLinkListCategory[];
  configuration?: {
    backgroundColor?: string;
    gap?: number;
    openFirstByDefault?: boolean;
    theme?: "light" | "dark";
  };
  onItemClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: SeoSectionLinkListLink,
  ) => void;
  onView?: (item: SeoSectionLinkListCategory) => void;
  baseUrl?: string;
}

export interface SeoSectionLinkListLink {
  cityCode: string;
  key: string;
  title: string;
  description: string;
  url: string;
}

export interface SeoSectionLinkListCategory {
  title: string;
  heading: string;
  category: string;
  links: SeoSectionLinkListLink[];
}

const SeoSectionLinkList: React.FC<SeoSectionLinkListProps> = ({
  widgetHeader,
  items,
  configuration,
  onItemClick,
  onView,
  baseUrl = "https://www.cars24.com",
}) => {
  const isDarkTheme = configuration?.theme === "dark";
  // Only one accordion can be open at a time
  const [openAccordionId, setOpenAccordionId] = useState<string | null>(null);

  const containerStyle = configuration?.backgroundColor
    ? { backgroundColor: configuration.backgroundColor }
    : undefined;

  const gapStyle = configuration?.gap
    ? { gap: `${configuration.gap}px` }
    : undefined;

  // Early return if no items
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div
      className={widgetContainerClass({
        padding: "default",
        theme: isDarkTheme ? "dark" : "light",
      })}
      style={containerStyle}
    >
      {/* Widget Header */}
      {widgetHeader && Object.keys(widgetHeader).length > 0 && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle
            widgetHeader={widgetHeader}
            mode={isDarkTheme ? "dark" : "light"}
          />
        </div>
      )}

      {/* Categories as Accordions */}
      <div className="space-y-60" style={gapStyle}>
        {items.map((category: SeoSectionLinkListCategory, index: number) => {
          const key = `${category.category}-${index}`;
          const isOpen = openAccordionId === key;

          return (
            <div key={key} className="relative">
              <Accordion
                title={category.title}
                theme={isDarkTheme ? "dark" : "light"}
                description={
                  <div className="flex flex-col max-h-64 overflow-y-auto gap-1">
                    {category.links.map(
                      (link: SeoSectionLinkListLink, linkIndex: number) => (
                        <div key={`${link.key}-${linkIndex}`}>
                          <LinkButton
                            size="md"
                            tone={isDarkTheme ? "inverse" : "neutral"}
                            widgetHeader={{
                              cta: {
                                text: link.description || link.title,
                                redirection: {
                                  action: Actions.DEEP_LINK,
                                  data: {
                                    url: `${baseUrl}/${link.url}`,
                                    target: "_blank",
                                  },
                                },
                              },
                            }}
                            onLinkClick={(
                              e: React.MouseEvent<HTMLAnchorElement>,
                            ) => {
                              onItemClick?.(e, link);
                            }}
                          />
                        </div>
                      ),
                    )}
                  </div>
                }
                isOpen={isOpen}
                onToggle={(willOpen) => {
                  // Only one accordion can be open at a time
                  setOpenAccordionId(willOpen ? key : null);

                  // Call onView when accordion is opened
                  if (willOpen && onView) {
                    onView(category);
                  }
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default SeoSectionLinkList;
