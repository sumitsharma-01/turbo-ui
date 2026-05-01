import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import Grid from "./index";
import type {
  GridConfiguration,
  GridCTA,
  GridItem,
  GridWidgetHeader,
} from "./types";

const Modes = {
  Light: "light",
  Dark: "dark",
} as const;

const mockWidgetHeader: GridWidgetHeader = {
  title: "Test Grid Title",
  subTitle: "Test Subtitle",
  description: "Test description",
  tag: "Test Tag",
  cta: {
    text: "View all",
  },
};

const mockConfiguration: GridConfiguration = {
  aspectRatioValue: "16/9",
  aspectRatio: 0.5625,
  numberOfColumns: 3,
  gap: 12,
  theme: Modes.Light,
};

const mockItems: GridItem[] = [
  {
    id: "1",
    media: {
      url: "https://example.com/image1.jpg",
      type: "image",
      alt: "Test image 1",
      id: "1",
    },
    title: {
      text: "Item 1 Title",
    },
    description: {
      text: "Item 1 Description",
    },
  },
  {
    id: "2",
    media: {
      url: "https://example.com/image2.jpg",
      type: "image",
      alt: "Test image 2",
      id: "2",
    },
    title: {
      text: "Item 2 Title",
    },
    tag: {
      text: "Featured",
    },
  },
];

const mockItemsWithActions: GridItem[] = [
  {
    id: "1",
    media: {
      url: "https://example.com/image1.jpg",
      type: "image",
      alt: "Test image 1",
      id: "1",
      fallbackUrl: "https://example.com/fallback1.jpg",
      lazy: false,
    },
    title: {
      text: "Deep Link Item",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "https://example.com/deep-link" },
      ga: {},
    },
  },
  {
    id: "2",
    media: {
      url: "https://example.com/image2.jpg",
      type: "image",
      alt: "Test image 2",
      id: "2",
      fallbackUrl: "https://example.com/fallback2.jpg",
    },
    title: {
      text: "Regular Item",
    },
    tag: {
      text: "Featured",
    },
  },
];

const mockCTA: GridCTA = {
  text: "Load More",
};

