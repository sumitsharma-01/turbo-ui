import { cn } from "@/utils/cn";
import type { IconName } from "@/packages/theme/src";
import { cva } from "class-variance-authority";
import React from "react";
import SearchInput from "@cspl/search-input";

export interface NavigationTab {
  id: string;
  text: string;
  icon?: string;
  image?: string;
  active?: boolean;
  onClick?: () => void;
}

export interface BannerContent {
  content: React.ReactNode;
  size?: "small" | "large";
}

export interface FilterItem {
  id: string;
  label: string;
  icon?: IconName;
  onClick?: () => void;
}

export interface TabbedTopHeaderProps {
  /** Background color for the header */
  backgroundColor?: string;
  /** Navigation tabs */
  tabs?: NavigationTab[];
  /** Tab style: 'full' (with images, 70px height) or 'chip' (text-only pills, 40px height) */
  tabStyle?: "full" | "chip";
  /** Show search bar */
  showSearch?: boolean;
  /** Search placeholder text */
  searchPlaceholder?: string;
  /** Search click handler */
  onSearchClick?: () => void;
  /** Show action icon button (heart/like) */
  showActionIcon?: boolean;
  /** Action icon click handler */
  onActionIconClick?: () => void;
  /** Banner content slot */
  banner?: BannerContent;
  /** Filter items */
  filters?: FilterItem[];
  /** Additional className */
  className?: string;
  /** Image loader component for custom image loading */
  ImageLoader?: React.ComponentType<{
    src: string;
    alt: string;
    className?: string;
  }>;
}

const headerContainerVariants = cva(
  "w-full flex flex-col items-start justify-end relative",
  {
    variants: {
      hasBackground: {
        true: "",
        false: "bg-brand-blue-500",
      },
    },
    defaultVariants: {
      hasBackground: false,
    },
  },
);

const navigationTabVariants = cva(
  "flex flex-col gap-100 items-start overflow-hidden relative rounded-120 shrink-0 w-700 h-700 border border-solid",
  {
    variants: {
      variant: {
        active: "bg-white border-black-alpha-20",
        inactive:
          "bg-gradient-to-b from-white-alpha-30 to-white-alpha-50 border-white-alpha-30",
      },
    },
    defaultVariants: {
      variant: "inactive",
    },
  },
);

const TabbedTopHeader: React.FC<TabbedTopHeaderProps> = ({
  backgroundColor = undefined,
  tabs = [],
  tabStyle = "full",
  showSearch = false,
  searchPlaceholder = "Search",
  onSearchClick,
  showActionIcon = false,
  onActionIconClick,
  banner,
  filters = [],
  className,
  ImageLoader,
}) => {
  const ImageComponent = ImageLoader || "img";

  return (
    <div
      className={cn(
        headerContainerVariants({ hasBackground: !!backgroundColor }),
        className,
      )}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="w-full flex flex-col isolate items-start justify-end relative shrink-0">
        <div className="w-full flex flex-col gap-160 items-start pb-120 pt-80 px-0 relative shrink-0 z-[2]">
          <div className="w-full flex flex-col gap-80 items-start relative shrink-0">
            {/* Navigation Tabs */}
            {tabs && tabs.length > 0 && (
              <div
                className={cn(
                  "overflow-x-auto overflow-y-hidden relative shrink-0 w-full scrollbar-none [&::-webkit-scrollbar]:hidden",
                  tabStyle === "chip" ? "h-400" : "h-720",
                )}
              >
                <div
                  className={cn(
                    "flex items-center px-120 py-0 h-full w-max",
                    tabStyle === "chip" ? "gap-80" : "gap-80",
                  )}
                >
                  {tabs.map((tab) =>
                    tabStyle === "chip" ? (
                      <button
                        key={tab.id}
                        onClick={tab.onClick}
                        className={cn(
                          "flex items-center justify-center h-full px-120 py-0 rounded-120 border border-solid cursor-pointer font-medium text-fs-130 leading-180 whitespace-nowrap",
                          tab.active
                            ? "bg-white border-black-alpha-20 text-brand-blue-500 font-semibold leading-160"
                            : "bg-gradient-to-b from-white-alpha-10 to-white-alpha-30 border-white-alpha-30 text-white-alpha-80",
                        )}
                      >
                        {tab.text}
                      </button>
                    ) : (
                      <button
                        key={tab.id}
                        onClick={tab.onClick}
                        className={cn(
                          navigationTabVariants({
                            variant: tab.active ? "active" : "inactive",
                          }),
                          "cursor-pointer",
                        )}
                      >
                        {tab.image && (
                          <div className="absolute left-110 top-340 pointer-events-none">
                            <ImageComponent
                              src={tab.image}
                              alt={tab.text}
                              className="max-w-none object-center object-cover pointer-events-none"
                            />
                          </div>
                        )}
                        <div className="w-full flex flex-col items-start pb-120 pt-60 px-60 relative shrink-0 z-10">
                          <div className="flex flex-col items-start -mb-120 relative shrink-0">
                            <div className="flex flex-col items-start relative shrink-0 w-280">
                              <p
                                className={cn(
                                  "font-bold leading-180 relative shrink-0 text-fs-150 w-full whitespace-pre-wrap",
                                  tab.active
                                    ? "text-brand-blue-500"
                                    : "text-white",
                                )}
                              >
                                {tab.text}
                              </p>
                            </div>
                          </div>
                        </div>
                      </button>
                    ),
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Search Bar */}
          {showSearch && (
            <div className="w-full flex gap-80 items-start px-120 py-0 relative shrink-0">
              <div className="flex-1">
                <SearchInput
                  placeholder={searchPlaceholder}
                  onSearchClick={onSearchClick}
                  theme="light"
                  size="small"
                />
              </div>
              {showActionIcon && (
                <button
                  onClick={onActionIconClick}
                  className="bg-white flex gap-0 items-center justify-center p-80 relative rounded-full shrink-0 w-400 h-400 border-0 cursor-pointer"
                >
                  <span
                    className={cn(
                      "Wishlist-outline",
                      "shrink-0  text-slate-900",
                    )}
                  />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Banner Slot */}
        {banner && (
          <div className="w-full flex items-start relative shrink-0 z-[1]">
            <div
              className={cn(
                "flex flex-1 items-center justify-center min-h-10 min-w-10 p-100 relative shrink-0",
                banner.size === "large" ? "h-2020" : "h-1440",
              )}
            >
              {banner.content}
            </div>
          </div>
        )}

        {/* Filters Bar */}
        {filters && filters.length > 0 && (
          <div className="w-full bg-slate-100 px-120 py-80">
            <div className="flex gap-80 items-center overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={filter.onClick}
                  className="flex items-center gap-40 px-120 py-60 bg-white rounded-80 border border-slate-200 cursor-pointer text-fs-130 font-medium text-slate-900 whitespace-nowrap"
                >
                  {filter.icon && (
                    <span className={cn(filter.icon, "w-160 h-160")} />
                  )}
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

TabbedTopHeader.displayName = "TabbedTopHeader";

export default TabbedTopHeader;
