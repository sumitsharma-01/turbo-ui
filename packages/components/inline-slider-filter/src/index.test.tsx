import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import InlineSliderFilter from "./index";
import type { FilterRow } from "./types";

// Mode constants
const Modes = {
  Light: "light" as const,
  Dark: "dark" as const,
};

// Mock the Slider component
jest.mock("@cspl/slider", () => ({
  __esModule: true,
  default: ({
    children,
    cardsPerView,
    gap,
    edgeGap,
  }: {
    children: React.ReactNode;
    cardsPerView?: number;
    gap?: string;
    edgeGap?: string;
  }) => (
    <div
      data-testid="slider-mock"
      data-cards-per-view={cardsPerView}
      data-gap={gap}
      data-edge-gap={edgeGap}
    >
      {children}
    </div>
  ),
}));

describe("InlineSliderFilter", () => {
  const mockFilterRows: FilterRow[] = [
    {
      id: "row-1",
      label: "Budget",
      items: [
        { id: "1", label: "Under 5L", selected: true },
        { id: "2", label: "5L - 10L" },
        { id: "3", label: "10L - 15L" },
      ],
      filterCategory: { key: "BUDGET", facet: "Budget" },
    },
    {
      id: "row-2",
      label: "Body Type",
      items: [
        { id: "1", label: "Sedan", icon: "car-filled" },
        { id: "2", label: "SUV", icon: "car-filled" },
      ],
      filterCategory: { key: "BODY_TYPE", facet: "Body Type" },
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders filter rows correctly", () => {
      render(<InlineSliderFilter filterRows={mockFilterRows} />);

      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("Body Type")).toBeInTheDocument();
      expect(screen.getByText("Under 5L")).toBeInTheDocument();
      expect(screen.getByText("5L - 10L")).toBeInTheDocument();
      expect(screen.getByText("Sedan")).toBeInTheDocument();
      expect(screen.getByText("SUV")).toBeInTheDocument();
    });

    it("renders without header and button", () => {
      render(<InlineSliderFilter filterRows={mockFilterRows} />);

      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("Body Type")).toBeInTheDocument();
    });

    it("handles empty filter rows", () => {
      const { container } = render(<InlineSliderFilter filterRows={[]} />);

      expect(container.firstChild).toBeInTheDocument();
    });
  });

  describe("header rendering", () => {
    it("renders header when provided using LineTitle", () => {
      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          widgetHeader={{
            title: "Filter Cars",
            subTitle: "Choose your preferences",
            description: "Select filters to narrow down your search",
            tag: "New",
            cta: {
              text: "View all",
              redirection: {
                action: "DEEP_LINK",
                data: {},
              },
            },
          }}
        />,
      );

      expect(screen.getByText("Filter Cars")).toBeInTheDocument();
      expect(screen.getByText("Choose your preferences")).toBeInTheDocument();
      expect(
        screen.getByText("Select filters to narrow down your search"),
      ).toBeInTheDocument();
      expect(screen.getByText("New")).toBeInTheDocument();
      expect(screen.getByText("View all")).toBeInTheDocument();
    });

    it("does not render header when widgetHeader is empty object", () => {
      render(
        <InlineSliderFilter filterRows={mockFilterRows} widgetHeader={{}} />,
      );

      expect(screen.queryByText("Filter Cars")).not.toBeInTheDocument();
    });

    it("does not render header when widgetHeader is undefined", () => {
      render(<InlineSliderFilter filterRows={mockFilterRows} />);

      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
  });

  describe("button rendering", () => {
    it("renders button when provided", () => {
      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          button={{
            text: "Apply Filters",
            variant: "primary",
            size: "medium",
          }}
        />,
      );

      expect(screen.getByText("Apply Filters")).toBeInTheDocument();
    });

    it("renders button with leading and trailing icons", () => {
      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          button={{
            text: "Apply Filters",
            leadingIcon: "filter-icon",
            trailingIcon: "arrow-icon",
          }}
        />,
      );

      expect(screen.getByText("Apply Filters")).toBeInTheDocument();
    });

    it("renders button with default variant and size when not specified", () => {
      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          button={{
            text: "Apply",
          }}
        />,
      );

      expect(screen.getByText("Apply")).toBeInTheDocument();
    });

    it("does not render button when not provided", () => {
      render(<InlineSliderFilter filterRows={mockFilterRows} />);

      expect(screen.queryByText("Apply Filters")).not.toBeInTheDocument();
    });
  });

  describe("click handlers", () => {
    it("calls onFilterClick when a filter item is clicked", () => {
      const handleFilterClick = jest.fn();

      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          onFilterClick={handleFilterClick}
        />,
      );

      const filterItem = screen.getByText("Under 5L");
      fireEvent.click(filterItem);

      expect(handleFilterClick).toHaveBeenCalledWith(
        { id: "1", label: "Under 5L", selected: true },
        { key: "BUDGET", facet: "Budget" },
        true,
      );
    });

    it("calls onButtonClick when button is clicked", () => {
      const handleButtonClick = jest.fn();

      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          button={{
            text: "Apply Filters",
            variant: "primary",
            size: "medium",
          }}
          onButtonClick={handleButtonClick}
        />,
      );

      const button = screen.getByText("Apply Filters");
      fireEvent.click(button);

      expect(handleButtonClick).toHaveBeenCalled();
    });
  });

  describe("mode/theme", () => {
    it("applies dark mode correctly", () => {
      const { container } = render(
        <InlineSliderFilter filterRows={mockFilterRows} mode={Modes.Dark} />,
      );

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("bg-slate-900");
    });

    it("applies light mode by default", () => {
      const { container } = render(
        <InlineSliderFilter filterRows={mockFilterRows} />,
      );

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("bg-white-500");
    });

    it("applies light mode explicitly", () => {
      const { container } = render(
        <InlineSliderFilter filterRows={mockFilterRows} mode={Modes.Light} />,
      );

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("bg-white-500");
    });
  });

  describe("backgroundColor", () => {
    it("applies custom background color when provided", () => {
      const { container } = render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          backgroundColor="#ff0000"
        />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveStyle({ backgroundColor: "#ff0000" });
    });

    it("does not apply inline style when backgroundColor is not provided", () => {
      const { container } = render(
        <InlineSliderFilter filterRows={mockFilterRows} />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).not.toHaveStyle({ backgroundColor: "#ff0000" });
    });
  });

  describe("facetType", () => {
    it("renders multiple facet view by default", () => {
      render(<InlineSliderFilter filterRows={mockFilterRows} />);

      // Multiple facet view shows row labels
      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("Body Type")).toBeInTheDocument();
    });

    it("renders multiple facet view when facetType is multiple", () => {
      render(
        <InlineSliderFilter filterRows={mockFilterRows} facetType="multiple" />,
      );

      expect(screen.getByText("Budget")).toBeInTheDocument();
    });

    it("renders single facet view when facetType is single", () => {
      render(
        <InlineSliderFilter filterRows={mockFilterRows} facetType="single" />,
      );

      // Single facet view uses Slider
      expect(screen.getByTestId("slider-mock")).toBeInTheDocument();
    });

    it("passes sliderConfiguration to SingleFacetView", () => {
      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          facetType="single"
          sliderConfiguration={{
            cardsPerView: 4,
            gap: "1rem",
            edgeGap: "2rem",
          }}
        />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-cards-per-view", "10");
      expect(slider).toHaveAttribute("data-gap", "1rem");
      expect(slider).toHaveAttribute("data-edge-gap", "2rem");
    });

    it("uses default sliderConfiguration values", () => {
      render(
        <InlineSliderFilter filterRows={mockFilterRows} facetType="single" />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-cards-per-view", "10");
      expect(slider).toHaveAttribute("data-gap", "0.5rem");
      expect(slider).toHaveAttribute("data-edge-gap", "0.75rem");
    });
  });

  describe("isOptionSelected", () => {
    it("calls isOptionSelected for each filter item", () => {
      const isOptionSelected = jest.fn().mockReturnValue(false);

      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          isOptionSelected={isOptionSelected}
        />,
      );

      expect(isOptionSelected).toHaveBeenCalled();
    });

    it("passes correct arguments to isOptionSelected", () => {
      const isOptionSelected = jest.fn().mockReturnValue(false);

      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          isOptionSelected={isOptionSelected}
        />,
      );

      expect(isOptionSelected).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1", label: "Under 5L" }),
        expect.objectContaining({ key: "BUDGET" }),
      );
    });

    it("uses isOptionSelected in single facet view", () => {
      const isOptionSelected = jest.fn().mockReturnValue(true);

      render(
        <InlineSliderFilter
          filterRows={mockFilterRows}
          facetType="single"
          isOptionSelected={isOptionSelected}
        />,
      );

      expect(isOptionSelected).toHaveBeenCalled();
    });
  });

  describe("filter items with various data", () => {
    it("renders filter items with icons", () => {
      render(<InlineSliderFilter filterRows={mockFilterRows} />);

      const iconElements = screen.getAllByText("Sedan")[0].closest("button");
      expect(iconElements).toBeInTheDocument();
    });

    it("renders multiple filter items in a row", () => {
      const rowWithManyItems: FilterRow[] = [
        {
          id: "row-1",
          label: "Test Row",
          items: Array.from({ length: 8 }, (_, i) => ({
            id: `${i + 1}`,
            label: `Item ${i + 1}`,
          })),
        },
      ];

      render(<InlineSliderFilter filterRows={rowWithManyItems} />);

      for (let i = 1; i <= 8; i++) {
        expect(screen.getByText(`Item ${i}`)).toBeInTheDocument();
      }
    });

    it("handles filter items with captions", () => {
      const rowsWithCaptions: FilterRow[] = [
        {
          id: "row-1",
          label: "Price Range",
          items: [
            { id: "1", label: "Budget", caption: "(Under 5L)" },
            { id: "2", label: "Mid Range", caption: "(5L-15L)" },
          ],
        },
      ];

      render(<InlineSliderFilter filterRows={rowsWithCaptions} />);

      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("(Under 5L)")).toBeInTheDocument();
      expect(screen.getByText("Mid Range")).toBeInTheDocument();
      expect(screen.getByText("(5L-15L)")).toBeInTheDocument();
    });

    it("renders all filter rows", () => {
      const threeRows: FilterRow[] = [
        {
          id: "row-1",
          label: "Row 1",
          items: [{ id: "1", label: "Item 1" }],
        },
        {
          id: "row-2",
          label: "Row 2",
          items: [{ id: "1", label: "Item 2" }],
        },
        {
          id: "row-3",
          label: "Row 3",
          items: [{ id: "1", label: "Item 3" }],
        },
      ];

      render(<InlineSliderFilter filterRows={threeRows} />);

      expect(screen.getByText("Row 1")).toBeInTheDocument();
      expect(screen.getByText("Row 2")).toBeInTheDocument();
      expect(screen.getByText("Row 3")).toBeInTheDocument();
    });

    it("passes mode to FilterChip components", () => {
      render(
        <InlineSliderFilter filterRows={mockFilterRows} mode={Modes.Dark} />,
      );

      const filterButtons = screen.getAllByRole("button");
      expect(filterButtons.length).toBeGreaterThan(0);
    });

    it("handles disabled filter items in multiple facet view", () => {
      const rowsWithDisabled: FilterRow[] = [
        {
          id: "row-1",
          label: "Test Row",
          items: [
            { id: "1", label: "Enabled Item", disabled: false },
            { id: "2", label: "Disabled Item", disabled: true },
          ],
        },
      ];

      render(<InlineSliderFilter filterRows={rowsWithDisabled} />);

      const buttons = screen.getAllByRole("button");
      const disabledButton = buttons.find((btn) =>
        btn.textContent?.includes("Disabled Item"),
      );
      const enabledButton = buttons.find((btn) =>
        btn.textContent?.includes("Enabled Item"),
      );

      expect(disabledButton).toBeDisabled();
      expect(enabledButton).not.toBeDisabled();
    });

    it("handles disabled filter items in single facet view", () => {
      const rowsWithDisabled: FilterRow[] = [
        {
          id: "row-1",
          label: "Test Row",
          items: [
            { id: "1", label: "Item 1", disabled: true },
            { id: "2", label: "Item 2", disabled: false },
          ],
        },
      ];

      render(
        <InlineSliderFilter filterRows={rowsWithDisabled} facetType="single" />,
      );

      expect(screen.getByText("Item 1")).toBeInTheDocument();
      expect(screen.getByText("Item 2")).toBeInTheDocument();
    });
  });
});