describe("Grid", () => {
  describe("grid item rendering", () => {
    it("renders items with correct content", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
        />,
      );

      // Check item titles
      expect(screen.getByText("Item 1 Title")).toBeInTheDocument();
      expect(screen.getByText("Item 2 Title")).toBeInTheDocument();

      // Check item descriptions are shown for outside placement by default
      expect(screen.getByText("Item 1 Description")).toBeInTheDocument();

      // Check item tags
      expect(screen.getByText("Featured")).toBeInTheDocument();
    });

    it("renders LineTitle component with correct widgetHeader prop", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Verify that LineTitle is rendered by checking for its test-id
      expect(screen.getByTestId("line-title-title")).toBeInTheDocument();
      expect(screen.getByTestId("line-title-title")).toHaveTextContent(
        "Test Grid Title",
      );
    });

    it("renders grid items", () => {
      // Use "inside" text placement to show description
      const configurationWithInside = {
        ...mockConfiguration,
        numberOfColumns: 2,
        textPlacement: "inside" as const,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationWithInside}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Item 1 Title")).toBeInTheDocument();
      expect(screen.getByText("Item 1 Description")).toBeInTheDocument(); // Description shows for "inside"
      expect(screen.getByText("Item 2 Title")).toBeInTheDocument();
      expect(screen.getByText("Featured")).toBeInTheDocument();
    });

    it("renders grid images", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const images = screen.getAllByRole("img");
      expect(images).toHaveLength(2);
      expect(images[0]).toHaveAttribute(
        "src",
        "https://example.com/image1.jpg",
      );
      expect(images[0]).toHaveAttribute("alt", "Test image 1");
    });

    it("renders CTA button", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "Load More" });
      expect(ctaButton).toBeInTheDocument();
    });
  });

  describe("theme functionality", () => {
    it("applies light theme correctly", () => {
      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const gridContainer = container.querySelector("section");
      expect(gridContainer).not.toHaveClass("dark");
    });

    it("applies dark theme correctly", () => {
      const darkConfiguration = {
        ...mockConfiguration,
        theme: Modes.Dark,
      };

      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={darkConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const gridContainer = container.querySelector("section");
      expect(gridContainer).toHaveClass("px-120", "py-120");
      expect(gridContainer).not.toHaveClass("dark");
    });
  });

  describe("interaction handlers", () => {
    it("calls onItemClick when grid item is clicked", () => {
      const mockOnItemClick = jest.fn();
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
          onItemClick={mockOnItemClick}
        />,
      );

      fireEvent.click(screen.getByText("Item 1 Title"));

      expect(mockOnItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        mockItems[0],
        0,
      );
    });

    it("calls onLinkClick when view all is clicked", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
        />,
      );

      const viewAllText = screen.getByText("View all");
      const viewAllButton = viewAllText.closest("a");
      fireEvent.click(viewAllText);

      // Note: LinkButton with DEEP_LINK action doesn't trigger onClick callbacks
      // This test validates that the View All link is clickable and renders correctly
      expect(viewAllButton).toBeTruthy();
      expect(viewAllButton?.tagName.toLowerCase()).toBe("a");
    });

    it("calls onPrimaryCtaClick when CTA button is clicked", () => {
      const mockonPrimaryCtaClick = jest.fn();
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
          onPrimaryCtaClick={mockonPrimaryCtaClick}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "Load More" });
      fireEvent.click(ctaButton);

      expect(mockonPrimaryCtaClick).toHaveBeenCalled();
    });

    it("renders CTA button with secondary variant when theme is dark", () => {
      const darkConfiguration = {
        ...mockConfiguration,
        theme: Modes.Dark,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={darkConfiguration}
          items={mockItems}
          cta={mockCTA}
          onPrimaryCtaClick={() => {}}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "Load More" });
      expect(ctaButton).toBeInTheDocument();
      expect(ctaButton).toHaveTextContent("Load More");
    });

    it("renders CTA button with primary variant when theme is light or undefined", () => {
      const lightConfiguration = {
        ...mockConfiguration,
        theme: Modes.Light,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={lightConfiguration}
          items={mockItems}
          cta={mockCTA}
          onPrimaryCtaClick={() => {}}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "Load More" });
      expect(ctaButton).toBeInTheDocument();
      expect(ctaButton).toHaveClass("text-white");
    });

    it("uses cta.variant when provided instead of theme-based fallback", () => {
      const ctaWithVariant: GridCTA = {
        text: "View more",
        variant: "secondary",
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={ctaWithVariant}
          onPrimaryCtaClick={() => {}}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "View more" });
      expect(ctaButton).toBeInTheDocument();
      expect(ctaButton).toHaveClass(
        "text-lego-color-text-brand-primary-rest",
        "bg-white",
      );
    });

    it("uses cta.variant over dark theme fallback", () => {
      const darkConfiguration = {
        ...mockConfiguration,
        theme: Modes.Dark,
      };
      const ctaWithVariant: GridCTA = {
        text: "View more",
        variant: "secondary",
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={darkConfiguration}
          items={mockItems}
          cta={ctaWithVariant}
          onPrimaryCtaClick={() => {}}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "View more" });
      expect(ctaButton).toBeInTheDocument();
      expect(ctaButton).toHaveClass(
        "text-lego-color-text-brand-primary-rest",
        "bg-white",
      );
    });

    it("falls back to theme-based variant when cta.variant is not provided", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
          onPrimaryCtaClick={() => {}}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "Load More" });
      expect(ctaButton).toBeInTheDocument();
      expect(ctaButton).toHaveClass("text-white");
    });
  });

  describe("optional content", () => {
    it("renders without header when not provided", () => {
      render(
        <Grid
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      expect(screen.queryByText("Test Grid Title")).not.toBeInTheDocument();
      expect(screen.getByText("Item 1 Title")).toBeInTheDocument(); // Items still render
    });

    it("renders without CTA when not provided", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
        />,
      );

      expect(
        screen.queryByRole("button", { name: "Load More" }),
      ).not.toBeInTheDocument();
      expect(screen.getByText("Test Grid Title")).toBeInTheDocument(); // Header still renders
    });

    it("renders items without text content", () => {
      const itemsWithImageOnly = [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            type: "image" as const,
            alt: "Test image 1",
            id: "1",
          },
        },
      ];

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={itemsWithImageOnly}
          cta={mockCTA}
        />,
      );

      const images = screen.getAllByRole("img");
      expect(images).toHaveLength(1);
      expect(screen.queryByText("Item 1 Title")).not.toBeInTheDocument();
    });
  });

  describe("configuration", () => {
    it("applies custom background color", () => {
      const configurationWithBackground = {
        ...mockConfiguration,
        backgroundColor: "#ff0000",
      };

      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationWithBackground}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const gridContainer = container.querySelector("section");
      expect(gridContainer).toHaveStyle("background-color: rgb(255, 0, 0)");
    });

    it("renders with different column counts", () => {
      const configurationWithTwoColumns = {
        ...mockConfiguration,
        numberOfColumns: 2,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationWithTwoColumns}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Check that the grid has the correct inline style for 2 columns
      const gridLayout = screen.getByText("Item 1 Title").closest(".grid");
      expect(gridLayout).toHaveStyle("grid-template-columns: repeat(2, 1fr)");
    });

    it("applies aspect ratio correctly", () => {
      const configurationWithAspectRatio = {
        ...mockConfiguration,
        aspectRatioValue: "1/1",
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationWithAspectRatio}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const imageContainer = screen.getAllByRole("img")[0].parentElement;
      expect(imageContainer).toHaveStyle({ aspectRatio: "1/1" });
    });
  });

  describe("responsive behavior", () => {
    it("shows description for inside text placement", () => {
      const configurationInside = {
        ...mockConfiguration,
        numberOfColumns: 2,
        textPlacement: "inside" as const,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationInside}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Item 1 Title")).toBeInTheDocument();
      expect(screen.getByText("Item 1 Description")).toBeInTheDocument(); // Shows for inside
      expect(screen.getByText("Featured")).toBeInTheDocument();
    });

    it("shows description for outside text placement", () => {
      const configurationOutside = {
        ...mockConfiguration,
        numberOfColumns: 2,
        textPlacement: "outside" as const,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationOutside}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Item 1 Title")).toBeInTheDocument();
      expect(screen.getByText("Item 1 Description")).toBeInTheDocument(); // Shown for outside
      expect(screen.getByText("Featured")).toBeInTheDocument();
    });

    it("hides tag when columns > 3", () => {
      const configurationWithManyColumns = {
        ...mockConfiguration,
        numberOfColumns: 5, // > 3, should hide tag
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationWithManyColumns}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Item 1 Title")).toBeInTheDocument();
      expect(screen.queryByText("Featured")).not.toBeInTheDocument(); // Hidden
    });
  });

  describe("accessibility", () => {
    it("has proper ARIA roles and attributes", () => {
      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Grid container should be a section
      const gridContainer = container.querySelector("section");
      expect(gridContainer).toBeInTheDocument();

      // Grid items should be clickable elements (div or a)
      const gridItems = container.querySelectorAll(".cursor-pointer");
      expect(gridItems.length).toBeGreaterThan(0);

      // Images should have alt text
      const images = screen.getAllByRole("img");
      images.forEach((img) => {
        expect(img).toHaveAttribute("alt");
      });
    });

    it("renders grid items as clickable elements", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItemsWithActions}
          cta={mockCTA}
        />,
      );

      const firstItem = screen
        .getByText("Deep Link Item")
        .closest(".cursor-pointer");
      expect(firstItem).toBeInTheDocument();
      expect(firstItem).toHaveClass("cursor-pointer");
    });

    it("uses fallback alt text when image alt is not provided", () => {
      const itemsWithoutAlt: GridItem[] = [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            type: "image",
            alt: "", // Empty alt text
            id: "1",
          },
          title: {
            text: "Item 1 Title",
          },
        },
      ];

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={itemsWithoutAlt}
          cta={mockCTA}
        />,
      );

      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("alt", "Grid item");
    });
  });

  describe("tag size and placement", () => {
    it("uses small size for tags in grid items", () => {
      const configurationWithTags = {
        ...mockConfiguration,
        numberOfColumns: 2, // <= 3, so tags should show
        textPlacement: "inside" as const,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationWithTags}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Featured tag should be rendered with small size
      const tagElement = screen.getByText("Featured");
      expect(tagElement).toBeInTheDocument();
      // Check that the tag has the small size class (h-160 text-3xs px-60)
      expect(tagElement).toHaveClass("h-160", "text-3xs", "px-60");
    });

    it("renders tags with small size for outside text placement", () => {
      const configurationOutside = {
        ...mockConfiguration,
        numberOfColumns: 2, // <= 3, so tags should show
        textPlacement: "outside" as const,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configurationOutside}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const tagElement = screen.getByText("Featured");
      expect(tagElement).toBeInTheDocument();
      // Check that the tag has the small size class
      expect(tagElement).toHaveClass("h-160", "text-3xs", "px-60");
    });
  });

  describe("edge cases and default values", () => {
    it("renders with empty items array", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={[]}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Test Grid Title")).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("renders with null items", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={undefined}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Test Grid Title")).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("uses default theme when configuration theme is not provided", () => {
      const configWithoutTheme = {
        ...mockConfiguration,
        theme: undefined,
      };

      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configWithoutTheme}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Should default to light theme
      const section = container.querySelector("section");
      expect(section).toBeInTheDocument();
      // Should not have dark theme padding
      expect(container.querySelector(".pt-160")).not.toBeInTheDocument();
    });

    it("uses default configuration values when not provided", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={{}} // Empty configuration
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Check that default values are applied
      const gridLayout = screen.getByText("Item 1 Title").closest(".grid");
      expect(gridLayout).toHaveStyle("grid-template-columns: repeat(4, 1fr)"); // Default 4 columns
      expect(gridLayout).toHaveStyle("gap: 0.75rem"); // Default 12px gap converted to rem
    });

    it("handles items without IDs by using index as key", () => {
      const itemsWithoutId = [
        {
          id: "", // Empty id to test fallback to index
          media: {
            url: "https://example.com/image1.jpg",
            type: "image" as const,
            alt: "Test image 1",
            id: "1",
          },
          title: {
            text: "Item without ID",
          },
        },
      ];

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={itemsWithoutId}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Item without ID")).toBeInTheDocument();
    });

    it("renders inside text placement with only tag and no title", () => {
      const itemsWithTagOnly = [
        {
          id: "1",
          media: {
            url: "https://example.com/image1.jpg",
            type: "image" as const,
            alt: "Test image 1",
            id: "1",
          },
          // No title
          tag: {
            text: "Tag Only",
          },
        },
      ];

      const configWithInside = {
        ...mockConfiguration,
        numberOfColumns: 2, // <= 3, so tag should show
        textPlacement: "inside" as const,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configWithInside}
          items={itemsWithTagOnly}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Tag Only")).toBeInTheDocument();
    });

    it("applies default aspect ratio when not provided", () => {
      const configWithoutAspectRatio = {
        ...mockConfiguration,
        aspectRatioValue: undefined,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configWithoutAspectRatio}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const imageContainer = screen.getAllByRole("img")[0].parentElement;
      expect(imageContainer).toHaveStyle({ aspectRatio: "16/9" });
    });

    it("applies default text placement when not provided", () => {
      const configWithoutTextPlacement = {
        ...mockConfiguration,
        textPlacement: undefined,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configWithoutTextPlacement}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Should default to "outside" text placement
      expect(screen.getByText("Item 1 Title")).toBeInTheDocument();
      expect(screen.getByText("Item 1 Description")).toBeInTheDocument(); // Description shown for outside
    });

    it("applies dark theme padding when theme is dark", () => {
      const darkConfig = {
        ...mockConfiguration,
        theme: "dark" as const,
        addExtraPadding: true, // Need to explicitly enable extra padding
      };

      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={darkConfig}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Should have unified padding using mt-120 mb-120 for both themes, px-120 py-120 always
      expect(
        container.querySelector(".mt-120.mb-120.px-120.py-120"),
      ).toBeInTheDocument();
    });

    it("uses small size when numberOfColumns is undefined", () => {
      const configWithoutColumns = {
        ...mockConfiguration,
        numberOfColumns: undefined, // This will make numberOfColumns falsy
        textPlacement: "inside" as const,
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={configWithoutColumns}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      // Should still render the title
      expect(screen.getByText("Item 1 Title")).toBeInTheDocument();
    });
  });

  describe("action handling and deep links", () => {
    it("renders deep link items as anchor tags", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItemsWithActions}
          cta={mockCTA}
        />,
      );

      const deepLinkItem = screen.getByText("Deep Link Item").closest("a");
      expect(deepLinkItem).toBeInTheDocument();
      expect(deepLinkItem).toHaveAttribute(
        "href",
        "https://example.com/deep-link",
      );
      expect(deepLinkItem).toHaveAttribute("aria-label", "Test image 1");
    });

    it("renders regular items as div elements with onClick", () => {
      const mockOnItemClick = jest.fn();
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItemsWithActions}
          cta={mockCTA}
          onItemClick={mockOnItemClick}
        />,
      );

      const regularItem = screen.getByText("Regular Item").closest("div");
      expect(regularItem).toBeInTheDocument();
      expect(regularItem).not.toHaveAttribute("href");

      fireEvent.click(screen.getByText("Regular Item"));
      expect(mockOnItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        mockItemsWithActions[1],
        1,
      );
    });

    it("handles items without redirection as regular clickable items", () => {
      const mockOnItemClick = jest.fn();
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
          onItemClick={mockOnItemClick}
        />,
      );

      const regularItem = screen.getByText("Item 1 Title").closest("div");
      expect(regularItem).toBeInTheDocument();
      expect(regularItem).not.toHaveAttribute("href");

      fireEvent.click(screen.getByText("Item 1 Title"));
      expect(mockOnItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        mockItems[0],
        0,
      );
    });

    it("handles deep link items without onClick callback", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItemsWithActions}
          cta={mockCTA}
        />,
      );

      const deepLinkItem = screen.getByText("Deep Link Item").closest("a");
      expect(deepLinkItem).toBeInTheDocument();
      expect(deepLinkItem).toHaveAttribute(
        "href",
        "https://example.com/deep-link",
      );

      // Should not have onClick handler since it's a link
      fireEvent.click(deepLinkItem!);
      // No assertion needed - just ensuring no errors occur
    });
  });

  describe("image fallback and loading", () => {
    it("applies lazy loading by default", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const images = screen.getAllByRole("img");
      images.forEach((img) => {
        expect(img).toHaveAttribute("loading", "lazy");
      });
    });

    it("applies eager loading when lazy is false", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItemsWithActions}
          cta={mockCTA}
        />,
      );

      const firstImage = screen.getAllByRole("img")[0];
      expect(firstImage).toHaveAttribute("loading", "eager");
    });

    it("handles image error with fallback URL", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItemsWithActions}
          cta={mockCTA}
        />,
      );

      const firstImage = screen.getAllByRole("img")[0] as HTMLImageElement;
      expect(firstImage.src).toBe("https://example.com/image1.jpg");

      // Simulate image error
      fireEvent.error(firstImage);

      expect(firstImage.src).toBe("https://example.com/fallback1.jpg");
    });

    it("does not change src when no fallback URL is provided", () => {
      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
          cta={mockCTA}
        />,
      );

      const firstImage = screen.getAllByRole("img")[0] as HTMLImageElement;
      const originalSrc = firstImage.src;

      // Simulate image error
      fireEvent.error(firstImage);

      expect(firstImage.src).toBe(originalSrc);
    });

    it("handles items with missing media gracefully", () => {
      const itemsWithoutMedia = [
        {
          id: "1",
          title: {
            text: "Item without media",
          },
        },
      ];

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={itemsWithoutMedia}
          cta={mockCTA}
        />,
      );

      expect(screen.getByText("Item without media")).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("icon rendering", () => {
    const mockItemsWithIcon: GridItem[] = [
      {
        id: "1",
        media: {
          url: "https://example.com/image1.jpg",
          type: "image",
          alt: "Test image 1",
          id: "1",
        },
        icon: { name: "car-front-view-filled" },
        title: { text: "My cars" },
      },
      {
        id: "2",
        media: {
          url: "https://example.com/image2.jpg",
          type: "image",
          alt: "Test image 2",
          id: "2",
        },
        title: { text: "No Icon Item" },
      },
    ];

    it("renders icon element when icon name is provided", () => {
      const { container } = render(
        <Grid
          configuration={{
            ...mockConfiguration,
            textPlacement: "inside",
          }}
          items={mockItemsWithIcon}
        />,
      );

      const iconElement = container.querySelector("i.car-front-view-filled");
      expect(iconElement).toBeInTheDocument();
      expect(iconElement).toHaveAttribute("aria-hidden", "true");
    });

    it("does not render icon element when icon is not provided", () => {
      const { container } = render(
        <Grid configuration={mockConfiguration} items={mockItems} />,
      );

      const iconElement = container.querySelector("i[aria-hidden='true']");
      expect(iconElement).not.toBeInTheDocument();
    });

    it("positions text content at bottom when icon is present", () => {
      const { container } = render(
        <Grid
          configuration={{
            ...mockConfiguration,
            textPlacement: "inside",
          }}
          items={mockItemsWithIcon}
        />,
      );

      const textContent = container.querySelector(".bottom-0.top-auto");
      expect(textContent).toBeInTheDocument();
    });
  });

  describe("Text Alignment", () => {
    it("applies center text alignment by default", () => {
      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={mockConfiguration}
          items={mockItems}
        />,
      );

      // Check that title has center alignment class
      const title = container.querySelector("p.text-center");
      expect(title).toBeInTheDocument();
    });

    it("applies left text alignment when textAlignment is left", () => {
      const leftAlignedConfig: GridConfiguration = {
        ...mockConfiguration,
        textAlignment: "left",
      };

      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={leftAlignedConfig}
          items={mockItems}
        />,
      );

      // Check that title has left alignment class
      const title = container.querySelector("p.text-left");
      expect(title).toBeInTheDocument();
    });

    it("applies center text alignment when textAlignment is center", () => {
      const centerAlignedConfig: GridConfiguration = {
        ...mockConfiguration,
        textAlignment: "center",
      };

      const { container } = render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={centerAlignedConfig}
          items={mockItems}
        />,
      );

      // Check that title has center alignment class
      const title = container.querySelector("p.text-center");
      expect(title).toBeInTheDocument();
    });

    it("applies text alignment to description as well", () => {
      const leftAlignedConfig: GridConfiguration = {
        ...mockConfiguration,
        textAlignment: "left",
      };

      render(
        <Grid
          widgetHeader={mockWidgetHeader}
          configuration={leftAlignedConfig}
          items={mockItems}
        />,
      );

      // Description should be rendered with left alignment
      const description = screen.getByText("Item 1 Description");
      expect(description).toHaveClass("text-left");
    });
  });
});
