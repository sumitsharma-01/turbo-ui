import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";

// Mock ShowroomCard to actually call the callbacks to trigger coverage
jest.mock("@cspl/showroom-card", () => {
  return function MockShowroomCard({
    onItemClick,
    onPrimaryCtaClick,
    onSecondaryCtaClick,
    onTertiaryCtaClick,
  }: {
    onItemClick?: (e: React.MouseEvent) => void;
    onPrimaryCtaClick?: (e: React.MouseEvent) => void;
    onSecondaryCtaClick?: (e: React.MouseEvent) => void;
    onTertiaryCtaClick?: (e: React.MouseEvent) => void;
  }) {
    return (
      <div data-testid="showroom-card">
        <button data-testid="item-click-btn" onClick={(e) => onItemClick?.(e)}>
          Item Click
        </button>
        <button
          data-testid="primary-cta-btn"
          onClick={(e) => onPrimaryCtaClick?.(e)}
        >
          Primary CTA
        </button>
        <button
          data-testid="secondary-cta-btn"
          onClick={(e) => onSecondaryCtaClick?.(e)}
        >
          Secondary CTA
        </button>
        <button
          data-testid="tertiary-cta-btn"
          onClick={(e) => onTertiaryCtaClick?.(e)}
        >
          Tertiary CTA
        </button>
      </div>
    );
  };
});

// Mock other dependencies
jest.mock("@cspl/line-title", () => {
  return function MockLineTitle() {
    return <div data-testid="line-title">Line Title</div>;
  };
});

jest.mock("@cspl/slider", () => {
  return function MockSlider({ children }: { children: React.ReactNode }) {
    return <div data-testid="slider">{children}</div>;
  };
});

// Import component after mocks
import ShowroomCardSlider from "./index";
import type { ShowroomCardItem, ShowroomCardSliderProps } from "./types";

const mockShowroomItem: ShowroomCardItem = {
  id: "362",
  location: {
    leftText: "4.5km away",
    rightIcon: "arrow-lbow-up-right",
    rightText: "Get directions",
  },
  locationRedirection: {
    action: "DEEP_LINK",
    data: {
      url: "https://maps.app.goo.gl/test123",
    },
    ga: {
      eventAction: "action_clicked",
      eventCategory: "Test Showroom | showroom_location_click",
      eventLabel: "showroom_location_click",
    },
  },
  media: {
    alt: "Test Showroom",
    fallbackUrl: "https://example.com/image.jpg",
    type: "image",
  },
  numberOfCars: "135+ cars",
  primaryCta: {
    redirection: {
      action: "DEEP_LINK",
      data: {
        code: "LC_TEST",
        url: "https://example.com/showroom/test",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory: "Test Showroom | view_all_click",
        eventLabel: "view_all_click",
      },
    },
    text: "View showroom",
  },
  secondaryCta: {
    leftIcon: "call-outline",
    redirection: {
      action: "DEEP_LINK",
      data: {
        phoneNumber: "+919876543210",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory: "Test Showroom | call_click",
        eventLabel: "call_click",
      },
    },
    text: "Call us now",
  },
  showroomStatus: {
    leftText: "Open",
    rightText: "Closes at 08:00 PM",
    statusColor: "#008236",
  },
  viewGa: {
    eventAction: "user_car",
    eventCategory: "super_app_sdk_home_page",
    eventLabel: "all",
  },
  title: "Test Showroom",
  subTitle: "Test Location",
};

const mockProps: ShowroomCardSliderProps = {
  widgetHeader: {
    title: "Test Title",
    subTitle: "Test Subtitle",
    description: "Test Description",
    tag: "New",
    cta: {
      text: "View all",
      redirection: {
        action: "DEEP_LINK",
        data: {},
        ga: {},
      },
    },
  },
  configuration: {
    backgroundColor: "#3a2ccb",
    addExtraPadding: false,
    theme: "dark",
  },
  items: [mockShowroomItem],
  redirectionLinks: {
    "view-showroom":
      "https://stage-catalog-web-in.qac24svc.dev/hub-description",
  },
  viewGa: {
    eventAction: "user_car",
    eventCategory: "super_app_sdk_home_page",
    eventLabel: "all",
  },
};

describe("ShowroomCardSlider Callback Coverage", () => {
  it("covers callback lines by actually calling them", () => {
    const onItemClick = jest.fn();
    const onPrimaryCtaClick = jest.fn();
    const onSecondaryCtaClick = jest.fn();
    const onTertiaryCtaClick = jest.fn();

    const propsWithCallbacks = {
      ...mockProps,
      onItemClick,
      onPrimaryCtaClick,
      onSecondaryCtaClick,
      onTertiaryCtaClick,
    };

    render(<ShowroomCardSlider {...propsWithCallbacks} />);

    // Click all the buttons to trigger the callback arrow functions (lines 55-58)
    fireEvent.click(screen.getByTestId("item-click-btn"));
    fireEvent.click(screen.getByTestId("primary-cta-btn"));
    fireEvent.click(screen.getByTestId("secondary-cta-btn"));
    fireEvent.click(screen.getByTestId("tertiary-cta-btn"));

    // Verify all callbacks were called with the correct parameters
    expect(onItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockShowroomItem,
      0,
    );
    expect(onPrimaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockShowroomItem,
      0,
    );
    expect(onSecondaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockShowroomItem,
      0,
    );
    expect(onTertiaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockShowroomItem,
      0,
    );
  });

  it("covers callback lines when callbacks are undefined", () => {
    // Test with undefined callbacks to cover the optional chaining
    render(<ShowroomCardSlider {...mockProps} />);

    // Click all the buttons to trigger the arrow functions with undefined callbacks
    fireEvent.click(screen.getByTestId("item-click-btn"));
    fireEvent.click(screen.getByTestId("primary-cta-btn"));
    fireEvent.click(screen.getByTestId("secondary-cta-btn"));
    fireEvent.click(screen.getByTestId("tertiary-cta-btn"));

    // Should not throw any errors
    expect(screen.getByTestId("showroom-card")).toBeInTheDocument();
  });
});
