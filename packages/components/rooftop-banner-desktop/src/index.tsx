import React, { useState, useEffect, useRef, useMemo } from "react";
import { cn } from "@/utils/cn";
import type { RooftopBannerDesktopProps } from "./types";
import { LeftNotch, RightNotch } from "./icons";
import NotchTabs from "@cspl/notch-tabs";
import { LocationHeader } from "./location-header";
import Button from "@cspl/button";
import { MainNavigation } from "./main-navigation";
import { HotLinkBar } from "./hot-link-bar";
import { Modes } from "@/utils/mode";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import FormWidget from "@cspl/form-widget";

const RooftopBannerDesktop: React.FC<RooftopBannerDesktopProps> = ({
  bannerWidget,
  showNotch = false,
  className,
  configuration,
  actions,
  notch,
  activeTab,
  locationEnabled = true,
  locationHeader,
  mainNavigation,
  hotLinkBar,
  showWidget = false,
  widgetUrl,
  widget,
  widgetChildren,
  showHomeTabOnScroll = false,
  ImageLoader,
  typography = "p",
}) => {
  const theme = configuration?.theme ?? Modes.Dark;
  // Get values from bannerWidget
  const bannerUrl =
    bannerWidget?.media?.url || bannerWidget?.media?.fallbackUrl;
  const logoUrl =
    bannerWidget?.title?.logo?.url || bannerWidget?.title?.logo?.fallbackUrl;
  const logoAlt = bannerWidget?.title?.logo?.alt;
  const title = bannerWidget?.title?.title;
  const subTitle = bannerWidget?.title?.subTitle;
  const description = bannerWidget?.title?.description;
  const cta = bannerWidget?.cta;

  // Determine heading tags based on typography prop
  const TitleTag = (
    typography ? typography : "p"
  ) as keyof JSX.IntrinsicElements;

  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isTabWidth, setIsTabWidth] = useState<boolean>(
    typeof window !== "undefined" && window.innerWidth <= 900,
  );
  const [isActivityPanelOpen, setIsActivityPanelOpen] =
    useState<boolean>(false);
  const [hotLinkBarVisibility, setHotLinkBarVisibility] = useState<number>(1);
  const bannerRef = useRef<HTMLDivElement>(null);
  const stickyHeaderRef = useRef<HTMLDivElement>(null);
  const bannerHeightRef = useRef<number>(0);

  useEffect(() => {
    /* istanbul ignore if -- @preserve SSR guard, cannot be tested in JSDOM */
    if (typeof document === "undefined") return undefined;

    const scrollbarHideClasses = [
      "scrollbar-hide",
      "[&::-webkit-scrollbar]:hidden",
      "[-ms-overflow-style:none]",
      "[scrollbar-width:none]",
    ];

    document.documentElement.classList.add(...scrollbarHideClasses);
    document.body.classList.add(...scrollbarHideClasses);

    return () => {
      document.documentElement.classList.remove(...scrollbarHideClasses);
      document.body.classList.remove(...scrollbarHideClasses);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsTabWidth(window.innerWidth <= 900);
      // Recalculate banner height on resize
      if (bannerRef.current) {
        bannerHeightRef.current = bannerRef.current.offsetHeight;
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (stickyHeaderRef.current && bannerRef.current) {
            const currentScrollY =
              window.scrollY || document.documentElement.scrollTop;
            const bannerHeight =
              bannerHeightRef.current || bannerRef.current.offsetHeight;

            // Check if scrolling has started
            const hasScrollingStarted = currentScrollY > 0;

            // Calculate when notch (at bottom of banner) is completely scrolled past
            // Only apply notch logic if showNotch is true and notch exists
            let isNotchScrolledPast = false;
            let nextHotLinkBarVisibility = 1;
            let shouldBeScrolled = false;

            if (
              showNotch &&
              notch &&
              notch.length > 0 &&
              !isTabWidth &&
              !showWidget
            ) {
              // Transform to scrolled state 40px before banner is completely scrolled
              // This provides a smoother transition when the notch reaches near the top
              const scrollThreshold = bannerHeight - 30;
              isNotchScrolledPast = currentScrollY >= scrollThreshold;

              // Hide hot link bar as scrolling starts, reveal when banner is scrolled past
              nextHotLinkBarVisibility =
                !hasScrollingStarted || isNotchScrolledPast ? 1 : 0;
              shouldBeScrolled = isNotchScrolledPast;
            } else {
              // No notch or showWidget: hot link bar is always visible, switches to scrolled state when scrolling starts
              // When showWidget = true, treat it like no notch case
              nextHotLinkBarVisibility = 1;
              shouldBeScrolled = hasScrollingStarted;
            }

            // Update state immediately to avoid perceived delay
            setHotLinkBarVisibility((prevVisibility) => {
              if (prevVisibility !== nextHotLinkBarVisibility) {
                return nextHotLinkBarVisibility;
              }
              return prevVisibility;
            });
            setIsScrolled((prevState) => {
              // Only update if state actually changed to prevent unnecessary re-renders
              if (prevState !== shouldBeScrolled) {
                return shouldBeScrolled;
              }
              return prevState;
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    // Capture initial banner height after component mounts
    const initialSetupTimeout = setTimeout(() => {
      if (bannerRef.current) {
        bannerHeightRef.current = bannerRef.current.offsetHeight;
      }
      handleScroll();
    }, 60);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(initialSetupTimeout);
    };
  }, [showNotch, notch, isTabWidth, showWidget]);

  // Memoize scrolled state calculation
  // Hot-link-bar is always visible, but changes to scrolled state when scrolling
  const hotLinkBarIsScrolled = useMemo(() => {
    // When tab width or showWidget, always show in scrolled state
    if (isTabWidth) return true;
    if (!showNotch && !showWidget) return true;
    if (showWidget) return true;
    // When scrolled (notch at end), show in scrolled state
    return isScrolled;
  }, [isTabWidth, showNotch, showWidget, isScrolled]);

  // Memoize actions to prevent re-renders
  const stableMainNavigationActions = useMemo(
    () => ({
      ...mainNavigation.actions,
      onActivityPanelStateChange: (isOpen: boolean) => {
        setIsActivityPanelOpen(isOpen);
        mainNavigation.actions?.onActivityPanelStateChange?.(isOpen);
      },
    }),
    [mainNavigation.actions],
  );

  return (
    <>
      <div
        ref={stickyHeaderRef}
        className={cn(
          "sticky top-0 z-9999",
          theme === Modes.Dark ? "bg-brand-blue-300" : "bg-slate-100",
        )}
        // style={{
        //   transform: "translate3d(0, 0, 0)",
        //   backfaceVisibility: "hidden",
        //   WebkitBackfaceVisibility: "hidden"
        // }}
      >
        {locationEnabled && locationHeader && (
          <LocationHeader
            {...locationHeader}
            theme={theme}
            ImageLoader={ImageLoader}
          />
        )}
        <MainNavigation
          {...mainNavigation}
          theme={theme}
          hotLinks={
            !locationEnabled && !mainNavigation.showSearch
              ? hotLinkBar.links
              : undefined
          }
          actions={stableMainNavigationActions}
        />
        {/* HotLinkBar shown separately only when locationEnabled is true */}
        {/* Hidden when scrolling starts, visible in scrolled state when notch is completely scrolled past */}
        {locationEnabled && (
          <div
            className="grid transition-[grid-template-rows] duration-150 ease-in-out overflow-visible"
            style={{
              gridTemplateRows: `${hotLinkBarVisibility}fr`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <div
              className={cn(
                "min-h-0 transition-opacity duration-150 ease-in-out",
                hotLinkBarVisibility > 0 ? "opacity-100" : "opacity-0",
              )}
              style={{
                opacity: hotLinkBarVisibility,
                pointerEvents: hotLinkBarVisibility === 0 ? "none" : "auto",
              }}
            >
              <HotLinkBar
                links={hotLinkBar.links}
                theme={theme}
                isScrolled={hotLinkBarIsScrolled}
                showHomeTabOnScroll={showHomeTabOnScroll}
                activeIndex={activeTab}
                isActivityPanelOpen={isActivityPanelOpen}
              />
            </div>
          </div>
        )}
      </div>
      {bannerUrl && (
        <div
          ref={bannerRef}
          className={cn(
            "relative w-full h-125",
            widgetContainerClass({ theme, padding: "no" }),
            className,
          )}
          data-testid="rooftop-banner-desktop"
        >
          {/* Full-width banner image */}
          {bannerUrl && (
            <>
              {ImageLoader ? (
                <ImageLoader
                  src={bannerUrl}
                  alt={bannerWidget.media?.alt || "Banner background"}
                  fill
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    if (bannerWidget.media?.fallbackUrl) {
                      e.currentTarget.src = bannerWidget.media.fallbackUrl;
                    }
                  }}
                />
              ) : (
                <img
                  src={bannerUrl}
                  alt={bannerWidget.media?.alt || "Banner background"}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    if (bannerWidget.media?.fallbackUrl) {
                      e.currentTarget.src = bannerWidget.media.fallbackUrl;
                    }
                  }}
                />
              )}
            </>
          )}

          {/* Content wrapper with max-width 1440px */}
          <div className="relative w-full max-w-[90rem] mx-auto h-full px-120 sm:px-400 lg:px-880">
            <div
              className={`flex justify-center flex-col gap-6 max-w-211 z-10 ${showNotch && !isTabWidth ? "h-99" : "h-full"}`}
            >
              {logoUrl && (
                <>
                  {ImageLoader ? (
                    <ImageLoader
                      src={logoUrl}
                      alt={logoAlt || "Brand logo"}
                      fill={false}
                      width={200}
                      height={48}
                      className="h-400 w-fit object-contain object-left"
                      data-testid="rooftop-banner-desktop-logo"
                    />
                  ) : (
                    <img
                      src={logoUrl}
                      alt={logoAlt || "Brand logo"}
                      className="h-400 w-fit"
                      data-testid="rooftop-banner-desktop-logo"
                    />
                  )}
                </>
              )}
              <div>
                {title && (
                  <TitleTag
                    className="text-7xl font-semibold text-white-500"
                    data-testid="rooftop-banner-desktop-title"
                  >
                    {title}
                  </TitleTag>
                )}
                {subTitle && (
                  <p
                    className="text-7xl font-semibold text-white-500"
                    data-testid="rooftop-banner-desktop-subtitle"
                  >
                    {subTitle}
                  </p>
                )}
              </div>
              {description && (
                <p
                  className="text-fs-200 font-medium text-white-500"
                  data-testid="rooftop-banner-desktop-description"
                >
                  {description}
                </p>
              )}
              {!!cta?.text && (
                <div className="w-fit shrink-0">
                  <Button
                    onClick={actions?.onPrimaryCtaClick}
                    cta={{
                      ...cta,
                      text: cta.text as string,
                      variant: "white",
                      size: "medium",
                    }}
                  />
                </div>
              )}
            </div>
            {/* Decorative bottom notch - only show when not scrolled */}
            {showNotch &&
              notch &&
              notch.length > 0 &&
              !isTabWidth &&
              !isScrolled && (
                <div className="absolute -bottom-px left-0 right-0 h-26 flex items-stretch justify-center px-120 sm:px-400 lg:px-880">
                  <div className="shrink-0 w-26 h-26">
                    <LeftNotch />
                  </div>
                  {notch && (
                    <div className="bg-white-500 -ml-px flex min-h-0 min-w-0 shrink flex-col justify-end">
                      <NotchTabs
                        activeIndex={activeTab}
                        items={notch}
                        showIcon={true}
                        ImageLoader={ImageLoader}
                        onTabChange={(index, item, event) =>
                          actions?.onTabClick?.(
                            index,
                            item,
                            event as React.MouseEvent<HTMLButtonElement>,
                          )
                        }
                      />
                    </div>
                  )}
                  <div className="shrink-0 w-26 h-26">
                    <RightNotch />
                  </div>
                </div>
              )}
            {showWidget && (widgetUrl || widget || widgetChildren) && (
              <div
                className={
                  "absolute top-240 right-0 w-full h-full flex flex-row justify-end px-120 sm:px-400 lg:px-880"
                }
              >
                <div
                  className="w-90 -bottom-240 shadow-lg bg-white-500 rounded-180 overflow-hidden"
                  data-testid="rooftop-banner-desktop-widget"
                >
                  {widgetUrl && (
                    <iframe
                      src={widgetUrl}
                      className="w-full h-full border-0"
                      title="Widget"
                      data-testid="rooftop-banner-desktop-widget-iframe"
                    />
                  )}
                  {!widgetUrl &&
                    widget?.type === "image" &&
                    widget.media?.url && (
                      <div
                        className="w-full h-full cursor-pointer"
                        onClick={() =>
                          actions?.onWidgetImageClick?.(widget.redirection)
                        }
                        data-testid="rooftop-banner-desktop-widget-image"
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            actions?.onWidgetImageClick?.(widget.redirection);
                          }
                        }}
                      >
                        {ImageLoader ? (
                          <div className="relative w-full h-full min-w-0 min-h-0">
                            <ImageLoader
                              src={widget.media.url}
                              alt={widget.media.alt || "Widget image"}
                              fill
                              className="absolute inset-0 w-full h-full object-cover"
                              onError={(
                                e: React.SyntheticEvent<HTMLImageElement>,
                              ) => {
                                if (widget.media?.fallbackUrl) {
                                  e.currentTarget.src =
                                    widget.media.fallbackUrl;
                                }
                              }}
                            />
                          </div>
                        ) : (
                          <img
                            src={widget.media.url}
                            alt={widget.media.alt || "Widget image"}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              if (widget.media?.fallbackUrl) {
                                (e.target as HTMLImageElement).src =
                                  widget.media.fallbackUrl;
                              }
                            }}
                          />
                        )}
                      </div>
                    )}
                  {!widgetUrl &&
                    widget?.type === "form" &&
                    widget.formWidgetProps && (
                      <div
                        className="w-full h-full overflow-y-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                        data-testid="rooftop-banner-desktop-widget-form"
                      >
                        <FormWidget
                          {...widget.formWidgetProps}
                          ImageLoader={
                            ImageLoader as React.ComponentType<
                              React.ImgHTMLAttributes<HTMLImageElement> & {
                                src: string;
                                alt: string;
                                fill?: boolean;
                                width?: number;
                                height?: number;
                              }
                            >
                          }
                        />
                      </div>
                    )}
                  {!widgetUrl &&
                    !widget?.type &&
                    widgetChildren &&
                    widgetChildren}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

RooftopBannerDesktop.displayName = "RooftopBannerDesktop";

// Named exports
export { LocationPopupContentHeight } from "./types";
// eslint-disable-next-line react-refresh/only-export-components
export { RooftopBannerDesktop, RooftopBannerDesktop as rooftopBannerDesktop };

// Type exports
export type { WidgetConfiguration, FormWidgetProps } from "./types";

// Default export for backward compatibility
export default RooftopBannerDesktop;
