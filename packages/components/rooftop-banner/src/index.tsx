// istanbul ignore file
import { cn } from "@/utils/cn";
import MobileTabs, { type TabData as BaseTabData } from "@cspl/app-bar";
import Chip, { type ChipProps } from "@cspl/chip";
import ChipButton from "@cspl/chip-button";
import ContextualCard, {
  type ContextualCardProps,
} from "@cspl/contextual-card";
import IconButton from "@cspl/icon-button";
import MobileHeader from "@cspl/mobile-header";
import Slider from "@cspl/slider";
import { cva } from "class-variance-authority";
import React from "react";
import type { MediaConfig } from "@/utils/content-types";
import AnimatedSearchPlaceholder from "./animated-search-placeholder";
import { LOCATION_LAYOUT } from "./constants";
import { searchBarVariants } from "./search-bar-variants";

// Extended TabData to support grid layout with images
export interface TabData extends BaseTabData {
  selectedImage?: string;
  unSelectedImage?: string;
  media?: MediaConfig;
  selectedMedia?: MediaConfig;
}

// Re-export MediaConfig for backward compatibility
export type BannerImageContent = MediaConfig;

// Wishlist data interface
export interface WishlistData {
  icon: string;
  redirection: {
    data: {
      url: string;
      target?: string;
      isSeo: boolean;
    };
    action: string;
  };
}

export type { ChipProps, ContextualCardProps };

export interface HeaderActionItem {
  leftIcon?: string;
  rightIcon?: string;
  label?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export interface HeaderData {
  location?: {
    selectedCity?: string;
    area?: string;
  };
  notification?: {
    hasNotification?: boolean;
  };
  theme?: "light" | "dark";
  actions?: {
    onLocationClick: () => void;
    onNotificationClick: () => void;
    onMenuClick: () => void;
    onView: (index: number) => void;
    handleClick: () => void;
  };
  icon?: string;
  profile?: {
    name?: string;
    showProfileIcon?: boolean;
  };
  hasMenu?: boolean;
  logo?: MediaConfig;
  /** Show/hide the location selector. Defaults to true for backward compatibility */
  showLocationSelector?: boolean;
}

export interface RooftopBannerProps {
  placeholder?: {
    fixed: string;
    animated: string[];
  };
  tabs: TabData[];
  chips?: ChipProps[];
  /** When true, renders tabs as grid tiles instead of standard tabs */
  useGridLayout?: boolean;
  /** Hide icons in chips when true */
  hideChipIcons?: boolean;
  header?: HeaderData;
  actions: {
    onLocationClick: () => void;
    onAqiClick: () => void;
    onMenuClick: () => void;
    onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
    onTabChange: (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => void;
    onChipClick: (chipId: string) => void;
    onView: (index: number) => void;
    onActivityClick?: () => void;
    onWishlistClick?: () => void;
    onLogoClick?: () => void;
  };
  searchBar?: {
    theme?: "dark" | "light";
  };
  aqi?: {
    text: string;
  };
  activeTabIndex?: number;
  animationConfig?: {
    disableAppBarAnimation?: boolean;
    typingSpeed?: number;
    pauseDuration?: number;
    clearingSpeed?: number;
  };
  configuration: {
    theme?: "dark" | "light";
    backgroundColor?: string;
  };
  viewThreshold?: number;
  showProfileIconOnTopHeader?: boolean;
  activity?: {
    icon: string;
  };
  /** Flexible right-side header actions — each renders as an icon button or pill (icon + label) */
  headerActions?: HeaderActionItem[];
  /** Wishlist data for the wishlist icon */
  wishlistData?: WishlistData;
  /** Show bottom banner placeholder */
  showBottomBanner?: boolean;
  /** Bottom banner content - image object */
  media?: BannerImageContent;
  /** Contextual card items to display when banner content is not available */
  items?: ContextualCardProps[];
  variant?: "image" | "icon" | "";
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
  /** Per-section style objects for independent layout/sticky control */
  sectionStyles?: {
    header?: React.CSSProperties;
    gridLayout?: React.CSSProperties;
    chips?: React.CSSProperties;
    searchBar?: React.CSSProperties;
    tabs?: React.CSSProperties;
    bottomBanner?: React.CSSProperties;
  };
  /** Per-section className overrides for independent layout/sticky control */
  sectionClassNames?: {
    header?: string;
    gridLayout?: string;
    chips?: string;
    searchBar?: string;
    tabs?: string;
    bottomBanner?: string;
  };
}

const themeShadow = cva("", {
  variants: {
    theme: {
      light: "shadow-sm",
      dark: "",
    },
  },
  defaultVariants: {
    theme: "dark",
  },
});

// Helper components for HeaderLayout migration from mobile-header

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
    layout: {
      [LOCATION_LAYOUT.SINGLE_ROW]: "",
      [LOCATION_LAYOUT.TWO_ROW]: "text-xs",
    },
  },
  defaultVariants: {
    theme: "dark",
    layout: LOCATION_LAYOUT.SINGLE_ROW,
  },
});

