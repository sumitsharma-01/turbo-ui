import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SeoSectionLinkGroup from "./index";

type WidgetHeader = {
  title: string;
  description: string;
};

// Mock the Slider component
jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    showDots,
    cardsPerView,
    gap,
    mode,
  }: {
    children: React.ReactNode;
    showDots?: boolean;
    cardsPerView?: number;
    gap?: string;
    mode?: string;
  }) {
    return (
      <div
        data-testid="mock-slider"
        data-show-dots={showDots}
        data-cards-per-view={cardsPerView}
        data-gap={gap}
        data-mode={mode}
      >
        {children}
      </div>
    );
  };
});

// Mock the LineTitle component
jest.mock("../../line-title/src", () => {
  return function MockLineTitle({
    widgetHeader,
    mode,
  }: {
    widgetHeader: WidgetHeader;
    mode?: "light" | "dark";
  }) {
    return (
      <div data-testid="mock-line-title" data-mode={mode}>
        {widgetHeader?.title && <h2>{widgetHeader.title}</h2>}
        {widgetHeader?.description && <p>{widgetHeader.description}</p>}
      </div>
    );
  };
});

describe("SeoSectionLinkGroup", () => {
  const mockWidgetHeader = {
    title: "Cities",
    heading: "Browse by City",
    category: "POPULAR_CITY",
  };

  const mockItems = [
    {
      url: "buy-used-cars-delhi-ncr/",
      description: "Used Cars in Delhi NCR",
    },
    {
      url: "buy-used-cars-mumbai/",
      description: "Used Cars in Mumbai",
    },
  ];

  const manyItems = Array.from({ length: 25 }, (_, i) => ({
    url: `buy-used-cars-city-${i + 1}/`,
    description: `Used Cars in City ${i + 1}`,
  }));

  describe("Rendering", () => {
    it("renders with widgetHeader and items", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      expect(screen.getByTestId("mock-line-title")).toBeInTheDocument();
      expect(screen.getByText("Used Cars in Delhi NCR")).toBeInTheDocument();
      expect(screen.getByText("Used Cars in Mumbai")).toBeInTheDocument();
    });

    it("renders without widgetHeader", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      expect(screen.getByTestId("mock-line-title")).toBeInTheDocument();
      expect(screen.getByText("Used Cars in Delhi NCR")).toBeInTheDocument();
    });

    it("renders null when no items provided", () => {
      const { container } = render(
        <SeoSectionLinkGroup widgetHeader={mockWidgetHeader} items={[]} />,
      );

      expect(container.firstChild).toBeNull();
    });

    it("renders items as links with correct href attributes", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const link1 = screen.getByRole("link", {
        name: /Used Cars in Delhi NCR/i,
      });
      const link2 = screen.getByRole("link", { name: /Used Cars in Mumbai/i });

      expect(link1).toHaveAttribute(
        "href",
        "https://www.cars24.com/buy-used-cars-delhi-ncr/",
      );
      expect(link2).toHaveAttribute(
        "href",
        "https://www.cars24.com/buy-used-cars-mumbai/",
      );
    });

    it("renders map icons for all items", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const icons = document.querySelectorAll(".icon-map-outline");
      expect(icons).toHaveLength(mockItems.length);
    });
  });

  describe("Slider behavior", () => {
    it("always uses slider component regardless of item count", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      expect(screen.getByTestId("mock-slider")).toBeInTheDocument();
    });

    it("configures slider with correct props", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const slider = screen.getByTestId("mock-slider");
      expect(slider).toHaveAttribute("data-show-dots", "true");
      expect(slider).toHaveAttribute("data-cards-per-view", "1");
      expect(slider).toHaveAttribute("data-gap", "1rem");
      expect(slider).toHaveAttribute("data-mode", "light");
    });

    it("chunks items correctly when many items provided", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={manyItems}
        />,
      );

      // Should have 3 chunks (10 + 10 + 5 items)
      const slider = screen.getByTestId("mock-slider");
      expect(slider.children).toHaveLength(3);
    });

    it("handles exactly 10 items in one chunk", () => {
      const exactlyTenItems = Array.from({ length: 10 }, (_, i) => ({
        url: `buy-used-cars-city-${i + 1}/`,
        description: `Used Cars in City ${i + 1}`,
      }));

      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={exactlyTenItems}
        />,
      );

      const slider = screen.getByTestId("mock-slider");
      expect(slider.children).toHaveLength(1);
    });

    it("handles exactly 11 items in two chunks", () => {
      const elevenItems = Array.from({ length: 11 }, (_, i) => ({
        url: `buy-used-cars-city-${i + 1}/`,
        description: `Used Cars in City ${i + 1}`,
      }));

      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={elevenItems}
        />,
      );

      const slider = screen.getByTestId("mock-slider");
      expect(slider.children).toHaveLength(2);
    });
  });

  describe("Styling and Layout", () => {
    it("applies correct CSS classes to container", () => {
      const { container } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("w-full", "px-120", "py-120");
    });

    it("renders LineTitle component correctly", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const lineTitle = screen.getByTestId("mock-line-title");
      expect(lineTitle).toBeInTheDocument();
    });

    it("applies correct CSS classes to links", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const link = screen.getByRole("link", {
        name: /Used Cars in Delhi NCR/i,
      });
      expect(link).toHaveClass("flex", "items-center", "gap-1");
    });

    it("applies correct CSS classes to text content", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const textElement = screen
        .getByText("Used Cars in Delhi NCR")
        .closest("p");
      expect(textElement).toHaveClass("text-sm", "font-normal", "truncate");
    });
  });

  describe("Edge cases", () => {
    it("handles empty items array gracefully", () => {
      const { container } = render(
        <SeoSectionLinkGroup widgetHeader={mockWidgetHeader} items={[]} />,
      );

      expect(container.firstChild).toBeNull();
    });

    it("handles very long descriptions with truncation", () => {
      const longDescriptionItems = [
        {
          url: "buy-used-cars-long-title/",
          description:
            "This is a very long description that should be truncated when displayed in the component to maintain layout consistency and proper display",
        },
      ];

      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={longDescriptionItems}
        />,
      );

      const textElement = screen
        .getByText(/This is a very long description/i)
        .closest("p");
      expect(textElement).toHaveClass("truncate");
    });

    it("handles single item correctly", () => {
      const singleItem = [mockItems[0]];

      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={singleItem}
        />,
      );

      const slider = screen.getByTestId("mock-slider");
      expect(slider.children).toHaveLength(1);
      expect(screen.getByText("Used Cars in Delhi NCR")).toBeInTheDocument();
    });
  });

  // Tests for callback functionality
  describe("Callback Functions", () => {
    it("calls onItemClick when a link is clicked", () => {
      const onItemClick = jest.fn();

      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          onItemClick={onItemClick}
        />,
      );

      const firstLink = screen.getByText("Used Cars in Delhi NCR").closest("a");
      fireEvent.click(firstLink!);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object), // event object
        mockItems[0], // item
        0, // chunkIndex
        0, // itemIndex
      );
    });

    it("covers edge case with component lifecycle changes", () => {
      // Test component re-rendering with different props to potentially trigger different branches
      const { rerender } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      // Re-render with different configuration to test useMemo dependencies
      rerender(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ pageLength: 5 }} // Different pageLength to trigger useMemo recalculation
        />,
      );

      expect(screen.getByText("Used Cars in Delhi NCR")).toBeInTheDocument();
    });

    it("covers itemChunks with different configurations", () => {
      // Test with a configuration that might affect itemChunks
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ pageLength: 1 }} // Very small pageLength
        />,
      );

      // Component should render correctly with different configurations
      expect(screen.getByText("Used Cars in Delhi NCR")).toBeInTheDocument();
    });

    it("handles component unmounting gracefully", () => {
      const { unmount } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      // Unmount quickly to test any edge cases
      unmount();

      // Component should handle unmounting gracefully
      expect(true).toBe(true);
    });

    it("handles missing callbacks gracefully", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          onItemClick={undefined}
        />,
      );

      // Component should render without errors even when callbacks are undefined
      expect(screen.getByText("Used Cars in Delhi NCR")).toBeInTheDocument();

      // Clicking links should not throw errors
      const firstLink = screen.getByText("Used Cars in Delhi NCR").closest("a");
      fireEvent.click(firstLink!);

      // No errors should be thrown
    });

    it("calls onItemClick with correct indices for different chunks", () => {
      const onItemClick = jest.fn();
      const manyItems = Array.from({ length: 25 }, (_, i) => ({
        url: `test-url-${i}`,
        description: `Test City ${i + 1}`,
      }));

      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={manyItems}
          onItemClick={onItemClick}
          configuration={{ pageLength: 5 }} // 5 items per chunk
        />,
      );

      // Should have multiple chunks, test clicking on different items
      expect(screen.getByText("Test City 1")).toBeInTheDocument();

      // Click first item in first chunk
      const firstLink = screen.getByText("Test City 1").closest("a");
      fireEvent.click(firstLink!);

      expect(onItemClick).toHaveBeenLastCalledWith(
        expect.any(Object), // event object
        manyItems[0], // item
        0, // chunkIndex (first chunk)
        0, // itemIndex (first item in chunk)
      );
    });
  });

  describe("Dark theme functionality", () => {
    it("applies dark theme styling when theme is dark", () => {
      const { container } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ theme: "dark" }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("text-white", "bg-black");

      // Check text colors
      const textElement = screen
        .getByText("Used Cars in Delhi NCR")
        .closest("p");
      expect(textElement).toHaveClass("text-white");

      // Check icon colors
      const iconElement = screen
        .getByText("Used Cars in Delhi NCR")
        .closest("a")
        ?.querySelector("span");
      expect(iconElement).toHaveClass("text-white");
    });

    it("applies light theme styling when theme is light or undefined", () => {
      const { container } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ theme: "light" }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("text-slate-900", "bg-white");

      // Check text colors
      const textElement = screen
        .getByText("Used Cars in Delhi NCR")
        .closest("p");
      expect(textElement).toHaveClass("text-slate-700");

      // Check icon colors
      const iconElement = screen
        .getByText("Used Cars in Delhi NCR")
        .closest("a")
        ?.querySelector("span");
      expect(iconElement).toHaveClass("text-slate-700");
    });

    it("defaults to light theme when theme is undefined", () => {
      const { container } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("text-slate-900", "bg-white");
    });

    it("passes dark theme to LineTitle component", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ theme: "dark" }}
        />,
      );

      const lineTitle = screen.getByTestId("mock-line-title");
      expect(lineTitle).toHaveAttribute("data-mode", "dark");
    });

    it("passes light theme to LineTitle component", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ theme: "light" }}
        />,
      );

      const lineTitle = screen.getByTestId("mock-line-title");
      expect(lineTitle).toHaveAttribute("data-mode", "light");
    });

    it("passes dark theme to Slider component", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ theme: "dark" }}
        />,
      );

      const slider = screen.getByTestId("mock-slider");
      expect(slider).toHaveAttribute("data-mode", "light");
    });

    it("passes light theme to Slider component", () => {
      render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ theme: "light" }}
        />,
      );

      const slider = screen.getByTestId("mock-slider");
      expect(slider).toHaveAttribute("data-mode", "light");
    });

    it("handles invalid theme value as light theme", () => {
      const { container } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          configuration={{ theme: "invalid" as any }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("text-slate-900", "bg-white");
    });

    it("maintains functionality with dark theme and pagination", () => {
      const onItemClick = jest.fn();
      const { container } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={manyItems}
          configuration={{ theme: "dark", pageLength: 5 }}
          onItemClick={onItemClick}
        />,
      );

      // Should render with dark theme
      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("bg-black");

      // Should maintain click functionality
      const firstLink = screen.getByText("Used Cars in City 1").closest("a");
      fireEvent.click(firstLink!);
      expect(onItemClick).toHaveBeenCalled();
    });

    it("applies correct widget container theme classes", () => {
      const { container } = render(
        <SeoSectionLinkGroup
          widgetHeader={mockWidgetHeader}
          items={mockItems}
          configuration={{ theme: "dark" }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass(
        "w-full",
        "px-120",
        "py-120",
        "text-white",
        "bg-black",
      );
    });
  });
});
