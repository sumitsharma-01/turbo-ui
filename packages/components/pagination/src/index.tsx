import React from "react";
import type { PaginationProps } from "./types";
import { paginationContainerClass, itemWrapperClass } from "./styles";

/**
 * Pagination component with lazy loading and zero CLS.
 *
 * Features:
 * - Triggers onLoadMore at triggerOffset items from the end
 * - Zero CLS via pre-rendered skeleton placeholders (nextItems)
 * - Simple and reliable sentinel-based detection
 * - Auto-pauses when scrolled out of view
 * - Prevents duplicate loads with hasMore and isLoading flags
 *
 * @example
 * ```tsx
 * const [items, setItems] = useState(generateCards(0, 20, false));
 * const [nextItems, setNextItems] = useState(generateCards(20, 20, true));
 * const [isLoading, setIsLoading] = useState(false);
 * const [hasMore, setHasMore] = useState(true);
 *
 * const handleLoadMore = () => {
 *   setIsLoading(true);
 *   fetchData().then(data => {
 *     setItems(prev => [...prev, ...data]);
 *     setNextItems(newSkeletons);
 *     setIsLoading(false);
 *     setHasMore(data.length > 0);
 *   });
 * };
 *
 * <Pagination
 *   items={items}
 *   nextItems={nextItems}
 *   config={{ triggerOffset: 5 }}
 *   onLoadMore={handleLoadMore}
 *   hasMore={hasMore}
 *   isLoading={isLoading}
 * />
 * ```
 */

const SENTINEL_STYLE = {
  height: 0,
  width: "100%",
  pointerEvents: "none" as const,
};

const isElementAboveViewport = (rect: DOMRect | null): boolean => {
  return rect ? rect.bottom < 0 : false;
};

const isElementInViewport = (rect: DOMRect | null): boolean => {
  if (!rect) return false;
  return rect.top < window.innerHeight && rect.bottom > 0;
};

const Pagination: React.FC<PaginationProps> = ({
  items,
  nextItems = [],
  config,
  onLoadMore,
  gap = "1rem",
  hasMore = true,
  isLoading = false,
  rootMargin = "200px 0px 200px 0px",
}) => {
  const { triggerOffset = 2 } = config;

  const containerRef = React.useRef<HTMLDivElement>(null);
  const sentinelRef = React.useRef<HTMLDivElement>(null);
  const isPausedRef = React.useRef(false);

  const triggerIndex = React.useMemo(
    () => Math.max(0, items.length - triggerOffset),
    [items.length, triggerOffset],
  );

  const itemClass = React.useMemo(() => `${itemWrapperClass()} w-full`, []);
  /* istanbul ignore next  */
  const shouldTriggerLoad = React.useCallback((): boolean => {
    if (!hasMore || isLoading || !sentinelRef.current) return false;

    const rect = sentinelRef.current.getBoundingClientRect();
    return isElementInViewport(rect) || isElementAboveViewport(rect);
  }, [hasMore, isLoading]);

  const triggerLoad = React.useCallback(() => {
    if (shouldTriggerLoad() && !isPausedRef.current) {
      onLoadMore?.();
    }
  }, [shouldTriggerLoad, onLoadMore]);

  const handleContainerIntersection = React.useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0];
      if (!entry) return;

      const { isIntersecting, boundingClientRect } = entry;
      const isAbove = isElementAboveViewport(boundingClientRect);

      if (!isIntersecting && isAbove) {
        isPausedRef.current = true;
      } else if (isIntersecting && isPausedRef.current) {
        isPausedRef.current = false;
        triggerLoad();
      }
    },
    [triggerLoad],
  );

  const handleSentinelIntersection = React.useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0];
      if (!entry || isPausedRef.current) return;

      const { isIntersecting, boundingClientRect } = entry;
      const isAbove = isElementAboveViewport(boundingClientRect);

      if (isIntersecting || isAbove) {
        onLoadMore?.();
      }
    },
    [onLoadMore],
  );

  // Container observer: pause/resume pagination
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container || !onLoadMore) return;

    const observer = new IntersectionObserver(handleContainerIntersection, {
      root: null,
      rootMargin: "0px",
      threshold: 0,
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [handleContainerIntersection, onLoadMore]);

  // Sentinel observer: trigger load when visible
  React.useEffect(() => {
    const sentinel = sentinelRef.current;
    const canObserve =
      sentinel && onLoadMore && hasMore && !isLoading && items.length > 0;

    if (!canObserve) return;

    const observer = new IntersectionObserver(handleSentinelIntersection, {
      root: null,
      rootMargin,
      threshold: 0,
    });

    observer.observe(sentinel);

    // Handle edge case: sentinel already above viewport on mount
    triggerLoad();

    return () => observer.disconnect();
  }, [
    onLoadMore,
    hasMore,
    isLoading,
    items.length,
    triggerIndex,
    rootMargin,
    handleSentinelIntersection,
    triggerLoad,
  ]);

  return (
    <div
      ref={containerRef}
      className={paginationContainerClass()}
      style={{ gap }}
      role="feed"
    >
      {items.map((item, index) => (
        <div key={item.key || index} className={itemClass}>
          {item}
          {index === triggerIndex && hasMore && (
            <div
              ref={sentinelRef}
              style={SENTINEL_STYLE}
              aria-hidden="true"
              data-pagination-sentinel
            />
          )}
        </div>
      ))}
      {nextItems.map((item, index) => (
        <div key={item.key || `next-${index}`} className={itemClass}>
          {item}
        </div>
      ))}
    </div>
  );
};

export type { PaginationProps, PaginationConfig } from "./types";

export default Pagination;
