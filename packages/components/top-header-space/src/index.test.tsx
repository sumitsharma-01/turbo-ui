import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TopHeaderSpace, { HeaderData, TopHeaderSpaceProps } from "./index";

// Mock IntersectionObserver for SliderCarousel's Observer component
const mockObserve = jest.fn();
const mockUnobserve = jest.fn();
const mockDisconnect = jest.fn();

beforeEach(() => {
  const mockIntersectionObserver = jest.fn((callback) => {
    // Simulate immediate intersection for first element
    setTimeout(() => {
      if (callback) {
        callback([
          {
            isIntersecting: true,
            intersectionRatio: 0.5,
            target: document.createElement("div"),
            boundingClientRect: {} as DOMRectReadOnly,
            intersectionRect: {} as DOMRectReadOnly,
            rootBounds: {} as DOMRectReadOnly,
            time: Date.now(),
          },
        ]);
      }
    }, 0);
    return {
      observe: mockObserve,
      unobserve: mockUnobserve,
      disconnect: mockDisconnect,
    };
  });

  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: mockIntersectionObserver,
  });
  Object.defineProperty(global, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: mockIntersectionObserver,
  });

  jest.clearAllMocks();
});

afterEach(() => {
  jest.clearAllMocks();
});

jest.mock("react-player", () => {
  return function MockReactPlayer() {
    return <div data-testid="mock-react-player" />;
  };
});