const locationIconClasses = cva("text-white", {
  variants: {
    layout: {
      [LOCATION_LAYOUT.SINGLE_ROW]:
        "chevron-right-outline rotate-90 !font-bold",
      [LOCATION_LAYOUT.TWO_ROW]: "chevron-down-small-outline",
    },
    theme: {
      light: "text-black",
      dark: "text-white",
    },
  },
  defaultVariants: {
    layout: LOCATION_LAYOUT.SINGLE_ROW,
  },
});

const LocationSelector = ({
  location,
  onClick,
  handleClick,
  theme,
  icon = "map-filled",
  layout = LOCATION_LAYOUT.SINGLE_ROW,
}: {
  location?: { selectedCity?: string; area?: string };
  onClick?: () => void;
  handleClick?: () => void;
  theme?: "light" | "dark";
  icon?: string;
  layout?: "single-row" | "two-row";
}) => {
  // if (!location) return null;
  // istanbul ignore next
  const { selectedCity = "", area = "" } = location || {};

  // Two-row layout: location info only (no icon button)
  if (layout === LOCATION_LAYOUT.TWO_ROW) {
    return (
      <div className="flex items-center gap-1" onClick={onClick}>
        <span className={cn(icon, "text-xs text-white")} />
        {!!(selectedCity || area) && (
          <div className="flex items-center gap-1">
            {!!selectedCity && (
              <p className={cn(locationVariants({ theme, layout }))}>
                {selectedCity}
              </p>
            )}
            {area && (
              <>
                <span className="text-white">•</span>
                <label className="text-xs text-white">{area}</label>
              </>
            )}
            <span className={cn(locationIconClasses({ theme, layout }))} />
          </div>
        )}
      </div>
    );
  }

  // Single-row layout: original behavior with icon button
  return (
    <div className="flex items-center gap-2">
      <IconButton theme={theme} onClick={handleClick}>
        <span className={cn(icon, "w-5 h-5 text-fs-200")} />
      </IconButton>
      {!!(selectedCity || area) && (
        <div onClick={onClick} className="flex flex-col">
          {!!selectedCity && (
            <div className="flex items-center gap-1">
              <p className={cn(locationVariants({ theme }))}>{selectedCity}</p>
              <span className={cn(locationIconClasses({ theme }))} />
            </div>
          )}
          {area && <label className={cn(areaVariant({ theme }))}>{area}</label>}
        </div>
      )}
    </div>
  );
};

const headerContainerClasses = cva("flex flex-col gap-1 w-full px-3 pb-1");

const chipContainerClasses = cva(
  "flex gap-2 w-full px-4 justify-start overflow-x-auto flex-nowrap [&>*]:shrink-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
);

// State management types and reducer
interface BannerState {
  internalActiveTab: number;
}

type BannerAction = { type: "SET_ACTIVE_TAB"; payload: number };
// istanbul ignore next
const bannerReducer = (
  state: BannerState,
  action: BannerAction,
): BannerState => {
  switch (action.type) {
    case "SET_ACTIVE_TAB":
      return { ...state, internalActiveTab: action.payload };
    default:
      return state;
  }
};

const initialBannerState: BannerState = {
  internalActiveTab: 0,
};

