import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilterMenu from "./index";
import type { FilterMenuItem } from "./types";

describe("FilterMenu", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const defaultItems: FilterMenuItem[] = [
    { id: "budget", label: "Budget" },
    { id: "make-model", label: "Make & model" },
    { id: "fuel", label: "Fuel" },
  ];

  describe("Rendering", () => {
    it("renders all menu items", () => {
      render(<FilterMenu items={defaultItems} />);

      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("Make & model")).toBeInTheDocument();
      expect(screen.getByText("Fuel")).toBeInTheDocument();
    });

    it("renders with active item", () => {
      render(<FilterMenu items={defaultItems} activeItemId="budget" />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(budgetItem).toHaveAttribute("aria-current", "page");
    });

    it("renders description when provided", () => {
      const itemsWithDescription: FilterMenuItem[] = [
        {
          id: "assurance",
          label: "Assurance",
          description: "1 Selected",
        },
      ];

      render(<FilterMenu items={itemsWithDescription} />);

      expect(screen.getByText("1 Selected")).toBeInTheDocument();
    });

    it("does not render description when not provided", () => {
      const itemsWithDescription: FilterMenuItem[] = [
        {
          id: "assurance",
          label: "Assurance",
        },
      ];

      render(<FilterMenu items={itemsWithDescription} />);

      expect(screen.queryByText("1 Selected")).not.toBeInTheDocument();
    });

    it("renders multiple items with and without descriptions", () => {
      const mixedItems: FilterMenuItem[] = [
        { id: "budget", label: "Budget", description: "2 Selected" },
        { id: "fuel", label: "Fuel" },
        { id: "make", label: "Make & Model", description: "3 Selected" },
      ];

      render(<FilterMenu items={mixedItems} />);

      expect(screen.getByText("2 Selected")).toBeInTheDocument();
      expect(screen.getByText("3 Selected")).toBeInTheDocument();
      expect(screen.getByText("Fuel")).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("calls onItemClick when item is clicked", () => {
      const handleClick = jest.fn();
      render(<FilterMenu items={defaultItems} onItemClick={handleClick} />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      fireEvent.click(budgetItem);

      expect(handleClick).toHaveBeenCalledWith(expect.any(Object), {
        id: "budget",
        label: "Budget",
      });
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("calls onItemClick with correct item id", () => {
      const handleClick = jest.fn();
      render(<FilterMenu items={defaultItems} onItemClick={handleClick} />);

      const fuelItem = screen.getByTestId("filter-menu-item-fuel");
      fireEvent.click(fuelItem);

      expect(handleClick).toHaveBeenCalledWith(expect.any(Object), {
        id: "fuel",
        label: "Fuel",
      });
    });

    it("works without onItemClick handler", () => {
      render(<FilterMenu items={defaultItems} />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(() => fireEvent.click(budgetItem)).not.toThrow();
    });
  });

  describe("Styling", () => {
    it("applies active styles to active item", () => {
      render(<FilterMenu items={defaultItems} activeItemId="budget" />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(budgetItem).toHaveClass("bg-brand-blue-50");
      expect(budgetItem).toHaveClass(
        "shadow-[inset_3px_0_0_0_theme(colors.brand-blue.300)]",
      );
    });

    it("applies default styles to inactive items", () => {
      render(<FilterMenu items={defaultItems} activeItemId="budget" />);

      const fuelItem = screen.getByTestId("filter-menu-item-fuel");
      expect(fuelItem).toHaveClass("bg-slate-50");
      expect(fuelItem).not.toHaveClass(
        "shadow-[inset_3px_0_0_0_theme(colors.brand-blue.300)]",
      );
    });

    it("applies custom className", () => {
      render(<FilterMenu items={defaultItems} className="custom-class" />);

      const menu = screen.getByTestId("filter-menu");
      expect(menu).toHaveClass("custom-class");
    });

    it("applies active text color to active item label", () => {
      render(<FilterMenu items={defaultItems} activeItemId="budget" />);

      const budgetLabel = screen.getByText("Budget");
      expect(budgetLabel).toHaveClass("text-brand-blue-300");
    });

    it("applies default text color to inactive item label", () => {
      render(<FilterMenu items={defaultItems} activeItemId="budget" />);

      const fuelLabel = screen.getByText("Fuel");
      expect(fuelLabel).toHaveClass("text-slate-500");
    });

    it("applies small size (2.9375rem min-height) by default", () => {
      render(<FilterMenu items={defaultItems} />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(budgetItem).toHaveClass("min-h-[2.9375rem]");
    });

    it("applies medium size (3.9375rem min-height) when item.size is medium", () => {
      const itemsWithSize: FilterMenuItem[] = [
        { id: "budget", label: "Budget", size: "medium" },
        { id: "fuel", label: "Fuel", size: "small" },
      ];

      render(<FilterMenu items={itemsWithSize} />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      const fuelItem = screen.getByTestId("filter-menu-item-fuel");

      expect(budgetItem).toHaveClass("min-h-[3.9375rem]");
      expect(fuelItem).toHaveClass("min-h-[2.9375rem]");
    });

    it("applies line-clamp-1 for small size and line-clamp-2 for medium size label", () => {
      const itemsWithSize: FilterMenuItem[] = [
        { id: "small-item", label: "Small", size: "small" },
        { id: "medium-item", label: "Medium", size: "medium" },
      ];

      render(<FilterMenu items={itemsWithSize} />);

      const smallLabel = screen.getByText("Small");
      const mediumLabel = screen.getByText("Medium");

      expect(smallLabel).toHaveClass("line-clamp-1");
      expect(smallLabel).toHaveClass("whitespace-nowrap");
      expect(mediumLabel).toHaveClass("line-clamp-2");
      expect(mediumLabel).not.toHaveClass("whitespace-nowrap");
    });
  });

  describe("Accessibility", () => {
    it("renders as button element", () => {
      render(<FilterMenu items={defaultItems} />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(budgetItem.tagName).toBe("BUTTON");
    });

    it("has correct button type", () => {
      render(<FilterMenu items={defaultItems} />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(budgetItem).toHaveAttribute("type", "button");
    });

    it("sets aria-current for active item", () => {
      render(<FilterMenu items={defaultItems} activeItemId="budget" />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(budgetItem).toHaveAttribute("aria-current", "page");
    });

    it("does not set aria-current for inactive items", () => {
      render(<FilterMenu items={defaultItems} activeItemId="budget" />);

      const fuelItem = screen.getByTestId("filter-menu-item-fuel");
      expect(fuelItem).not.toHaveAttribute("aria-current");
    });
  });

  describe("Active State", () => {
    it("uses activeItemId prop to determine active state", () => {
      render(<FilterMenu items={defaultItems} activeItemId="fuel" />);

      const fuelItem = screen.getByTestId("filter-menu-item-fuel");
      expect(fuelItem).toHaveAttribute("aria-current", "page");
    });

    it("uses item.active property when activeItemId is not provided", () => {
      const itemsWithActive: FilterMenuItem[] = [
        { id: "budget", label: "Budget", active: true },
        { id: "fuel", label: "Fuel", active: false },
      ];

      render(<FilterMenu items={itemsWithActive} />);

      const budgetItem = screen.getByTestId("filter-menu-item-budget");
      expect(budgetItem).toHaveAttribute("aria-current", "page");
    });

    it("prioritizes activeItemId over item.active", () => {
      const itemsWithActive: FilterMenuItem[] = [
        { id: "budget", label: "Budget", active: true },
        { id: "fuel", label: "Fuel", active: false },
      ];

      render(<FilterMenu items={itemsWithActive} activeItemId="fuel" />);

      const fuelItem = screen.getByTestId("filter-menu-item-fuel");
      const budgetItem = screen.getByTestId("filter-menu-item-budget");

      expect(fuelItem).toHaveAttribute("aria-current", "page");
      expect(budgetItem).not.toHaveAttribute("aria-current");
    });
  });

  describe("Empty State", () => {
    it("renders empty menu when no items provided", () => {
      render(<FilterMenu items={[]} />);

      const menu = screen.getByTestId("filter-menu");
      expect(menu).toBeInTheDocument();
      expect(menu.children.length).toBe(0);
    });
  });
});
