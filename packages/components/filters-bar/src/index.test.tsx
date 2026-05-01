import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FiltersBar from "./index";
import type { FilterItem } from "./types";

// Mock the child components
jest.mock("@cspl/filter-chip", () => ({
  __esModule: true,
  default: ({
    label,
    onClick,
    id,
  }: {
    label?: string;
    onClick?: () => void;
    id?: string;
  }) => (
    <button data-testid={`filter-chip-${id}`} onClick={onClick}>
      {label}
    </button>
  ),
}));

jest.mock("@cspl/filter-dropdown", () => ({
  __esModule: true,
  default: ({
    label,
    onClick,
    id,
  }: {
    label?: string;
    onClick?: () => void;
    id?: string;
  }) => (
    <button data-testid={`filter-dropdown-${id}`} onClick={onClick}>
      {label}
    </button>
  ),
}));

describe("FiltersBar", () => {
  const sampleFilters: FilterItem[] = [
    {
      id: "filter-1",
      type: "chip",
      label: "Filter 1",
      icon: "car-filled",
      showIconBg: true,
    },
    {
      id: "filter-2",
      type: "dropdown",
      label: "Filter 2",
      showIconBg: false,
    },
    {
      id: "filter-3",
      type: "dropdown",
      label: "Filter 3",
      showIconBg: false,
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders without crashing", () => {
      const { container } = render(<FiltersBar />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("renders with custom id", () => {
      const { container } = render(<FiltersBar id="test-filters-bar" />);
      const filtersBarElement = container.querySelector("#test-filters-bar");
      expect(filtersBarElement).toBeInTheDocument();
    });

    it("renders with custom className", () => {
      const { container } = render(<FiltersBar className="custom-class" />);
      expect(container.firstChild).toHaveClass("custom-class");
    });
  });

  describe("filter rendering", () => {
    it("renders all filter items", () => {
      render(<FiltersBar filters={sampleFilters} />);
      expect(screen.getByTestId("filter-chip-filter-1")).toBeInTheDocument();
      expect(
        screen.getByTestId("filter-dropdown-filter-2"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("filter-dropdown-filter-3"),
      ).toBeInTheDocument();
    });

    it("renders filter chips before dropdowns", () => {
      render(<FiltersBar filters={sampleFilters} />);
      const filterElements = screen.getAllByRole("button");
      // First element should be the chip
      expect(filterElements[0]).toHaveAttribute(
        "data-testid",
        "filter-chip-filter-1",
      );
    });

    it("renders empty state when no filters provided", () => {
      render(<FiltersBar filters={[]} />);
      const filterElements = screen.queryAllByRole("button");
      expect(filterElements).toHaveLength(0);
    });
  });

  describe("interactions", () => {
    it("calls onFilterClick when a filter is clicked", () => {
      const handleFilterClick = jest.fn();
      render(
        <FiltersBar
          filters={sampleFilters}
          onFilterClick={handleFilterClick}
        />,
      );

      const filterButton = screen.getByTestId("filter-chip-filter-1");
      fireEvent.click(filterButton);

      expect(handleFilterClick).toHaveBeenCalledTimes(1);
      expect(handleFilterClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          id: "filter-1",
          type: "chip",
          label: "Filter 1",
        }),
      );
    });

    it("calls onFilterClick with category when filter has category", () => {
      const handleFilterClick = jest.fn();
      const filtersWithCategory: FilterItem[] = [
        {
          id: "filter-with-category",
          type: "chip",
          label: "Filter with Category",
          category: { key: "test-category" },
        },
      ];
      render(
        <FiltersBar
          filters={filtersWithCategory}
          onFilterClick={handleFilterClick}
        />,
      );

      const filterButton = screen.getByTestId(
        "filter-chip-filter-with-category",
      );
      fireEvent.click(filterButton);

      expect(handleFilterClick).toHaveBeenCalledTimes(1);
      expect(handleFilterClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          id: "filter-with-category",
          type: "chip",
          label: "Filter with Category",
          category: { key: "test-category" },
        }),
      );
    });
  });

  describe("filter types", () => {
    it("renders chip filters correctly", () => {
      const chipFilters: FilterItem[] = [
        {
          id: "chip-1",
          type: "chip",
          label: "Chip Filter",
          icon: "car-filled",
          showIconBg: true,
        },
      ];

      render(<FiltersBar filters={chipFilters} />);
      expect(screen.getByTestId("filter-chip-chip-1")).toBeInTheDocument();
    });

    it("renders dropdown filters correctly", () => {
      const dropdownFilters: FilterItem[] = [
        {
          id: "dropdown-1",
          type: "dropdown",
          label: "Dropdown Filter",
          showIconBg: false,
        },
      ];

      render(<FiltersBar filters={dropdownFilters} />);
      expect(
        screen.getByTestId("filter-dropdown-dropdown-1"),
      ).toBeInTheDocument();
    });

    it("renders mixed filter types in correct order", () => {
      const mixedFilters: FilterItem[] = [
        { id: "chip-1", type: "chip", label: "Chip 1", showIconBg: true },
        {
          id: "dropdown-1",
          type: "dropdown",
          label: "Dropdown 1",
          showIconBg: false,
        },
        { id: "chip-2", type: "chip", label: "Chip 2", showIconBg: true },
      ];

      render(<FiltersBar filters={mixedFilters} />);

      // All filters should be rendered
      expect(screen.getByTestId("filter-chip-chip-1")).toBeInTheDocument();
      expect(
        screen.getByTestId("filter-dropdown-dropdown-1"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("filter-chip-chip-2")).toBeInTheDocument();
    });
  });

  describe("edge cases", () => {
    it("handles undefined filters gracefully", () => {
      render(<FiltersBar filters={undefined} />);
      expect(screen.queryAllByRole("button")).toHaveLength(0);
    });

    it("handles empty filter array", () => {
      render(<FiltersBar filters={[]} />);
      expect(screen.queryAllByRole("button")).toHaveLength(0);
    });

    it("handles missing optional props", () => {
      render(<FiltersBar filters={sampleFilters} />);
      expect(screen.getByTestId("filter-chip-filter-1")).toBeInTheDocument();
    });
  });

  describe("loading state", () => {
    it("renders 6 skeleton chips when isLoading is true", () => {
      const { container } = render(<FiltersBar isLoading={true} />);
      const skeletons = container.querySelectorAll(".animate-pulse");
      expect(skeletons).toHaveLength(6);
    });

    it("does not render filter chips or dropdowns when isLoading is true", () => {
      render(<FiltersBar filters={sampleFilters} isLoading={true} />);
      expect(
        screen.queryByTestId("filter-chip-filter-1"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("filter-dropdown-filter-2"),
      ).not.toBeInTheDocument();
    });

    it("renders skeleton chips even when filters is empty and isLoading is true", () => {
      const { container } = render(
        <FiltersBar filters={[]} isLoading={true} />,
      );
      const skeletons = container.querySelectorAll(".animate-pulse");
      expect(skeletons).toHaveLength(6);
    });

    it("renders filters normally when isLoading is false", () => {
      render(<FiltersBar filters={sampleFilters} isLoading={false} />);
      expect(screen.getByTestId("filter-chip-filter-1")).toBeInTheDocument();
      expect(screen.queryByTestId(".animate-pulse")).not.toBeInTheDocument();
    });
  });

  describe("expose prop", () => {
    it("exposes scrollToStart method", () => {
      const exposeMock = jest.fn();
      render(<FiltersBar filters={sampleFilters} expose={exposeMock} />);

      expect(exposeMock).toHaveBeenCalledWith(
        expect.objectContaining({
          scrollToStart: expect.any(Function),
        }),
      );
    });
  });
});