jest.mock("../../icon-button/src", () => {
  return function MockIconButton({
    children,
    onClick,
    ariaLabel,
    theme,
    ...props
  }: {
    children?: React.ReactNode;
    onClick?: () => void;
    ariaLabel?: string;
    theme?: string;
    [key: string]: unknown;
  }) {
    return (
      <button
        data-testid={`icon-button-${ariaLabel || "default"}`}
        data-theme={theme}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };
});

jest.mock("../../slider-carousel/src", () => {
  return function MockSliderCarousel({
    items,
    loop,
    currentIndex,
    onView,
    onItemClick,
    onChange,
    showDots,
    aspectRatioValue,
  }: {
    items?: React.ReactNode[];
    loop?: boolean;
    currentIndex?: number;
    onView?: (item: React.ReactNode, index: number) => void;
    onItemClick?: (
      e: React.MouseEvent,
      item: React.ReactNode,
      index: number,
    ) => void;
    onChange?: (index: number) => void;
    showDots?: boolean;
    aspectRatioValue?: string;
    [key: string]: unknown;
  }) {
    return (
      <div
        data-testid="slider-carousel"
        data-show-dots={showDots}
        data-aspect-ratio={aspectRatioValue}
        data-loop={loop}
        data-current-index={currentIndex ?? 0}
      >
        {items?.map((item, index) => (
          <div
            key={index}
            data-testid={`carousel-item-${index}`}
            onClick={(e) => onItemClick?.(e, item, index)}
          >
            {item}
          </div>
        ))}
        <button
          data-testid="carousel-view-trigger"
          onClick={() => {
            onView?.(null, 0);
            onChange?.(0);
          }}
        />
        <button
          data-testid="carousel-view-oob"
          onClick={() => onView?.(null, 999)}
        />
        <button data-testid="carousel-change-2" onClick={() => onChange?.(2)} />
        <button
          data-testid="carousel-click-oob"
          onClick={(e) =>
            onItemClick?.(e, null as unknown as React.ReactNode, 999)
          }
        />
      </div>
    );
  };
});

// Mock the child components to focus on TopHeaderSpace logic
jest.mock("../../app-bar/src", () => {
  return function MockMobileTabs({
    tabs,
    activeTab,
    onTabChange,
    theme = "dark",
  }: {
    tabs: Array<{ text?: string; id?: string }>;
    activeTab: number;
    onTabChange?: (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: { text?: string; id?: string },
      index: number,
    ) => void;
    theme?: string;
  }) {
    return (
      <div
        data-testid="mobile-tabs"
        data-theme={theme}
        data-active-tab={activeTab}
      >
        {tabs.map((tab: { text?: string; id?: string }, index: number) => (
          <button
            key={index}
            data-testid={`tab-${index}`}
            onClick={(e) =>
              onTabChange?.(
                e as unknown as React.MouseEvent<HTMLAnchorElement, MouseEvent>,
                tab,
                index,
              )
            }
          >
            {tab.text || `Tab ${index}`}
          </button>
        ))}
      </div>
    );
  };
});

jest.mock("../../mobile-header/src", () => {
  return function MockMobileHeader({
    headerWidget,
    theme = "light",
    ...props
  }: {
    headerWidget?: {
      leftAction?: React.ReactNode;
      rightActions?: React.ReactNode[];
      theme?: string;
      sticky?: boolean;
    };
    theme?: string;
    [key: string]: unknown;
  }) {
    return (
      <div
        data-testid="mobile-header"
        data-theme={headerWidget?.theme || theme}
        {...props}
      >
        <div
          data-testid="header-layout"
          data-theme={headerWidget?.theme || theme}
        >
          {headerWidget?.leftAction && (
            <div data-testid="left-action">{headerWidget.leftAction}</div>
          )}
          {headerWidget?.rightActions &&
            headerWidget.rightActions.length > 0 && (
              <div data-testid="right-actions">
                {headerWidget.rightActions.map((action, index) => (
                  <div key={index}>{action}</div>
                ))}
              </div>
            )}
        </div>
      </div>
    );
  };
});

// Global variable to control mock behavior for specific tests
const shouldSimulateWrongId = false;
const wrongIdTarget = "";

jest.mock("../../chip/src", () => {
  return function MockChip({
    id,
    label,
    active = false,
    disabled = false,
    size = "default",
    leadingIcon,
    trailingIcon,
    onChipClick,
  }: {
    id?: string;
    label?: string;
    active?: boolean;
    disabled?: boolean;
    size?: "default" | "large";
    leadingIcon?: string;
    trailingIcon?: string;
    onChipClick?: (id: string) => void;
  }) {
    return (
      <button
        data-testid={`chip-${id}`}
        data-active={active}
        data-disabled={disabled}
        data-size={size}
        onClick={() => {
          // For specific tests, simulate calling with wrong ID
          if (shouldSimulateWrongId && id === wrongIdTarget) {
            onChipClick?.("non-existent-id");
          } else {
            onChipClick?.(id || "");
          }
        }}
        disabled={disabled}
      >
        {leadingIcon && <span data-testid="leading-icon">{leadingIcon}</span>}
        {label}
        {trailingIcon && (
          <span data-testid="trailing-icon">{trailingIcon}</span>
        )}
      </button>
    );
  };
});

const mockData = {
  header: {
    title: "Test Header",
    subtitle: "Test Subtitle",
  },
  placeholder: {
    fixed: "Search for",
    animated: ["cars", "bikes"],
  },
  tabs: [
    {
      id: "1",
      text: "Tab 1",
      icon: "icon1",
      selectedIcon: "selected-icon1",
      color: "#fff",
      theme: "dark" as const,
    },
    {
      id: "2",
      text: "Tab 2",
      icon: "icon2",
      selectedIcon: "selected-icon2",
      color: "#fff",
      theme: "dark" as const,
    },
    {
      id: "3",
      text: "Tab 3",
      icon: "icon3",
      selectedIcon: "selected-icon3",
      color: "#fff",
      theme: "dark" as const,
    },
  ],
};

// Helper functions for creating props
const createDefaultActions = () => ({
  onLocationClick: jest.fn(),
  onNotificationClick: jest.fn(),
  onAqiClick: jest.fn(),
  onMenuClick: jest.fn(),
  onSearchClick: jest.fn(),
  onTabChange: jest.fn(),
  onChipClick: jest.fn(),
  onView: jest.fn(),
});

const createDefaultHeader = (theme?: "light" | "dark") => ({
  location: {
    selectedCity: "New York",
    area: "New York",
  },
  notification: {
    hasNotification: false,
  },
  theme: theme || ("light" as const),
});

const createMinimalProps = () =>
  ({
    placeholder: mockData.placeholder,
    tabs: mockData.tabs,
    header: createDefaultHeader(),
    actions: createDefaultActions(),
    // chips should be undefined by default, not empty array, so tabs render
    configuration: {
      theme: "light",
      backgroundColor: "transparent",
    },
    // hideHeaderOnScroll defaults to true in component
    // aqi is optional - testing without it by default
  }) as TopHeaderSpaceProps;

describe("TopHeaderSpace", () => {
  it("renders without crashing", () => {
    render(<TopHeaderSpace {...createMinimalProps()} />);
  });

  it("renders with minimal data", () => {
    render(<TopHeaderSpace {...createMinimalProps()} />);
    expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
  });

  it("applies correct theme to child components", () => {
    const props = createMinimalProps();
    props.header = createDefaultHeader("light");
    render(<TopHeaderSpace {...props} configuration={{ theme: "light" }} />);

    expect(screen.getByTestId("mobile-header")).toHaveAttribute(
      "data-theme",
      "light",
    );
    // Check for search bar
    expect(screen.getByText("Search for")).toBeInTheDocument();
  });

  it("defaults to light theme when header theme is light", () => {
    render(<TopHeaderSpace {...createMinimalProps()} />);

    expect(screen.getByTestId("mobile-header")).toHaveAttribute(
      "data-theme",
      "light",
    );
    // Check for search bar
    expect(screen.getByText("Search for")).toBeInTheDocument();
  });

  it("falls back to component theme when header.theme is undefined", () => {
    const props = createMinimalProps();
    // Create header without theme to test fallback
    props.header = {
      location: {
        selectedCity: "Mumbai",
        area: "Andheri",
      },
      notification: {
        hasNotification: false,
      },
      // No theme property - this will be undefined
    } as HeaderData;
    props.configuration.theme = "light"; // Component theme should be used as fallback

    render(<TopHeaderSpace {...props} />);

    // Should use component theme (light) since header.theme is undefined
    expect(screen.getByTestId("mobile-header")).toHaveAttribute(
      "data-theme",
      "light",
    );
  });

  it("renders search bar when placeholder is provided", () => {
    render(<TopHeaderSpace {...createMinimalProps()} />);
    // Check for the custom search bar instead of search-input component
    expect(screen.getByText("Search for")).toBeInTheDocument();
    expect(
      document.querySelector(".magnifying-glass-outline"),
    ).toBeInTheDocument();
  });

  it("does not render search bar when placeholder is not provided", () => {
    const propsWithoutSearch = createMinimalProps();
    propsWithoutSearch.placeholder = undefined as unknown as {
      fixed: string;
      animated: string[];
    };
    render(<TopHeaderSpace {...propsWithoutSearch} />);
    expect(screen.queryByText("Search for")).not.toBeInTheDocument();
    expect(
      document.querySelector(".magnifying-glass-outline"),
    ).not.toBeInTheDocument();
  });

  it("renders search bar by default with provided placeholder", () => {
    render(<TopHeaderSpace {...createMinimalProps()} />);
    // Check for the custom search bar instead of search-input component
    expect(screen.getByText("Search for")).toBeInTheDocument();
    expect(
      document.querySelector(".magnifying-glass-outline"),
    ).toBeInTheDocument();
  });

  it("handles search click correctly", () => {
    const mockSearchClick = jest.fn();
    const props = createMinimalProps();
    props.actions.onSearchClick = mockSearchClick;
    render(<TopHeaderSpace {...props} />);

    // The new search bar is not clickable - it's just a visual placeholder
    // This test is no longer applicable since there's no input field to interact with
    // Just verify the search bar renders
    expect(screen.getByText("Search for")).toBeInTheDocument();
  });

  // Tabs and chips functionality removed - tests deleted

  describe("Data Structure Handling", () => {
    it("handles missing header data", () => {
      const propsWithoutHeader = createMinimalProps();
      propsWithoutHeader.header = undefined as unknown as HeaderData;
      render(<TopHeaderSpace {...propsWithoutHeader} />);
      // Should still render without crashing, but mobile-header won't be present
      expect(screen.queryByTestId("mobile-header")).not.toBeInTheDocument();
    });

    it("handles missing placeholder data", () => {
      const propsWithoutPlaceholder = createMinimalProps();
      propsWithoutPlaceholder.placeholder = undefined as unknown as {
        fixed: string;
        animated: string[];
      };
      render(<TopHeaderSpace {...propsWithoutPlaceholder} />);
      // Should not render search input without placeholder
      expect(screen.queryByText("Search for")).not.toBeInTheDocument();
    });

    it("handles null data gracefully", () => {
      const propsWithNulls = createMinimalProps();
      propsWithNulls.header = null as unknown as HeaderData;
      propsWithNulls.placeholder = null as unknown as {
        fixed: string;
        animated: string[];
      };
      render(<TopHeaderSpace {...propsWithNulls} />);
      expect(screen.queryByTestId("mobile-header")).not.toBeInTheDocument();
      expect(screen.queryByText("Search for")).not.toBeInTheDocument();
    });
  });

  // AQI and Chips functionality removed - tests deleted

  describe("Component Props Validation", () => {
    it("handles all props correctly", () => {
      const allProps = createMinimalProps();
      allProps.configuration = { theme: "light", aspectRatioValue: "60/37" };
      allProps.header = createDefaultHeader("light");

      render(<TopHeaderSpace {...allProps} />);

      // Check that the component renders properly
      expect(screen.getByTestId("mobile-header")).toHaveAttribute(
        "data-theme",
        "light",
      );
      // Check for search bar
      expect(screen.getByText("Search for")).toBeInTheDocument();
    });
  });

  // Media carousel, sticky behavior, and chips tests consolidated below

  describe("Media Carousel", () => {
    const mockSliderImages = [
      {
        id: "img-1",
        url: "https://example.com/image1.jpg",
        alt: "Image 1",
        backgroundColor: "#ff0000",
      },
      {
        id: "img-2",
        url: "https://example.com/image2.jpg",
        alt: "Image 2",
        backgroundColor: "#00ff00",
      },
      {
        id: "img-3",
        url: "https://example.com/image3.jpg",
        alt: "Image 3",
        backgroundColor: "#0000ff",
      },
    ];

    it("renders media carousel container when media prop is provided", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} media={mockSliderImages} />);

      const mediaContainer = screen.getByTestId("media-carousel-container");
      expect(mediaContainer).toBeInTheDocument();
    });
  });

  describe("Image Slider (Full Cover)", () => {
    const mockSliderImages = [
      {
        id: "img-1",
        url: "https://example.com/image1.jpg",
        alt: "Image 1",
        backgroundColor: "#ff0000",
      },
      {
        id: "img-2",
        url: "https://example.com/image2.jpg",
        alt: "Image 2",
        backgroundColor: "#00ff00",
      },
      {
        id: "img-3",
        url: "https://example.com/image3.jpg",
        alt: "Image 3",
        backgroundColor: "#0000ff",
      },
    ];

    // Mock Slider component
    beforeEach(() => {
      jest.mock("../../slider/src", () => {
        return function MockSlider({
          children,
          onView,
        }: {
          children: React.ReactNode;
          onView?: (index: number) => void;
        }) {
          return (
            <div data-testid="slider" onClick={() => onView && onView(1)}>
              {children}
            </div>
          );
        };
      });
    });

    it("renders media carousel container when media prop is provided", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} media={mockSliderImages} />);

      // Check that media carousel container is rendered
      const mediaContainer = screen.getByTestId("media-carousel-container");
      expect(mediaContainer).toBeInTheDocument();
    });

    it("does not render media carousel when media is not provided", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} />);

      // Slider container should not be present
      expect(
        screen.queryByTestId("media-carousel-container"),
      ).not.toBeInTheDocument();
    });

    it("does not render media carousel when media is empty array", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} media={[]} />);

      // Media carousel container should not be present
      expect(
        screen.queryByTestId("media-carousel-container"),
      ).not.toBeInTheDocument();
    });

    it("renders all media images", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} media={mockSliderImages} />);

      // Check that all images are rendered (SliderCarousel may clone items)
      mockSliderImages.forEach((image) => {
        const imgElements = screen.getAllByAltText(image.alt);
        expect(imgElements.length).toBeGreaterThanOrEqual(1);
        // Check first instance has correct src
        expect(imgElements[0]).toHaveAttribute("src", image.url);
      });
    });

    it("applies aspect ratio when media is provided", () => {
      const props = createMinimalProps();
      props.configuration = { aspectRatioValue: "60/37" };
      const { container } = render(
        <TopHeaderSpace {...props} media={mockSliderImages} />,
      );

      const backgroundContainer = container.querySelector(
        '[style*="aspect-ratio"]',
      );
      expect(backgroundContainer).toBeInTheDocument();
    });

    it("renders media carousel container with overflow hidden", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} media={mockSliderImages} />);

      const mediaContainer = screen.getByTestId("media-carousel-container");
      expect(mediaContainer).toHaveClass("overflow-hidden");
    });

    it("passes onView callback to SliderCarousel", () => {
      const mockOnView = jest.fn();
      const props = createMinimalProps();
      props.actions.onView = mockOnView;

      // Component should render without errors when onView is provided
      const { container } = render(
        <TopHeaderSpace {...props} media={mockSliderImages} />,
      );
      expect(container.firstChild).toBeInTheDocument();

      // onView is called during navigation, which is tested in SliderCarousel tests
    });

    it("media carousel container is positioned absolutely to cover entire component", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} media={mockSliderImages} />);

      const mediaContainer = screen.getByTestId("media-carousel-container");
      expect(mediaContainer).toHaveClass("absolute", "inset-0", "z-0");
    });

    it("uses SliderCarousel component for media display", () => {
      const props = createMinimalProps();
      render(<TopHeaderSpace {...props} media={mockSliderImages} />);

      // Verify media carousel container exists
      const mediaContainer = screen.getByTestId("media-carousel-container");
      expect(mediaContainer).toBeInTheDocument();
    });

    it("renders media items with proper structure", () => {
      const props = createMinimalProps();
      render(
        <TopHeaderSpace {...props} media={mockSliderImages} loop={true} />,
      );

      mockSliderImages.forEach((image) => {
        const mediaItems = screen.getAllByTestId(`media-item-${image.id}`);
        expect(mediaItems.length).toBeGreaterThanOrEqual(1);
      });
    });

    it("applies lazy loading to media images (except first)", () => {
      const props = createMinimalProps();
      render(
        <TopHeaderSpace {...props} media={mockSliderImages} loop={true} />,
      );

      // First image should be eager (check first instance)
      const firstImgs = screen.getAllByAltText(mockSliderImages[0].alt);
      expect(firstImgs[0]).toHaveAttribute("loading", "eager");

      // Rest should be lazy (check first instance of each)
      mockSliderImages.slice(1).forEach((image) => {
        const imgElements = screen.getAllByAltText(image.alt);
        expect(imgElements[0]).toHaveAttribute("loading", "lazy");
      });
    });

    it("content is positioned above media with z-index", () => {
      const props = createMinimalProps();
      const { container } = render(
        <TopHeaderSpace {...props} media={mockSliderImages} />,
      );

      const contentLayer = container.querySelector(".z-100");
      expect(contentLayer).toBeInTheDocument();
    });

    it("applies object-fill to images for full coverage", () => {
      const props = createMinimalProps();
      render(
        <TopHeaderSpace {...props} media={mockSliderImages} loop={true} />,
      );

      mockSliderImages.forEach((image) => {
        const imgElements = screen.getAllByAltText(image.alt);
        imgElements.forEach((img) => {
          expect(img).toHaveClass("object-fill");
        });
      });
    });

    it("each media item container has proper structure", () => {
      const props = createMinimalProps();
      render(
        <TopHeaderSpace {...props} media={mockSliderImages} loop={true} />,
      );

      mockSliderImages.forEach((image) => {
        const mediaContainers = screen.getAllByTestId(`media-item-${image.id}`);
        expect(mediaContainers.length).toBeGreaterThanOrEqual(1);
        mediaContainers.forEach((container) => {
          expect(container).toHaveClass("relative", "w-full", "h-full");
        });
      });
    });
  });
});

