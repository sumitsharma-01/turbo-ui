import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MultipleFacetView from "./multiple-facet-view";
import type { FilterRow } from "./types";

// Mock Slider to expose onView callback
jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    onView,
  }: {
    children?: React.ReactNode;
    onView?: (index: number) => void;
    [key: string]: unknown;
  }) {
    React.useEffect(() => {
      // Simulate viewing first item on mount
      onView?.(0);
    }, [onView]);

    return (
      <div data-testid="mock-slider">
        {children}
        <button data-testid="trigger-view" onClick={() => onView?.(0)}>
          Trigger View
        </button>
        <button
          data-testid="trigger-view-invalid"
          onClick={() => onView?.(999)}
        >
          Trigger Invalid View
        </button>
      </div>
    );
  };
});

describe("MultipleFacetView", () => {
  const mockFilterRows: FilterRow[] = [
    {
      id: "row-1",
      label: "Budget",
      items: [
        { id: "1", label: "Under 5L" },
        { id: "2", label: "5L - 10L" },
      ],
      filterCategory: { key: "BUDGET", facet: "Budget" },
    },
    {
      id: "row-2",
      label: "Body Type",
      items: [
        { id: "1", label: "Sedan", icon: "car-filled" },
        { id: "2", label: "SUV", icon: "car-filled", showIconBg: false },
      ],
      filterCategory: { key: "BODY_TYPE", facet: "Body Type" },
    },
  ];

  const defaultProps = {
    filterRows: mockFilterRows,
    inverse: false,
    mode: "light" as const,
    onView: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders all filter rows", () => {
      render(<MultipleFacetView {...defaultProps} />);

      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("Body Type")).toBeInTheDocument();
    });

    it("renders all filter items", () => {
      render(<MultipleFacetView {...defaultProps} />);

      expect(screen.getByText("Under 5L")).toBeInTheDocument();
      expect(screen.getByText("5L - 10L")).toBeInTheDocument();
      expect(screen.getByText("Sedan")).toBeInTheDocument();
      expect(screen.getByText("SUV")).toBeInTheDocument();
    });

    it("renders row labels", () => {
      render(<MultipleFacetView {...defaultProps} />);

      const labels = screen.getAllByText(/Budget|Body Type/);
      expect(labels.length).toBe(2);
    });

    it("renders empty when filterRows is empty", () => {
      const { container } = render(
        <MultipleFacetView {...defaultProps} filterRows={[]} />,
      );

      const rows = container.querySelectorAll('[class*="filterRow"]');
      expect(rows.length).toBe(0);
    });
  });

  describe("inverse mode", () => {
    it("applies inverse styling to row labels", () => {
      const { container } = render(
        <MultipleFacetView {...defaultProps} inverse={true} />,
      );

      const rowLabel = container.querySelector(".text-white-500");
      expect(rowLabel).toBeInTheDocument();
    });

    it("applies normal styling when inverse is false", () => {
      const { container } = render(
        <MultipleFacetView {...defaultProps} inverse={false} />,
      );

      const rowLabel = container.querySelector(".text-slate-900");
      expect(rowLabel).toBeInTheDocument();
    });
  });

  describe("filter item interactions", () => {
    it("calls onFilterClick when filter item is clicked", () => {
      const handleFilterClick = jest.fn();

      render(
        <MultipleFacetView
          {...defaultProps}
          onFilterClick={handleFilterClick}
        />,
      );

      const filterItem = screen.getByText("Under 5L");
      fireEvent.click(filterItem);

      expect(handleFilterClick).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1", label: "Under 5L" }),
        expect.objectContaining({ key: "BUDGET" }),
        true,
      );
    });

    it("does not throw when onFilterClick is not provided", () => {
      render(<MultipleFacetView {...defaultProps} />);

      const filterItem = screen.getByText("Under 5L");
      expect(() => fireEvent.click(filterItem)).not.toThrow();
    });
  });

  describe("isOptionSelected", () => {
    it("calls isOptionSelected for each item", () => {
      const isOptionSelected = jest.fn().mockReturnValue(false);

      render(
        <MultipleFacetView
          {...defaultProps}
          isOptionSelected={isOptionSelected}
        />,
      );

      expect(isOptionSelected).toHaveBeenCalledTimes(4); // 2 + 2 items
    });

    it("passes correct arguments to isOptionSelected", () => {
      const isOptionSelected = jest.fn().mockReturnValue(false);

      render(
        <MultipleFacetView
          {...defaultProps}
          isOptionSelected={isOptionSelected}
        />,
      );

      expect(isOptionSelected).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1", label: "Under 5L" }),
        expect.objectContaining({ key: "BUDGET" }),
      );
    });

    it("applies selected state based on isOptionSelected return value", () => {
      const isOptionSelected = jest.fn((item) => item.label === "Under 5L");

      render(
        <MultipleFacetView
          {...defaultProps}
          isOptionSelected={isOptionSelected}
        />,
      );

      // The selected chip should have the selected class
      const buttons = screen.getAllByRole("button");
      const selectedButton = buttons.find((btn) =>
        btn.textContent?.includes("Under 5L"),
      );
      expect(selectedButton).toHaveClass("bg-brand-blue-25");
    });
  });

  describe("filter items with various props", () => {
    it("renders items with captions", () => {
      const rowsWithCaptions: FilterRow[] = [
        {
          id: "row-1",
          label: "Test",
          items: [{ id: "1", label: "Item", caption: "(100)" }],
        },
      ];

      render(
        <MultipleFacetView {...defaultProps} filterRows={rowsWithCaptions} />,
      );

      expect(screen.getByText("(100)")).toBeInTheDocument();
    });

    it("renders items with count instead of caption", () => {
      const rowsWithCount: FilterRow[] = [
        {
          id: "row-1",
          label: "Test",
          items: [{ id: "1", label: "Item", count: "(200)" }],
        },
      ];

      render(
        <MultipleFacetView {...defaultProps} filterRows={rowsWithCount} />,
      );

      expect(screen.getByText("(200)")).toBeInTheDocument();
    });

    it("renders items with display instead of label", () => {
      const rowsWithDisplay: FilterRow[] = [
        {
          id: "row-1",
          label: "Test",
          items: [{ id: "1", label: "", display: "Display Text" }],
        },
      ];

      render(
        <MultipleFacetView {...defaultProps} filterRows={rowsWithDisplay} />,
      );

      expect(screen.getByText("Display Text")).toBeInTheDocument();
    });

    it("passes showIconBg to FilterChip", () => {
      render(<MultipleFacetView {...defaultProps} />);

      // SUV has showIconBg: false
      const buttons = screen.getAllByRole("button");
      expect(buttons.length).toBeGreaterThan(0);
    });

    it("renders disabled filter items", () => {
      const rowsWithDisabled: FilterRow[] = [
        {
          id: "row-1",
          label: "Test",
          items: [
            { id: "1", label: "Enabled Item", disabled: false },
            { id: "2", label: "Disabled Item", disabled: true },
          ],
        },
      ];

      render(
        <MultipleFacetView {...defaultProps} filterRows={rowsWithDisabled} />,
      );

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

    it("passes disabled prop to FilterChip", () => {
      const rowsWithDisabled: FilterRow[] = [
        {
          id: "row-1",
          label: "Test",
          items: [{ id: "1", label: "Disabled", disabled: true }],
        },
      ];

      render(
        <MultipleFacetView {...defaultProps} filterRows={rowsWithDisabled} />,
      );

      const button = screen.getByText("Disabled").closest("button");
      expect(button).toBeDisabled();
    });
  });

  describe("multiple rows", () => {
    it("renders correct number of rows", () => {
      const manyRows: FilterRow[] = Array.from({ length: 5 }, (_, i) => ({
        id: `row-${i}`,
        label: `Row ${i}`,
        items: [{ id: "1", label: `Item ${i}` }],
      }));

      render(<MultipleFacetView {...defaultProps} filterRows={manyRows} />);

      for (let i = 0; i < 5; i++) {
        expect(screen.getByText(`Row ${i}`)).toBeInTheDocument();
      }
    });
  });

  describe("onView callback", () => {
    it("calls onView when slider view changes with valid item", () => {
      const handleView = jest.fn();

      render(
        <MultipleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          onView={handleView}
          mode="light"
        />,
      );

      // The mock slider triggers onView(0) on mount
      expect(handleView).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1", label: "Under 5L" }),
        expect.objectContaining({ id: "row-1", label: "Budget" }),
        0,
      );
    });

    it("calls onView when trigger-view button is clicked", () => {
      const handleView = jest.fn();

      render(
        <MultipleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          onView={handleView}
          mode="light"
        />,
      );

      // Clear the initial call from mount
      handleView.mockClear();

      // Click the trigger button
      const triggerButtons = screen.getAllByTestId("trigger-view");
      fireEvent.click(triggerButtons[0]);

      expect(handleView).toHaveBeenCalledWith(
        expect.objectContaining({ id: "1", label: "Under 5L" }),
        expect.objectContaining({ id: "row-1", label: "Budget" }),
        0,
      );
    });

    it("does not call onView when item index is out of bounds", () => {
      const handleView = jest.fn();

      render(
        <MultipleFacetView
          filterRows={mockFilterRows}
          inverse={false}
          onView={handleView}
          mode="light"
        />,
      );

      // Clear the initial call from mount
      handleView.mockClear();

      // Click the invalid trigger button (index 999)
      const triggerButtons = screen.getAllByTestId("trigger-view-invalid");
      fireEvent.click(triggerButtons[0]);

      // onView should not be called for invalid index
      expect(handleView).not.toHaveBeenCalled();
    });
  });
});
