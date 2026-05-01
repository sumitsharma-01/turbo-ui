/* istanbul ignore file */
import { cn } from "@/utils/cn";
import MobileTabs, { type TabData } from "@cspl/app-bar";
import CarTab from "@cspl/car-tab";
import TitleHeader from "@cspl/title-header";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type { TabData };

/** Extract TitleHeader's props from its component type */
type TitleHeaderProps = React.ComponentProps<typeof TitleHeader>;

export interface CarData {
  /** Unique identifier for the car */
  id: string;
  /** Vehicle registration number */
  regNumber: string;
  /** Car display name (e.g. "2022 Kia Sonet") */
  carName: string;
  /** Car thumbnail for the car tab pill */
  carImage?: React.ReactNode;
  /** Badge count shown on unselected car tabs */
  badgeCount?: number;
}

export interface BackgroundMedia {
  /** Image URL */
  url: string;
  /** Alt text */
  alt?: string;
  /** Fallback image URL */
  fallbackUrl?: string;
}

export interface GarageHeaderProps {
  /**
   * Passed through to TitleHeader (tabs/activeTabIndex/onTabClick/bgColor/variant/theme are internal).
   * When `cta` is set, `cta.size` defaults to `"sm"` unless you pass another size.
   */
  titleHeaderProps: Omit<
    TitleHeaderProps,
    "tabs" | "activeTabIndex" | "onTabClick" | "bgColor" | "variant" | "theme"
  >;

  /** Array of car data for the car tab row */
  cars: CarData[];
  /** Index of the currently active car */
  activeCarIndex?: number;
  /** Callback when user switches car */
  onCarChange?: (index: number) => void;

  /** Tab data for the selection tabs (MobileTabs) */
  tabs: TabData[];
  /** Index of the currently active selection tab */
  activeTabIndex?: number;
  /** Callback when user changes selection tab */
  onTabChange?: (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    tab: TabData,
    index: number,
  ) => void;

  /** Slot for the large car image in expanded state */
  carImageSlot?: React.ReactNode;
  /** Icon class for the icon shown next to reg number in car info line (e.g. "chakra") */
  carInfoIcon?: string;

  /** Fallback background color when no background image is provided */
  bgColor?: string;

  /** Background image from CMS (replaces solid bgColor) */
  backgroundMedia?: BackgroundMedia;

  /** Configuration options */
  config?: {
    /** Disable all entrance animations */
    disableAnimation?: boolean;
    /** Scroll past this distance (px) to **collapse** the full header (default: 150). */
    scrollThreshold?: number;
    /**
     * When collapsed, **expand** again when scrollY is at or below
     * `scrollThreshold - scrollExpandHysteresis` (default: 48). Reduces boundary flicker.
     */
    scrollExpandHysteresis?: number;
  };

  /** Custom image loader component */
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

const GarageHeader: React.FC<GarageHeaderProps> = ({
  titleHeaderProps,
  cars,
  activeCarIndex = 0,
  onCarChange,
  tabs,
  activeTabIndex = 0,
  onTabChange,
  carImageSlot,
  carInfoIcon,
  bgColor = "#4736fe",
  backgroundMedia,
  config = {},
  ImageLoader,
}) => {
  const {
    disableAnimation = false,
    scrollThreshold = 150,
    scrollExpandHysteresis = 48,
  } = config;

  /** Full garage header at scroll top; compact after user scrolls past `scrollThreshold`. */
  const [layoutExpanded, setLayoutExpanded] = useState(true);

  /**
   * After expand/collapse the document height changes; the browser may adjust
   * `scrollY` so it re-crosses the threshold and causes an infinite toggle loop
   * (seen in Storybook at scroll top). Ignore scroll-driven updates briefly after
   * a real transition so layout can settle (matches `duration-300` on the drawer).
   */
  const ignoreScrollUntilRef = useRef(0);
  const prevLayoutExpandedRef = useRef<boolean | null>(null);

  useLayoutEffect(() => {
    const prev = prevLayoutExpandedRef.current;
    prevLayoutExpandedRef.current = layoutExpanded;
    if (prev !== null && prev !== layoutExpanded) {
      ignoreScrollUntilRef.current = performance.now() + 320;
    }
  }, [layoutExpanded]);

  useEffect(() => {
    const syncLayoutExpanded = () => {
      if (performance.now() < ignoreScrollUntilRef.current) {
        return;
      }
      const y = window.scrollY;
      setLayoutExpanded((prev) => {
        if (prev) {
          // Expanded: collapse when scrolled past threshold
          return y <= scrollThreshold;
        }
        // Collapsed: expand when scrolled back near top (hysteresis)
        return y <= scrollThreshold - scrollExpandHysteresis;
      });
    };

    syncLayoutExpanded();
    window.addEventListener("scroll", syncLayoutExpanded, { passive: true });
    return () => window.removeEventListener("scroll", syncLayoutExpanded);
  }, [scrollThreshold, scrollExpandHysteresis]);

  const isExpanded = layoutExpanded;

  const activeCar = cars[activeCarIndex];

  /**
   * Expanded (at top): `titleHeaderProps` (e.g. “My garage”).
   * Collapsed (scrolled down): car name + reg # (subtitle).
   * CTA `size` defaults to `"sm"` when present.
   */
  const effectiveTitleProps = useMemo(() => {
    const withScrollTitles =
      !isExpanded && activeCar
        ? {
            ...titleHeaderProps,
            title: activeCar.carName,
            subTitle: activeCar.regNumber,
          }
        : titleHeaderProps;

    const { cta } = withScrollTitles;
    if (!cta || Object.keys(cta).length === 0) {
      return withScrollTitles;
    }

    return {
      ...withScrollTitles,
      cta: {
        ...cta,
        size: cta.size ?? "sm",
      },
    };
  }, [isExpanded, titleHeaderProps, activeCar]);

  // Auto-scroll active car tab into view
  const carTabRowRef = useRef<HTMLDivElement>(null);
  const carTabRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const activeTabEl = carTabRefs.current[activeCarIndex];
    if (activeTabEl?.scrollIntoView && carTabRowRef.current) {
      activeTabEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeCarIndex]);

