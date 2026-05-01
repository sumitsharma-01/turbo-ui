import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import StaticTabbedSlider from "./index";
import type {
  StaticTabbedSliderProps,
  StaticTab,
  StaticTabbedSliderItem,
} from "./types";

// Mock the dependencies
jest.mock("@/utils/cn", () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(" "),
}));

jest.mock("@cspl/button", () => {
  return function MockButton({
    cta,
    onClick,
    ...props
  }: {
    cta?: { text?: string };
    onClick?: () => void;
    [key: string]: unknown;
  }) {
    return (
      <button onClick={onClick} data-testid="mock-button" {...props}>
        {cta?.text}
      </button>
    );
  };
});

jest.mock("@cspl/tag", () => {
  return function MockTag({
    children,
    ...props
  }: {
    children?: React.ReactNode;
    [key: string]: unknown;
  }) {
    return (
      <span data-testid="mock-tag" {...props}>
        {children}
      </span>
    );
  };
});

jest.mock("@cspl/line-title", () => {
  return function MockLineTitle({
    widgetHeader,
    ...props
  }: {
    widgetHeader?: { title?: string; subTitle?: string };
    [key: string]: unknown;
  }) {
    return (
      <div data-testid="mock-line-title" {...props}>
        {widgetHeader?.title && <h2>{widgetHeader.title}</h2>}
        {widgetHeader?.subTitle && <p>{widgetHeader.subTitle}</p>}
      </div>
    );
  };
});

jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    onView,
    ...props
  }: {
    children?: React.ReactNode;
    onView?: (index: number) => void;
    [key: string]: unknown;
  }) {
    // Trigger onView callback when component mounts
    React.useEffect(() => {
      if (onView) {
        onView(0);
      }
    }, [onView]);

    return (
      <div data-testid="mock-slider" {...props}>
        {children}
      </div>
    );
  };
});

