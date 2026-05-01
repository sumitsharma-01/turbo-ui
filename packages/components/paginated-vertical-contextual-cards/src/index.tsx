/* istanbul ignore file */
import React from "react";
import Pagination, { type PaginationConfig } from "@cspl/pagination";
import ContextualCard, {
  type CardBadge,
  type ContextualCardProps as ContextualCardItemProps,
  type CTA,
  type LeftBadge,
  type Media,
} from "@cspl/contextual-card";
import Observer from "@cspl/observer";
import type { IntersectionObserverEntry } from "@cspl/observer";

// Re-export types for convenience
export type { CardBadge, CTA, LeftBadge, Media, PaginationConfig };

// Individual card item interface with optional date
export type ContextualCardItem = ContextualCardItemProps & {
  date?: string;
};

// Configuration interface for the component
export interface PaginatedVerticalContextualCardsConfig {
  backgroundColor: string;
}

// Main component props interface
export interface PaginatedVerticalContextualCardsProps {
  configuration: PaginatedVerticalContextualCardsConfig;
  items: ContextualCardItem[];
  nextItems?: ContextualCardItem[];
  paginationConfig: PaginationConfig;
  action: {
    onCtaClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: ContextualCardItem,
    ) => void;
    onIconButtonClick?: (
      e: React.MouseEvent<HTMLButtonElement>,
      item: ContextualCardItem,
    ) => void;
    onCardClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: ContextualCardItem,
    ) => void;
  };
  onLoadMore?: () => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  trim?: string;
  maxHeight?: string;
  gap?: string;
  /** Show border around each card */
  showCardBorder?: boolean;
  /** Callback fired when a card becomes visible in the viewport (for GA tracking) */
  onView?: (index: number, item: ContextualCardItem) => void;
  /** Additional props to pass to all ContextualCard components */
  contextualCardProps?: Partial<
    Omit<
      ContextualCardItemProps,
      | "id"
      | "media"
      | "leftBadge"
      | "buName"
      | "buColor"
      | "title"
      | "subTitle"
      | "badges"
      | "cta"
    >
  >;
}

const PaginatedVerticalContextualCards: React.FC<
  PaginatedVerticalContextualCardsProps
> = ({
  configuration,
  items,
  nextItems = [],
  paginationConfig,
  action,
  onLoadMore,
  ImageLoader,
  trim,
  maxHeight,
  gap = "0.75rem",
  showCardBorder = false,
  onView,
  contextualCardProps = {},
}) => {
  const { onCtaClick, onIconButtonClick, onCardClick } = action || {};

  // Track which items have been viewed to avoid duplicate onView calls
  const viewedItems = React.useRef<Set<number>>(new Set());

  // Reset viewed items when items array changes (e.g., new data loaded)
  React.useEffect(() => {
    viewedItems.current.clear();
  }, [items]);

  // Handle visibility change for each card
  const handleItemVisibilityChange = React.useCallback(
    (
      index: number,
      item: ContextualCardItem,
      entries: IntersectionObserverEntry[],
    ) => {
      entries.forEach((entry) => {
        const wasViewed = viewedItems.current.has(index);
        const isNowVisible = entry.isIntersecting;

        if (onView && isNowVisible && !wasViewed) {
          onView(index, item);
          viewedItems.current.add(index);
        }
      });
    },
    [onView],
  );

  // Convert card items to React elements for Pagination component
  // Include date dividers when date changes
  const cardElements = React.useMemo(() => {
    const elements: React.ReactElement[] = [];
    (items || []).forEach((item, index) => {
      // Add divider if date is present
      if (item.date) {
        elements.push(
          <div
            key={`divider-${item.date}-${index}`}
            className="flex items-center gap-2 my-3"
          >
            <div className="flex-1 border-b border-slate-200" />
            <span className="text-xs text-slate-600 whitespace-nowrap px-2">
              {item.date}
            </span>
            <div className="flex-1 border-b border-slate-200" />
          </div>,
        );
      }

      // Add the card wrapped with Observer for visibility tracking
      elements.push(
        <Observer
          key={item.id}
          callback={(entries) =>
            handleItemVisibilityChange(index, item, entries)
          }
          options={{
            threshold: 0.5,
          }}
        >
          <ContextualCard
            {...contextualCardProps}
            {...item}
            media={{ ...item.media, trim: trim }}
            onCtaClick={(e: React.MouseEvent<HTMLDivElement>) =>
              onCtaClick?.(e, item)
            }
            onIconButtonClick={(e: React.MouseEvent<HTMLButtonElement>) =>
              onIconButtonClick?.(e, item)
            }
            onCardClick={(e: React.MouseEvent<HTMLDivElement>) =>
              onCardClick?.(e, item)
            }
            isSingleCard={true}
            showBorder={showCardBorder}
            ImageLoader={ImageLoader}
          />
        </Observer>,
      );
    });

    return elements;
  }, [
    items,
    trim,
    onCtaClick,
    onIconButtonClick,
    onCardClick,
    ImageLoader,
    showCardBorder,
    handleItemVisibilityChange,
    contextualCardProps,
  ]);

  // Convert next items (skeleton/loading cards) to React elements
  const nextCardElements = React.useMemo(
    () =>
      (nextItems || []).map((item) => (
        <ContextualCard
          key={item.id}
          {...contextualCardProps}
          {...item}
          media={{ ...item.media, trim: trim }}
          isSingleCard={true}
          showBorder={showCardBorder}
          ImageLoader={ImageLoader}
        />
      )),
    [nextItems, trim, ImageLoader, contextualCardProps, showCardBorder],
  );

  return (
    <div
      className="w-full overflow-y-auto"
      style={{
        backgroundColor: configuration?.backgroundColor,
        ...(maxHeight && { maxHeight }),
      }}
    >
      <Pagination
        items={cardElements}
        nextItems={nextCardElements}
        config={paginationConfig}
        onLoadMore={onLoadMore}
        gap={gap}
      />
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default PaginatedVerticalContextualCards;
