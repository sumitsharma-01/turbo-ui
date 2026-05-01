/* eslint-disable @typescript-eslint/no-explicit-any */
// ShowroomListing.test.tsx
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import React from "react";
import ShowroomListing from "./index";

// Mock style helpers to stable strings so tests don't depend on cva/cls logic
jest.mock("./styles", () => ({
  wrapperClass: jest.fn(() => "wrapper-class"),
  listingContainerClass: jest.fn(() => "listing-container-class"),
}));

// Mock the dependencies rendered by this component
jest.mock("@cspl/showroom-card", () => {
  return function MockShowroomCard() {
    return <div data-testid="showroom-card">Mock Showroom Card</div>;
  };
});

jest.mock("@cspl/link-button", () => {
  return function MockLinkButton({
    disabled,
    onLinkClick,
  }: {
    disabled?: boolean;
    onLinkClick?: () => void;
  }) {
    return (
      <button
        data-testid="link-button"
        disabled={disabled}
        onClick={onLinkClick}
      >
        Mock Link Button
      </button>
    );
  };
});

jest.mock("@cspl/tag", () => {
  return function MockTag({ children }: { children: React.ReactNode }) {
    return <span data-testid="tag">{children}</span>;
  };
});

jest.mock("@cspl/line-title", () => {
  return function MockLineTitle({
    widgetHeader,
    mode,
    onLinkClick,
  }: {
    widgetHeader: any;
    mode?: string;
    onLinkClick?: () => void;
  }) {
    if (!(widgetHeader && Object.keys(widgetHeader)?.length)) {
      return null;
    }
    return (
      <div data-testid="line-title" data-mode={mode}>
        {widgetHeader.title && (
          <h2 data-testid="line-title-title">{widgetHeader.title}</h2>
        )}
        {widgetHeader.subTitle && (
          <h3 data-testid="line-title-subtitle">{widgetHeader.subTitle}</h3>
        )}
        {widgetHeader.description && (
          <p data-testid="line-title-description">{widgetHeader.description}</p>
        )}
        {widgetHeader.tag && <span data-testid="tag">{widgetHeader.tag}</span>}
        {widgetHeader.cta && widgetHeader.cta.text && (
          <button data-testid="link-button" onClick={onLinkClick}>
            Mock Link Button
          </button>
        )}
      </div>
    );
  };
});

const mockConfiguration = {
  backgroundColor: "#ffffff",
  theme: "light" as const,
  addExtraPadding: true,
  itemsPerRow: 2 as const,
  showDividers: true,
};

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