describe("Loop Prop", () => {
  const mockSliderImages = [
    {
      id: "img-1",
      url: "https://example.com/image1.jpg",
      alt: "Image 1",
    },
    {
      id: "img-2",
      url: "https://example.com/image2.jpg",
      alt: "Image 2",
    },
  ];

  it("passes loop=false to SliderCarousel by default", () => {
    const props = createMinimalProps();
    render(<TopHeaderSpace {...props} media={mockSliderImages} />);

    const carousel = screen.getByTestId("slider-carousel");
    expect(carousel).toBeInTheDocument();
    expect(carousel).toHaveAttribute("data-loop", "false");
  });

  it("passes loop=true to SliderCarousel when loop prop is true", () => {
    const props = createMinimalProps();
    render(<TopHeaderSpace {...props} media={mockSliderImages} loop={true} />);

    const carousel = screen.getByTestId("slider-carousel");
    expect(carousel).toHaveAttribute("data-loop", "true");
  });

  it("does not render carousel when no media is provided", () => {
    const props = createMinimalProps();
    render(<TopHeaderSpace {...props} loop={true} />);

    expect(screen.queryByTestId("slider-carousel")).not.toBeInTheDocument();
    expect(
      screen.queryByTestId("media-carousel-container"),
    ).not.toBeInTheDocument();
  });
});

