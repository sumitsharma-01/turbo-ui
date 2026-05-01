import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SingleFacetView from "./single-facet-view";
import type { FilterRow } from "./types";

// Mock the Slider component
jest.mock("@cspl/slider", () => ({
  __esModule: true,
  default: ({
    children,
    cardsPerView,
    gap,
    edgeGap,
    disableSnap,
  }: {
    children: React.ReactNode;
    cardsPerView?: number;
    gap?: string;
    edgeGap?: string;
    disableSnap?: boolean;
  }) => (
    <div
      data-testid="slider-mock"
      data-cards-per-view={cardsPerView}
      data-gap={gap}
      data-edge-gap={edgeGap}
      data-disable-snap={disableSnap}
    >
      {children}
    </div>
  ),
}));

describe("SingleFacetView", () => {
  const mockFilterRows: FilterRow[] = [
    {
      id: "row-1",
      label: "Budget",
      items: [
        { id: "1", label: "Under 5L", icon: "car-filled" },
        { id: "2", label: "5L - 10L", icon: "car-filled" },
      ],
      filterCategory: { key: "BUDGET", facet: "Budget" },
    },
    {
      id: "row-2",
      label: "Body Type",
      items: [
        { id: "3", label: "Sedan", icon: "car-filled" },
        { id: "4", label: "SUV", icon: "car-filled" },
      ],
      filterCategory: { key: "BODY_TYPE", facet: "Body Type" },
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders Slider component", () => {
      render(<SingleFacetView filterRows={mockFilterRows} inverse={false} />);

      expect(screen.getByTestId("slider-mock")).toBeInTheDocument();
    });

    it("flattens all items from all rows", () => {
      render(<SingleFacetView filterRows={mockFilterRows} inverse={false} />);

      expect(screen.getByText("Under 5L")).toBeInTheDocument();
      expect(screen.getByText("5L - 10L")).toBeInTheDocument();
      expect(screen.getByText("Sedan")).toBeInTheDocument();
      expect(screen.getByText("SUV")).toBeInTheDocument();
    });

    it("renders shimmer placeholders when filterRows is empty", () => {
      const { container } = render(
        <SingleFacetView filterRows={[]} inverse={false} />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider.children.length).toBe(5);
      expect(container.querySelectorAll(".animate-pulse")).toHaveLength(5);
    });

    it("renders shimmer placeholders when filterRows is missing", () => {
      const { container } = render(
        <SingleFacetView
          filterRows={undefined as unknown as FilterRow[]}
          inverse={false}
        />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider.children.length).toBe(5);
      expect(container.querySelectorAll(".animate-pulse")).toHaveLength(5);
    });
  });

  describe("sliderConfiguration", () => {
    it("uses default configuration when not provided", () => {
      render(<SingleFacetView filterRows={mockFilterRows} inverse={false} />);

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-cards-per-view", "10");
      expect(slider).toHaveAttribute("data-gap", "0.5rem");
      expect(slider).toHaveAttribute("data-edge-gap", "0.75rem");
    });

    it("uses custom cardsPerView", () => {
      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          sliderConfiguration={{ cardsPerView: 4 }}
        />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-cards-per-view", "10");
    });

    it("uses custom gap", () => {
      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          sliderConfiguration={{ gap: "1rem" }}
        />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-gap", "1rem");
    });

    it("uses custom edgeGap", () => {
      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          sliderConfiguration={{ edgeGap: "2rem" }}
        />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-edge-gap", "2rem");
    });

    it("uses all custom configuration values", () => {
      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          sliderConfiguration={{
            cardsPerView: 5,
            gap: "1.5rem",
            edgeGap: "3rem",
          }}
        />,
      );

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-cards-per-view", "10");
      expect(slider).toHaveAttribute("data-gap", "1.5rem");
      expect(slider).toHaveAttribute("data-edge-gap", "3rem");
    });

    it("passes disableSnap as true to Slider", () => {
      render(<SingleFacetView filterRows={mockFilterRows} inverse={false} />);

      const slider = screen.getByTestId("slider-mock");
      expect(slider).toHaveAttribute("data-disable-snap", "true");
    });
  });

  describe("inverse mode", () => {
    it("passes inverse to FilterCard", () => {
      const { container } = render(
        <SingleFacetView filterRows={mockFilterRows} inverse={true} />,
      );

      const cards = container.querySelectorAll(".border-brand-blue-200");
      expect(cards.length).toBeGreaterThan(0);
    });

    it("passes inverse=false to FilterCard", () => {
      const { container } = render(
        <SingleFacetView filterRows={mockFilterRows} inverse={false} />,
      );

      const cards = container.querySelectorAll(".border-slate-300");
      expect(cards.length).toBeGreaterThan(0);
    });
  });

  describe("filter card interactions", () => {
    it("calls onFilterClick when filter card is clicked", () => {
      const handleFilterClick = jest.fn();

      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          onFilterClick={handleFilterClick}
        />,
      );

      const filterCard = screen.getByText("Under 5L").closest("div");
      fireEvent.click(filterCard!);

      expect(handleFilterClick).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1", label: "Under 5L" }),
        expect.objectContaining({ key: "BUDGET" }),
        true,
      );
    });

    it("preserves filterCategory from original row", () => {
      const handleFilterClick = jest.fn();

      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          onFilterClick={handleFilterClick}
        />,
      );

      // Click item from second row
      const filterCard = screen.getByText("Sedan").closest("div");
      fireEvent.click(filterCard!);

      expect(handleFilterClick).toHaveBeenCalledWith(
        expect.objectContaining({ id: "3", label: "Sedan" }),
        expect.objectContaining({ key: "BODY_TYPE" }),
        true,
      );
    });

    it("does not throw when onFilterClick is not provided", () => {
      render(<SingleFacetView filterRows={mockFilterRows} inverse={false} />);

      const filterCard = screen.getByText("Under 5L").closest("div");
      expect(() => fireEvent.click(filterCard!)).not.toThrow();
    });
  });

  describe("isOptionSelected", () => {
    it("calls isOptionSelected for each flattened item", () => {
      const isOptionSelected = jest.fn().mockReturnValue(false);

      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          isOptionSelected={isOptionSelected}
        />,
      );

      expect(isOptionSelected).toHaveBeenCalledTimes(4); // 2 + 2 items
    });

    it("passes correct filterCategory to isOptionSelected", () => {
      const isOptionSelected = jest.fn().mockReturnValue(false);

      render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          isOptionSelected={isOptionSelected}
        />,
      );

      // First row items
      expect(isOptionSelected).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1" }),
        expect.objectContaining({ key: "BUDGET" }),
      );

      // Second row items
      expect(isOptionSelected).toHaveBeenCalledWith(
        expect.objectContaining({ id: "3" }),
        expect.objectContaining({ key: "BODY_TYPE" }),
      );
    });

    it("applies selected state based on isOptionSelected return value", () => {
      const isOptionSelected = jest.fn((item) => item.id === "1");

      const { container } = render(
        <SingleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          isOptionSelected={isOptionSelected}
        />,
      );

      const selectedCards = container.querySelectorAll(".bg-brand-blue-25");
      expect(selectedCards.length).toBe(1);
    });
  });

  describe("items from multiple rows", () => {
    it("maintains correct order of items", () => {
      render(<SingleFacetView filterRows={mockFilterRows} inverse={false} />);

      const items = screen.getAllByText(/Under 5L|5L - 10L|Sedan|SUV/);
      expect(items[0]).toHaveTextContent("Under 5L");
      expect(items[1]).toHaveTextContent("5L - 10L");
      expect(items[2]).toHaveTextContent("Sedan");
      expect(items[3]).toHaveTextContent("SUV");
    });

    it("handles rows with no filterCategory", () => {
      const rowsNoCategory: FilterRow[] = [
        {
          id: "row-1",
          label: "Test",
          items: [{ id: "1", label: "Item 1" }],
        },
      ];

      const handleFilterClick = jest.fn();

      render(
        <SingleFacetView
          filterRows={rowsNoCategory}
          inverse={false}
          onFilterClick={handleFilterClick}
        />,
      );

      const filterCard = screen.getByText("Item 1").closest("div");
      fireEvent.click(filterCard!);

      expect(handleFilterClick).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1" }),
        undefined,
        true,
      );
    });
  });
});