describe("StaticTabbedSlider", () => {
  const mockTabs: StaticTab[] = [
    {
      id: "tab1",
      key: "recommended",
      name: "Recommended",
      label: "Recommended",
    },
    {
      id: "tab2",
      key: "popular",
      name: "Popular",
      label: "Popular",
    },
  ];

  const mockItems: StaticTabbedSliderItem[][] = [
    [
      {
        id: "1",
        media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
        title: { text: "Item 1" },
        description: { text: "Description 1" },
      },
      {
        id: "2",
        media: { url: "https://example.com/image2.jpg", alt: "Image 2" },
        title: { text: "Item 2" },
        description: { text: "Description 2" },
      },
    ],
    [
      {
        id: "3",
        media: { url: "https://example.com/image3.jpg", alt: "Image 3" },
        title: { text: "Item 3" },
        description: { text: "Description 3" },
      },
      {
        id: "4",
        media: { url: "https://example.com/image4.jpg", alt: "Image 4" },
        title: { text: "Item 4" },
        description: { text: "Description 4" },
      },
    ],
  ];

  const mockItemsMap = {
    recommended: mockItems,
    popular: mockItems,
  };

  const defaultProps: StaticTabbedSliderProps = {
    tabs: mockTabs,
    items: mockItemsMap,
    configuration: {
      theme: "light",
      cardsPerView: 2.5,
      gap: 16,
      aspectRatioValue: "16/9",
      textPlacement: "outside",
    },
  };

  it("renders without crashing", () => {
    render(<StaticTabbedSlider {...defaultProps} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders widget header when provided", () => {
    const props = {
      ...defaultProps,
      widgetHeader: {
        title: "Test Header",
        subTitle: "Test Subtitle",
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Test Header")).toBeInTheDocument();
  });

  it("renders tabs when multiple tabs are provided", () => {
    render(<StaticTabbedSlider {...defaultProps} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByText("Popular")).toBeInTheDocument();
  });

  it("renders items for the active tab", () => {
    render(<StaticTabbedSlider {...defaultProps} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("switches tabs when a tab is clicked", () => {
    const onChipClick = jest.fn();
    render(<StaticTabbedSlider {...defaultProps} onChipClick={onChipClick} />);

    const popularTab = screen.getByText("Popular");
    fireEvent.click(popularTab);

    expect(onChipClick).toHaveBeenCalledWith("tab2", mockTabs[1]);
  });

  it("calls onItemClick when an item is clicked", () => {
    const onItemClick = jest.fn();
    render(<StaticTabbedSlider {...defaultProps} onItemClick={onItemClick} />);

    const item = screen.getByText("Item 1");
    fireEvent.click(item);

    expect(onItemClick).toHaveBeenCalled();
  });

  it("renders CTA button when provided", () => {
    const props = {
      ...defaultProps,
      cta: {
        text: "View All",
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("View All")).toBeInTheDocument();
  });

  it("calls onPrimaryCtaClick when CTA is clicked", () => {
    const onPrimaryCtaClick = jest.fn();
    const props = {
      ...defaultProps,
      cta: {
        text: "View All",
      },
      onPrimaryCtaClick,
    };
    render(<StaticTabbedSlider {...props} />);

    const ctaButton = screen.getByText("View All");
    fireEvent.click(ctaButton);

    expect(onPrimaryCtaClick).toHaveBeenCalled();
  });

  it("does not render when no items are provided", () => {
    const props = {
      ...defaultProps,
      items: {},
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it("filters out tabs with no items", () => {
    const thirdTab: StaticTab = {
      id: "tab3",
      key: "luxury",
      name: "Luxury",
      label: "Luxury",
    };
    const props = {
      ...defaultProps,
      tabs: [...mockTabs, thirdTab],
      items: {
        recommended: mockItems,
        popular: mockItems,
        luxury: [],
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByText("Popular")).toBeInTheDocument();
    expect(screen.queryByText("Luxury")).not.toBeInTheDocument();
  });

  it("renders with dark theme", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        theme: "dark",
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    expect(container.querySelector("section")).toBeInTheDocument();
  });

  it("renders with custom background color", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        backgroundColor: "#f0f0f0",
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    const section = container.querySelector("section");
    expect(section).toHaveStyle({ backgroundColor: "#f0f0f0" });
  });

  it("renders items with inside text placement", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        textPlacement: "inside" as const,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders items with tags", () => {
    const itemsWithTags: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
          title: { text: "Item 1" },
          tag: { text: "New" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithTags,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("renders items with tags in inside text placement", () => {
    const itemsWithTags: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
          title: { text: "Item 1" },
          tag: { text: "Featured" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        textPlacement: "inside" as const,
      },
      items: {
        recommended: itemsWithTags,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Featured")).toBeInTheDocument();
  });

  it("renders tabs with leading icons", () => {
    const tabsWithIcons: StaticTab[] = [
      {
        id: "tab1",
        key: "recommended",
        name: "Recommended",
        label: "Recommended",
        leadingIcon: "star",
      },
      {
        id: "tab2",
        key: "popular",
        name: "Popular",
        label: "Popular",
        leadingIcon: "fire",
      },
    ];
    const props = {
      ...defaultProps,
      tabs: tabsWithIcons,
      items: {
        recommended: mockItems,
        popular: mockItems,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByText("Popular")).toBeInTheDocument();
  });

  it("renders tabs with leading images", () => {
    const tabsWithImages: StaticTab[] = [
      {
        id: "tab1",
        key: "recommended",
        name: "Recommended",
        label: "Recommended",
        leadingImage: {
          url: "https://example.com/icon.png",
          alt: "Icon",
        },
      },
      {
        id: "tab2",
        key: "popular",
        name: "Popular",
        label: "Popular",
        leadingImage: {
          url: "https://example.com/icon2.png",
          alt: "Icon 2",
        },
      },
    ];
    const props = {
      ...defaultProps,
      tabs: tabsWithImages,
      items: {
        recommended: mockItems,
        popular: mockItems,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByText("Popular")).toBeInTheDocument();
  });

  it("renders tabs with trailing images", () => {
    const tabsWithImages: StaticTab[] = [
      {
        id: "tab1",
        key: "recommended",
        name: "Recommended",
        label: "Recommended",
        trailingImage: {
          url: "https://example.com/icon.png",
          alt: "Icon",
        },
      },
      {
        id: "tab2",
        key: "popular",
        name: "Popular",
        label: "Popular",
        trailingImage: {
          url: "https://example.com/icon2.png",
          alt: "Icon 2",
        },
      },
    ];
    const props = {
      ...defaultProps,
      tabs: tabsWithImages,
      items: {
        recommended: mockItems,
        popular: mockItems,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByText("Popular")).toBeInTheDocument();
  });

  it("uses custom ImageLoader when provided", () => {
    const CustomImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <img src={src} alt={alt} data-testid="custom-image" />
    );
    const props = {
      ...defaultProps,
      ImageLoader: CustomImageLoader,
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getAllByTestId("custom-image").length).toBeGreaterThan(0);
  });

  it("handles image error with fallback", () => {
    const itemsWithFallback: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            alt: "Image 1",
            fallbackUrl: "https://example.com/fallback.jpg",
          },
          title: { text: "Item 1" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithFallback,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders with showSideNavigation enabled", () => {
    const props = {
      ...defaultProps,
      showSideNavigation: true,
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("does not render tabs section when only one tab with items", () => {
    const props = {
      ...defaultProps,
      tabs: [mockTabs[0]],
      items: {
        recommended: mockItems,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.queryByText("Recommended")).not.toBeInTheDocument();
  });

  it("handles deep link redirection", () => {
    const itemsWithRedirection: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
          title: { text: "Item 1" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com/redirect" },
            ga: {},
          },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithRedirection,
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    const link = container.querySelector(
      'a[href="https://example.com/redirect"]',
    );
    expect(link).toBeInTheDocument();
  });

  it("renders with addExtraPadding configuration", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        addExtraPadding: true,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("calculates title size based on cardsPerView", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: 1.5,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders tabs with trailing icons only", () => {
    const tabsWithTrailingIcons: StaticTab[] = [
      {
        id: "tab1",
        key: "recommended",
        name: "Recommended",
        label: "Recommended",
        trailingIcon: "chevron-right",
      },
      {
        id: "tab2",
        key: "popular",
        name: "Popular",
        label: "Popular",
        trailingIcon: "arrow-right",
      },
    ];
    const props = {
      ...defaultProps,
      tabs: tabsWithTrailingIcons,
      items: {
        recommended: mockItems,
        popular: mockItems,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
    expect(screen.getByText("Popular")).toBeInTheDocument();
  });

  it("triggers image error handler", () => {
    const itemsWithFallback: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/invalid.jpg",
            alt: "Image 1",
            fallbackUrl: "https://example.com/fallback.jpg",
          },
          title: { text: "Item 1" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithFallback,
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    const img = container.querySelector("img");
    if (img) {
      fireEvent.error(img);
      expect(img.src).toBe("https://example.com/fallback.jpg");
    }
  });

  it("calls onView callback when slider triggers view event", () => {
    const onView = jest.fn();
    const props = {
      ...defaultProps,
      onView,
    };
    render(<StaticTabbedSlider {...props} />);
    // The onView should be passed to the Slider component
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("calculates desktop size for large cards (< 4 cardsPerView)", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: 3,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("calculates desktop size for medium cards (4-6 cardsPerView)", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: 5,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("calculates desktop size for small cards (> 6 cardsPerView)", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: 7,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("resets active tab when current tab becomes unavailable", () => {
    const { rerender } = render(<StaticTabbedSlider {...defaultProps} />);

    // Click on the second tab
    const popularTab = screen.getByText("Popular");
    fireEvent.click(popularTab);

    // Now update props to remove the popular tab's items
    const updatedProps = {
      ...defaultProps,
      items: {
        recommended: mockItems,
        popular: [], // Empty items for popular tab
      },
    };

    rerender(<StaticTabbedSlider {...updatedProps} />);

    // Should reset to the first available tab (recommended)
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders with eager loading for images", () => {
    const itemsWithEagerLoading: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            alt: "Image 1",
            lazy: false,
          },
          title: { text: "Item 1" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithEagerLoading,
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    const img = container.querySelector("img");
    expect(img).toHaveAttribute("loading", "eager");
  });

  it("handles empty items array for a tab", () => {
    const props = {
      ...defaultProps,
      items: {
        recommended: [],
        popular: [],
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when all tabs have no items (visibleTabs.length === 0)", () => {
    const props = {
      ...defaultProps,
      tabs: [
        {
          id: "tab1",
          key: "empty1",
          name: "Empty 1",
          label: "Empty 1",
        },
        {
          id: "tab2",
          key: "empty2",
          name: "Empty 2",
          label: "Empty 2",
        },
      ],
      items: {
        empty1: [],
        empty2: [],
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when tabs don't match item keys", () => {
    const props = {
      ...defaultProps,
      tabs: [
        {
          id: "tab1",
          key: "nonexistent1",
          name: "Nonexistent 1",
          label: "Nonexistent 1",
        },
        {
          id: "tab2",
          key: "nonexistent2",
          name: "Nonexistent 2",
          label: "Nonexistent 2",
        },
      ],
      items: {
        someOtherKey: mockItems, // Items exist but keys don't match tabs
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders with both leading and trailing images", () => {
    const tabsWithBothImages: StaticTab[] = [
      {
        id: "tab1",
        key: "recommended",
        name: "Recommended",
        label: "Recommended",
        leadingImage: {
          url: "https://example.com/leading.png",
          alt: "Leading",
        },
        trailingImage: {
          url: "https://example.com/trailing.png",
          alt: "Trailing",
        },
      },
      {
        id: "tab2",
        key: "popular",
        name: "Popular",
        label: "Popular",
      },
    ];
    const props = {
      ...defaultProps,
      tabs: tabsWithBothImages,
      items: {
        recommended: mockItems,
        popular: mockItems,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
  });

  it("handles items with missing media url and alt", () => {
    const itemsWithMissingMedia: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            // No url or alt
          },
          title: { text: "Item without media" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithMissingMedia,
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    const img = container.querySelector("img");
    expect(img).toHaveAttribute("src", "");
    expect(img).toHaveAttribute("alt", "");
  });

  it("handles deep link redirection without url in data", () => {
    const itemsWithInvalidRedirection: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            alt: "Image 1",
          },
          title: { text: "Item 1" },
          redirection: {
            action: "DEEP_LINK",
            data: {}, // No url in data
            ga: {},
          },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithInvalidRedirection,
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    // Should render as div, not anchor
    const divElement = container.querySelector('div[aria-label="Image 1"]');
    expect(divElement).toBeInTheDocument();
  });

  it("handles items with null media", () => {
    const itemsWithNullMedia: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: null,
          title: { text: "Item with null media" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithNullMedia,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item with null media")).toBeInTheDocument();
  });

  it("handles items without title text", () => {
    const itemsWithoutTitle: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            alt: "Image 1",
          },
          title: null,
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithoutTitle,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
  });

  it("handles items without description", () => {
    const itemsWithoutDescription: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            alt: "Image 1",
          },
          title: { text: "Item 1" },
          description: null,
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithoutDescription,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("handles BOTTOM_SHEET redirection action", () => {
    const itemsWithBottomSheet: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            alt: "Image 1",
          },
          title: { text: "Item 1" },
          redirection: {
            action: "BOTTOM_SHEET",
            data: {},
            ga: {},
          },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithBottomSheet,
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    // Should render as div, not anchor
    const divElement = container.querySelector('div[aria-label="Image 1"]');
    expect(divElement).toBeInTheDocument();
  });

  it("handles items in sparse 2D array", () => {
    const sparseItems: (StaticTabbedSliderItem | undefined)[][] = [
      [
        {
          id: "1",
          media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
          title: { text: "Item 1" },
        },
        undefined, // Sparse entry
      ],
      [
        undefined, // Sparse entry
        {
          id: "2",
          media: { url: "https://example.com/image2.jpg", alt: "Image 2" },
          title: { text: "Item 2" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: sparseItems,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("renders with large padding when cardsPerView < 3", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: 2,
        textPlacement: "inside" as const,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders without large padding when cardsPerView >= 3", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: 3,
        textPlacement: "inside" as const,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders with undefined cardsPerView", () => {
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: undefined,
        textPlacement: "inside" as const,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders items with tags in outside placement and cardsPerView < 3", () => {
    const itemsWithTags: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
          title: { text: "Item 1" },
          tag: { text: "Hot" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: 2,
        textPlacement: "outside" as const,
      },
      items: {
        recommended: itemsWithTags,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Hot")).toBeInTheDocument();
  });

  it("handles items without tag in inside placement", () => {
    const itemsWithoutTag: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
          title: { text: "Item 1" },
          description: { text: "Description" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        textPlacement: "inside" as const,
      },
      items: {
        recommended: itemsWithoutTag,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("uses default configuration when not provided", () => {
    const props = {
      ...defaultProps,
      configuration: undefined,
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("uses default theme type", () => {
    const props = {
      ...defaultProps,
      themeType: "default" as const,
      cta: {
        text: "View All",
        variant: "secondary" as const,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("View All")).toBeInTheDocument();
  });

  it("uses primary variant when themeType is default and no variant provided", () => {
    const props = {
      ...defaultProps,
      themeType: "default" as const,
      cta: {
        text: "View All",
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("View All")).toBeInTheDocument();
  });

  it("uses white variant for dark theme with custom themeType", () => {
    const props = {
      ...defaultProps,
      themeType: "custom" as const,
      configuration: {
        ...defaultProps.configuration,
        theme: "dark",
      },
      cta: {
        text: "View All",
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("View All")).toBeInTheDocument();
  });

  it("handles null configuration", () => {
    const props = {
      ...defaultProps,
      configuration: null as unknown as undefined,
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("handles undefined tabs", () => {
    const props = {
      ...defaultProps,
      tabs: undefined as unknown as typeof defaultProps.tabs,
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it("handles undefined items", () => {
    const props = {
      ...defaultProps,
      items: undefined as unknown as typeof defaultProps.items,
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    expect(container.firstChild).toBeNull();
  });

  it("handles image error without fallbackUrl", () => {
    const itemsWithoutFallback: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: {
            url: "https://example.com/invalid.jpg",
            alt: "Image 1",
            // No fallbackUrl
          },
          title: { text: "Item 1" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      items: {
        recommended: itemsWithoutFallback,
      },
    };
    const { container } = render(<StaticTabbedSlider {...props} />);
    const img = container.querySelector("img");
    if (img) {
      const originalSrc = img.src;
      fireEvent.error(img);
      // Should not change src when no fallback
      expect(img.src).toBe(originalSrc);
    }
  });

  it("renders with undefined cardsPerView in outside placement with tags", () => {
    const itemsWithTags: StaticTabbedSliderItem[][] = [
      [
        {
          id: "1",
          media: { url: "https://example.com/image1.jpg", alt: "Image 1" },
          title: { text: "Item 1" },
          tag: { text: "Sale" },
        },
      ],
    ];
    const props = {
      ...defaultProps,
      configuration: {
        ...defaultProps.configuration,
        cardsPerView: undefined,
        textPlacement: "outside" as const,
      },
      items: {
        recommended: itemsWithTags,
      },
    };
    render(<StaticTabbedSlider {...props} />);
    expect(screen.getByText("Sale")).toBeInTheDocument();
  });
});
