import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import type { ShowroomCardProps } from "@cspl/showroom-card";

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

// Import component after mocks
import ShowroomListing from "./index";
import type { ShowroomListingProps } from "./types";

const mockItems = [
  {
    id: "1",
    legacyId: 1,
    name: "Test Showroom",
    locality: "Test Locality",
    code: "TEST001",
    address: "Test Address",
    mapLink: "https://maps.google.com",
    pincode: 110001,
    hubImage: "https://example.com/image.jpg",
    slugUrl: "/showroom/test",
    displayName: "Test Showroom",
    timing: { from: "9:00 AM", to: "8:00 PM" },
    salesManager: {
      name: "Test Manager",
      email: "test@example.com",
      phone: "+91-9876543210",
    },
    geoLocation: [28.6139, 77.209] as [number, number],
    count: 100,
    distance: { value: 2.5, display: "2.5 km", icon: "location" },
    locationType: "showroom",
    active: true,
    cityCode: "TEST",
    workingDays: "Mon-Sun",
    timings: "9:00 AM - 8:00 PM",
    hubVideo: { url: "https://example.com/video.mp4" },
    gallery: ["https://example.com/image.jpg"],
    hubImagePortrait: "https://example.com/portrait.jpg",
    state: "Test State",
    geoLocationValid: true,
    distanceValue: 2.5,
  },
];

const mockConfiguration = {
  backgroundColor: "#ffffff",
  theme: "light" as const,
  addExtraPadding: true,
  itemsPerRow: 2 as const,
  showDividers: true,
};

const mockProps: ShowroomListingProps = {
  configuration: mockConfiguration,
  items: mockItems as unknown as ShowroomCardProps[],
};

describe("ShowroomListing Callback Coverage", () => {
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

    render(<ShowroomListing {...propsWithCallbacks} />);

    // Click all the buttons to trigger the callback arrow functions (lines 58-61)
    fireEvent.click(screen.getByTestId("item-click-btn"));
    fireEvent.click(screen.getByTestId("primary-cta-btn"));
    fireEvent.click(screen.getByTestId("secondary-cta-btn"));
    fireEvent.click(screen.getByTestId("tertiary-cta-btn"));

    // Verify all callbacks were called with the correct parameters
    expect(onItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockItems[0],
      0,
    );
    expect(onPrimaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockItems[0],
      0,
    );
    expect(onSecondaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockItems[0],
      0,
    );
    expect(onTertiaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockItems[0],
      0,
    );
  });

  it("covers callback lines when callbacks are undefined", () => {
    // Test with undefined callbacks to cover the optional chaining
    render(<ShowroomListing {...mockProps} />);

    // Click all the buttons to trigger the arrow functions with undefined callbacks
    fireEvent.click(screen.getByTestId("item-click-btn"));
    fireEvent.click(screen.getByTestId("primary-cta-btn"));
    fireEvent.click(screen.getByTestId("secondary-cta-btn"));
    fireEvent.click(screen.getByTestId("tertiary-cta-btn"));

    // Should not throw any errors
    expect(screen.getByTestId("showroom-card")).toBeInTheDocument();
  });
});
