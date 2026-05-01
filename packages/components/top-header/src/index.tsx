import { cn } from "@/utils/cn";
import IconButton from "@cspl/icon-button";
import FiltersBar, { type FiltersBarProps } from "@cspl/filters-bar";
import { cva } from "class-variance-authority";
import React from "react";
import SearchInput from "../../search-input/src";
import ChipButton from "../../chip-button/src";

export interface LogoConfig {
  url: string;
  alt?: string;
}

export interface TopHeaderProps {
  logo?: LogoConfig;
  showUseAppButton?: boolean;
  showSearchBar?: boolean;
  searchPlaceholder?: string;
  showLikeIcon?: boolean;
  likeLink?: string;
  filtersBarProps?: FiltersBarProps;
  actions?: {
    onUseAppClick?: () => void;
    onMenuClick?: () => void;
    onSearchClick?: (e?: React.MouseEvent<HTMLElement>) => void;
    onLikeClick?: () => void;
  };
  /** Configuration */
  configuration?: {
    theme?: "dark" | "light";
    backgroundColor?: string;
  };
}

const baseClasses = cva(
  "w-full flex flex-col transition-all duration-300 ease-in-out",
  {
    variants: {
      sticky: {
        true: "fixed top-0 z-50 shadow-md animate-in slide-in-from-top-0 fade-in",
        false: "",
      },
    },
    defaultVariants: {
      sticky: false,
    },
  },
);

const headerRowClasses = cva(
  "w-full flex items-center justify-between px-4 py-3 transition-all duration-300 ease-in-out",
);

