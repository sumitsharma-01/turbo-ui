import React, { useCallback, useState, useMemo, useRef } from "react";
import { cn } from "@/utils/cn";
import LineTitle from "@cspl/line-title";
import type { WidgetHeader } from "@/utils/widget-header";
import { Modes } from "@/utils/mode";
import LinkButton from "@cspl/link-button";

interface Redirection {
  action: string;
  data?: {
    url?: string;
    target?: string;
  };
  ga: Record<string, unknown>;
}

export interface SeoSectionExpandableListProps {
  widgetHeader: WidgetHeader;
  items: SeoSectionExpandableListItem[];
  configuration?: {
    pageLength?: number;
    numberOfItems?: number;
    theme?: string;
    backgroundColor?: string;
  };
  onItemClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: SeoSectionExpandableListItem,
    itemIndex: number,
  ) => void;
  cta?: {
    text: string;
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
  };
  secondaryCta?: {
    text: string;
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
  };
  onViewAllClick?: (isExpanded: boolean) => void;
}

export interface SeoSectionExpandableListItem {
  url: string;
  description: string;
  trailingIcon?: string;
}

const SeoSectionExpandableList: React.FC<SeoSectionExpandableListProps> = ({
  widgetHeader,
  items = [],
  configuration,
  cta,
  secondaryCta,
  onItemClick,
  onViewAllClick,
}) => {
  const collapsedCount = useMemo(() => {
    const count = configuration?.numberOfItems;
    const parsed = typeof count === "string" ? parseInt(count, 10) : count;
    const num = typeof parsed === "number" && !isNaN(parsed) ? parsed : 10;
    return Math.max(1, num);
  }, [configuration?.numberOfItems]);

  const isExpandable = items?.length > collapsedCount;
  const [isExpanded, setIsExpanded] = useState(false);

  // Ref for scroll restoration
  const rootRef = useRef<HTMLDivElement | null>(null);

  const resolvedMode = useMemo(() => {
    const theme = configuration?.theme?.toString().toLowerCase();
    return theme === Modes.Dark ? Modes.Dark : Modes.Light;
  }, [configuration?.theme]);

  const backgroundColor = configuration?.backgroundColor;
  const bgStyle = useMemo(() => {
    const style: React.CSSProperties = backgroundColor
      ? { backgroundColor }
      : {};
    return style;
  }, [backgroundColor]);

  // Handle item click
  const handleItemClick = useCallback(
    (
      e: React.MouseEvent<HTMLAnchorElement>,
      item: SeoSectionExpandableListItem,
      itemIndex: number,
    ) => {
      onItemClick?.(e, item, itemIndex);
    },
    [onItemClick],
  );

  // Render a single item
  const renderItem = (
    item: SeoSectionExpandableListItem,
    index: string,
    itemIndex: number,
  ) => {
    const isHidden = !isExpanded && itemIndex >= collapsedCount;

    return (
      <div
        key={index}
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isHidden
            ? "grid-rows-[0fr] opacity-0"
            : "grid-rows-[1fr] opacity-100",
        )}
      >
        <div className="overflow-hidden">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full h-13 items-center gap-80 px-0 py-0 relative"
            tabIndex={isHidden ? -1 : undefined}
            aria-hidden={isHidden ? "true" : undefined}
            onClick={(e) => handleItemClick(e, item, itemIndex)}
          >
            <div
              className={cn(
                "flex h-520 items-center justify-between px-0 py-80 relative flex-1 border-b",
                resolvedMode === Modes.Dark
                  ? "border-slate-700"
                  : "border-slate-200",
              )}
            >
              <div className="flex items-center gap-120 relative flex-1">
                <div className="flex flex-col items-start justify-center relative flex-1">
                  <div className="flex items-center gap-80 relative self-stretch w-full">
                    <h3
                      className={cn(
                        "truncate font-medium text-fs-150 md:text-base",
                        resolvedMode === Modes.Dark
                          ? "text-white/90"
                          : "text-slate-900",
                      )}
                    >
                      {item.description}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-100 px-0 py-0 relative">
                {item.trailingIcon && (
                  <span
                    className={cn(
                      "text-fs-200 md:text-fs-240",
                      item.trailingIcon,
                    )}
                    aria-hidden
                  />
                )}
              </div>
            </div>
          </a>
        </div>
      </div>
    );
  };

  if (items?.length === 0) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="flex flex-col w-full gap-160 px-120 py-160 sm:px-400 lg:px-880 md:py-240 relative"
      style={bgStyle}
    >
      <LineTitle widgetHeader={widgetHeader} mode={resolvedMode} />
      <div
        className="flex flex-col items-stretch w-full"
        role="region"
        aria-live="polite"
      >
        {items.map((item, itemIndex) =>
          renderItem(item, `${item.description}-${itemIndex}`, itemIndex),
        )}
      </div>
      {isExpandable && (
        <div className="inline-flex flex-col items-center justify-center gap-80 relative">
          <LinkButton
            size="md"
            tone={resolvedMode === Modes.Dark ? "inverse" : "brand"}
            widgetHeader={
              {
                cta: {
                  text: isExpanded ? secondaryCta?.text : cta?.text,
                  trailingIcon: cta?.rightIcon,
                  redirection: { action: undefined, data: {} },
                },
              } as unknown as WidgetHeader
            }
            trailingIconClass={cn(
              "transition-transform duration-200 ease-in-out",
              isExpanded ? "-rotate-90" : "rotate-90",
            )}
            onLinkClick={(e) => {
              e.preventDefault();
              const newExpandedState = !isExpanded;
              onViewAllClick?.(isExpanded);

              if (newExpandedState) {
                setIsExpanded(true);
              } else {
                setIsExpanded(false);
                requestAnimationFrame(() => {
                  rootRef.current?.scrollIntoView({
                    behavior: "auto",
                    block: "start",
                  });
                });
              }
            }}
            aria-expanded={isExpanded}
            aria-controls="expandable-list-content"
          />
        </div>
      )}
    </div>
  );
};

export default SeoSectionExpandableList;
