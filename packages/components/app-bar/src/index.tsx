/* istanbul ignore file */
import { cn } from "@/utils/cn";
import Observer, { type IntersectionObserverEntry } from "@cspl/observer";
import { cva } from "class-variance-authority";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { MediaConfig } from "@/utils/content-types";
import Tag from "@cspl/tag";

// TypeScript interfaces based on the sample data structure
export interface TabRedirection {
  action: string;
  data?: {
    url?: string;
    target?: string;
  };
  ga: Record<string, unknown>;
}

export interface TabData {
  id: string;
  text: string;
  icon:
    | string
    | {
        id: string;
        alt?: string;
        url?: string;
        fallbackUrl?: string;
        type?: string;
      };
  selectedIcon:
    | string
    | {
        id: string;
        alt?: string;
        url?: string;
        fallbackUrl?: string;
        type?: string;
      };
  color: string;
  theme: "dark" | "light";
  redirection?: TabRedirection;
  placeholder?: {
    fixed: string;
    animated: string[];
  };
  completed?: boolean;
  media?: MediaConfig;
  selectedMedia?: MediaConfig;
  tag?: {
    text: string;
    mode?: "light" | "dark";
  };
  badgeCount?: number;
}

export interface MobileTabsProps {
  tabs: TabData[];
  activeTab: number;
  onTabChange?: (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    tab: TabData,
    index: number,
  ) => void;
  onView?: (index: number, entries: IntersectionObserverEntry[]) => void;
  theme?: "light" | "dark";
  config?: {
    disableAnimation?: boolean;
    viewThreshold?: number;
    variant?: "rooftop" | "header";
    tabsVariant?: "small" | "large";
  };
  tabVariant?: "image" | "icon" | "";
  backgroundColor?: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

// default dimensions
const TAB_WIDTH = 78;
const TAB_GAP = 8;
const CONTAINER_PADDING = 12;

// CVA variants for theme-based styling
const tabTextVariants = cva("", {
  variants: {
    theme: {
      dark: "",
      light: "",
    },
    state: {
      active: "",
      inactive: "",
      completed: "",
    },
    tabsVariant: {
      small: "text-fs-130",
      large: "text-fs-170",
    },
  },
  compoundVariants: [
    {
      theme: "dark",
      state: "active",
      class: "text-white",
    },
    {
      theme: "dark",
      state: "inactive",
      class: "text-white-alpha-60 hover:text-gray-300",
    },
    {
      theme: "dark",
      state: "completed",
      class: "text-white",
    },
    {
      theme: "light",
      state: "active",
      class: "text-lego-color-text-brand-primary-rest",
    },
    {
      theme: "light",
      state: "inactive",
      class: "text-slate-500 hover:text-slate-600",
    },
    {
      theme: "light",
      state: "completed",
      class: "text-slate-900",
    },
    {
      tabsVariant: "large",
      state: "active",
      class: "font-semibold",
    },
    {
      tabsVariant: "large",
      state: "inactive",
      class: "font-medium",
    },
    {
      tabsVariant: "large",
      state: "completed",
      class: "font-medium",
    },
  ],
  defaultVariants: {
    theme: "light",
    state: "inactive",
    tabsVariant: "small",
  },
});

// CVA variants for tab link styling
const tabLinkVariants = cva(
  [
    // Base tab styles
    "relative flex-shrink-0 px-4",
    "flex flex-col items-center justify-center gap-1.5 !box-content py-2.5",
    "text-xs",
    "transition-all duration-300 ease-out",
    "cursor-pointer no-underline",
    "transform",
    // Remove tap highlight on mobile
    "[--webkit-tap-highlight-color:transparent]",
    "min-h-[45px]",
  ],
  {
    variants: {
      variant: {
        rooftop: "",
        header: "flex-row gap-80 p-100 pt-60 min-h-[unset]",
      },
      tabVariant: {
        image: "",
        icon: "",
        "": "",
      },
    },
    defaultVariants: {
      variant: "rooftop",
      tabVariant: "icon",
    },
  },
);

// CVA variants for tab icon styling
const tabIconVariants = cva("", {
  variants: {
    variant: {
      rooftop: "w-5 h-5 text-fs-240",
      header: "text-base",
    },
  },
  defaultVariants: {
    variant: "rooftop",
  },
});

const indicatorVariants = cva(
  "absolute bottom-[-1px] left-0 h-1 transition-transform duration-300 ease-out rounded-t-[4px] z-10",
  {
    variants: {
      theme: {
        dark: "bg-white",
        light: "bg-lego-color-surface-brand-primary-rest",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

// Internal sub-component for image variant tabs
interface TabImageProps {
  src: string;
  alt: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

const TabImage: React.FC<TabImageProps> = ({ src, alt, ImageLoader }) => {
  if (ImageLoader) {
    return (
      <div className="relative h-500 w-500 shrink-0">
        <ImageLoader
          src={src}
          alt={alt}
          fill
          width={200}
          height={200}
          className="h-500 w-500 min-w-500 rounded-full object-cover"
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="h-500 w-500 min-w-500 rounded-full object-cover"
    />
  );
};

// istanbul ignore next
const MobileTabs = ({
  tabs = [],
  activeTab,
  onTabChange,
  theme = "light",
  config = {
    disableAnimation: false,
    viewThreshold: 0.7,
    variant: "rooftop",
  },
  onView,
  tabVariant = "icon",
  backgroundColor,
  ImageLoader,
}: MobileTabsProps) => {
  const { disableAnimation = false, viewThreshold = 0.7 } = config;
  const [indicatorVisible, setIndicatorVisible] = useState<boolean>(false);
  const [indicatorStyle, setIndicatorStyle] = useState(() => {
    // Start at first tab position
    return { width: TAB_WIDTH, left: CONTAINER_PADDING };
  });
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [jsAnimationsComplete, setJsAnimationsComplete] = useState(false);
  // No internal state - purely controlled by activeTab prop
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollEndTimeout = useRef<number | null>(null);
  const [shouldAnimateIndicator, setShouldAnimateIndicator] = useState(false);
  // No click timeout needed - purely controlled

  // Calculate centering position based on known dimensions
  // istanbul ignore next
  const calculateCenterPosition = useCallback(
    (activeTabIndex: number): number => {
      if (!tabsRef.current) return 0;

      const containerWidth =
        tabsRef.current.getBoundingClientRect()?.width ?? 0;
      const containerCenter = containerWidth / 2;

      // Calculate total content width including padding
      const totalContentWidth =
        tabRefs.current.reduce((total, tabElement) => {
          const w = tabElement?.getBoundingClientRect()?.width;
          return total + (w ?? TAB_WIDTH) + TAB_GAP;
        }, 0) - TAB_GAP;

      // Calculate left width for all tabs before the active tab
      let leftWidth = 0;
      for (let i = 0; i < activeTabIndex; i++) {
        const tabElement = tabRefs.current[i];
        const w = tabElement?.getBoundingClientRect()?.width;
        leftWidth += (w ?? TAB_WIDTH) + TAB_GAP;
      }

      const currentTabWidth = tabRefs.current[activeTabIndex]
        ? (tabRefs.current[activeTabIndex]!.getBoundingClientRect()?.width ??
          TAB_WIDTH)
        : TAB_WIDTH;

      // Calculate active tab's center position within the content
      const activeTabLeft = CONTAINER_PADDING + leftWidth;
      const activeTabCenter = activeTabLeft + currentTabWidth / 2;

      // Calculate required scroll to center the active tab
      const targetScrollLeft = activeTabCenter - containerCenter;

      // Calculate max scroll to prevent over-scrolling past last tab
      // The maximum scroll should be: total content width + padding on both sides - container width
      const maxScrollLeft = Math.max(
        0,
        totalContentWidth + 2 * CONTAINER_PADDING - containerWidth,
      );

      // Ensure we don't scroll beyond the content
      return Math.max(0, Math.min(targetScrollLeft, maxScrollLeft));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tabs.length],
  );

  // Calculate indicator position based on known dimensions
  const calculateIndicatorPosition = useCallback((activeTabIndex: number) => {
    // Simple position calculation: just use the tab's actual position if available
    const targetTab = tabRefs.current[activeTabIndex];
    const container = tabsRef.current;

    if (targetTab && container) {
      const tabRect = targetTab.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const left = tabRect.left - containerRect.left + container.scrollLeft;
      const width = tabRect.width;
      return { width, left };
    }

    // Fallback calculation
    let totalWidth = 0;
    for (let i = 0; i < activeTabIndex; i++) {
      totalWidth += TAB_WIDTH + TAB_GAP;
    }
    const fallbackLeft = CONTAINER_PADDING + totalWidth;
    return { width: TAB_WIDTH, left: fallbackLeft };
  }, []);

  const animateTabsSlideIn = useCallback(() => {
    const tabElements = tabRefs.current.filter(Boolean);
    const tabCount = tabElements.length;

    const validActiveIndex = Math.max(0, Math.min(activeTab, tabs.length - 1));

    // Calculate positions upfront
    const targetScrollPosition = calculateCenterPosition(validActiveIndex);
    const indicatorPosition = calculateIndicatorPosition(validActiveIndex);
    setIndicatorStyle(indicatorPosition);

    // Calculate when the active tab will START animating
    const activeTabStartTime = validActiveIndex * 160;

    tabElements.forEach((element, index) => {
      if (!element) return;

      // Set initial state - use transform-origin to prevent layout shift
      element.style.transformOrigin = "left center";
      element.style.transform = "translateX(100vw)";
      element.style.opacity = "0";
      element.style.transition = "none";
      // Prevent the transformed element from affecting scroll width
      element.style.position = "relative";

      // Calculate staggered delay
      const delay = index * 160;

      setTimeout(() => {
        // Apply transition
        element.style.transition = `
            transform 0.95s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 1s ease-out
          `;

        // Animate to final state
        element.style.transform = "translateX(0)";
        element.style.opacity = "1";
      }, delay);
    });

    // Start centering when the active tab starts animating
    setTimeout(() => {
      if (tabsRef.current && targetScrollPosition > 5) {
        tabsRef.current.scrollTo({
          left: targetScrollPosition,
          behavior: "smooth",
        });
      }
    }, activeTabStartTime);

    // Mark animations complete when the last tab finishes
    const lastTabDelay = (tabCount - 1) * 160;
    const lastTabCompleteTime = lastTabDelay + 1100;
    setTimeout(() => {
      setJsAnimationsComplete(true);
      // After animation completes, precisely compute indicator position and reveal with no transition
      requestAnimationFrame(() => {
        const index = validActiveIndex;
        const tabEl = tabRefs.current[index];
        const container = tabsRef.current;
        if (tabEl && container) {
          const tabRect = tabEl.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();
          const left = tabRect.left - containerRect.left + container.scrollLeft;
          const width = tabRect.width;
          setIndicatorStyle({ width, left });
        }
        setIndicatorVisible(true);
      });
    }, lastTabCompleteTime);
  }, [
    activeTab,
    tabs.length,
    calculateCenterPosition,
    calculateIndicatorPosition,
  ]);

  // Ensure indicator is visible immediately on first paint and when tabs change
  useLayoutEffect(() => {
    const container = tabsRef.current;
    if (!container) return;

    // 1) Center content synchronously using fallback widths if needed
    const targetScrollPosition = calculateCenterPosition(activeTab);
    if (Math.abs(targetScrollPosition - container.scrollLeft) > 1) {
      container.scrollLeft = targetScrollPosition;
    }

    // 2) Set indicator position immediately without animation
    const activeEl = tabRefs.current[activeTab];
    if (activeEl && jsAnimationsComplete) {
      const tabRect = activeEl.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const left = tabRect.left - containerRect.left + container.scrollLeft;
      const width = tabRect.width;
      setIndicatorStyle({ width, left });
    } else if (activeEl && !jsAnimationsComplete) {
      // First paint - set position immediately with no animation
      const tabRect = activeEl.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const left = tabRect.left - containerRect.left + container.scrollLeft;
      const width = tabRect.width;
      setIndicatorStyle({ width, left });
    } else {
      requestAnimationFrame(() => {
        updateIndicatorPosition(activeTab);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, tabs]);

  // Initialize component
  useEffect(() => {
    if (!isMounted && tabs.length > 0) {
      setIsMounted(true);

      // Always run animations - simplified from previous device detection logic
      setTimeout(() => {
        const prefersReducedMotion =
          typeof window !== "undefined" &&
          window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

        if (disableAnimation || prefersReducedMotion) {
          setJsAnimationsComplete(true);
          setIndicatorVisible(true);
          return;
        } else if (activeTab === 0) {
          // Only animate when first tab is selected
          animateTabsSlideIn();
        } else {
          // Skip animation for other tabs
          setJsAnimationsComplete(true);
          setIndicatorVisible(true);
        }
      }, 50);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, tabs, isMounted, disableAnimation]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      // No click timeouts to clean up - purely controlled
      if (scrollEndTimeout.current) {
        clearTimeout(scrollEndTimeout.current);
      }
    };
  }, []);

  // Enable indicator transitions only after the initial show is complete
  useEffect(() => {
    if (
      !shouldAnimateIndicator &&
      indicatorVisible &&
      jsAnimationsComplete &&
      !isScrolling
    ) {
      const id = requestAnimationFrame(() => setShouldAnimateIndicator(true));
      return () => cancelAnimationFrame(id);
    }
  }, [
    shouldAnimateIndicator,
    indicatorVisible,
    jsAnimationsComplete,
    isScrolling,
  ]);

  // Update indicator position with debouncing
  const updateIndicatorPosition = useMemo(() => {
    let timeoutId: NodeJS.Timeout;

    return (tabIndex?: number) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const index = tabIndex ?? activeTab;

        // While the entrance animation is running (elements are translated),
        // avoid using getBoundingClientRect().left because it reflects transforms
        // and can push the indicator to the extreme right. Instead, use a
        // width-sum approximation that's transform-agnostic.
        if (!jsAnimationsComplete) {
          const approx = calculateIndicatorPosition(index);
          setIndicatorStyle(approx);
          return;
        }

        if (tabRefs.current[index] && tabsRef.current) {
          const activeTabElement = tabRefs.current[index];
          const tabsContainer = tabsRef.current;

          if (!activeTabElement) return;

          const tabRect = activeTabElement.getBoundingClientRect() ?? {
            left: 0,
            width: 0,
          };
          const containerRect = tabsContainer.getBoundingClientRect() ?? {
            left: 0,
            width: 0,
          };

          const left =
            (tabRect?.left ?? 0) -
            (containerRect?.left ?? 0) +
            (tabsContainer?.scrollLeft ?? 0);
          const width = tabRect?.width ?? 0;

          setIndicatorStyle({ width, left });
        }
      }, 50);
    };
  }, [activeTab, jsAnimationsComplete, calculateIndicatorPosition]);

  // Immediate measurement without debounce (used during scroll frames / final settle)
  const computeIndicatorNow = useCallback(
    (tabIndex?: number, updateWidth: boolean = true) => {
      const index = tabIndex ?? activeTab;
      if (!jsAnimationsComplete) {
        const approx = calculateIndicatorPosition(index);
        setIndicatorStyle((prev) => ({
          width: updateWidth ? approx.width : prev.width,
          left: approx.left,
        }));
        return;
      }
      if (tabRefs.current[index] && tabsRef.current) {
        const activeTabElement = tabRefs.current[index];
        const tabsContainer = tabsRef.current;
        if (!activeTabElement || !tabsContainer) return;
        const tabRect = activeTabElement.getBoundingClientRect();
        const containerRect = tabsContainer.getBoundingClientRect();
        const left =
          tabRect.left - containerRect.left + tabsContainer.scrollLeft;
        const width = tabRect.width;
        setIndicatorStyle((prev) => ({
          width: updateWidth ? width : prev.width,
          left,
        }));
      }
    },
    [activeTab, jsAnimationsComplete, calculateIndicatorPosition],
  );

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      // Freeze width and disable transition while scrolling
      setIsScrolling(true);
      computeIndicatorNow(undefined, false);
      if (scrollEndTimeout.current) {
        window.clearTimeout(scrollEndTimeout.current);
      }
      scrollEndTimeout.current = window.setTimeout(() => {
        setIsScrolling(false);
        // Final precise measurement including width after scroll ends
        computeIndicatorNow(undefined, true);
      }, 100);
    };

    const tabsContainer = tabsRef.current;
    if (tabsContainer) {
      tabsContainer.addEventListener("scroll", handleScroll);
      return () => tabsContainer.removeEventListener("scroll", handleScroll);
    }
  }, [activeTab, tabs, computeIndicatorNow]);

  // Update indicator position when activeTab changes from outside
  useEffect(() => {
    // Always use external activeTab - no internal state
    updateIndicatorPosition(activeTab);

    // Also center the tab when changed from outside
    const targetScrollPosition = calculateCenterPosition(activeTab);
    if (
      tabsRef.current &&
      Math.abs(targetScrollPosition - tabsRef.current.scrollLeft) > 5
    ) {
      tabsRef.current.scrollTo({
        left: targetScrollPosition,
        behavior: "smooth",
      });
    }
  }, [activeTab, updateIndicatorPosition, calculateCenterPosition]);

  // Recalculate when tabs data changes (e.g., navigating to a new page)
  useEffect(() => {
    // Wait a tick to ensure refs are attached after render
    const id = setTimeout(() => {
      // Always use external activeTab - no internal state
      updateIndicatorPosition(activeTab);
      const targetScrollPosition = calculateCenterPosition(activeTab);
      if (
        tabsRef.current &&
        Math.abs(targetScrollPosition - tabsRef.current.scrollLeft) > 5
      ) {
        tabsRef.current.scrollTo({
          left: targetScrollPosition,
          behavior: "smooth",
        });
      }
    }, 50);
    return () => clearTimeout(id);
  }, [tabs, activeTab, updateIndicatorPosition, calculateCenterPosition]);

  // Handle tab click
  const handleTabClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, index: number, tab: TabData) => {
      e.preventDefault(); // Prevent default navigation if using onClick handler
      e.stopPropagation();

      if (activeTab === index || !jsAnimationsComplete) {
        return;
      }

      // Purely controlled - only call parent callback
      onTabChange?.(e, tab, index);
    },
    [activeTab, jsAnimationsComplete, onTabChange],
  );

  const tabContainerVariants = cva(
    [
      // Base container styles
      "relative overflow-y-hidden touch-pan-x",
      // Prevent overscroll bounce
      "overscroll-x-contain",
      // Hide scrollbar
      "scrollbar-none",
      "[&::-webkit-scrollbar]:hidden",
      "[-ms-overflow-style:none]",
      "[scrollbar-width:none]",
      "bg-transparent",
      "w-full",
      // Enable CSS smooth scrolling
      "scroll-smooth",
    ],
    {
      variants: {
        variant: {
          rooftop:
            "px-3 shadow-[inset_0_-1px_0_0_theme(colors.white.alpha.10)]",
          header: "px-0 border-b border-lego-color-border-secondary-rest",
        },
        animationComplete: {
          true: "overflow-x-auto",
          false: "overflow-x-hidden",
        },
      },
      defaultVariants: {
        variant: "rooftop",
        animationComplete: true,
      },
    },
  );

  const getLinkClasses = (
    isActive: boolean,
    variant: string,
    isCompleted?: boolean,
    tabVariant?: "image" | "icon" | "",
  ) => {
    let state: "active" | "inactive" | "completed" = "inactive";
    if (isCompleted && !isActive) {
      state = "completed";
    } else if (isActive) {
      state = "active";
    }

    const textClasses = tabTextVariants({
      theme,
      state,
      tabsVariant: config?.tabsVariant || "small",
    });

    const linkClasses = tabLinkVariants({
      variant: variant as "rooftop" | "header",
      tabVariant: tabVariant || "icon",
    });

    return cn(
      linkClasses,
      textClasses,
      !disableAnimation && !jsAnimationsComplete ? "opacity-0" : "",
    );
  };

  return (
    <div
      ref={tabsRef}
      className={tabContainerVariants({
        variant: (config?.variant as "rooftop" | "header") || "rooftop",
        animationComplete: jsAnimationsComplete,
      })}
      style={{
        ...(backgroundColor ? { backgroundColor } : {}),
      }}
    >
      <div className="flex w-full relative">
        {tabs.map((tab, index) => {
          const isActive = activeTab === index;

          return (
            <Observer
              key={tab.id || index}
              callback={(entries) => onView?.(index, entries)}
              options={{
                as: "div",
                threshold: viewThreshold,
                style: {
                  flex: 1,
                },
              }}
            >
              <a
                href={tab?.redirection?.data?.url || ""}
                target={tab?.redirection?.data?.target}
                ref={(el: HTMLAnchorElement | null) => {
                  tabRefs.current[index] = el;
                }}
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                  handleTabClick(e, index, tab)
                }
                className={cn(
                  getLinkClasses(
                    isActive,
                    config?.variant || "rooftop",
                    tab?.completed,
                    tabVariant,
                  ),
                  "clickBlur",
                )}
                style={{
                  ...(!disableAnimation && !jsAnimationsComplete
                    ? {
                        transform: "translateX(100vw)",
                        opacity: "0",
                        transition: "none",
                      }
                    : {}),
                }}
              >
                {tabVariant === "image" && tab?.media?.url ? (
                  <div className="relative">
                    <TabImage
                      src={
                        isActive
                          ? tab.selectedMedia?.url || tab.media.url
                          : tab.media.url
                      }
                      alt={tab.media?.alt || tab.text || "tab"}
                      ImageLoader={ImageLoader}
                    />
                    {tab.badgeCount != null && tab.badgeCount > 0 && (
                      <span
                        className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#fb2c36] text-white text-[9px] font-medium leading-none"
                        data-testid={`tab-badge-${tab.id}`}
                      >
                        {tab.badgeCount > 9 ? "9+" : tab.badgeCount}
                      </span>
                    )}
                  </div>
                ) : (
                  <span
                    className={cn(
                      isActive ? tab.selectedIcon : tab.icon,
                      tabIconVariants({
                        variant: config?.variant as "rooftop" | "header",
                      }),
                    )}
                  />
                )}
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap">{tab.text}</span>
                  {tab.tag && (
                    <Tag mode={tab.tag.mode || "light"} size="small">
                      {tab.tag.text}
                    </Tag>
                  )}
                </div>
              </a>
            </Observer>
          );
        })}
      </div>

      {/* Animated underline indicator */}
      <div
        className={cn(indicatorVariants({ theme }))}
        style={{
          width: `${indicatorStyle.width}px`,
          left: `${indicatorStyle.left}px`,
          opacity: indicatorVisible ? 1 : 0,
          transition:
            jsAnimationsComplete &&
            !isScrolling &&
            indicatorVisible &&
            shouldAnimateIndicator
              ? "left 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94), width 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)"
              : "none",
        }}
      />
    </div>
  );
};

// Export the component as default
export default MobileTabs;