  const handleCarChange = useCallback(
    (index: number) => {
      onCarChange?.(index);
    },
    [onCarChange],
  );

  // Background image element
  const bgImageElement = useMemo(() => {
    if (!backgroundMedia?.url) return null;

    const commonProps = {
      src: backgroundMedia.url,
      alt: backgroundMedia.alt || "",
      className: "absolute inset-0 w-full h-full object-cover z-0",
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (backgroundMedia.fallbackUrl) {
          e.currentTarget.src = backgroundMedia.fallbackUrl;
        }
      },
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} data-testid="garage-header-bg-image" />
    ) : (
      <img {...commonProps} data-testid="garage-header-bg-image" />
    );
  }, [backgroundMedia, ImageLoader]);

  return (
    <div
      className="sticky top-0 z-10 w-full overflow-hidden relative"
      style={{ backgroundColor: bgColor }}
      data-testid="garage-header"
    >
      {/* Background image (when provided, only in expanded state) */}
      {isExpanded && bgImageElement}

      {/* Content overlay — sits above background image */}
      <div className="relative z-10">
        {/* Title Header — always visible, dark theme for white text */}
        <TitleHeader
          {...effectiveTitleProps}
          bgColor="transparent"
          variant="header"
          theme="dark"
        />

        {/* Collapsible middle section */}
        <div
          className={cn(
            "transition-all duration-300 ease-in-out overflow-hidden",
            isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0",
          )}
          data-testid="garage-header-expandable"
        >
          {/* Car tab row */}
          {cars.length > 1 && (
            <div
              ref={carTabRowRef}
              className="flex gap-100 overflow-x-auto px-120 py-120 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              data-testid="car-tab-row"
            >
              {cars.map((car, index) => (
                <div
                  key={car.id}
                  ref={(el) => {
                    carTabRefs.current[index] = el;
                  }}
                >
                  <CarTab
                    regNumber={car.regNumber}
                    carImage={car.carImage}
                    selected={index === activeCarIndex}
                    badgeCount={car.badgeCount}
                    onClick={() => handleCarChange(index)}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Car info line */}
          {activeCar && (
            <div
              className="flex items-center justify-center gap-[7px] px-120 pt-160"
              data-testid="car-info-line"
            >
              <span className="text-fs-130 font-medium text-white leading-[16px]">
                {activeCar.carName}
              </span>
              <span className="w-px h-3 bg-white" />
              <div className="flex items-center gap-40">
                {carInfoIcon && (
                  <span
                    className={cn(carInfoIcon, "text-white text-fs-120")}
                    data-testid="car-info-icon"
                  />
                )}
                <span className="text-fs-130 font-medium text-white leading-[16px]">
                  {activeCar.regNumber}
                </span>
              </div>
            </div>
          )}

          {/* Car image slot */}
          {carImageSlot && (
            <div
              className="flex items-center justify-center px-120 pt-160"
              data-testid="car-image-slot"
            >
              {carImageSlot}
            </div>
          )}
        </div>

        {/* Single tab strip: avoids two MobileTabs mounting (major scroll flicker) */}
        <MobileTabs
          tabs={tabs}
          activeTab={activeTabIndex}
          onTabChange={onTabChange}
          theme="dark"
          tabVariant={isExpanded ? "image" : ""}
          config={{
            disableAnimation: !isExpanded || disableAnimation,
            variant: "rooftop",
          }}
          ImageLoader={ImageLoader}
        />
      </div>
    </div>
  );
};

export default GarageHeader;