const RooftopBanner = React.memo(
  ({
    placeholder,
    tabs,
    header,
    actions,
    chips,
    useGridLayout = false,
    hideChipIcons = false,
    aqi,
    activeTabIndex,
    animationConfig = {
      typingSpeed: 100,
      pauseDuration: 1000,
      clearingSpeed: 50,
      disableAppBarAnimation: false,
    },
    configuration = {
      theme: "dark",
      backgroundColor: "#f1f5f9",
    },
    searchBar,
    viewThreshold = 0.7,
    activity,
    headerActions,
    wishlistData,
    showBottomBanner = false,
    media,
    items,
    variant,
    ImageLoader,
    sectionStyles,
    sectionClassNames,
  }: RooftopBannerProps) => {
    // Use reducer for state management
    const [state, dispatch] = React.useReducer(
      bannerReducer,
      initialBannerState,
    );

    const { disableAppBarAnimation = false } = animationConfig;

    const { theme = "dark", backgroundColor = "#f1f5f9" } = configuration;
    const hasMenu = header?.hasMenu ?? true;

    // Use controlled or internal state - properly handle 0 as valid index
    const activeTab =
      activeTabIndex !== undefined ? activeTabIndex : state.internalActiveTab;

    // Memoize background color to prevent unnecessary re-renders
    // For grid layout, keep the background color fixed from configuration
    const finalBgColor = React.useMemo(
      () => tabs?.[activeTab]?.color || backgroundColor || "transparent",
      [tabs, activeTab, backgroundColor],
    );

    // Get current placeholder data from active tab or fallback to prop
    const currentPlaceholder = React.useMemo(() => {
      const tabPlaceholder = tabs?.[activeTab]?.placeholder;
      return tabPlaceholder || placeholder;
    }, [tabs, activeTab, placeholder]);

    // Memoize animation config to prevent re-renders
    const memoizedAnimationConfig = React.useMemo(
      () => animationConfig,
      [animationConfig],
    );

    const handleTabChange = React.useCallback(
      (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        // Only update internal state if not controlled
        if (activeTabIndex === undefined) {
          dispatch({ type: "SET_ACTIVE_TAB", payload: index });
        }
        actions?.onTabChange?.(e, tab, index);
      },
      [activeTabIndex, actions],
    );

    // Handle chip click - memoized to prevent re-renders
    // istanbul ignore next
    const handleChipClick = React.useCallback(
      (chipId: string) => {
        if (chips) {
          const chipIndex = chips.findIndex((chip) => chip.id === chipId);
          if (chipIndex !== -1) {
            // Only update internal state if not controlled
            if (activeTabIndex === undefined) {
              dispatch({ type: "SET_ACTIVE_TAB", payload: chipIndex });
            }
            // Also call onTabChange to notify parent component
            actions?.onTabChange?.(
              { target: { id: chipId } } as unknown as React.MouseEvent<
                HTMLAnchorElement,
                MouseEvent
              >, // Mock event object
              chips[chipIndex] as unknown as TabData, // Pass the chip as tab
              chipIndex,
            );
          }
        }
        actions?.onChipClick?.(chipId);
      },
      [chips, activeTabIndex, actions],
    );

    const shadow = themeShadow({ theme });

    // Visibility tracking state - track currently visible tabs
    const currentlyVisibleTabs = React.useRef<Set<number>>(new Set());

    const handleItemVisibilityChange = React.useCallback(
      (index: number, entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          const wasVisible = currentlyVisibleTabs.current.has(index);
          const isNowVisible = entry.isIntersecting;

          // Update visibility tracking
          if (isNowVisible) {
            currentlyVisibleTabs.current.add(index);
          } else {
            currentlyVisibleTabs.current.delete(index);
          }

          // Log every time a tab comes INTO view (visibility changed from false to true)
          if (isNowVisible && !wasVisible) {
            actions?.onView(index);
          }
        });
      },
      [actions],
    );

    const getMenuIcon = () => {
      if (header?.profile?.showProfileIcon) {
        return header?.profile?.name ? (
          <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-base font-semibold">
            {header.profile.name.charAt(0).toUpperCase()}
          </span>
        ) : (
          <span className={cn("people-outline", "w-5 h-5 text-fs-200")} />
        );
      } else {
        return (
          <span className={cn("bars-three-filled", "w-5 h-5 text-fs-200")} />
        );
      }
    };

    const mobileTabsElement =
      tabs?.length > 0 &&
      (!chips || chips.length === 0) &&
      !useGridLayout &&
      !hideChipIcons ? (
        <div
          className={sectionClassNames?.tabs}
          style={{ backgroundColor: finalBgColor, ...sectionStyles?.tabs }}
        >
          <MobileTabs
            tabVariant={variant}
            backgroundColor={finalBgColor}
            ImageLoader={ImageLoader}
            tabs={tabs}
            theme={theme}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            config={{
              disableAnimation: disableAppBarAnimation,
              viewThreshold,
            }}
            onView={handleItemVisibilityChange}
          />
        </div>
      ) : null;

    return (
      <>
        {/* Header Section */}
        {header && (
          <div
            className={cn(
              headerContainerClasses(),
              shadow,
              sectionClassNames?.header,
            )}
            style={{
              backgroundColor: finalBgColor,
              ...sectionStyles?.header,
            }}
          >
            <MobileHeader
              ImageLoader={
                ImageLoader as
                  | React.ComponentType<
                      React.ImgHTMLAttributes<HTMLImageElement> & {
                        src: string;
                        alt: string;
                      }
                    >
                  | undefined
              }
              headerWidget={{
                leftAction:
                  header?.showLocationSelector !== false ? (
                    <LocationSelector
                      location={header?.location}
                      onClick={actions?.onLocationClick}
                      handleClick={actions?.onLocationClick}
                      theme={theme}
                      icon={header?.icon}
                      layout={
                        header.logo
                          ? LOCATION_LAYOUT.TWO_ROW
                          : LOCATION_LAYOUT.SINGLE_ROW
                      }
                    />
                  ) : undefined,
                rightActions: [
                  ...(headerActions?.length
                    ? headerActions.map((action, idx) => {
                        const iconClass =
                          action.leftIcon || action.rightIcon || "";
                        return action.label ? (
                          <span
                            key={`ha-${idx}`}
                            className="[&_button:focus]:ring-0 [&_button:focus]:ring-offset-0 [&_button:focus]:border-transparent"
                          >
                            <ChipButton
                              cta={{
                                text: action.label,
                                size: "small",
                                variant:
                                  theme === "dark" ? "translucent" : "surface",
                                leadingIcon: action.leftIcon,
                                trailingIcon: action.rightIcon,
                              }}
                              onClick={action.onClick}
                            />
                          </span>
                        ) : (
                          <IconButton
                            key={`ha-${idx}`}
                            onClick={action.onClick}
                            ariaLabel={action.ariaLabel || iconClass}
                            theme={theme === "dark" ? "gray" : "surface"}
                          >
                            <span
                              className={cn(iconClass, "w-5 h-5 text-fs-200")}
                            />
                          </IconButton>
                        );
                      })
                    : [
                        ...(aqi?.text
                          ? [
                              <ChipButton
                                key="aqi"
                                cta={{
                                  text: aqi.text,
                                  size: "small",
                                  variant: "black",
                                }}
                                onClick={actions?.onAqiClick}
                              />,
                            ]
                          : []),
                        ...(activity?.icon
                          ? [
                              <IconButton
                                key="like"
                                onClick={actions?.onActivityClick}
                                ariaLabel="Like"
                                theme={theme}
                              >
                                <span
                                  className={cn(
                                    activity?.icon,
                                    "w-5 h-5 text-fs-200",
                                  )}
                                />
                              </IconButton>,
                            ]
                          : []),
                      ]),
                  ...(header?.profile?.showProfileIcon || hasMenu
                    ? [
                        <IconButton
                          key="menu"
                          onClick={actions?.onMenuClick}
                          ariaLabel={
                            header?.profile?.showProfileIcon
                              ? "Profile"
                              : "Menu"
                          }
                          theme={
                            header?.profile?.showProfileIcon
                              ? "brand-secondary"
                              : headerActions?.length
                                ? "gray"
                                : theme
                          }
                        >
                          {getMenuIcon()}
                        </IconButton>,
                      ]
                    : []),
                ].filter(Boolean),
                theme: header?.theme || theme,
                logo: header.logo,
                onLogoClick: actions?.onLogoClick,
              }}
            />
          </div>
        )}

        {/* Grid Layout Section */}
        {useGridLayout && tabs?.length > 0 && (
          <div
            className={cn(
              "flex gap-2 h-auto items-center overflow-x-auto px-3 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] transition-all duration-300 ease-in-out pt-3 pb-3",
              sectionClassNames?.gridLayout,
            )}
            style={{
              backgroundColor: finalBgColor,
              ...sectionStyles?.gridLayout,
            }}
          >
            {tabs.map((tab, index) => {
              const isActive = activeTab === index;
              const labelParts = tab.text.split(" ");

              // Prefer media objects over string URLs
              const imageUrl = isActive
                ? tab.selectedMedia?.url || tab.selectedImage
                : tab.media?.url || tab.unSelectedImage;

              const imageAlt = isActive
                ? tab.selectedMedia?.alt || tab.text
                : tab.media?.alt || tab.text;

              const imageLazy = isActive
                ? (tab.selectedMedia?.lazy ?? false)
                : (tab.media?.lazy ?? false);

              return (
                <div
                  key={tab.id}
                  className={cn(
                    "flex flex-col gap-2 items-start overflow-hidden relative rounded-xl shrink-0 size-[4.375rem] cursor-pointer transition-all",
                  )}
                  onClick={(e) =>
                    handleTabChange(
                      e as unknown as React.MouseEvent<
                        HTMLAnchorElement,
                        MouseEvent
                      >,
                      tab,
                      index,
                    )
                  }
                >
                  <div className="flex flex-col items-start pb-3 pt-1.5 px-1.5 relative shrink-0 w-full z-10">
                    <div className="flex flex-col font-[family-name:Geist] font-bold items-start -pb-2 pt-0 px-0 relative shrink-0 text-fs-150 w-7">
                      {labelParts.map((line, lineIndex) => (
                        <p
                          key={lineIndex}
                          className={cn(
                            "relative shrink-0 whitespace-nowrap leading-[1]!",
                            isActive ? "text-brand-blue-300" : "text-white",
                          )}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                  {imageUrl &&
                    (ImageLoader ? (
                      <div className="absolute bottom-0 right-0 w-full h-full flex items-end justify-end overflow-hidden">
                        <ImageLoader
                          src={imageUrl}
                          alt={imageAlt}
                          fill={false}
                          width={70}
                          height={70}
                          loading={imageLazy ? "lazy" : "eager"}
                          className="object-contain pointer-events-none"
                          style={{
                            maxHeight: "100%",
                            maxWidth: "100%",
                          }}
                        />
                      </div>
                    ) : (
                      <div className="absolute bottom-0 right-0 w-full h-full flex items-end justify-end overflow-hidden">
                        <img
                          src={imageUrl}
                          alt={imageAlt}
                          loading={imageLazy ? "lazy" : "eager"}
                          className="object-contain pointer-events-none"
                          style={{
                            maxHeight: "100%",
                            maxWidth: "100%",
                          }}
                        />
                      </div>
                    ))}
                </div>
              );
            })}
          </div>
        )}

        {/* Chips from tabs Section — hidden by default for grid layout (consumer shows via sectionClassNames) */}
        {((hideChipIcons && !useGridLayout) || useGridLayout) &&
          tabs &&
          tabs.length > 0 && (
            <div
              className={cn(
                "flex gap-2 w-full px-4 justify-start overflow-x-auto flex-nowrap [&>*]:shrink-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] transition-all duration-300 ease-in-out pt-2 pb-1",
                useGridLayout && "hidden",
                sectionClassNames?.chips,
              )}
              style={{
                backgroundColor: finalBgColor,
                ...sectionStyles?.chips,
              }}
            >
              {tabs.map((tab, index) => (
                <Chip
                  key={tab.id}
                  id={tab.id}
                  label={tab.text}
                  leadingIcon={undefined}
                  trailingIcon={undefined}
                  disabled={false}
                  size="default"
                  active={activeTab === index}
                  onChipClick={(chipId) => {
                    // Find tab index by id and trigger tab change
                    const tabIndex = tabs.findIndex((t) => t.id === chipId);
                    if (tabIndex !== -1) {
                      handleTabChange(
                        {
                          preventDefault: () => {},
                          stopPropagation: () => {},
                          target: { id: chipId },
                        } as unknown as React.MouseEvent<
                          HTMLAnchorElement,
                          MouseEvent
                        >,
                        tab,
                        tabIndex,
                      );
                    }
                  }}
                />
              ))}
            </div>
          )}

        {/* Chips Section */}
        {chips && chips.length > 0 && !useGridLayout && (
          <div
            className={cn(chipContainerClasses(), sectionClassNames?.chips)}
            style={{
              backgroundColor: finalBgColor,
              ...sectionStyles?.chips,
            }}
          >
            {chips.map((chip, index) => (
              <Chip
                key={chip.id}
                id={chip.id}
                label={chip.label}
                leadingIcon={hideChipIcons ? undefined : chip.leadingIcon}
                trailingIcon={hideChipIcons ? undefined : chip.trailingIcon}
                disabled={chip.disabled}
                size={chip.size || "default"}
                active={activeTab === index}
                onChipClick={handleChipClick}
              />
            ))}
          </div>
        )}

        {/* Search Bar Section */}
        {currentPlaceholder &&
          (currentPlaceholder.fixed ||
            currentPlaceholder?.animated?.length > 0) && (
            <div
              className={cn(
                "flex gap-2 items-center w-full px-3 py-2",
                sectionClassNames?.searchBar,
              )}
              style={{
                backgroundColor: finalBgColor,
                ...sectionStyles?.searchBar,
              }}
            >
              <div
                className={cn(
                  searchBarVariants({ theme: searchBar?.theme || theme }),
                  "flex-1",
                )}
                onClick={actions?.onSearchClick}
                style={{ height: "40px" }}
              >
                <span className={"magnifying-glass-outline text-fs-200"} />
                <div className="relative h-full flex-1">
                  <AnimatedSearchPlaceholder
                    fixed={currentPlaceholder.fixed}
                    animated={currentPlaceholder.animated}
                    theme={searchBar?.theme || theme}
                    animationConfig={memoizedAnimationConfig}
                    resetKey={activeTab}
                  />
                </div>
              </div>
              {wishlistData?.icon && !header && (
                <div className="bg-white rounded-full">
                  <IconButton
                    onClick={actions?.onWishlistClick}
                    ariaLabel="Wishlist"
                    theme={searchBar?.theme || theme}
                  >
                    <span
                      className={cn(
                        "heart-like-outline",
                        "w-5 h-5 text-fs-200",
                      )}
                    />
                  </IconButton>
                </div>
              )}
            </div>
          )}

        {/* Tabs Section */}
        {mobileTabsElement}

        {/* Bottom Banner Section */}
        {showBottomBanner && (
          <div
            className={cn(
              "w-full h-auto",
              currentPlaceholder &&
                (currentPlaceholder.fixed ||
                  currentPlaceholder?.animated?.length > 0)
                ? "pt-2"
                : "",
              !media &&
                items &&
                items.length > 0 &&
                (items.length === 1 ? "px-3 py-4" : "py-4"),
              sectionClassNames?.bottomBanner,
            )}
            style={{
              backgroundColor: finalBgColor,
              ...sectionStyles?.bottomBanner,
            }}
          >
            {media ? (
              ImageLoader ? (
                <ImageLoader
                  src={media.url}
                  alt={media.alt ?? "Banner"}
                  fill={false}
                  width={800}
                  height={400}
                  loading={media.lazy ? "lazy" : "eager"}
                  className="w-full h-auto rounded-xl object-cover"
                />
              ) : (
                <img
                  src={media.url}
                  alt={media.alt}
                  loading={media.lazy ? "lazy" : "eager"}
                  className="w-full h-auto rounded-xl object-cover"
                />
              )
            ) : items && items.length > 0 ? (
              items.length === 1 ? (
                <ContextualCard {...items[0]} />
              ) : (
                <Slider showDots cardsPerView={1.2} gap="0.75rem">
                  {items.map((item, index) => (
                    <div
                      key={item.id || index}
                      className={cn(
                        index === 0 && "pl-3",
                        index === items.length - 1 && "pr-3",
                      )}
                    >
                      <ContextualCard {...item} />
                    </div>
                  ))}
                </Slider>
              )
            ) : null}
          </div>
        )}
      </>
    );
  },
);

// Default export for convenience (still tree-shakable)
export default RooftopBanner;
