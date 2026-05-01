import "@testing-library/jest-dom";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import ClassicPagination from "./index";
import { calculateTotalPages, generatePageItems } from "./utils";

describe("ClassicPagination Component", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders pagination with correct page numbers", () => {
    render(<ClassicPagination currentPage={1} totalItems={100} limit={10} />);

    expect(screen.getByLabelText("Pagination")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("disables previous button on first page", () => {
    render(<ClassicPagination currentPage={1} totalItems={100} limit={10} />);

    const prevButton = screen.getByLabelText("Go to previous page");
    expect(prevButton).toBeDisabled();
  });

  it("disables next button on last page", () => {
    render(<ClassicPagination currentPage={10} totalItems={100} limit={10} />);

    const nextButton = screen.getByLabelText("Go to next page");
    expect(nextButton).toBeDisabled();
  });

  it("enables both buttons on middle page", () => {
    render(<ClassicPagination currentPage={5} totalItems={100} limit={10} />);

    const prevButton = screen.getByLabelText("Go to previous page");
    const nextButton = screen.getByLabelText("Go to next page");

    expect(prevButton).not.toBeDisabled();
    expect(nextButton).not.toBeDisabled();
  });

  it("calls onPageChange when page is clicked", () => {
    const onPageChange = jest.fn();
    render(
      <ClassicPagination
        currentPage={1}
        totalItems={100}
        limit={10}
        onPageChange={onPageChange}
      />,
    );

    fireEvent.click(screen.getByText("2"));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("calls onPrevClick when previous button is clicked", () => {
    const onPrevClick = jest.fn();
    const onPageChange = jest.fn();
    render(
      <ClassicPagination
        currentPage={5}
        totalItems={100}
        limit={10}
        onPrevClick={onPrevClick}
        onPageChange={onPageChange}
      />,
    );

    fireEvent.click(screen.getByLabelText("Go to previous page"));
    expect(onPrevClick).toHaveBeenCalledWith(5);
    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it("calls onNextClick when next button is clicked", () => {
    const onNextClick = jest.fn();
    const onPageChange = jest.fn();
    render(
      <ClassicPagination
        currentPage={5}
        totalItems={100}
        limit={10}
        onNextClick={onNextClick}
        onPageChange={onPageChange}
      />,
    );

    fireEvent.click(screen.getByLabelText("Go to next page"));
    expect(onNextClick).toHaveBeenCalledWith(5);
    expect(onPageChange).toHaveBeenCalledWith(6);
  });

  it("calls onItemClick when page item is clicked", () => {
    const onItemClick = jest.fn();
    render(
      <ClassicPagination
        currentPage={1}
        totalItems={100}
        limit={10}
        onItemClick={onItemClick}
      />,
    );

    fireEvent.click(screen.getByText("3"));
    expect(onItemClick).toHaveBeenCalledWith(3);
  });

  it("does not call handlers when clicking current page", () => {
    const onItemClick = jest.fn();
    const onPageChange = jest.fn();
    render(
      <ClassicPagination
        currentPage={3}
        totalItems={100}
        limit={10}
        onItemClick={onItemClick}
        onPageChange={onPageChange}
      />,
    );

    fireEvent.click(screen.getByText("3"));
    expect(onItemClick).not.toHaveBeenCalled();
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("renders ellipsis for many pages", () => {
    render(<ClassicPagination currentPage={5} totalItems={200} limit={10} />);

    const ellipses = screen.getAllByText("...");
    expect(ellipses.length).toBeGreaterThan(0);
  });

  it("does not render when there is only one page", () => {
    const { container } = render(
      <ClassicPagination currentPage={1} totalItems={5} limit={10} />,
    );

    expect(container.querySelector("nav")).not.toBeInTheDocument();
  });

  it("does not render when there are no items", () => {
    const { container } = render(
      <ClassicPagination currentPage={1} totalItems={0} limit={10} />,
    );

    expect(container.querySelector("nav")).not.toBeInTheDocument();
  });

  it("uses IconButton with brand theme for current page", () => {
    render(<ClassicPagination currentPage={3} totalItems={100} limit={10} />);

    // Find the current page button wrapper with brand theme styling
    const currentPageText = screen.getByText("3");
    expect(currentPageText).toHaveClass("text-white");

    // The parent IconButton should have brand theme classes
    const iconButton = currentPageText.closest("button");
    expect(iconButton).toHaveClass("bg-brand-blue-400");
  });

  it("applies custom className", () => {
    render(
      <ClassicPagination
        currentPage={1}
        totalItems={100}
        limit={10}
        className="custom-class"
      />,
    );

    expect(screen.getByLabelText("Pagination")).toHaveClass("custom-class");
  });

  it("renders chevron icons for navigation buttons", () => {
    const { container } = render(
      <ClassicPagination currentPage={5} totalItems={100} limit={10} />,
    );

    // Both buttons use chevron-right-outline (prev is rotated 180deg)
    const chevronIcons = container.querySelectorAll(".chevron-right-outline");
    expect(chevronIcons.length).toBeGreaterThanOrEqual(2);
  });

  it("applies active styles to current page", () => {
    render(<ClassicPagination currentPage={1} totalItems={100} limit={10} />);

    const activePage = screen.getByText("1");
    // Text should have white color for active state
    expect(activePage).toHaveClass("text-white");

    // Parent button should have brand theme background
    const iconButton = activePage.closest("button");
    expect(iconButton).toHaveClass("bg-brand-blue-400");
  });

  it("applies custom size to pagination buttons", () => {
    const { container } = render(
      <ClassicPagination
        currentPage={1}
        totalItems={100}
        limit={10}
        size="xl"
      />,
    );

    // XL size buttons should have h-320 w-320 (32px) classes
    const buttons = container.querySelectorAll("button");
    buttons.forEach((button) => {
      expect(button).toHaveClass("h-320", "w-320");
    });
  });
});

describe("ClassicPagination Utils", () => {
  describe("calculateTotalPages", () => {
    it("calculates total pages correctly", () => {
      expect(calculateTotalPages(100, 10)).toBe(10);
      expect(calculateTotalPages(95, 10)).toBe(10);
      expect(calculateTotalPages(91, 10)).toBe(10);
      expect(calculateTotalPages(90, 10)).toBe(9);
    });

    it("returns 0 for invalid inputs", () => {
      expect(calculateTotalPages(0, 10)).toBe(0);
      expect(calculateTotalPages(100, 0)).toBe(0);
      expect(calculateTotalPages(-10, 10)).toBe(0);
    });
  });

  describe("generatePageItems", () => {
    it("generates all pages when total is less than max visible", () => {
      const items = generatePageItems(1, 3, 5);
      expect(items).toHaveLength(3);
      expect(items.every((item) => item.type === "page")).toBe(true);
    });

    it("generates ellipsis for many pages at start", () => {
      const items = generatePageItems(1, 20, 5);
      const hasEllipsis = items.some((item) => item.type === "ellipsis");
      expect(hasEllipsis).toBe(true);
    });

    it("generates ellipsis on both sides for middle page", () => {
      const items = generatePageItems(10, 20, 5);
      const ellipsisCount = items.filter(
        (item) => item.type === "ellipsis",
      ).length;
      expect(ellipsisCount).toBe(2);
    });

    it("marks current page as active", () => {
      const items = generatePageItems(3, 10, 5);
      const activePage = items.find((item) => item.isActive);
      expect(activePage?.page).toBe(3);
    });

    it("returns empty array for zero pages", () => {
      const items = generatePageItems(1, 0, 5);
      expect(items).toHaveLength(0);
    });

    // Test case where startPage > 2 (ellipsis after first page)
    it("adds ellipsis after first page when startPage > 2", () => {
      // Current page is 10, total 20 pages, max visible 5
      // This should show: 1 ... 8 9 [10] 11 12 ... 20
      const items = generatePageItems(10, 20, 5);

      // First item should be page 1
      expect(items[0]).toEqual({ type: "page", page: 1, isActive: false });
      // Second item should be ellipsis
      expect(items[1]).toEqual({ type: "ellipsis" });
    });

    // Test case where startPage === 2 (no ellipsis needed after first page)
    it("does not add ellipsis when startPage is 2", () => {
      // Current page is 3, total 10 pages, max visible 5
      // This should show: 1 2 [3] 4 5 ... 10
      const items = generatePageItems(3, 10, 5);

      // Should not have ellipsis right after page 1
      expect(items[0]).toEqual({ type: "page", page: 1, isActive: false });
      expect(items[1]).toEqual({ type: "page", page: 2, isActive: false });
    });

    // Test case where current page is at the end
    it("handles current page near the end", () => {
      // Current page is 18, total 20 pages, max visible 5
      const items = generatePageItems(18, 20, 5);

      // Should show: 1 ... 16 17 [18] 19 20
      expect(items[0]).toEqual({ type: "page", page: 1, isActive: false });
      expect(items[1]).toEqual({ type: "ellipsis" });
      // Last page should be included
      const lastItem = items[items.length - 1];
      expect(lastItem).toEqual({ type: "page", page: 20, isActive: false });
    });

    // Test case where endPage === totalPages - 1 (no ellipsis before last)
    it("does not add ellipsis when endPage is totalPages - 1", () => {
      // Current page is 8, total 10 pages, max visible 5
      // This should show: 1 ... 6 7 [8] 9 10
      const items = generatePageItems(8, 10, 5);

      // Check that last page is included without preceding ellipsis
      const pageItems = items.filter((item) => item.type === "page");
      expect(pageItems[pageItems.length - 1].page).toBe(10);
    });

    // Test current page on first page (page 1 is active)
    it("marks first page as active when currentPage is 1", () => {
      const items = generatePageItems(1, 10, 5);
      const activePage = items.find((item) => item.isActive);
      expect(activePage?.page).toBe(1);
    });

    // Test current page on last page
    it("marks last page as active when currentPage is last", () => {
      const items = generatePageItems(20, 20, 5);
      const activePage = items.find((item) => item.isActive);
      expect(activePage?.page).toBe(20);
    });

    // Test edge case: exactly at boundary
    it("handles boundary where startPage equals 1", () => {
      // Current page is 2, total 10 pages, max visible 5
      const items = generatePageItems(2, 10, 5);

      // First items should be pages without ellipsis at start
      expect(items[0]).toEqual({ type: "page", page: 1, isActive: false });
      expect(items[1]).toEqual({ type: "page", page: 2, isActive: true });
    });

    // Test startPage === 2 (startPage > 1 but NOT > 2, so no ellipsis after first)
    it("handles startPage equal to 2 without ellipsis", () => {
      // With max 5 visible pages, if current is 4, startPage becomes 2
      // Shows: 1 2 3 [4] 5 ... 10
      const items = generatePageItems(4, 10, 5);

      // First page should be 1
      expect(items[0]).toEqual({ type: "page", page: 1, isActive: false });
      // Second should be page 2 (no ellipsis because startPage is 2)
      expect(items[1]).toEqual({ type: "page", page: 2, isActive: false });
    });

    // Test endPage === totalPages (no last page section needed)
    it("handles endPage equal to totalPages", () => {
      // Current page is last page
      const items = generatePageItems(10, 10, 5);

      // Should show: 1 ... 6 7 8 9 [10]
      const lastItem = items[items.length - 1];
      expect(lastItem).toEqual({ type: "page", page: 10, isActive: true });

      // Should have ellipsis somewhere
      const hasEllipsis = items.some((item) => item.type === "ellipsis");
      expect(hasEllipsis).toBe(true);
    });

    // Test endPage === totalPages - 1 (adds last page without ellipsis before it)
    it("handles endPage equal to totalPages minus 1 without trailing ellipsis", () => {
      // currentPage 8, totalPages 10, maxVisiblePages 3
      // halfVisible = 1, startPage = 7, endPage = 9
      // endPage < totalPages (9 < 10) but endPage >= totalPages - 1 (9 >= 9)
      const items = generatePageItems(8, 10, 3);

      // Should show: 1 ... 7 [8] 9 10 (no ellipsis before 10)
      const ellipses = items.filter((item) => item.type === "ellipsis");
      // Only one ellipsis at the start (after page 1)
      expect(ellipses.length).toBe(1);

      // Last item should be page 10
      const lastItem = items[items.length - 1];
      expect(lastItem).toEqual({ type: "page", page: 10, isActive: false });
    });
  });
});