const logoClasses = cva("flex items-center gap-2 text-lg font-bold", {
  variants: {
    theme: {
      light: "text-gray-900",
      dark: "text-white",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

const LikeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M10.0001 4.64328C15.2777 -0.723042 24.3249 9.24299 10.0001 17.2917C-4.32477 9.24302 4.72247 -0.723043 10.0001 4.64328Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const TopHeader = React.memo(
  ({
    logo,
    showUseAppButton = false,
    showSearchBar = false,
    searchPlaceholder = "Search",
    showLikeIcon = true,
    likeLink,
    filtersBarProps,
    actions,
    configuration = {
      theme: "dark",
      backgroundColor: "#392BCB",
    },
  }: TopHeaderProps) => {
    const { theme = "dark", backgroundColor = "#392BCB" } = configuration;

    // Scroll detection states
    const [isAtTop, setIsAtTop] = React.useState(true);
    const [shouldStick, setShouldStick] = React.useState(false);

    const backgroundStyle = { backgroundColor };

    const hasFilters =
      filtersBarProps &&
      filtersBarProps.filters &&
      filtersBarProps.filters.length > 0;

    // Determine sticky behavior based on content
    const shouldHeaderBeSticky = !showSearchBar && !hasFilters;
    const shouldContentBeSticky = showSearchBar || hasFilters;

    // Scroll position detection for sticky behavior
    React.useEffect(() => {
      let debounceTimer: NodeJS.Timeout;

      const handleScroll = () => {
        // Handle iOS bounce effect - clamp negative values to 0
        // Support both window scroll and document scroll (for iframes like Storybook)
        const scrollY = Math.max(
          0,
          window.scrollY ||
            window.pageYOffset ||
            document.documentElement.scrollTop ||
            document.body.scrollTop ||
            0,
        );

        const newIsAtTop = scrollY <= 10; // Small threshold for better UX
        const newShouldStick = scrollY > 50; // Only stick after scrolling down a bit

        // Clear any existing debounce timer
        clearTimeout(debounceTimer);

        // Debounce state updates for iOS bounce effect
        debounceTimer = setTimeout(() => {
          // Use functional updates to avoid stale closure issues
          setIsAtTop((prevIsAtTop) => {
            if (prevIsAtTop !== newIsAtTop) {
              return newIsAtTop;
            }
            return prevIsAtTop;
          });

          setShouldStick((prevShouldStick) => {
            if (prevShouldStick !== newShouldStick) {
              return newShouldStick;
            }
            return prevShouldStick;
          });
        }, 16); // ~60fps debounce for smooth updates
      };

      // Throttle scroll events for performance
      let ticking = false;
      const throttledScroll = () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
          });
          ticking = true;
        }
      };

      // Listen to both window and document scroll for better compatibility
      window.addEventListener("scroll", throttledScroll, { passive: true });
      document.addEventListener("scroll", throttledScroll, { passive: true });
      handleScroll(); // Check initial position

      return () => {
        window.removeEventListener("scroll", throttledScroll);
        document.removeEventListener("scroll", throttledScroll);
        clearTimeout(debounceTimer);
      };
    }, [isAtTop, shouldStick]);

    // Calculate if header should be sticky based on scroll and content
    const isHeaderSticky = shouldHeaderBeSticky && shouldStick && !isAtTop;
    /* istanbul ignore next */
    const isContentSticky = shouldContentBeSticky && shouldStick && !isAtTop;

    return (
      <div className="w-full">
        <div
          className={cn(baseClasses({ sticky: isHeaderSticky }))}
          style={backgroundStyle}
        >
          <div className={cn(headerRowClasses())}>
            {/* Left Side - Logo */}
            {logo && (
              <div className={cn(logoClasses({ theme }))}>
                <img
                  src={logo.url}
                  alt={logo.alt || "Logo"}
                  className="h-8 w-auto"
                />
              </div>
            )}

            {/* Right Side - Use App Button & Menu */}
            <div className="flex items-center gap-2">
              {showUseAppButton && (
                <ChipButton
                  cta={{
                    text: "Use app",
                    variant: "white",
                    size: "small",
                    leadingIcon: "arrow-rotate-left-right-outline",
                  }}
                  onClick={actions?.onUseAppClick}
                />
              )}
              <IconButton
                onClick={actions?.onMenuClick}
                ariaLabel="Menu"
                theme={theme}
              >
                <span
                  className={cn("bars-three-filled", "w-5 h-5 text-fs-200")}
                />
              </IconButton>
            </div>
          </div>
        </div>

        {/* Sticky section for search + filters */}
        {(showSearchBar || hasFilters) && (
          <div
            className={cn(
              "w-full flex flex-col transition-all duration-300 ease-in-out",
              /* istanbul ignore next */
              isContentSticky &&
                "fixed top-0 z-50 shadow-md animate-in slide-in-from-top-2 fade-in",
            )}
          >
            {/* Search Bar */}
            {showSearchBar && (
              <div
                className="px-4 py-3 flex items-center gap-2"
                style={backgroundStyle}
              >
                <div className="flex-1">
                  <SearchInput
                    theme="light"
                    placeholder={searchPlaceholder}
                    onSearchClick={() => {
                      actions?.onSearchClick?.();
                    }}
                    size="small"
                    showIcon={true}
                  />
                </div>
                {showLikeIcon &&
                  (likeLink ? (
                    <a
                      href={likeLink}
                      onClick={(e) => {
                        e.stopPropagation();
                        actions?.onLikeClick?.();
                      }}
                      className="p-2 flex items-center justify-center bg-gray-100 rounded-full transition-all duration-200 hover:bg-gray-200 hover:scale-110 active:scale-95"
                      aria-label="Like"
                    >
                      <LikeIcon />
                    </a>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        actions?.onLikeClick?.();
                      }}
                      className="p-2 flex items-center justify-center bg-gray-100 rounded-full transition-all duration-200 hover:bg-gray-200 hover:scale-110 active:scale-95"
                      aria-label="Like"
                    >
                      <LikeIcon />
                    </button>
                  ))}
              </div>
            )}

            {/* Filters Bar */}
            {filtersBarProps &&
              filtersBarProps.filters &&
              filtersBarProps.filters.length > 0 && (
                <div className="bg-[#EFF5F9]">
                  <FiltersBar {...filtersBarProps} />
                </div>
              )}
          </div>
        )}
      </div>
    );
  },
);

TopHeader.displayName = "TopHeader";

export default TopHeader;
