import { cn } from "@/utils/cn";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import type { IntersectionObserverCallback, ObserverProps } from "./types";

// Re-export types for consumers
export type {
  IntersectionObserverCallback,
  IntersectionObserverEntry,
  IntersectionObserverOptions,
  ObserverOptions,
  ObserverProps,
} from "./types";

/**
 * Observer component that wraps the Intersection Observer API.
 * Provides a performant way to observe when elements enter/exit the viewport or a specified root element.
 *
 * @example
 * ```tsx
 * <Observer
 *   callback={(entries) => {
 *     entries.forEach(entry => {
 *       if (entry.isIntersecting) {
 *         console.log('Element is visible!');
 *       }
 *     });
 *   }}
 *   options={{
 *     threshold: 0.5,
 *     rootMargin: '20px',
 *     once: true,
 *     as: 'section',
 *     className: 'my-observer'
 *   }}
 * >
 *   <div>Content to observe</div>
 * </Observer>
 * ```
 */
const Observer: React.FC<ObserverProps> = ({
  children,
  callback,
  options = {},
}) => {
  // Memoize IntersectionObserver support check to avoid repeated evaluations
  const isIntersectionObserverSupported = useMemo(
    () => typeof IntersectionObserver !== "undefined",
    [],
  );

  const {
    root = null,
    rootMargin = "0px",
    scrollMargin = "0px",
    threshold = 0,
    delay = 0,
    trackVisibility = false,
    className,
    as: Component = "div",
    enabled = true,
    once = false,
    ...restProps
  } = options;

  const elementRef = useRef<HTMLElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const hasIntersectedRef = useRef(false);

  // Memoize observer options to prevent unnecessary re-creation
  const observerOptions = useMemo<IntersectionObserverInit>(() => {
    /* istanbul ignore next  */
    if (!isIntersectionObserverSupported) {
      return {};
    }

    const opts: IntersectionObserverInit = {
      root,
      rootMargin,
      threshold,
    };

    // Add experimental options if supported
    if ("scrollMargin" in IntersectionObserver.prototype && scrollMargin) {
      (
        opts as IntersectionObserverInit & { scrollMargin?: string }
      ).scrollMargin = scrollMargin;
    }

    if ("delay" in IntersectionObserver.prototype && delay > 0) {
      (opts as IntersectionObserverInit & { delay?: number }).delay = delay;
    }

    if (
      "trackVisibility" in IntersectionObserver.prototype &&
      trackVisibility
    ) {
      (
        opts as IntersectionObserverInit & { trackVisibility?: boolean }
      ).trackVisibility = trackVisibility;
    }

    return opts;
  }, [
    isIntersectionObserverSupported,
    root,
    rootMargin,
    scrollMargin,
    threshold,
    delay,
    trackVisibility,
  ]);

  const handleIntersection = useCallback<IntersectionObserverCallback>(
    (entries, observer) => {
      /* istanbul ignore next  */
      if (!callback) return;

      // If 'once' is true and we've already intersected, don't call the callback
      /* istanbul ignore next  */
      if (once && hasIntersectedRef.current) return;

      // Check if any entry is intersecting for 'once' behavior
      const hasIntersecting = entries.some((entry) => entry.isIntersecting);
      if (once && hasIntersecting) {
        hasIntersectedRef.current = true;
      }

      callback(entries, observer);

      // If 'once' is true and we've intersected, unobserve
      if (once && hasIntersecting && elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    },
    [callback, once],
  );

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !enabled || !callback || !isIntersectionObserverSupported)
      return;

    if (once) {
      hasIntersectedRef.current = false;
    }

    observerRef.current = new IntersectionObserver(
      handleIntersection,
      observerOptions,
    );

    observerRef.current.observe(element);

    /* istanbul ignore next  */
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, [
    isIntersectionObserverSupported,
    enabled,
    handleIntersection,
    observerOptions,
    callback,
    once,
  ]);

  /* istanbul ignore next  */
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return React.createElement(
    Component,
    {
      ref: elementRef,
      className: cn(className),
      ...restProps,
    },
    children,
  );
};

export default Observer;
