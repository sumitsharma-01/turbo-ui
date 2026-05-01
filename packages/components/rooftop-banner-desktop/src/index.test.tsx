import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, act, within } from "@testing-library/react";
import RooftopBannerDesktop from "./index";
import * as RooftopBannerDesktopModule from "./index";

// Mock FormWidget component
jest.mock("../../form-widget/src", () => {
  return ({
    title,
    actions,
  }: {
    title?: string;
    actions?: {
      onPrimaryCtaClick?: (data: Record<string, unknown>) => void;
    };
  }) => (
    <div data-testid="form-widget-mock">
      {title && <h3 data-testid="form-widget-title">{title}</h3>}
      <button
        data-testid="form-widget-submit"
        onClick={() => actions?.onPrimaryCtaClick?.({ test: "data" })}
      >
        Submit
      </button>
    </div>
  );
});

// Mock NotchTabs component used inside RooftopBannerDesktop so we can assert it renders
jest.mock("../../notch-tabs/src", () => {
  return ({
    items,
    onTabChange,
  }: {
    items: Array<{
      id: string;
      key: string;
      text: string;
      icon?: string;
      media?: string;
      theme?: string;
      redirection?: unknown;
    }>;
    onTabChange?: (
      index: number,
      item: unknown,
      event: React.MouseEvent,
    ) => void;
    activeIndex?: number;
  }) => (
    <div data-testid="notch-tabs-mock">
      {items.map((i) => i.text).join(",")}
      {items.some((i) => i.redirection) && (
        <span data-testid="has-redirection">has-redirection</span>
      )}
      {items.map((item, idx) => (
        <button
          key={item.id || idx}
          data-testid={`notch-tab-${idx}`}
          onClick={(e) => {
            if (onTabChange) {
              onTabChange(idx, item, e as React.MouseEvent);
            }
          }}
        >
          {item.text}
        </button>
      ))}
    </div>
  );
});

// Mock MainNavigation
jest.mock("./main-navigation", () => ({
  MainNavigation: ({
    logoRedirection,
    activity,
    activityPanel,
    loginRedirection,
    accountRedirection,
    previousSearches,
    trendingSearches,
    actions,
  }: {
    logoRedirection?: {
      action: string;
      data: Record<string, unknown>;
      ga: Record<string, unknown>;
    };
    activity?: {
      icon: string;
      redirection?: {
        action: string;
        data: Record<string, unknown>;
        ga: Record<string, unknown>;
      };
    };
    activityPanel?: {
      items?: Array<unknown>;
    };
    loginRedirection?: {
      action: string;
      data: Record<string, unknown>;
      ga: Record<string, unknown>;
    };
    accountRedirection?: {
      action: string;
      data: Record<string, unknown>;
      ga: Record<string, unknown>;
    };
    previousSearches?: Array<{
      query: string;
      redirection?: {
        action: string;
        data: Record<string, unknown>;
        ga: Record<string, unknown>;
      };
    }>;
    trendingSearches?: Array<{
      label: string;
      redirection?: {
        action: string;
        data: Record<string, unknown>;
        ga: Record<string, unknown>;
      };
    }>;
    actions?: {
      onActivityPanelStateChange?: (isOpen: boolean) => void;
    };
  }) => {
    // Simulate calling onActivityPanelStateChange when activityPanel has items
    React.useEffect(() => {
      if (activityPanel?.items && activityPanel.items.length > 0) {
        actions?.onActivityPanelStateChange?.(true);
      } else {
        actions?.onActivityPanelStateChange?.(false);
      }
    }, [activityPanel?.items, actions]);

    return (
      <div data-testid="main-navigation-mock">
        Main Nav
        {logoRedirection && <span data-testid="has-logo-redirection" />}
        {activity?.redirection && (
          <span data-testid="has-activity-redirection" />
        )}
        {loginRedirection && <span data-testid="has-login-redirection" />}
        {accountRedirection && <span data-testid="has-account-redirection" />}
        {previousSearches?.some((s) => s.redirection) && (
          <span data-testid="has-previous-search-redirection" />
        )}
        {trendingSearches?.some((s) => s.redirection) && (
          <span data-testid="has-trending-search-redirection" />
        )}
      </div>
    );
  },
}));

// Mock HotLinkBar
type HotLinkBarMockProps = {
  theme?: string;
  isScrolled?: boolean;
  showHomeTabOnScroll?: boolean;
};

jest.mock("./hot-link-bar", () => ({
  HotLinkBar: (props: HotLinkBarMockProps) => (
    <div
      data-testid="hot-link-bar-mock"
      data-theme={props?.theme}
      data-is-scrolled={String(!!props?.isScrolled)}
      data-show-home-tab-on-scroll={String(!!props?.showHomeTabOnScroll)}
    >
      Hot Links
    </div>
  ),
}));

// Mock LocationHeader
jest.mock("./location-header", () => ({
  LocationHeader: ({
    location,
    call,
  }: {
    location: {
      flag: { url?: string; alt?: string };
      cityName: string;
      cityId: string;
      areaName?: string;
      cities: unknown[];
    };
    call?: { number: string; label?: string; leftIcon?: string };
  }) => (
    <div data-testid="top-header-location-header">
      <img
        src={location.flag?.url}
        alt={location.flag?.alt || location.cityName}
      />
      <span>{location.cityName}</span>
      {call && (
        <a
          data-testid="top-header-call-link"
          href={`tel:${call.number.replace(/\s+/g, "")}`}
        >
          {call.number}
        </a>
      )}
    </div>
  ),
}));

/**
 * Tests for the updated RooftopBannerDesktop component
 * Only validates behaviour relevant to the new props (bannerUrl, logo as Media, showNotch)
 */

