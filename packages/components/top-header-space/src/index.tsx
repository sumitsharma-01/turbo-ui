import { cn } from "@/utils/cn";
import IconButton from "@cspl/icon-button";
import MobileHeader from "@cspl/mobile-header";
import SliderCarousel from "@cspl/slider-carousel";
import { cva } from "class-variance-authority";
import React from "react";
import AnimatedSearchPlaceholder from "./animated-search-placeholder";

// Scroll threshold for sticky search bar with white background
const STICKY_THRESHOLD = 60;
const AUTO_SCROLL_DELAY = 4000;

export interface MediaData {
  id: string;
  alt: string;
  url: string;
  type?: "image" | string;
  redirection?: Record<string, unknown>;
  lazy?: boolean;
}

export interface IconData {
  id: string;
  alt: string;
  url: string;
  lazy?: boolean;
  type?: "image" | string;
}

export interface HeaderData {
  location?: {
    selectedCity?: string;
    area?: string;
  };
  theme?: "light" | "dark";
  icon?: string;
}

export interface TopHeaderSpaceProps {
  placeholder?: {
    fixed: string;
    animated: string[];
  };
  header: HeaderData;
  actions: {
    onLocationClick: () => void;
    onMenuClick: () => void;
    onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
    onView: (media: MediaData, index: number) => void;
    onItemClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: MediaData,
    ) => void;
    onIconClick?: () => void;
    onBackClick?: () => void;
    onWishlistClick?: () => void;
  };
  animationConfig?: {
    typingSpeed?: number;
    pauseDuration?: number;
    clearingSpeed?: number;
    transitionDuration?: number;
  };
  configuration: {
    theme?: "dark" | "light" | "sticky";
    backgroundColor?: string;
    aspectRatioValue?: string; // e.g., "16/9", "4/3", "1/1"
  };
  media?: MediaData[];
  icon?: IconData;
  /** When true, the media carousel loops infinitely. Defaults to false. */
  loop?: boolean;
  /** When true, the media carousel auto-advances every 4 seconds in a loop. */
  autoScroll?: boolean;
  /** Custom image loader component (e.g., Next.js Image) */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

