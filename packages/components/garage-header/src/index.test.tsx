import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import GarageHeader, { type CarData, type TabData } from "./index";

const mockCars: CarData[] = [
  {
    id: "car-1",
    regNumber: "DL 5C A 3214",
    carName: "2022 Kia Sonet",
    carImage: <img src="kia.png" alt="Kia Sonet" />,
  },
  {
    id: "car-2",
    regNumber: "MH 6A H 7615",
    carName: "2021 Hyundai Creta",
    carImage: <img src="creta.png" alt="Hyundai Creta" />,
    badgeCount: 2,
  },
];

const mockTabs: TabData[] = [
  {
    id: "tab-alerts",
    text: "Alerts",
    icon: "alert-icon",
    selectedIcon: "alert-selected-icon",
    color: "#4736fe",
    theme: "dark" as const,
    media: {
      id: "alerts-media",
      alt: "Alerts",
      url: "https://example.com/alerts.png",
      type: "image",
    },
  },
  {
    id: "tab-rc",
    text: "RC Details",
    icon: "rc-icon",
    selectedIcon: "rc-selected-icon",
    color: "#4736fe",
    theme: "dark" as const,
    media: {
      id: "rc-media",
      alt: "RC Details",
      url: "https://example.com/rc.png",
      type: "image",
    },
  },
  {
    id: "tab-valuation",
    text: "Valuation",
    icon: "valuation-icon",
    selectedIcon: "valuation-selected-icon",
    color: "#4736fe",
    theme: "dark" as const,
    media: {
      id: "valuation-media",
      alt: "Valuation",
      url: "https://example.com/valuation.png",
      type: "image",
    },
  },
];

const defaultTitleHeaderProps = {
  title: "My garage",
  leftIcon: "arrow-left-filled",
  leftIconClick: jest.fn(),
};

// Helper to simulate scroll position
const simulateScroll = (scrollY: number) => {
  Object.defineProperty(window, "scrollY", {
    writable: true,
    configurable: true,
    value: scrollY,
  });
  window.dispatchEvent(new Event("scroll"));
};