describe("RooftopBannerDesktop", () => {
  const bannerUrl = "https://example.com/banner.jpg";
  const logoUrl = "https://example.com/logo.png";

  // Default bannerWidget for all tests
  const defaultBannerWidget = {
    media: {
      url: bannerUrl,
      type: "image",
      alt: "Test banner",
      fallbackUrl: "",
    },
    title: {
      logo: {
        url: logoUrl,
        type: "image",
        alt: "Test logo",
      },
      title: "Test Title",
      description: "Test Description",
    },
  };

  const locationHeader = {
    location: {
      flag: {
        url: "https://flagcdn.com/w20/in.png",
        type: "image",
        alt: "India flag",
      },
      cityId: "in-1",
      cityName: "Melbourne",
      areaName: "Granville NSW 2142",
      cities: [],
    },
    call: {
      label: "call us @",
      number: "610987654321",
      leftIcon: "call-filled",
    },
  };
  const mainNavigation = {
    logo: {
      url: "https://example.com/logo.png",
      type: "image",
      alt: "Main navigation logo",
    },
    logoRedirection: {
      action: "DEEP_LINK" as const,
      data: { url: "https://example.com/home" },
      ga: {},
    },
    activity: {
      icon: "activity-icon",
      redirection: {
        action: "DEEP_LINK" as const,
        data: { url: "https://example.com/activity" },
        ga: {},
      },
    },
    loginRedirection: {
      action: "FULL_PAGE_MODAL" as const,
      data: { modalId: "login-modal" },
      ga: {},
    },
    accountRedirection: {
      action: "DEEP_LINK" as const,
      data: { url: "https://example.com/account" },
      ga: {},
    },
    previousSearches: [
      {
        query: "test search",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=test" },
          ga: {},
        },
      },
    ],
    trendingSearches: [
      {
        label: "trending",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=trending" },
          ga: {},
        },
      },
    ],
  };
  const hotLinkBar = {
    links: [{ label: "About", url: "/about" }],
  };

  it("re-exports LocationPopupContentHeight from the package entry", () => {
    expect(RooftopBannerDesktopModule.LocationPopupContentHeight.Small).toBe(
      "small",
    );
    expect(RooftopBannerDesktopModule.LocationPopupContentHeight.Medium).toBe(
      "medium",
    );
    expect(RooftopBannerDesktopModule.LocationPopupContentHeight.Large).toBe(
      "large",
    );
  });

  it("renders iframe when showWidget is true and widgetUrl is provided", () => {
    const widgetUrl = "https://example.com/widget";
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widgetUrl={widgetUrl}
      />,
    );
    const iframe = screen.getByTestId("rooftop-banner-desktop-widget-iframe");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", widgetUrl);
  });

  it("renders image widget when showWidget is true and widget type is image", () => {
    const onWidgetImageClick = jest.fn();
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: {
            url: "https://example.com/image.jpg",
            alt: "Widget image",
          },
          redirection: { action: "DEEP_LINK", data: { url: "/test" }, ga: {} },
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    expect(imageWidget).toBeInTheDocument();
    const img = imageWidget.querySelector("img");
    expect(img).toHaveAttribute("src", "https://example.com/image.jpg");
    expect(img).toHaveAttribute("alt", "Widget image");
  });

  it("renders form widget when showWidget is true and widget type is form", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "form",
          formWidgetProps: {
            title: "Get a Quote",
          },
        }}
      />,
    );
    const formWidget = screen.getByTestId("rooftop-banner-desktop-widget-form");
    expect(formWidget).toBeInTheDocument();
    expect(screen.getByTestId("form-widget-mock")).toBeInTheDocument();
    expect(screen.getByTestId("form-widget-title")).toHaveTextContent(
      "Get a Quote",
    );
  });

  it("calls onWidgetImageClick when image widget is clicked", () => {
    const onWidgetImageClick = jest.fn();
    const redirection = {
      action: "DEEP_LINK" as const,
      data: { url: "/test" },
      ga: {},
    };
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
          redirection,
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    fireEvent.click(imageWidget);
    expect(onWidgetImageClick).toHaveBeenCalledWith(redirection);
  });

  it("calls onWidgetImageClick when Enter key is pressed on image widget", () => {
    const onWidgetImageClick = jest.fn();
    const redirection = {
      action: "DEEP_LINK" as const,
      data: { url: "/test" },
      ga: {},
    };
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
          redirection,
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    fireEvent.keyDown(imageWidget, { key: "Enter" });
    expect(onWidgetImageClick).toHaveBeenCalledWith(redirection);
  });

  it("calls onWidgetImageClick when Space key is pressed on image widget", () => {
    const onWidgetImageClick = jest.fn();
    const redirection = {
      action: "DEEP_LINK" as const,
      data: { url: "/test" },
      ga: {},
    };
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
          redirection,
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    fireEvent.keyDown(imageWidget, { key: " " });
    expect(onWidgetImageClick).toHaveBeenCalledWith(redirection);
  });

  it("does not call onWidgetImageClick when other keys are pressed on image widget", () => {
    const onWidgetImageClick = jest.fn();
    const redirection = {
      action: "DEEP_LINK" as const,
      data: { url: "/test" },
      ga: {},
    };
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
          redirection,
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    fireEvent.keyDown(imageWidget, { key: "Tab" });
    fireEvent.keyDown(imageWidget, { key: "Escape" });
    expect(onWidgetImageClick).not.toHaveBeenCalled();
  });

  it("calls form widget actions when form is submitted", () => {
    const onPrimaryCtaClick = jest.fn();
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "form",
          formWidgetProps: {
            title: "Get a Quote",
            actions: {
              onPrimaryCtaClick,
            },
          },
        }}
      />,
    );
    const submitButton = screen.getByTestId("form-widget-submit");
    fireEvent.click(submitButton);
    expect(onPrimaryCtaClick).toHaveBeenCalledWith({ test: "data" });
  });

  describe("Sticky behavior", () => {
    beforeEach(() => {
      // Reset window.innerWidth to default desktop size
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 1200,
      });
    });

    it("updates isScrolled prop to HotLinkBar when banner is scrolled past sticky header", () => {
      jest.useFakeTimers();

      const { getByTestId, container } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showHomeTabOnScroll={true}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const sticky = container.querySelector(
        ".sticky.top-0.z-9999",
      ) as HTMLElement | null;

      // Set banner height
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 400,
      });

      // Set sticky header height
      if (sticky) {
        Object.defineProperty(sticky, "offsetHeight", {
          configurable: true,
          value: 120,
        });
      }

      // Advance past the initial 60ms setup timeout
      act(() => {
        jest.advanceTimersByTime(100);
      });

      // Mock window.scrollY - initially not scrolled
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 0,
      });

      act(() => {
        window.dispatchEvent(new Event("scroll"));
        jest.advanceTimersByTime(100);
      });

      const hot = getByTestId("hot-link-bar-mock");
      expect(hot.getAttribute("data-is-scrolled")).toBe("false");

      // showHomeTabOnScroll remains true as a static behavior flag
      expect(hot.getAttribute("data-show-home-tab-on-scroll")).toBe("true");

      // Now simulate banner scrolled past sticky header
      // Set scrollY to 300 which is > 0 (hasScrollingStarted = true)
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 300,
      });

      act(() => {
        window.dispatchEvent(new Event("scroll"));
        jest.advanceTimersByTime(100);
      });

      expect(hot.getAttribute("data-is-scrolled")).toBe("true");
      expect(hot.getAttribute("data-show-home-tab-on-scroll")).toBe("true");

      jest.useRealTimers();
    });

    describe("Width-based behavior", () => {
      it("sets isScrolled to true on tab width (≤900px) regardless of showNotch and showWidget", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 900,
        });

        const { getByTestId } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={false}
            showWidget={false}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        const hot = getByTestId("hot-link-bar-mock");
        // On tab width, isScrolled should always be true
        expect(hot.getAttribute("data-is-scrolled")).toBe("true");
      });

      it("sets isScrolled to true on tab width (≤900px) even when showNotch is true", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 800,
        });

        const { getByTestId } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            showWidget={false}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        const hot = getByTestId("hot-link-bar-mock");
        // On tab width, isScrolled should always be true regardless of scroll position
        expect(hot.getAttribute("data-is-scrolled")).toBe("true");
      });

      it("uses scroll-based isScrolled on desktop (>900px) regardless of showNotch and showWidget", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 1200,
        });

        const { getByTestId, container } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            showWidget={false}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        const banner = getByTestId("rooftop-banner-desktop");
        const sticky = container.querySelector(
          ".sticky.top-0.z-9999",
        ) as HTMLElement | null;

        Object.defineProperty(banner, "offsetHeight", {
          configurable: true,
          value: 400,
        });

        if (sticky) {
          Object.defineProperty(sticky, "offsetHeight", {
            configurable: true,
            value: 120,
          });
        }

        // Banner not scrolled past sticky header
        Object.defineProperty(window, "scrollY", {
          writable: true,
          configurable: true,
          value: 0,
        });

        act(() => {
          window.dispatchEvent(new Event("scroll"));
        });

        const hot = getByTestId("hot-link-bar-mock");
        // On desktop, should use scroll-based value, not the !showNotch && !showWidget condition
        expect(hot.getAttribute("data-is-scrolled")).toBe("false");
      });

      it("updates isScrolled behavior when window is resized from desktop to tab width", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 1200,
        });

        const { getByTestId, container } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            showWidget={false}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        const banner = getByTestId("rooftop-banner-desktop");
        const sticky = container.querySelector(
          ".sticky.top-0.z-9999",
        ) as HTMLElement | null;

        Object.defineProperty(banner, "offsetHeight", {
          configurable: true,
          value: 400,
        });

        if (sticky) {
          Object.defineProperty(sticky, "offsetHeight", {
            configurable: true,
            value: 120,
          });
        }

        // Banner not scrolled past sticky header
        Object.defineProperty(window, "scrollY", {
          writable: true,
          configurable: true,
          value: 0,
        });

        act(() => {
          window.dispatchEvent(new Event("scroll"));
        });

        const hot = getByTestId("hot-link-bar-mock");
        // Initially desktop width, should use scroll-based value
        expect(hot.getAttribute("data-is-scrolled")).toBe("false");

        // Resize to tab width
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 800,
        });

        act(() => {
          window.dispatchEvent(new Event("resize"));
        });

        // On tab width, should always be true
        expect(hot.getAttribute("data-is-scrolled")).toBe("true");
      });

      it("updates isScrolled behavior when window is resized from tab width to desktop", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 800,
        });

        const { getByTestId, container } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            showWidget={false}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        const hot = getByTestId("hot-link-bar-mock");
        // Initially tab width, should always be true
        expect(hot.getAttribute("data-is-scrolled")).toBe("true");

        const banner = getByTestId("rooftop-banner-desktop");
        const sticky = container.querySelector(
          ".sticky.top-0.z-9999",
        ) as HTMLElement | null;

        Object.defineProperty(banner, "offsetHeight", {
          configurable: true,
          value: 400,
        });

        if (sticky) {
          Object.defineProperty(sticky, "offsetHeight", {
            configurable: true,
            value: 120,
          });
        }

        // Resize to desktop width
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 1200,
        });

        act(() => {
          window.dispatchEvent(new Event("resize"));
        });

        // Banner not scrolled past sticky header
        Object.defineProperty(window, "scrollY", {
          writable: true,
          configurable: true,
          value: 0,
        });

        act(() => {
          window.dispatchEvent(new Event("scroll"));
        });

        // On desktop, should use scroll-based value
        expect(hot.getAttribute("data-is-scrolled")).toBe("false");
      });

      it("hides notch on tab width (≤900px) even when showNotch is true", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 800,
        });

        const { queryByTestId } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            notch={[
              {
                id: "buy",
                key: "buy",
                text: "Buy",
                media: {
                  url: "buy.png",
                  type: "image",
                  alt: "Buy",
                },
              },
            ]}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        // Notch should not be visible on tab width
        expect(queryByTestId("notch-tabs-mock")).not.toBeInTheDocument();
      });

      it("shows notch on desktop (>900px) when showNotch is true", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 1200,
        });

        const { getByTestId } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            notch={[
              {
                id: "buy",
                key: "buy",
                text: "Buy",
                media: {
                  url: "buy.png",
                  type: "image",
                  alt: "Buy",
                },
              },
            ]}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        // Notch should be visible on desktop
        expect(getByTestId("notch-tabs-mock")).toBeInTheDocument();
      });

      it("applies h-full class on tab width (≤900px) even when showNotch is true", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 800,
        });

        const { getByTestId } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        const banner = getByTestId("rooftop-banner-desktop");
        // Find the content div with flex and justify-center classes that contains h-full/h-99
        const contentDiv = banner.querySelector(
          ".flex.justify-center.flex-col",
        ) as HTMLElement;

        // Should have h-full class, not h-99
        expect(contentDiv?.className).toContain("h-full");
        expect(contentDiv?.className).not.toContain("h-99");
      });

      it("applies h-99 class on desktop (>900px) when showNotch is true", () => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 1200,
        });

        const { getByTestId } = render(
          <RooftopBannerDesktop
            bannerWidget={defaultBannerWidget}
            showNotch={true}
            locationHeader={locationHeader}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
          />,
        );

        const banner = getByTestId("rooftop-banner-desktop");
        // Find the content div with flex and justify-center classes that contains h-full/h-99
        const contentDiv = banner.querySelector(
          ".flex.justify-center.flex-col",
        ) as HTMLElement;

        // Should have h-99 class on desktop when showNotch is true
        expect(contentDiv?.className).toContain("h-99");
      });
    });
  });

  it("does not render widget when showWidget is false", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={false}
        widgetUrl="https://example.com/widget"
      />,
    );
    expect(
      screen.queryByTestId("rooftop-banner-desktop-widget"),
    ).not.toBeInTheDocument();
  });

  it("does not render widget when widgetUrl, widget, and widgetChildren are all absent even if showWidget is true", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
      />,
    );
    expect(
      screen.queryByTestId("rooftop-banner-desktop-widget"),
    ).not.toBeInTheDocument();
  });

  it("renders custom widget slot when showWidget is true and widgetChildren is provided without widgetUrl or typed widget", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widgetChildren={
          <span data-testid="custom-widget-child">Custom content</span>
        }
      />,
    );
    const widgetRoot = screen.getByTestId("rooftop-banner-desktop-widget");
    expect(widgetRoot).toBeInTheDocument();
    expect(
      within(widgetRoot).getByTestId("custom-widget-child"),
    ).toHaveTextContent("Custom content");
  });

  it("does not render widgetChildren when widget type is image", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
        }}
        widgetChildren={
          <span data-testid="custom-widget-child">Should not show</span>
        }
      />,
    );
    expect(
      screen.getByTestId("rooftop-banner-desktop-widget-image"),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("custom-widget-child")).not.toBeInTheDocument();
  });

  it("does not render widgetChildren when widget type is form", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "form",
          formWidgetProps: { title: "Form title" },
        }}
        widgetChildren={
          <span data-testid="custom-widget-child">Should not show</span>
        }
      />,
    );
    expect(
      screen.getByTestId("rooftop-banner-desktop-widget-form"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("form-widget-mock")).toBeInTheDocument();
    expect(screen.queryByTestId("custom-widget-child")).not.toBeInTheDocument();
  });

  it("renders widget container when showWidget is true and widgetUrl is provided", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widgetUrl="https://example.com/widget"
      />,
    );
    expect(
      screen.getByTestId("rooftop-banner-desktop-widget"),
    ).toBeInTheDocument();
  });

  it("prioritizes widgetUrl over widget when both are provided", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widgetUrl="https://example.com/widget"
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
        }}
      />,
    );
    // widgetUrl should take precedence - iframe should render, not image
    expect(
      screen.getByTestId("rooftop-banner-desktop-widget-iframe"),
    ).toBeInTheDocument();
    expect(
      screen.queryByTestId("rooftop-banner-desktop-widget-image"),
    ).not.toBeInTheDocument();
  });

  it("prioritizes widgetUrl over widgetChildren when both are provided", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widgetUrl="https://example.com/widget"
        widgetChildren={
          <span data-testid="custom-widget-child">Should not show</span>
        }
      />,
    );
    expect(
      screen.getByTestId("rooftop-banner-desktop-widget-iframe"),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("custom-widget-child")).not.toBeInTheDocument();
  });

  it("uses fallbackUrl for image widget when image fails to load", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: {
            url: "https://example.com/broken.jpg",
            fallbackUrl: "https://example.com/fallback.jpg",
          },
        }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    const img = imageWidget.querySelector("img") as HTMLImageElement;
    fireEvent.error(img);
    expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("uses default alt for image widget when alt is not provided", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
        }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    const img = imageWidget.querySelector("img");
    expect(img).toHaveAttribute("alt", "Widget image");
  });

  it("renders form widget container when widget type is form", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "form",
          formWidgetProps: {
            title: "Test Form",
          },
        }}
      />,
    );
    const formContainer = screen.getByTestId(
      "rooftop-banner-desktop-widget-form",
    );
    expect(formContainer).toBeInTheDocument();
    expect(screen.getByTestId("form-widget-mock")).toBeInTheDocument();
  });

  it("handles keyboard interaction on image widget with Enter key", () => {
    const onWidgetImageClick = jest.fn();
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    fireEvent.keyDown(imageWidget, { key: "Enter" });
    expect(onWidgetImageClick).toHaveBeenCalled();
  });

  it("handles keyboard interaction on image widget with Space key", () => {
    const onWidgetImageClick = jest.fn();
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    fireEvent.keyDown(imageWidget, { key: " " });
    expect(onWidgetImageClick).toHaveBeenCalled();
  });

  it("does not trigger callback for non-Enter/Space keys on image widget", () => {
    const onWidgetImageClick = jest.fn();
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/image.jpg" },
        }}
        actions={{ onWidgetImageClick }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    fireEvent.keyDown(imageWidget, { key: "Tab" });
    expect(onWidgetImageClick).not.toHaveBeenCalled();
  });

  it("does not change image src on error when fallbackUrl is not provided", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "image",
          media: { url: "https://example.com/broken.jpg" },
        }}
      />,
    );
    const imageWidget = screen.getByTestId(
      "rooftop-banner-desktop-widget-image",
    );
    const img = imageWidget.querySelector("img") as HTMLImageElement;
    fireEvent.error(img);
    // src should remain unchanged when no fallbackUrl
    expect(img).toHaveAttribute("src", "https://example.com/broken.jpg");
  });

  it("passes formWidgetProps to FormWidget component", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showWidget={true}
        widget={{
          type: "form",
          formWidgetProps: {
            title: "Custom Form Title",
          },
        }}
      />,
    );
    expect(screen.getByTestId("form-widget-title")).toHaveTextContent(
      "Custom Form Title",
    );
  });

  it("sets the background image style", () => {
    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={true}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    const banner = getByTestId("rooftop-banner-desktop");
    const bannerImage = banner.querySelector("img");
    expect(bannerImage).toBeInTheDocument();
    expect(bannerImage).toHaveAttribute("src", bannerUrl);
  });

  it("renders title and description from bannerWidget", () => {
    const bannerWidgetWithTitle = {
      media: { url: bannerUrl },
      title: {
        logo: { url: logoUrl },
        title: "My Title",
        description: "My Description",
      },
    };
    render(
      <RooftopBannerDesktop
        bannerWidget={bannerWidgetWithTitle}
        showNotch={true}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    expect(
      screen.getByTestId("rooftop-banner-desktop-title"),
    ).toHaveTextContent("My Title");
    expect(
      screen.getByTestId("rooftop-banner-desktop-description"),
    ).toHaveTextContent("My Description");
  });

  it("renders the subTitle when provided", () => {
    const bannerWidgetWithSubTitle = {
      ...defaultBannerWidget,
      title: {
        ...defaultBannerWidget.title,
        title: "Main Title",
        subTitle: "Sub Title Text",
      },
    };

    render(
      <RooftopBannerDesktop
        bannerWidget={bannerWidgetWithSubTitle}
        showNotch={true}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    expect(
      screen.getByTestId("rooftop-banner-desktop-title"),
    ).toHaveTextContent("Main Title");
    expect(
      screen.getByTestId("rooftop-banner-desktop-subtitle"),
    ).toHaveTextContent("Sub Title Text");
  });

  it("does not render subTitle when not provided", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    expect(
      screen.queryByTestId("rooftop-banner-desktop-subtitle"),
    ).not.toBeInTheDocument();
  });

  it("renders title, subTitle, and description together", () => {
    const bannerWidgetWithAll = {
      ...defaultBannerWidget,
      title: {
        ...defaultBannerWidget.title,
        title: "Main Title",
        subTitle: "Sub Title Text",
        description: "Description Text",
      },
    };

    render(
      <RooftopBannerDesktop
        bannerWidget={bannerWidgetWithAll}
        showNotch={true}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    expect(
      screen.getByTestId("rooftop-banner-desktop-title"),
    ).toHaveTextContent("Main Title");
    expect(
      screen.getByTestId("rooftop-banner-desktop-subtitle"),
    ).toHaveTextContent("Sub Title Text");
    expect(
      screen.getByTestId("rooftop-banner-desktop-description"),
    ).toHaveTextContent("Description Text");
  });

  it("applies same styles to title and subTitle", () => {
    const bannerWidgetWithSubTitle = {
      ...defaultBannerWidget,
      title: {
        ...defaultBannerWidget.title,
        title: "Main Title",
        subTitle: "Sub Title Text",
      },
    };

    render(
      <RooftopBannerDesktop
        bannerWidget={bannerWidgetWithSubTitle}
        showNotch={true}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    const title = screen.getByTestId("rooftop-banner-desktop-title");
    const subTitle = screen.getByTestId("rooftop-banner-desktop-subtitle");

    // Both should have the same styling classes
    expect(title).toHaveClass("text-7xl", "font-semibold", "text-white-500");
    expect(subTitle).toHaveClass("text-7xl", "font-semibold", "text-white-500");
  });

  it("renders the logo when bannerWidget.title.logo is provided", () => {
    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={true}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    const logo = getByTestId("rooftop-banner-desktop-logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", logoUrl);
  });

  it("uses default alt text 'Brand logo' when logoAlt is not provided", () => {
    const bannerWidgetWithoutAlt = {
      ...defaultBannerWidget,
      title: {
        ...defaultBannerWidget.title,
        logo: {
          url: logoUrl,
          type: "image",
        },
      },
    };

    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={bannerWidgetWithoutAlt}
        showNotch={true}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    const logo = getByTestId("rooftop-banner-desktop-logo");
    expect(logo).toHaveAttribute("alt", "Brand logo");
  });

  it("hides the notch when showNotch is false", () => {
    const { queryByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={false}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    expect(queryByTestId("notch-tabs-mock")).toBeNull();
  });

  it("renders banner when both showNotch and showWidget are false", () => {
    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={false}
        showWidget={false}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    // Banner is always rendered now
    expect(getByTestId("rooftop-banner-desktop")).toBeInTheDocument();
  });

  it("renders banner when showWidget is true", () => {
    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={false}
        showWidget={true}
        widgetUrl="https://example.com/widget"
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    expect(getByTestId("rooftop-banner-desktop")).toBeInTheDocument();
  });

  it("renders banner when showNotch is true", () => {
    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={true}
        showWidget={false}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    expect(getByTestId("rooftop-banner-desktop")).toBeInTheDocument();
  });

  it("sets HotLinkBar to scrolled state when both showNotch and showWidget are false", () => {
    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={false}
        showWidget={false}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    const hot = getByTestId("hot-link-bar-mock");
    expect(hot.getAttribute("data-is-scrolled")).toBe("true");
  });

  it("applies additional className", () => {
    const { getByTestId } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={true}
        className="custom-class"
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    expect(getByTestId("rooftop-banner-desktop")).toHaveClass("custom-class");
  });

  it("renders NotchTabs when notch provided", () => {
    const notch = [
      {
        id: "buy",
        key: "buy",
        text: "Buy",
        media: {
          url: "buy.png",
          type: "image",
          alt: "Buy",
        },
      },
    ];

    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={true}
        notch={notch}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );
    expect(screen.getByTestId("notch-tabs-mock")).toBeInTheDocument();
    expect(screen.getByTestId("notch-tabs-mock")).toHaveTextContent("Buy");
  });

  it("passes redirection to NotchTabs when notch items have redirection", () => {
    const notch = [
      {
        id: "buy",
        key: "buy",
        text: "Buy",
        media: {
          url: "buy.png",
          type: "image",
          alt: "Buy",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/buy" },
          ga: {},
        },
      },
    ];

    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        showNotch={true}
        notch={notch}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    expect(screen.getByTestId("notch-tabs-mock")).toBeInTheDocument();
    expect(screen.getByTestId("has-redirection")).toBeInTheDocument();
  });

  it("renders CTA button and handles click", () => {
    const onClick = jest.fn();
    const bannerWidgetWithCta = {
      media: { url: bannerUrl },
      title: { logo: { url: logoUrl } },
      cta: { text: "Explore" },
    };
    render(
      <RooftopBannerDesktop
        bannerWidget={bannerWidgetWithCta}
        showNotch={true}
        actions={{ onPrimaryCtaClick: onClick }}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    const button = screen.getByRole("button", { name: /Explore/i });
    expect(button).toBeInTheDocument();
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalled();
  });

  it("renders location header with flag and phone link", () => {
    render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
      />,
    );

    const header = screen.getByTestId("top-header-location-header");
    expect(header).toBeInTheDocument();
    expect(
      screen.getByAltText(
        locationHeader.location.flag.alt || locationHeader.location.cityName,
      ),
    ).toHaveAttribute("src", locationHeader.location.flag.url);
    const callLink = screen.getByTestId("top-header-call-link");
    expect(callLink).toHaveAttribute(
      "href",
      `tel:${locationHeader.call.number.replace(/\s+/g, "")}`,
    );
    // The link contains an icon and a paragraph, so we check for the number which is always present
    expect(callLink).toHaveTextContent(locationHeader.call.number);
  });

  it("renders sticky header and banner when showNotch is false", () => {
    const { container } = render(
      <RooftopBannerDesktop
        bannerWidget={defaultBannerWidget}
        locationHeader={locationHeader}
        mainNavigation={mainNavigation}
        hotLinkBar={hotLinkBar}
        showNotch={false}
      />,
    );

    // Banner is always rendered now, even when showNotch=false
    expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();

    // Notch tabs should not render when showNotch is false
    const notchTabs = container.querySelector('[data-testid="notch-tabs"]');
    expect(notchTabs).not.toBeInTheDocument();
  });

  describe("Theme Support", () => {
    it("renders with dark theme by default", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();
    });

    it("renders with light theme from configuration", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          configuration={{ theme: "light" }}
        />,
      );

      expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();
    });

    it("renders with dark theme from configuration explicitly", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          configuration={{ theme: "dark" }}
        />,
      );

      expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();
    });
  });

  describe("Tab Navigation", () => {
    const notchItems = [
      {
        id: "buy",
        key: "buy",
        text: "Buy",
        media: {
          url: "buy-icon",
          type: "icon",
          alt: "Buy",
        },
      },
      {
        id: "sell",
        key: "sell",
        text: "Sell",
        media: {
          url: "sell-icon",
          type: "icon",
          alt: "Sell",
        },
      },
      {
        id: "finance",
        key: "finance",
        text: "Finance",
        media: {
          url: "finance-icon",
          type: "icon",
          alt: "Finance",
        },
      },
    ];

    it("renders with notch items", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
        />,
      );

      expect(screen.getByTestId("notch-tabs-mock")).toBeInTheDocument();
    });

    it("handles tab click events", () => {
      const onTabClick = jest.fn();
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
          actions={{ onTabClick }}
        />,
      );

      expect(screen.getByTestId("notch-tabs-mock")).toBeInTheDocument();

      // Click a tab to trigger onTabChange callback
      const tabButton = screen.getByTestId("notch-tab-0");
      fireEvent.click(tabButton);

      expect(onTabClick).toHaveBeenCalledWith(
        0,
        expect.objectContaining({ text: "Buy" }),
        expect.any(Object),
      );
    });

    it("renders with active tab", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
          activeTab={1}
        />,
      );

      expect(screen.getByTestId("notch-tabs-mock")).toBeInTheDocument();
    });

    it("handles scroll events and updates isScrolled state", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
          showHomeTabOnScroll={true}
        />,
      );

      // Trigger scroll event
      act(() => {
        fireEvent.scroll(window);
      });

      // Component should handle scroll without errors
      expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();
    });

    it("does not schedule multiple requestAnimationFrame callbacks while a scroll tick is in progress", () => {
      const rafCallbacks: FrameRequestCallback[] = [];
      const originalRaf = window.requestAnimationFrame;

      // Delay RAF execution so we can fire multiple scrolls before it completes
      window.requestAnimationFrame = ((cb: FrameRequestCallback) => {
        rafCallbacks.push(cb);
        return 1;
      }) as unknown as typeof window.requestAnimationFrame;

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
        />,
      );

      act(() => {
        fireEvent.scroll(window);
        fireEvent.scroll(window); // second scroll occurs while ticking=true
      });

      // Only one RAF should be queued due to the `ticking` guard
      expect(rafCallbacks).toHaveLength(1);

      // Flush RAF callback so internal `ticking` can be reset
      act(() => {
        rafCallbacks.forEach((cb) => cb(0));
      });

      window.requestAnimationFrame = originalRaf;
    });

    it("sets isScrolled to true when notch is scrolled past banner height", async () => {
      const { getByTestId, container } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const sticky = container.querySelector(
        ".sticky.top-0.z-9999",
      ) as HTMLElement | null;

      // Set banner height
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 500,
      });

      // Set sticky header height
      if (sticky) {
        Object.defineProperty(sticky, "offsetHeight", {
          configurable: true,
          value: 120,
        });
      }

      // Scroll past banner height
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 500,
      });

      act(() => {
        fireEvent.scroll(window);
      });

      // Wait for debounce
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 100));
      });

      const hot = getByTestId("hot-link-bar-mock");
      expect(hot.getAttribute("data-is-scrolled")).toBe("true");
    });

    it("updates hot link bar visibility when state changes", async () => {
      const { getByTestId, container } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const sticky = container.querySelector(
        ".sticky.top-0.z-9999",
      ) as HTMLElement | null;

      // Set banner height
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 500,
      });

      // Set sticky header height
      if (sticky) {
        Object.defineProperty(sticky, "offsetHeight", {
          configurable: true,
          value: 120,
        });
      }

      // Initially at top
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 0,
      });

      act(() => {
        fireEvent.scroll(window);
      });

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 100));
      });

      // Scroll past banner height
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 500,
      });

      act(() => {
        fireEvent.scroll(window);
      });

      // Wait for debounce
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 100));
      });

      // Hot link bar should be visible in scrolled state
      const hot = getByTestId("hot-link-bar-mock");
      expect(hot).toBeInTheDocument();
      expect(hot.getAttribute("data-is-scrolled")).toBe("true");
    });

    it("updates hot link bar visibility when prevVisible changes to shouldShowHotLinkBar", async () => {
      jest.useFakeTimers();
      const { getByTestId, container } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          notch={notchItems}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const sticky = container.querySelector(
        ".sticky.top-0.z-9999",
      ) as HTMLElement | null;

      // Set banner height
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 500,
      });

      // Set sticky header height
      if (sticky) {
        Object.defineProperty(sticky, "offsetHeight", {
          configurable: true,
          value: 120,
        });
      }

      // Start scrolling (hot link bar should hide)
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 1,
      });

      act(() => {
        fireEvent.scroll(window);
        jest.advanceTimersByTime(100);
      });

      // Now scroll past banner (hot link bar should show again)
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 500,
      });

      act(() => {
        fireEvent.scroll(window);
        jest.advanceTimersByTime(100);
      });

      // This should trigger the return shouldShowHotLinkBar path (line 110)
      const hot = getByTestId("hot-link-bar-mock");
      expect(hot).toBeInTheDocument();

      jest.useRealTimers();
    });

    it("initializes banner height after component mounts", async () => {
      jest.useFakeTimers();

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = screen.getByTestId("rooftop-banner-desktop");
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 500,
      });

      // Fast-forward the initial setup timeout
      act(() => {
        jest.advanceTimersByTime(100);
      });

      expect(banner).toBeInTheDocument();

      jest.useRealTimers();
    });

    it("does not update state when scroll position hasn't changed significantly", () => {
      jest.useFakeTimers();

      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 50,
      });

      const { container } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showHomeTabOnScroll={true}
        />,
      );

      const banner = screen.getByTestId("rooftop-banner-desktop");
      const sticky = container.querySelector(
        ".sticky.top-0.z-9999",
      ) as HTMLElement | null;

      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 400,
      });

      if (sticky) {
        Object.defineProperty(sticky, "offsetHeight", {
          configurable: true,
          value: 120,
        });
      }

      // Wait for initial setup
      act(() => {
        jest.advanceTimersByTime(100);
      });

      // First scroll to trigger scrolled state
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 300,
      });

      act(() => {
        fireEvent.scroll(window);
        jest.runAllTimers();
      });

      // Scroll again with same position (should return prevState on line 90)
      act(() => {
        fireEvent.scroll(window);
        jest.runAllTimers();
      });

      expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();

      jest.useRealTimers();
    });

    it("handles scroll events when refs are not initialized", () => {
      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Trigger scroll immediately after mount (refs might not be ready)
      act(() => {
        fireEvent.scroll(window);
      });

      // Component should handle scroll gracefully even if refs aren't ready
      expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();

      unmount();
    });

    it("handles resize events and recalculates banner height", () => {
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 1200,
      });

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = screen.getByTestId("rooftop-banner-desktop");
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 500,
      });

      // Trigger resize event
      act(() => {
        Object.defineProperty(window, "innerWidth", {
          writable: true,
          configurable: true,
          value: 800,
        });
        fireEvent.resize(window);
      });

      expect(banner).toBeInTheDocument();
    });

    it("uses document.documentElement.scrollTop when window.scrollY is undefined", () => {
      jest.useFakeTimers();

      // Mock window.scrollY to be undefined
      const originalScrollY = Object.getOwnPropertyDescriptor(
        window,
        "scrollY",
      );
      Object.defineProperty(window, "scrollY", {
        configurable: true,
        get: () => undefined,
      });

      Object.defineProperty(document.documentElement, "scrollTop", {
        writable: true,
        configurable: true,
        value: 300,
      });

      const { container } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = screen.getByTestId("rooftop-banner-desktop");
      const sticky = container.querySelector(
        ".sticky.top-0.z-9999",
      ) as HTMLElement | null;

      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 400,
      });

      if (sticky) {
        Object.defineProperty(sticky, "offsetHeight", {
          configurable: true,
          value: 120,
        });
      }

      // Wait for initial setup and trigger scroll
      act(() => {
        jest.advanceTimersByTime(100);
        fireEvent.scroll(window);
        jest.runAllTimers();
      });

      expect(banner).toBeInTheDocument();

      // Restore window.scrollY
      if (originalScrollY) {
        Object.defineProperty(window, "scrollY", originalScrollY);
      }

      jest.useRealTimers();
    });

    it("handles resize when showNotch and showWidget are false", () => {
      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={false}
          showWidget={false}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Banner is always rendered now
      expect(screen.getByTestId("rooftop-banner-desktop")).toBeInTheDocument();

      // Trigger resize - should handle gracefully
      act(() => {
        fireEvent.resize(window);
      });

      unmount();
    });

    it("handles scroll when sticky header ref is not ready", () => {
      jest.useFakeTimers();

      // Render without banner (refs will be null)
      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={false}
          showWidget={false}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Trigger scroll immediately - refs might not be ready
      act(() => {
        fireEvent.scroll(window);
        jest.runAllTimers();
      });

      // Trigger initial timeout
      act(() => {
        jest.advanceTimersByTime(100);
      });

      unmount();
      jest.useRealTimers();
    });

    it("handles scroll event and unmount before requestAnimationFrame completes", () => {
      jest.useFakeTimers();

      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Trigger scroll
      fireEvent.scroll(window);

      // Unmount before requestAnimationFrame completes - this tests the else branch
      unmount();

      // Now run the timers - the callback will run but ref will be null
      act(() => {
        jest.runAllTimers();
      });

      jest.useRealTimers();
    });

    it("covers false branch when refs are null after unmount (line 37)", () => {
      const originalAdd = window.addEventListener;
      const originalRemove = window.removeEventListener;
      let capturedScrollHandler: ((e: Event) => void) | null = null;

      // Capture the scroll handler that the component registers
      const addSpy = jest
        .spyOn(window, "addEventListener")
        .mockImplementation(
          (type: string, listener: EventListenerOrEventListenerObject) => {
            if (type === "scroll") {
              if (typeof listener === "function") {
                capturedScrollHandler = listener as (e: Event) => void;
              } else if (
                listener &&
                typeof (listener as EventListenerObject).handleEvent ===
                  "function"
              ) {
                capturedScrollHandler = (e: Event) =>
                  (listener as EventListenerObject).handleEvent(e);
              }
            }
            // Do not register to the real window in this test
          },
        );
      const removeSpy = jest
        .spyOn(window, "removeEventListener")
        .mockImplementation(() => {
          // no-op
        });

      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showHomeTabOnScroll={true}
        />,
      );

      // Unmount to ensure refs are cleared to null by React
      unmount();

      // Invoke the captured scroll handler manually -> refs are null, executes false branch of line 37
      act(() => {
        capturedScrollHandler?.(new Event("scroll"));
      });

      // Restore spies
      addSpy.mockRestore();
      removeSpy.mockRestore();
      window.addEventListener = originalAdd;
      window.removeEventListener = originalRemove;
    });
  });

  describe("Redirection handling", () => {
    it("passes redirection props to MainNavigation", () => {
      const mainNavigationWithRedirection = {
        logo: {
          url: "https://example.com/logo.png",
          type: "image",
          alt: "Logo",
        },
        logoRedirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/home" },
          ga: {},
        },
        activity: {
          icon: "activity-icon",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/activity" },
            ga: {},
          },
        },
        loginRedirection: {
          action: "BOTTOM_SHEET" as const,
          data: { sheetId: "login-sheet" },
          ga: {},
        },
        accountRedirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/account" },
          ga: {},
        },
        previousSearches: [
          {
            query: "test",
            redirection: {
              action: "DEEP_LINK" as const,
              data: { url: "https://example.com/search?q=test" },
              ga: {},
            },
          },
        ],
        trendingSearches: [
          {
            label: "trending",
            redirection: {
              action: "DEEP_LINK" as const,
              data: { url: "https://example.com/search?q=trending" },
              ga: {},
            },
          },
        ],
      };

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          locationHeader={locationHeader}
          mainNavigation={mainNavigationWithRedirection}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(screen.getByTestId("main-navigation-mock")).toBeInTheDocument();
      expect(screen.getByTestId("has-logo-redirection")).toBeInTheDocument();
      expect(
        screen.getByTestId("has-activity-redirection"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("has-login-redirection")).toBeInTheDocument();
      expect(screen.getByTestId("has-account-redirection")).toBeInTheDocument();
      expect(
        screen.getByTestId("has-previous-search-redirection"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("has-trending-search-redirection"),
      ).toBeInTheDocument();
    });

    it("works without redirection props", () => {
      const mainNavigationWithoutRedirection = {
        logo: {
          url: "https://example.com/logo.png",
          type: "image",
          alt: "Logo",
        },
      };

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          locationHeader={locationHeader}
          mainNavigation={mainNavigationWithoutRedirection}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(screen.getByTestId("main-navigation-mock")).toBeInTheDocument();
      expect(
        screen.queryByTestId("has-logo-redirection"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("has-activity-redirection"),
      ).not.toBeInTheDocument();
    });
  });

  describe("locationEnabled prop", () => {
    it("shows location header when locationEnabled is true (default)", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(
        screen.getByTestId("top-header-location-header"),
      ).toBeInTheDocument();
    });

    it("hides location header when locationEnabled is false", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          locationEnabled={false}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(
        screen.queryByTestId("top-header-location-header"),
      ).not.toBeInTheDocument();
    });

    it("shows location header when locationEnabled is explicitly true", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          locationEnabled={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(
        screen.getByTestId("top-header-location-header"),
      ).toBeInTheDocument();
    });

    it("hides location header when locationEnabled is true but locationHeader is not provided", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          locationEnabled={true}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(
        screen.queryByTestId("top-header-location-header"),
      ).not.toBeInTheDocument();
    });
  });

  describe("BannerWidget support", () => {
    const bannerWidget = {
      media: {
        url: "https://example.com/banner-widget.jpg",
        type: "image",
        alt: "Banner widget image",
        fallbackUrl: "",
        id: "bw-1",
      },
      title: {
        logo: {
          url: "https://example.com/widget-logo.png",
          type: "image",
          alt: "Widget logo",
        },
        title: "Widget Title",
        description: "Widget Description",
      },
      cta: {
        text: "Click Me",
        leftIcon: "arrow-right",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/action" },
          ga: {},
        },
      },
    };

    it("renders banner using bannerWidget.media.url", () => {
      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const bannerImage = banner.querySelector("img");
      expect(bannerImage).toBeInTheDocument();
      expect(bannerImage).toHaveAttribute("src", bannerWidget.media.url);
    });

    it("renders logo from bannerWidget.title.logo", () => {
      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const logo = getByTestId("rooftop-banner-desktop-logo");
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute("src", bannerWidget.title.logo?.url);
    });

    it("renders title from bannerWidget.title.title", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(
        screen.getByTestId("rooftop-banner-desktop-title"),
      ).toHaveTextContent("Widget Title");
    });

    it("renders description from bannerWidget.title.description", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      expect(
        screen.getByTestId("rooftop-banner-desktop-description"),
      ).toHaveTextContent("Widget Description");
    });

    it("renders CTA from bannerWidget.cta", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const button = screen.getByRole("button", { name: /Click Me/i });
      expect(button).toBeInTheDocument();
    });

    it("uses fallbackUrl when url is empty in bannerWidget.media", () => {
      const bannerWidgetWithFallback = {
        media: {
          url: "",
          type: "image",
          alt: "Fallback image",
          fallbackUrl: "https://example.com/fallback.jpg",
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidgetWithFallback}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const bannerImage = banner.querySelector("img");
      expect(bannerImage).toBeInTheDocument();
      expect(bannerImage).toHaveAttribute(
        "src",
        "https://example.com/fallback.jpg",
      );
    });

    it("sets backgroundImage to undefined when both url and fallbackUrl are empty", () => {
      const bannerWidgetWithNoMedia = {
        media: {
          url: "",
          type: "image",
          alt: "No image",
          fallbackUrl: "",
        },
      };

      render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidgetWithNoMedia}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // When bannerUrl is falsy, the banner section does not render
      expect(
        screen.queryByTestId("rooftop-banner-desktop"),
      ).not.toBeInTheDocument();
    });
  });

  describe("ImageLoader support", () => {
    const MockImageLoader: React.ComponentType<
      React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
    > = ({ src, alt, className, onError, ...props }) => {
      return (
        <img
          src={src}
          alt={alt}
          className={className}
          data-testid="mock-image-loader"
          onError={onError}
          {...props}
        />
      );
    };

    it("renders banner using ImageLoader when provided", () => {
      const bannerWidget = {
        media: {
          url: "https://example.com/banner.jpg",
          type: "image",
          alt: "Banner image",
          fallbackUrl: "",
        },
        title: {
          title: "Test Title",
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          ImageLoader={MockImageLoader}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const imageLoader = banner.querySelector(
        '[data-testid="mock-image-loader"]',
      );
      expect(imageLoader).toBeInTheDocument();
      expect(imageLoader).toHaveAttribute(
        "src",
        "https://example.com/banner.jpg",
      );
      expect(imageLoader).toHaveAttribute("alt", "Banner image");
    });

    it("uses default alt text 'Banner background' when media.alt is not provided in ImageLoader", () => {
      const bannerWidget = {
        media: {
          url: "https://example.com/banner.jpg",
          type: "image",
          alt: "",
          fallbackUrl: "",
        },
        title: {
          title: "Test Title",
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          ImageLoader={MockImageLoader}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const imageLoader = banner.querySelector(
        '[data-testid="mock-image-loader"]',
      );
      expect(imageLoader).toBeInTheDocument();
      expect(imageLoader).toHaveAttribute("alt", "Banner background");
    });

    it("uses default alt text 'Brand logo' for logo when logoAlt is not provided and ImageLoader is used (line 313)", () => {
      const bannerWidgetWithLogoNoAlt = {
        media: {
          url: "https://example.com/banner.jpg",
          type: "image",
          alt: "Banner",
          fallbackUrl: "",
        },
        title: {
          title: "Test Title",
          logo: {
            url: "https://example.com/logo.png",
            type: "image",
          },
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidgetWithLogoNoAlt}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          ImageLoader={MockImageLoader}
        />,
      );

      const logo = getByTestId("rooftop-banner-desktop-logo");
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute("alt", "Brand logo");
      expect(logo).toHaveAttribute("src", "https://example.com/logo.png");
    });

    it("uses fallbackUrl in ImageLoader onError handler", () => {
      const bannerWidget = {
        media: {
          url: "https://example.com/banner.jpg",
          type: "image",
          alt: "Banner image",
          fallbackUrl: "https://example.com/fallback.jpg",
        },
        title: {
          title: "Test Title",
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          ImageLoader={MockImageLoader}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const imageLoader = banner.querySelector(
        '[data-testid="mock-image-loader"]',
      ) as HTMLImageElement;

      expect(imageLoader).toBeInTheDocument();
      expect(imageLoader.src).toBe("https://example.com/banner.jpg");

      // Trigger onError handler using fireEvent
      fireEvent.error(imageLoader, {
        currentTarget: imageLoader,
      });

      // Verify fallback URL was set
      expect(imageLoader.src).toBe("https://example.com/fallback.jpg");
    });

    it("handles ImageLoader onError when fallbackUrl is not provided", () => {
      const bannerWidget = {
        media: {
          url: "https://example.com/banner.jpg",
          type: "image",
          alt: "Banner image",
          fallbackUrl: "",
        },
        title: {
          title: "Test Title",
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          ImageLoader={MockImageLoader}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const imageLoader = banner.querySelector(
        '[data-testid="mock-image-loader"]',
      ) as HTMLImageElement;

      expect(imageLoader).toBeInTheDocument();

      // Should not throw when fallbackUrl is empty
      expect(() => {
        fireEvent.error(imageLoader, {
          currentTarget: imageLoader,
        });
      }).not.toThrow();
    });

    it("uses fallbackUrl in img onError handler when ImageLoader is not provided", () => {
      const bannerWidget = {
        media: {
          url: "https://example.com/banner.jpg",
          type: "image",
          alt: "Banner image",
          fallbackUrl: "https://example.com/fallback.jpg",
        },
        title: {
          title: "Test Title",
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const img = banner.querySelector("img") as HTMLImageElement;

      expect(img).toBeInTheDocument();
      expect(img.src).toBe("https://example.com/banner.jpg");

      // Trigger onError handler using fireEvent
      fireEvent.error(img, {
        currentTarget: img,
      });

      // Verify fallback URL was set
      expect(img.src).toBe("https://example.com/fallback.jpg");
    });

    it("handles img onError when fallbackUrl is not provided", () => {
      const bannerWidget = {
        media: {
          url: "https://example.com/banner.jpg",
          type: "image",
          alt: "Banner image",
          fallbackUrl: "",
        },
        title: {
          title: "Test Title",
        },
      };

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");
      const img = banner.querySelector("img") as HTMLImageElement;

      expect(img).toBeInTheDocument();

      // Should not throw when fallbackUrl is empty
      expect(() => {
        fireEvent.error(img, {
          currentTarget: img,
        });
      }).not.toThrow();
    });

    it("uses fallbackUrl in widget image ImageLoader onError handler", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={false}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showWidget={true}
          widget={{
            type: "image",
            media: {
              url: "https://example.com/widget-image.jpg",
              alt: "Widget image",
              fallbackUrl: "https://example.com/widget-fallback.jpg",
            },
          }}
          ImageLoader={MockImageLoader}
        />,
      );

      const widgetImage = screen.getByTestId(
        "rooftop-banner-desktop-widget-image",
      );
      const imageLoader = widgetImage.querySelector(
        '[data-testid="mock-image-loader"]',
      ) as HTMLImageElement;

      expect(imageLoader).toBeInTheDocument();
      expect(imageLoader.src).toBe("https://example.com/widget-image.jpg");

      // Trigger onError handler
      fireEvent.error(imageLoader, {
        currentTarget: imageLoader,
      });

      // Verify fallback URL was set
      expect(imageLoader.src).toBe("https://example.com/widget-fallback.jpg");
    });

    it("handles widget image ImageLoader onError when fallbackUrl is not provided", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={false}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showWidget={true}
          widget={{
            type: "image",
            media: {
              url: "https://example.com/widget-image.jpg",
              alt: "Widget image",
            },
          }}
          ImageLoader={MockImageLoader}
        />,
      );

      const widgetImage = screen.getByTestId(
        "rooftop-banner-desktop-widget-image",
      );
      const imageLoader = widgetImage.querySelector(
        '[data-testid="mock-image-loader"]',
      ) as HTMLImageElement;

      expect(imageLoader).toBeInTheDocument();

      // Should not throw when fallbackUrl is not provided
      expect(() => {
        fireEvent.error(imageLoader, {
          currentTarget: imageLoader,
        });
      }).not.toThrow();
    });

    it("uses provided alt text for widget image with ImageLoader", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={false}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showWidget={true}
          widget={{
            type: "image",
            media: {
              url: "https://example.com/widget-image.jpg",
              alt: "Custom widget alt text",
            },
          }}
          ImageLoader={MockImageLoader}
        />,
      );

      const widgetImage = screen.getByTestId(
        "rooftop-banner-desktop-widget-image",
      );
      const imageLoader = widgetImage.querySelector(
        '[data-testid="mock-image-loader"]',
      ) as HTMLImageElement;

      expect(imageLoader).toBeInTheDocument();
      expect(imageLoader).toHaveAttribute("alt", "Custom widget alt text");
    });

    it("uses default alt text for widget image with ImageLoader when alt is not provided", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={false}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showWidget={true}
          widget={{
            type: "image",
            media: {
              url: "https://example.com/widget-image.jpg",
            },
          }}
          ImageLoader={MockImageLoader}
        />,
      );

      const widgetImage = screen.getByTestId(
        "rooftop-banner-desktop-widget-image",
      );
      const imageLoader = widgetImage.querySelector(
        '[data-testid="mock-image-loader"]',
      ) as HTMLImageElement;

      expect(imageLoader).toBeInTheDocument();
      expect(imageLoader).toHaveAttribute("alt", "Widget image");
    });
  });

  describe("Actions prop", () => {
    it("uses actions.onPrimaryCtaClick when provided", () => {
      const onCtaClick = jest.fn();
      const bannerWidgetWithCta = {
        media: { url: bannerUrl },
        title: { logo: { url: logoUrl } },
        cta: { text: "Test CTA" },
      };
      render(
        <RooftopBannerDesktop
          bannerWidget={bannerWidgetWithCta}
          showNotch={true}
          actions={{ onPrimaryCtaClick: onCtaClick }}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const button = screen.getByRole("button", { name: /Test CTA/i });
      fireEvent.click(button);
      expect(onCtaClick).toHaveBeenCalled();
    });

    it("uses actions.onTabClick when provided", () => {
      // Set desktop width so notch is visible
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 1200,
      });

      const onTabClick = jest.fn();
      const notch = [
        {
          id: "tab1",
          key: "tab1",
          text: "Tab 1",
          media: {
            url: "icon1",
            type: "icon",
            alt: "Tab 1",
          },
        },
        {
          id: "tab2",
          key: "tab2",
          text: "Tab 2",
          media: {
            url: "icon2",
            type: "icon",
            alt: "Tab 2",
          },
        },
      ];

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          notch={notch}
          actions={{ onTabClick }}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const tabButton = screen.getByTestId("notch-tab-0");
      fireEvent.click(tabButton);

      expect(onTabClick).toHaveBeenCalledWith(
        0,
        expect.objectContaining({ text: "Tab 1" }),
        expect.any(Object),
      );
    });
  });

  describe("Activity Panel State Change", () => {
    it("calls onActivityPanelStateChange when activityPanel has items", () => {
      const onActivityPanelStateChange = jest.fn();
      const mainNavigation = {
        logo: {
          url: "https://example.com/logo.png",
          type: "image",
          alt: "Main navigation logo",
        },
        showSearch: true,
        activity: {
          icon: "file-text-outline",
        },
        activityPanel: {
          title: "My Activity",
          items: [
            {
              id: "1",
              buName: "TEST",
              buColor: "#000",
              title: "Test",
              subTitle: "Sub",
              media: { url: "" },
              cta: { text: "View" },
            },
          ],
        },
        actions: {
          onActivityPanelStateChange,
        },
      };
      const hotLinkBar = {
        links: [{ label: "Home", url: "/" }],
      };

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Wait for useEffect to run
      act(() => {
        jest.runAllTimers();
      });

      expect(onActivityPanelStateChange).toHaveBeenCalledWith(true);
    });

    it("calls onActivityPanelStateChange with false when activityPanel has no items", () => {
      const onActivityPanelStateChange = jest.fn();
      const mainNavigation = {
        logo: {
          url: "https://example.com/logo.png",
          type: "image",
          alt: "Main navigation logo",
        },
        showSearch: true,
        activity: {
          icon: "file-text-outline",
        },
        activityPanel: {
          title: "My Activity",
          items: [],
        },
        actions: {
          onActivityPanelStateChange,
        },
      };
      const hotLinkBar = {
        links: [{ label: "Home", url: "/" }],
      };

      render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Wait for useEffect to run
      act(() => {
        jest.runAllTimers();
      });

      expect(onActivityPanelStateChange).toHaveBeenCalledWith(false);
    });
  });

  describe("Scrollbar hide classes", () => {
    it("adds scrollbar hide classes to document on mount", () => {
      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Check that scrollbar hide classes are added to document.documentElement
      expect(
        document.documentElement.classList.contains("scrollbar-hide"),
      ).toBe(true);
      expect(
        document.documentElement.classList.contains(
          "[&::-webkit-scrollbar]:hidden",
        ),
      ).toBe(true);
      expect(
        document.documentElement.classList.contains(
          "[-ms-overflow-style:none]",
        ),
      ).toBe(true);
      expect(
        document.documentElement.classList.contains("[scrollbar-width:none]"),
      ).toBe(true);

      // Check that scrollbar hide classes are added to document.body
      expect(document.body.classList.contains("scrollbar-hide")).toBe(true);
      expect(
        document.body.classList.contains("[&::-webkit-scrollbar]:hidden"),
      ).toBe(true);
      expect(
        document.body.classList.contains("[-ms-overflow-style:none]"),
      ).toBe(true);
      expect(document.body.classList.contains("[scrollbar-width:none]")).toBe(
        true,
      );

      unmount();
    });

    it("removes scrollbar hide classes from document on unmount", () => {
      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Classes should be present while mounted
      expect(
        document.documentElement.classList.contains("scrollbar-hide"),
      ).toBe(true);
      expect(document.body.classList.contains("scrollbar-hide")).toBe(true);

      // Unmount the component
      unmount();

      // Classes should be removed after unmount
      expect(
        document.documentElement.classList.contains("scrollbar-hide"),
      ).toBe(false);
      expect(
        document.documentElement.classList.contains(
          "[&::-webkit-scrollbar]:hidden",
        ),
      ).toBe(false);
      expect(
        document.documentElement.classList.contains(
          "[-ms-overflow-style:none]",
        ),
      ).toBe(false);
      expect(
        document.documentElement.classList.contains("[scrollbar-width:none]"),
      ).toBe(false);

      expect(document.body.classList.contains("scrollbar-hide")).toBe(false);
      expect(
        document.body.classList.contains("[&::-webkit-scrollbar]:hidden"),
      ).toBe(false);
      expect(
        document.body.classList.contains("[-ms-overflow-style:none]"),
      ).toBe(false);
      expect(document.body.classList.contains("[scrollbar-width:none]")).toBe(
        false,
      );
    });
  });

  describe("Typography prop", () => {
    it("uses paragraph tags by default when typography is not provided", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={{
            ...defaultBannerWidget,
            title: {
              ...defaultBannerWidget.title,
              title: "Test Title",
              subTitle: "Test Subtitle",
            },
          }}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showNotch={true}
        />,
      );

      const title = screen.getByTestId("rooftop-banner-desktop-title");
      const subtitle = screen.getByTestId("rooftop-banner-desktop-subtitle");

      expect(title.tagName.toLowerCase()).toBe("p");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("uses specified tag for title and paragraph for subtitle", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={{
            ...defaultBannerWidget,
            title: {
              ...defaultBannerWidget.title,
              title: "Test Title",
              subTitle: "Test Subtitle",
            },
          }}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showNotch={true}
          typography="h1"
        />,
      );

      const title = screen.getByTestId("rooftop-banner-desktop-title");
      const subtitle = screen.getByTestId("rooftop-banner-desktop-subtitle");

      expect(title.tagName.toLowerCase()).toBe("h1");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("uses h4 tags when typography is h4", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={{
            ...defaultBannerWidget,
            title: {
              ...defaultBannerWidget.title,
              title: "Test Title",
              subTitle: "Test Subtitle",
            },
          }}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showNotch={true}
          typography="h4"
        />,
      );

      const title = screen.getByTestId("rooftop-banner-desktop-title");
      const subtitle = screen.getByTestId("rooftop-banner-desktop-subtitle");

      expect(title.tagName.toLowerCase()).toBe("h4");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("uses correct typography for all heading levels", () => {
      const headings: Array<"h1" | "h2" | "h3" | "h4" | "h5" | "h6"> = [
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
      ];

      headings.forEach((heading) => {
        const { unmount } = render(
          <RooftopBannerDesktop
            bannerWidget={{
              ...defaultBannerWidget,
              title: {
                ...defaultBannerWidget.title,
                title: "Test Title",
                subTitle: "Test Subtitle",
              },
            }}
            mainNavigation={mainNavigation}
            hotLinkBar={hotLinkBar}
            showNotch={true}
            typography={heading}
          />,
        );

        const title = screen.getByTestId("rooftop-banner-desktop-title");
        const subtitle = screen.getByTestId("rooftop-banner-desktop-subtitle");

        expect(title.tagName.toLowerCase()).toBe(heading);
        expect(subtitle.tagName.toLowerCase()).toBe("p");

        unmount();
      });
    });

    it("falls back to paragraph tag when typography is empty", () => {
      render(
        <RooftopBannerDesktop
          bannerWidget={{
            ...defaultBannerWidget,
            title: {
              ...defaultBannerWidget.title,
              title: "Fallback Title",
              subTitle: "Fallback Subtitle",
            },
          }}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
          showNotch={true}
          typography=""
        />,
      );

      const title = screen.getByTestId("rooftop-banner-desktop-title");
      const subtitle = screen.getByTestId("rooftop-banner-desktop-subtitle");

      expect(title.tagName.toLowerCase()).toBe("p");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });
  });

  describe("Banner height recalculation", () => {
    it("recalculates banner height on resize when bannerRef.current exists", () => {
      jest.useFakeTimers();

      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 1200,
      });

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");

      // Set banner offsetHeight before resize
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 400,
      });

      // Advance timers to complete initial setup
      act(() => {
        jest.advanceTimersByTime(100);
      });

      // Now change the banner height and trigger resize
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 600,
      });

      act(() => {
        window.dispatchEvent(new Event("resize"));
      });

      // Banner should still be in document after resize
      expect(banner).toBeInTheDocument();

      jest.useRealTimers();
    });

    it("captures initial banner height after component mounts via timeout", async () => {
      jest.useFakeTimers();

      const { getByTestId } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      const banner = getByTestId("rooftop-banner-desktop");

      // Set banner offsetHeight before the timeout fires
      Object.defineProperty(banner, "offsetHeight", {
        configurable: true,
        value: 500,
      });

      // Advance timers to trigger the 60ms initial setup timeout
      act(() => {
        jest.advanceTimersByTime(60);
      });

      // Banner should be in document after timeout
      expect(banner).toBeInTheDocument();

      jest.useRealTimers();
    });

    it("handles resize when bannerRef.current is null after unmount", () => {
      let capturedResizeHandler: (() => void) | null = null;

      const originalAddEventListener = window.addEventListener;
      const addSpy = jest
        .spyOn(window, "addEventListener")
        .mockImplementation((type, listener, options) => {
          if (type === "resize" && typeof listener === "function") {
            capturedResizeHandler = listener as () => void;
          }
          return originalAddEventListener.call(window, type, listener, options);
        });

      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Unmount to clear refs
      unmount();

      // Call the captured resize handler after unmount - bannerRef.current will be null
      act(() => {
        capturedResizeHandler?.();
      });

      addSpy.mockRestore();
    });

    it("handles initial timeout when bannerRef.current is null after unmount", () => {
      let capturedTimeoutCallback: (() => void) | null = null;
      const originalSetTimeout = global.setTimeout;

      // Mock setTimeout to capture the initial setup callback
      const setTimeoutSpy = jest
        .spyOn(global, "setTimeout")
        .mockImplementation((callback: () => void, delay?: number) => {
          // Capture the 60ms timeout callback (initial setup)
          if (delay === 60 && !capturedTimeoutCallback) {
            capturedTimeoutCallback = callback;
          }
          return originalSetTimeout(callback, delay);
        });

      const { unmount } = render(
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          locationHeader={locationHeader}
          mainNavigation={mainNavigation}
          hotLinkBar={hotLinkBar}
        />,
      );

      // Unmount to clear refs
      unmount();

      // Call the captured timeout callback after unmount - bannerRef.current will be null
      act(() => {
        capturedTimeoutCallback?.();
      });

      setTimeoutSpy.mockRestore();
    });
  });
});