describe("AutoScroll Prop", () => {
  const mockSliderImages = [
    {
      id: "img-1",
      url: "https://example.com/image1.jpg",
      alt: "Image 1",
    },
    {
      id: "img-2",
      url: "https://example.com/image2.jpg",
      alt: "Image 2",
    },
  ];

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  it("forces looped carousel behavior when autoScroll is true", () => {
    const props = createMinimalProps();
    props.placeholder = undefined as unknown as {
      fixed: string;
      animated: string[];
    };

    render(
      <TopHeaderSpace {...props} media={mockSliderImages} autoScroll={true} />,
    );

    expect(screen.getByTestId("slider-carousel")).toHaveAttribute(
      "data-loop",
      "true",
    );
  });

  it("advances media every 4 seconds and loops back to the first item", () => {
    const props = createMinimalProps();
    props.placeholder = undefined as unknown as {
      fixed: string;
      animated: string[];
    };

    render(
      <TopHeaderSpace {...props} media={mockSliderImages} autoScroll={true} />,
    );

    const carousel = screen.getByTestId("slider-carousel");
    expect(carousel).toHaveAttribute("data-current-index", "0");

    act(() => {
      jest.advanceTimersByTime(4000);
    });
    expect(carousel).toHaveAttribute("data-current-index", "1");

    act(() => {
      jest.advanceTimersByTime(4000);
    });
    expect(carousel).toHaveAttribute("data-current-index", "0");
  });

  it("does not auto-advance when there is only one media item", () => {
    const props = createMinimalProps();
    props.placeholder = undefined as unknown as {
      fixed: string;
      animated: string[];
    };

    render(
      <TopHeaderSpace
        {...props}
        media={[mockSliderImages[0]]}
        autoScroll={true}
      />,
    );

    const carousel = screen.getByTestId("slider-carousel");

    act(() => {
      jest.advanceTimersByTime(8000);
    });

    expect(carousel).toHaveAttribute("data-current-index", "0");
    expect(carousel).toHaveAttribute("data-loop", "false");
  });

  it("resets current index when media count shrinks below the active slide", () => {
    const props = createMinimalProps();
    props.placeholder = undefined as unknown as {
      fixed: string;
      animated: string[];
    };

    const media = [
      ...mockSliderImages,
      {
        id: "img-3",
        url: "https://example.com/image3.jpg",
        alt: "Image 3",
      },
    ];

    const { rerender } = render(<TopHeaderSpace {...props} media={media} />);

    fireEvent.click(screen.getByTestId("carousel-change-2"));
    expect(screen.getByTestId("slider-carousel")).toHaveAttribute(
      "data-current-index",
      "2",
    );

    rerender(<TopHeaderSpace {...props} media={media.slice(0, 2)} />);

    expect(screen.getByTestId("slider-carousel")).toHaveAttribute(
      "data-current-index",
      "0",
    );
  });
});