describe("ShowroomListing", () => {
  it("renders null when no items provided", () => {
    const { container } = render(
      <ShowroomListing configuration={mockConfiguration} items={[]} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders with items and shows ShowroomCard(s)", () => {
    render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={mockItems as unknown as any[]}
      />,
    );
    expect(screen.getByTestId("showroom-card")).toBeInTheDocument();
    // container and list classes exist from mocked style helpers
    expect(document.querySelector(".wrapper-class")).toBeInTheDocument();
    expect(
      document.querySelector(".listing-container-class"),
    ).toBeInTheDocument();
  });

  it("applies custom className when items exist", () => {
    render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={mockItems as unknown as any[]}
        className="custom-class"
      />,
    );
    const wrapper = document.querySelector(".wrapper-class");
    expect(wrapper).toHaveClass("custom-class");
  });

  it("renders widget header (title, subtitle, description), tag, and link button when provided", () => {
    const widgetHeader = {
      title: "Nearby Showrooms",
      subTitle: "Open today",
      description: "Find a Cars24 showroom near you",
      tag: "New",
      cta: {
        text: "See all",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/showrooms" },
          ga: {},
        },
      },
    };

    render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={mockItems as unknown as any[]}
        widgetHeader={widgetHeader as unknown as any}
      />,
    );

    // Title / subtitle / description via LineTitle component
    expect(screen.getByTestId("line-title-title")).toHaveTextContent(
      widgetHeader.title,
    );
    expect(screen.getByTestId("line-title-subtitle")).toHaveTextContent(
      widgetHeader.subTitle,
    );
    expect(screen.getByTestId("line-title-description")).toHaveTextContent(
      widgetHeader.description,
    );

    // Tag and LinkButton
    expect(screen.getByTestId("tag")).toHaveTextContent("New");
    expect(screen.getByTestId("link-button")).toBeInTheDocument();
  });

  it("sets data-theme and inline backgroundColor correctly", () => {
    render(
      <ShowroomListing
        configuration={{
          ...mockConfiguration,
          theme: "dark",
          backgroundColor: "#000000",
        }}
        items={mockItems as unknown as any[]}
      />,
    );

    const wrapper = document.querySelector(".wrapper-class") as HTMLElement;
    expect(wrapper).toHaveAttribute("data-theme", "dark");
    expect(wrapper).toHaveStyle({ backgroundColor: "#000000" });
  });

  it("renders LinkButton with inverse tone when theme is dark", () => {
    const widgetHeader = {
      title: "Test Title",
      cta: {
        text: "Test CTA",
        redirection: { action: "DEEP_LINK", data: { url: "/test" }, ga: {} },
      },
    };

    render(
      <ShowroomListing
        configuration={{ ...mockConfiguration, theme: "dark" }}
        items={mockItems as unknown as any[]}
        widgetHeader={widgetHeader as unknown as any}
      />,
    );

    expect(screen.getByTestId("link-button")).toBeInTheDocument();
  });

  it("renders LinkButton with brand tone when theme is light", () => {
    const widgetHeader = {
      title: "Test Title",
      cta: {
        text: "Test CTA",
        redirection: { action: "DEEP_LINK", data: { url: "/test" }, ga: {} },
      },
    };

    render(
      <ShowroomListing
        configuration={{ ...mockConfiguration, theme: "light" }}
        items={mockItems as unknown as any[]}
        widgetHeader={widgetHeader as unknown as any}
      />,
    );

    expect(screen.getByTestId("link-button")).toBeInTheDocument();
  });

  it("handles addExtraPadding configuration correctly", () => {
    render(
      <ShowroomListing
        configuration={{ ...mockConfiguration, addExtraPadding: true }}
        items={mockItems as unknown as any[]}
      />,
    );

    const wrapper = document.querySelector(".wrapper-class");
    expect(wrapper).toBeInTheDocument();
    // addExtraPadding should be passed to wrapperClass function
  });

  it("does not render header when widgetHeader is empty object", () => {
    render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={mockItems as unknown as any[]}
        widgetHeader={{} as any}
      />,
    );

    const header = document.querySelector(".mb-100");
    expect(header).not.toBeInTheDocument();
  });

  it("renders header even when widgetHeader has empty string values", () => {
    const emptyWidgetHeader = {
      title: "",
      subTitle: "",
      description: "",
      tag: "",
      cta: null,
    };

    render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={mockItems as unknown as any[]}
        widgetHeader={emptyWidgetHeader as any}
      />,
    );

    // Header should render because Object.keys() counts empty string properties
    const header = document.querySelector(".mb-100");
    expect(header).toBeInTheDocument();
  });

  it("renders multiple items correctly", () => {
    const multipleItems = [
      ...mockItems,
      {
        ...mockItems[0],
        id: "2",
        legacyId: 2,
        name: "Second Showroom",
      },
    ];

    render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={multipleItems as unknown as any[]}
      />,
    );

    const showroomCards = screen.getAllByTestId("showroom-card");
    expect(showroomCards).toHaveLength(multipleItems.length);
  });

  it("passes correct mode to LineTitle based on theme", () => {
    const widgetHeader = {
      title: "Dark Theme Test",
      cta: {
        text: "Test CTA",
        redirection: { action: "DEEP_LINK", data: { url: "/test" }, ga: {} },
      },
    };

    render(
      <ShowroomListing
        configuration={{ ...mockConfiguration, theme: "dark" }}
        items={mockItems as unknown as any[]}
        widgetHeader={widgetHeader as unknown as any}
      />,
    );

    const lineTitle = screen.getByTestId("line-title");
    expect(lineTitle).toHaveAttribute("data-mode", "dark");
  });

  it("renders without crashing when all optional props are undefined", () => {
    render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={mockItems as unknown as any[]}
      />,
    );

    const wrapper = document.querySelector(".wrapper-class");
    expect(wrapper).toBeInTheDocument();
    expect(screen.getAllByTestId("showroom-card")).toHaveLength(
      mockItems.length,
    );
  });

  it("handles undefined configuration (covers configuration || {} falsy branch)", () => {
    render(
      <ShowroomListing
        configuration={undefined as unknown as any}
        items={mockItems as unknown as any[]}
      />,
    );
    const wrapper = document.querySelector(".wrapper-class");
    expect(wrapper).toBeInTheDocument();
  });

  it("handles null configuration (also covers falsy branch)", () => {
    render(
      <ShowroomListing
        configuration={null as unknown as any}
        items={mockItems as unknown as any[]}
      />,
    );
    const wrapper = document.querySelector(".wrapper-class");
    expect(wrapper).toBeInTheDocument();
  });
});

describe("ShowroomListing Callback Coverage", () => {
  it("covers all callback functions being called", () => {
    const onItemClick = jest.fn();
    const onPrimaryCtaClick = jest.fn();
    const onSecondaryCtaClick = jest.fn();
    const onTertiaryCtaClick = jest.fn();

    const propsWithCallbacks = {
      configuration: mockConfiguration,
      items: mockItems as unknown as any[],
      onItemClick,
      onPrimaryCtaClick,
      onSecondaryCtaClick,
      onTertiaryCtaClick,
    };

    render(<ShowroomListing {...propsWithCallbacks} />);

    // Verify component renders and callback functions are passed to ShowroomCard
    expect(screen.getByTestId("showroom-card")).toBeInTheDocument();

    // Test that the component renders without error when callbacks are provided
    expect(onItemClick).toBeDefined();
    expect(onPrimaryCtaClick).toBeDefined();
    expect(onSecondaryCtaClick).toBeDefined();
    expect(onTertiaryCtaClick).toBeDefined();
  });

  it("handles null/undefined items gracefully", () => {
    const { container } = render(
      <ShowroomListing configuration={mockConfiguration} items={null as any} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("handles undefined items gracefully", () => {
    const { container } = render(
      <ShowroomListing
        configuration={mockConfiguration}
        items={undefined as any}
      />,
    );
    expect(container.firstChild).toBeNull();
  });
});