describe("GarageHeader", () => {
  beforeEach(() => {
    Object.defineProperty(window, "scrollY", {
      writable: true,
      configurable: true,
      value: 0,
    });
  });

  it("renders expanded at scroll top by default", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    expect(screen.getByTestId("garage-header")).toBeInTheDocument();
    expect(screen.getByTestId("garage-header-expandable")).toBeInTheDocument();
    expect(screen.getByTestId("garage-header-expandable")).toHaveClass(
      "max-h-[600px]",
    );
  });

  it("renders car tab row with multiple cars", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    expect(screen.getByTestId("car-tab-row")).toBeInTheDocument();
    const carTabs = screen.getAllByTestId("car-tab");
    expect(carTabs.length).toBe(2);
  });

  it("hides car tab row when only one car", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={[mockCars[0]]}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    expect(screen.queryByTestId("car-tab-row")).not.toBeInTheDocument();
  });

  it("calls onCarChange when car tab clicked", () => {
    const mockOnCarChange = jest.fn();
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        onCarChange={mockOnCarChange}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    const carTabs = screen.getAllByTestId("car-tab");
    fireEvent.click(carTabs[1]);
    expect(mockOnCarChange).toHaveBeenCalledWith(1);
  });

  it("shows car info line with active car data", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    const carInfoLine = screen.getByTestId("car-info-line");
    expect(carInfoLine).toHaveTextContent("2022 Kia Sonet");
    expect(carInfoLine).toHaveTextContent("DL 5C A 3214");
  });

  it("renders car info icon when provided", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        carInfoIcon="chakra"
        config={{ disableAnimation: true }}
      />,
    );

    expect(screen.getByTestId("car-info-icon")).toBeInTheDocument();
    expect(screen.getByTestId("car-info-icon")).toHaveClass("chakra");
  });

  it("renders car image slot", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        carImageSlot={<div data-testid="test-car-image">Car Image</div>}
        config={{ disableAnimation: true }}
      />,
    );

    expect(screen.getByTestId("car-image-slot")).toBeInTheDocument();
    expect(screen.getByTestId("test-car-image")).toBeInTheDocument();
  });

  it("does not render car image slot when not provided", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    expect(screen.queryByTestId("car-image-slot")).not.toBeInTheDocument();
  });

  it("collapses when scrolled past threshold", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    act(() => {
      simulateScroll(200);
    });

    expect(screen.getByTestId("garage-header-expandable")).toHaveClass(
      "max-h-0",
    );
    expect(screen.getByTestId("garage-header-expandable")).toHaveClass(
      "opacity-0",
    );
  });

  it("shows car name and reg number in title when collapsed after scroll", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    act(() => {
      simulateScroll(200);
    });

    expect(screen.getByTestId("title-header-title")).toHaveTextContent(
      "2022 Kia Sonet",
    );
    expect(screen.getByTestId("title-header-subtitle")).toHaveTextContent(
      "DL 5C A 3214",
    );
  });

  it("passes titleHeaderProps when expanded at top", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    expect(screen.getByTestId("title-header-title")).toHaveTextContent(
      "My garage",
    );
  });

  it("applies custom background color", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        bgColor="#002B88"
        config={{ disableAnimation: true }}
      />,
    );

    const header = screen.getByTestId("garage-header");
    expect(header).toHaveStyle({ backgroundColor: "#002B88" });
  });

  it("uses default background color when not specified", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    const header = screen.getByTestId("garage-header");
    expect(header).toHaveStyle({ backgroundColor: "#4736fe" });
  });

  it("renders text-only tabs when collapsed after scroll", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    act(() => {
      simulateScroll(200);
    });

    expect(screen.getAllByText("Alerts").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("RC Details").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Valuation").length).toBeGreaterThanOrEqual(1);
  });

  it("shows active car info for specified activeCarIndex", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        activeCarIndex={1}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    const carInfoLine = screen.getByTestId("car-info-line");
    expect(carInfoLine).toHaveTextContent("2021 Hyundai Creta");
    expect(carInfoLine).toHaveTextContent("MH 6A H 7615");
  });

  it("returns to expanded when scrolled back to top", async () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    await act(async () => {
      simulateScroll(200);
    });

    expect(screen.getByTestId("garage-header-expandable")).toHaveClass(
      "max-h-0",
    );

    await act(async () => {
      await new Promise((r) => setTimeout(r, 350));
      simulateScroll(50);
    });

    expect(screen.getByTestId("garage-header-expandable")).toHaveClass(
      "max-h-[600px]",
    );
  });

  it("marks first car tab as selected by default", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    const carTabs = screen.getAllByTestId("car-tab");
    expect(carTabs[0]).toHaveAttribute("aria-pressed", "true");
    expect(carTabs[1]).toHaveAttribute("aria-pressed", "false");
  });

  it("renders background image when backgroundMedia is provided and header is expanded", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        backgroundMedia={{
          url: "https://example.com/bg.png",
          alt: "Background",
        }}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    const bgImage = screen.getByTestId("garage-header-bg-image");
    expect(bgImage).toBeInTheDocument();
    expect(bgImage).toHaveAttribute("src", "https://example.com/bg.png");
  });

  it("does not render background image when backgroundMedia is not provided", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        config={{ disableAnimation: true }}
      />,
    );

    expect(
      screen.queryByTestId("garage-header-bg-image"),
    ).not.toBeInTheDocument();
  });

  it("hides background image when collapsed after scroll", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        backgroundMedia={{
          url: "https://example.com/bg.png",
          alt: "Background",
        }}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    expect(screen.getByTestId("garage-header-bg-image")).toBeInTheDocument();

    act(() => {
      simulateScroll(200);
    });

    expect(
      screen.queryByTestId("garage-header-bg-image"),
    ).not.toBeInTheDocument();
  });

  it("keeps solid bg when expanded at top and hides bg image when collapsed", () => {
    render(
      <GarageHeader
        titleHeaderProps={defaultTitleHeaderProps}
        cars={mockCars}
        tabs={mockTabs}
        backgroundMedia={{
          url: "https://example.com/bg.png",
          alt: "Background",
        }}
        config={{ disableAnimation: true, scrollThreshold: 100 }}
      />,
    );

    const header = screen.getByTestId("garage-header");
    expect(header).toHaveStyle({ backgroundColor: "#4736fe" });
    expect(screen.getByTestId("garage-header-bg-image")).toBeInTheDocument();

    act(() => {
      simulateScroll(200);
    });

    expect(
      screen.queryByTestId("garage-header-bg-image"),
    ).not.toBeInTheDocument();
  });
});