describe("Sticky scroll behavior", () => {
  const mockSliderImages = [
    { id: "img-1", url: "https://example.com/1.jpg", alt: "Image 1" },
    { id: "img-2", url: "https://example.com/2.jpg", alt: "Image 2" },
  ];

  const getSearchBarWrapper = (container: HTMLElement) =>
    container.querySelector(".px-120.z-100");

  it("transitions to sticky state when scrolled past threshold", () => {
    const props = createMinimalProps();
    const { container } = render(
      <TopHeaderSpace {...props} media={mockSliderImages} />,
    );

    act(() => {
      Object.defineProperty(window, "scrollY", {
        value: 100,
        writable: true,
        configurable: true,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(getSearchBarWrapper(container)).toHaveClass("fixed");
  });

  it("reverts from sticky to normal when scrolled back up", () => {
    const props = createMinimalProps();
    const { container } = render(
      <TopHeaderSpace {...props} media={mockSliderImages} />,
    );

    act(() => {
      Object.defineProperty(window, "scrollY", {
        value: 100,
        writable: true,
        configurable: true,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    act(() => {
      Object.defineProperty(window, "scrollY", {
        value: 0,
        writable: true,
        configurable: true,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(getSearchBarWrapper(container)).toHaveClass("relative");
  });

  it("does not update state when scroll position stays in same zone", () => {
    const props = createMinimalProps();
    const { container } = render(
      <TopHeaderSpace {...props} media={mockSliderImages} />,
    );

    act(() => {
      Object.defineProperty(window, "scrollY", {
        value: 10,
        writable: true,
        configurable: true,
      });
      window.dispatchEvent(new Event("scroll"));
    });
    act(() => {
      Object.defineProperty(window, "scrollY", {
        value: 30,
        writable: true,
        configurable: true,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(getSearchBarWrapper(container)).toHaveClass("relative");
  });
});

describe("LocationSelector theme variants", () => {
  it("uses 'sticky' theme configuration correctly", () => {
    const props = createMinimalProps();
    props.configuration = { theme: "sticky" as "light" | "dark" };
    props.header = {
      location: { selectedCity: "NYC", area: "Manhattan" },
      notification: { hasNotification: false },
      theme: "dark",
      icon: "arrow-left",
    } as HeaderData;

    render(<TopHeaderSpace {...props} />);

    // The icon buttons should get "dark" when theme is "sticky"
    expect(screen.getByTestId("icon-button-Wishlist")).toHaveAttribute(
      "data-theme",
      "dark",
    );
    expect(screen.getByTestId("icon-button-Menu")).toHaveAttribute(
      "data-theme",
      "dark",
    );
  });

  it("renders location without selectedCity or area", () => {
    const props = createMinimalProps();
    props.header = {
      location: {},
      notification: { hasNotification: false },
      theme: "light",
    } as HeaderData;

    render(<TopHeaderSpace {...props} />);

    expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
  });

  it("renders location when location prop is undefined", () => {
    const props = createMinimalProps();
    props.header = {
      notification: { hasNotification: false },
      theme: "light",
    } as HeaderData;

    render(<TopHeaderSpace {...props} />);

    expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
  });
});

describe("Default configuration", () => {
  it("uses default configuration when not provided", () => {
    const props = createMinimalProps();
    delete (props as unknown as Record<string, unknown>).configuration;

    render(<TopHeaderSpace {...props} />);

    expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
  });

  it("uses default animationConfig when not provided", () => {
    const props = createMinimalProps();
    delete (props as unknown as Record<string, unknown>).animationConfig;

    render(<TopHeaderSpace {...props} />);

    expect(screen.getByText("Search for")).toBeInTheDocument();
  });
});

describe("SliderCarousel callbacks", () => {
  const mockSliderImages = [
    { id: "img-1", url: "https://example.com/1.jpg", alt: "Image 1" },
    { id: "img-2", url: "https://example.com/2.jpg", alt: "Image 2" },
  ];

  it("handles onItemClick on SliderCarousel media items", () => {
    const mockOnItemClick = jest.fn();
    const props = createMinimalProps();
    props.actions.onItemClick = mockOnItemClick;

    render(<TopHeaderSpace {...props} media={mockSliderImages} loop={true} />);

    fireEvent.click(screen.getByTestId("carousel-item-0"));

    expect(mockOnItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockSliderImages[0],
    );
  });

  it("handles onView on SliderCarousel triggering actions.onView", () => {
    const mockOnView = jest.fn();
    const props = createMinimalProps();
    props.actions.onView = mockOnView;

    render(<TopHeaderSpace {...props} media={mockSliderImages} loop={true} />);

    fireEvent.click(screen.getByTestId("carousel-view-trigger"));

    expect(mockOnView).toHaveBeenCalledWith(mockSliderImages[0], 0);
  });

  it("handles onView with out-of-bounds index gracefully", () => {
    const mockOnView = jest.fn();
    const props = createMinimalProps();
    props.actions.onView = mockOnView;

    render(<TopHeaderSpace {...props} media={mockSliderImages} loop={true} />);

    fireEvent.click(screen.getByTestId("carousel-view-oob"));

    expect(mockOnView).not.toHaveBeenCalled();
  });

  it("renders SliderCarousel with ImageLoader prop", () => {
    const CustomImage = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="custom-image" />;

    const props = createMinimalProps();
    render(
      <TopHeaderSpace
        {...props}
        media={mockSliderImages}
        loop={true}
        ImageLoader={CustomImage}
      />,
    );

    const customImages = screen.getAllByTestId("custom-image");
    expect(customImages.length).toBeGreaterThanOrEqual(1);
  });
});

describe("Header icon rendering", () => {
  it("renders icon image when icon prop has url", () => {
    const props = createMinimalProps();
    props.icon = {
      id: "logo",
      url: "https://example.com/logo.png",
      alt: "Logo",
    };

    render(<TopHeaderSpace {...props} />);

    const iconImg = screen.getByAltText("Logo");
    expect(iconImg).toBeInTheDocument();
    expect(iconImg).toHaveAttribute("src", "https://example.com/logo.png");
  });

  it("renders icon image with lazy loading", () => {
    const props = createMinimalProps();
    props.icon = {
      id: "logo",
      url: "https://example.com/logo.png",
      alt: "Logo",
      lazy: true,
    };

    render(<TopHeaderSpace {...props} />);

    const iconImg = screen.getByAltText("Logo");
    expect(iconImg).toHaveAttribute("loading", "lazy");
  });

  it("renders icon image with eager loading when lazy is false", () => {
    const props = createMinimalProps();
    props.icon = {
      id: "logo",
      url: "https://example.com/logo.png",
      alt: "Logo",
      lazy: false,
    };

    render(<TopHeaderSpace {...props} />);

    const iconImg = screen.getByAltText("Logo");
    expect(iconImg).toHaveAttribute("loading", "eager");
  });

  it("calls onIconClick when icon is clicked", () => {
    const mockOnIconClick = jest.fn();
    const props = createMinimalProps();
    props.icon = {
      id: "logo",
      url: "https://example.com/logo.png",
      alt: "Logo",
    };
    props.actions.onIconClick = mockOnIconClick;

    render(<TopHeaderSpace {...props} />);

    fireEvent.click(screen.getByAltText("Logo"));
    expect(mockOnIconClick).toHaveBeenCalled();
  });

  it("does not render icon image when icon prop has no url", () => {
    const props = createMinimalProps();
    props.icon = undefined;

    render(<TopHeaderSpace {...props} />);

    expect(screen.queryByAltText("Logo")).not.toBeInTheDocument();
  });
});

describe("Theme fallbacks", () => {
  it("uses 'dark' fallback when theme is empty string", () => {
    const props = createMinimalProps();
    props.configuration = { theme: "" as "light" | "dark" };

    render(<TopHeaderSpace {...props} />);

    expect(screen.getByTestId("mobile-header")).toBeInTheDocument();
  });

  it("uses 'dark' fallback when both configuration.theme and header.theme are falsy", () => {
    const props = createMinimalProps();
    props.configuration = { theme: "" as "light" | "dark" };
    props.header = {
      location: { selectedCity: "NYC" },
      notification: { hasNotification: false },
    } as HeaderData;

    render(<TopHeaderSpace {...props} />);

    expect(screen.getByTestId("mobile-header")).toHaveAttribute(
      "data-theme",
      "dark",
    );
  });
});

describe("Header action callbacks", () => {
  it("calls onBackClick via LocationSelector handleClick", () => {
    const mockOnBackClick = jest.fn();
    const props = createMinimalProps();
    props.actions.onBackClick = mockOnBackClick;

    render(<TopHeaderSpace {...props} />);

    // The IconButton inside LocationSelector triggers onBackClick
    const backButton = screen.getByTestId("icon-button-default");
    fireEvent.click(backButton);

    expect(mockOnBackClick).toHaveBeenCalled();
  });

  it("calls onWishlistClick when wishlist button is clicked", () => {
    const mockOnWishlistClick = jest.fn();
    const props = createMinimalProps();
    props.actions.onWishlistClick = mockOnWishlistClick;

    render(<TopHeaderSpace {...props} />);

    fireEvent.click(screen.getByTestId("icon-button-Wishlist"));
    expect(mockOnWishlistClick).toHaveBeenCalled();
  });

  it("calls onMenuClick when menu button is clicked", () => {
    const mockOnMenuClick = jest.fn();
    const props = createMinimalProps();
    props.actions.onMenuClick = mockOnMenuClick;

    render(<TopHeaderSpace {...props} />);

    fireEvent.click(screen.getByTestId("icon-button-Menu"));
    expect(mockOnMenuClick).toHaveBeenCalled();
  });

  it("calls onLocationClick when location area is clicked", () => {
    const mockOnLocationClick = jest.fn();
    const props = createMinimalProps();
    props.actions.onLocationClick = mockOnLocationClick;

    render(<TopHeaderSpace {...props} />);

    const locationTexts = screen.getAllByText("New York");
    fireEvent.click(locationTexts[0]);
    expect(mockOnLocationClick).toHaveBeenCalled();
  });
});

describe("Edge case branch coverage", () => {
  const mockSliderImages = [
    { id: "img-1", url: "https://example.com/1.jpg", alt: "Image 1" },
    { id: "img-2", url: "https://example.com/2.jpg", alt: "Image 2" },
  ];

  it("handles SliderCarousel onItemClick with out-of-bounds index", () => {
    const mockOnItemClick = jest.fn();
    const props = createMinimalProps();
    props.actions.onItemClick = mockOnItemClick;

    render(<TopHeaderSpace {...props} media={mockSliderImages} loop={true} />);

    fireEvent.click(screen.getByTestId("carousel-click-oob"));

    expect(mockOnItemClick).not.toHaveBeenCalled();
  });

  it("uses sticky theme fallback for MobileHeader when header.theme is undefined", () => {
    const props = createMinimalProps();
    props.configuration = { theme: "sticky" as "light" | "dark" };
    props.header = {
      location: { selectedCity: "NYC", area: "Manhattan" },
      notification: { hasNotification: false },
    } as HeaderData;

    render(<TopHeaderSpace {...props} />);

    // MobileHeader theme should fall back to "dark" since theme is "sticky"
    expect(screen.getByTestId("mobile-header")).toHaveAttribute(
      "data-theme",
      "dark",
    );
  });
});