// Helper components
const areaVariant = cva("text-xs opacity-50", {
  variants: {
    theme: {
      light: "text-black",
      dark: "text-white",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

const locationVariants = cva("flex items-center text-sm font-medium", {
  variants: {
    theme: {
      light: "text-black",
      dark: "text-white",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

const locationIconClasses = cva(
  "chevron-right-outline text-white rotate-90 !font-bold",
  {
    variants: {
      theme: {
        light: "text-black",
        dark: "text-white",
      },
    },
  },
);

const LocationSelector = ({
  location,
  onClick,
  handleClick,
  theme,
  icon = "chevron-right-outline",
}: {
  location?: { selectedCity?: string; area?: string };
  onClick?: () => void;
  handleClick?: () => void;
  theme?: "light" | "dark" | "sticky";
  icon?: string;
}) => {
  const { selectedCity = "", area = "" } = location || {};

  return (
    <div className="flex items-center gap-2">
      <IconButton
        theme={theme === "sticky" ? "dark" : theme}
        onClick={handleClick}
      >
        <span className={cn(icon, "w-5 h-5 text-fs-200 rotate-180")} />
      </IconButton>
      {!!(selectedCity || area) && (
        <div onClick={onClick} className="flex flex-col clickBlur">
          {!!selectedCity && (
            <div className="flex items-center gap-1">
              <p
                className={cn(
                  locationVariants({
                    theme: theme === "sticky" ? "dark" : theme,
                  }),
                )}
              >
                {selectedCity}
              </p>
              <span
                className={cn(
                  locationIconClasses({
                    theme: theme === "sticky" ? "dark" : theme,
                  }),
                )}
              />
            </div>
          )}
          {area && (
            <label
              className={cn(
                areaVariant({ theme: theme === "sticky" ? "dark" : theme }),
              )}
            >
              {area}
            </label>
          )}
        </div>
      )}
    </div>
  );
};

const searchBarVariants = cva(
  "w-full relative outline-none text-base font-normal h-[2.5rem] px-2.5 py-3 flex gap-2 items-center rounded-[0.75rem] shadow-sm border overflow-hidden",
  {
    variants: {
      theme: {
        light: "bg-white text-slate-500 border-slate-200",
        dark: "border-white-alpha-10 bg-white-alpha-20 text-white-alpha-60",
        sticky: "bg-brand-blue-25 text-slate-900 border-brand-blue-200",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const searchIconVariants = cva("magnifying-glass-outline text-fs-200", {
  variants: {
    theme: {
      light: "text-brand-blue-300",
      dark: "",
      sticky: "text-brand-blue-300",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

const TopHeaderSpace = React.memo(
  ({
    placeholder,
    header,
    actions,
    animationConfig = {
      typingSpeed: 100,
      pauseDuration: 1000,
      clearingSpeed: 50,
      transitionDuration: 200,
    },
    configuration = {
      theme: "dark",
      backgroundColor: "#f1f5f9",
      aspectRatioValue: "16/9",
    },
    media: sliderImages,
    icon,
    loop = false,
    autoScroll = false,
    ImageLoader,
  }: TopHeaderSpaceProps) => {
    const stickyRef = React.useRef(false);
    const [isSticky, setIsSticky] = React.useState(false);
    const [currentSliderIndex, setCurrentSliderIndex] = React.useState(0);

    const {
      theme = "dark",
      backgroundColor = "#f1f5f9",
      aspectRatioValue = "16/9",
    } = configuration;

    const mediaItems = React.useMemo(() => sliderImages ?? [], [sliderImages]);
    const mediaCount = mediaItems.length;
    const hasMedia = mediaCount > 0;
    const shouldAutoScroll = autoScroll && mediaCount > 1;
    const shouldLoopMedia = loop || shouldAutoScroll;

    // Handle scroll - update sticky state at threshold
    React.useEffect(() => {
      const handleScroll = () => {
        const scrollY = window.scrollY;

        // Only update state when value changes (avoid unnecessary re-renders)
        const shouldBeSticky = scrollY >= STICKY_THRESHOLD;
        if (stickyRef.current !== shouldBeSticky) {
          stickyRef.current = shouldBeSticky;
          setIsSticky(shouldBeSticky);
        }
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();

      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Handle media view tracking (onChange)
    const handleMediaChange = React.useCallback((index: number) => {
      setCurrentSliderIndex(index);
    }, []);

    React.useEffect(() => {
      setCurrentSliderIndex((previousIndex) => {
        if (mediaCount <= 1) return 0;
        return previousIndex >= mediaCount ? 0 : previousIndex;
      });
    }, [mediaCount]);

    React.useEffect(() => {
      if (!shouldAutoScroll) return;

      const autoScrollTimer = window.setInterval(() => {
        setCurrentSliderIndex(
          (previousIndex) => (previousIndex + 1) % mediaCount,
        );
      }, AUTO_SCROLL_DELAY);

      return () => window.clearInterval(autoScrollTimer);
    }, [shouldAutoScroll, mediaCount]);

    // Handle media view tracking (onView - fires once per slide)
    const handleMediaView = React.useCallback(
      (_item: React.ReactNode, index: number) => {
        if (mediaItems[index]) {
          actions?.onView?.(mediaItems[index], index);
        }
      },
      [actions, mediaItems],
    );

    return (
      <div
        className="relative w-full"
        style={{
          aspectRatio: hasMedia ? aspectRatioValue : undefined,
          minHeight: hasMedia ? undefined : "fit-content",
        }}
      >
        {/* Media carousel - absolute positioned background */}
        {hasMedia && (
          <div
            className="absolute inset-0 z-0 w-full overflow-hidden"
            data-testid="media-carousel-container"
          >
            <SliderCarousel
              loop={shouldLoopMedia}
              items={mediaItems.map((image, index) => {
                const isEager = index === 0;
                const commonProps = {
                  src: image.url,
                  alt: image.alt,
                  className: "w-full h-full object-fill",
                  loading: (isEager ? "eager" : "lazy") as "eager" | "lazy",
                  fetchPriority: (isEager ? "high" : "low") as
                    | "high"
                    | "low"
                    | "auto",
                };

                return (
                  <div
                    key={image.id}
                    className="relative w-full h-full"
                    data-testid={`media-item-${image.id}`}
                  >
                    {ImageLoader ? (
                      <ImageLoader {...commonProps} />
                    ) : (
                      <img {...commonProps} />
                    )}
                  </div>
                );
              })}
              currentIndex={currentSliderIndex}
              onChange={handleMediaChange}
              onView={handleMediaView}
              onItemClick={(e, _item, index) => {
                if (mediaItems[index]) {
                  actions?.onItemClick?.(
                    e as React.MouseEvent<HTMLDivElement>,
                    mediaItems[index],
                  );
                }
              }}
              showDots={mediaCount > 1}
              aspectRatioValue={aspectRatioValue}
              dotsConfiguration={{
                active:
                  "border-1 border-transparent bg-white rounded-full w-40 h-40",
                inactive: "border-1 border-slate-500 rounded-full w-40 h-40",
                bottom: "bottom-80",
                gap: "gap-20",
              }}
            />
          </div>
        )}

        {/* Non-media background */}
        {!hasMedia && (
          <div className="absolute inset-0 z-0" style={{ backgroundColor }} />
        )}

        {/* Content layer - positioned over background */}
        <div className="relative z-100 w-full">
          {/* Header section */}
          <div className="w-full px-3 pt-1">
            {header && (
              <MobileHeader
                headerWidget={{
                  leftAction: (
                    <LocationSelector
                      location={header?.location}
                      onClick={actions?.onLocationClick}
                      handleClick={actions?.onBackClick}
                      theme={theme || "dark"}
                      icon={header?.icon}
                    />
                  ),
                  rightActions: [
                    ...(icon?.url
                      ? [
                          <img
                            key="icon"
                            src={icon.url}
                            alt={icon.alt}
                            className="h-[1.5rem] w-auto object-contain cursor-pointer clickBlur"
                            loading={icon.lazy ? "lazy" : "eager"}
                            onClick={actions?.onIconClick}
                          />,
                        ]
                      : []),
                    <IconButton
                      key="wishlist"
                      onClick={actions?.onWishlistClick}
                      ariaLabel="Wishlist"
                      theme={theme === "sticky" ? "dark" : theme || "dark"}
                    >
                      <span
                        className={cn(
                          "heart-like-outline",
                          "w-5 h-5 text-fs-200",
                        )}
                      />
                    </IconButton>,
                    <IconButton
                      key="menu"
                      onClick={actions?.onMenuClick}
                      ariaLabel="Menu"
                      theme={theme === "sticky" ? "dark" : theme || "dark"}
                    >
                      <span
                        className={cn(
                          "bars-three-filled",
                          "w-5 h-5 text-fs-200",
                        )}
                      />
                    </IconButton>,
                  ].filter(Boolean),
                  theme:
                    header?.theme ||
                    (theme === "sticky" ? "dark" : theme || "dark"),
                }}
              />
            )}
          </div>

          {/* Search bar - static initially, becomes fixed when sticky */}
          <div
            className={cn(
              `w-full px-120 pt-80 pb-80 z-100 transition-colors duration-${animationConfig.transitionDuration}`,
              isSticky ? "fixed top-0 left-0 right-0 bg-white" : "relative",
            )}
          >
            {placeholder && (
              <div
                className={cn(
                  searchBarVariants({
                    theme: isSticky ? "sticky" : "light",
                  }),
                  "clickBlur",
                )}
                onClick={actions?.onSearchClick}
              >
                <span
                  className={searchIconVariants({
                    theme: isSticky ? "sticky" : "light",
                  })}
                />
                <div className="relative h-full flex-1">
                  <AnimatedSearchPlaceholder
                    fixed={placeholder.fixed}
                    animated={placeholder.animated}
                    theme={isSticky ? "sticky" : "light"}
                    animationConfig={animationConfig}
                    resetKey={0}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  },
);

// Default export for convenience (still tree-shakable)
export default TopHeaderSpace;
