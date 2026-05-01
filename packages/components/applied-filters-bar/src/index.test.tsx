import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import AppliedFiltersBar from "./index";
import type { SelectedFilter } from "./types";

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

jest.mock("@cspl/link-button", () => ({
  __esModule: true,
  default: ({
    widgetHeader,
    onLinkClick,
    trailingIconClass,
  }: {
    widgetHeader?: {
      cta?: { text?: string; trailingIcon?: string; leadingIcon?: string };
    };
    onLinkClick?: () => void;
    trailingIconClass?: string;
  }) => (
    <a
      data-testid={`link-button-${widgetHeader?.cta?.text}`}
      data-trailing-icon={widgetHeader?.cta?.trailingIcon}
      data-leading-icon={widgetHeader?.cta?.leadingIcon}
      data-trailing-icon-class={trailingIconClass}
      onClick={onLinkClick}
    >
      {widgetHeader?.cta?.text}
    </a>
  ),
}));

describe("AppliedFiltersBar", () => {
  const sampleSelectedFilters: SelectedFilter[] = [
    { id: "selected-1", label: "Selected 1" },
    { id: "selected-2", label: "Selected 2" },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders without crashing when has selected filters", () => {
      const { container } = render(
        <AppliedFiltersBar selectedFilters={sampleSelectedFilters} />,
      );
      expect(container.firstChild).toBeInTheDocument();
    });

    it("renders nothing when no selected filters", () => {
      const { container } = render(<AppliedFiltersBar selectedFilters={[]} />);
      expect(container.firstChild).toBeNull();
    });

    it("renders with custom id", () => {
      const { container } = render(
        <AppliedFiltersBar
          id="test-applied-filters"
          selectedFilters={sampleSelectedFilters}
        />,
      );
      const element = container.querySelector("#test-applied-filters");
      expect(element).toBeInTheDocument();
    });

    it("renders with custom className", () => {
      const { container } = render(
        <AppliedFiltersBar
          className="custom-class"
          selectedFilters={sampleSelectedFilters}
        />,
      );
      expect(container.firstChild).toHaveClass("custom-class");
    });
  });

  describe("selected filters rendering", () => {
    it("renders all selected filter chips", () => {
      render(<AppliedFiltersBar selectedFilters={sampleSelectedFilters} />);
      expect(screen.getByTestId("filter-chip-selected-1")).toBeInTheDocument();
      expect(screen.getByTestId("filter-chip-selected-2")).toBeInTheDocument();
    });

    it("does not render Clear all link when clearAllCta is not provided", () => {
      render(<AppliedFiltersBar selectedFilters={sampleSelectedFilters} />);
      expect(
        screen.queryByTestId("link-button-Clear all"),
      ).not.toBeInTheDocument();
    });

    it("renders Clear all link when clearAllCta is provided", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Clear all" }}
        />,
      );
      expect(screen.getByTestId("link-button-Clear all")).toBeInTheDocument();
    });

    it("renders Clear all link with custom text", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Reset Filters" }}
        />,
      );
      expect(
        screen.getByTestId("link-button-Reset Filters"),
      ).toBeInTheDocument();
    });

    it("renders View more link when viewMoreCta is provided with text", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          viewMoreCta={{ text: "Show More" }}
        />,
      );
      expect(screen.getByTestId("link-button-Show More")).toBeInTheDocument();
    });

    it("does not render View more link when viewMoreCta is not provided", () => {
      render(<AppliedFiltersBar selectedFilters={sampleSelectedFilters} />);
      expect(
        screen.queryByTestId("link-button-Show More"),
      ).not.toBeInTheDocument();
    });

    it("does not render View more link when viewMoreCta.text is empty", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          viewMoreCta={{ text: "" }}
        />,
      );
      expect(screen.queryByTestId("link-button-")).not.toBeInTheDocument();
    });

    it("does not render View more link when viewMoreCta.text is undefined", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          viewMoreCta={{}}
        />,
      );
      expect(
        screen.queryByTestId("link-button-undefined"),
      ).not.toBeInTheDocument();
    });

    it("does not render divider when clearAllCta is not provided", () => {
      const { container } = render(
        <AppliedFiltersBar selectedFilters={sampleSelectedFilters} />,
      );
      const divider = container.querySelector(".border-slate-200");
      expect(divider).not.toBeInTheDocument();
    });

    it("renders divider when clearAllCta is provided", () => {
      const { container } = render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Clear all" }}
        />,
      );
      const divider = container.querySelector(".border-slate-200");
      expect(divider).toBeInTheDocument();
    });

    it("renders Clear all link with default trailing icon", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Clear all" }}
        />,
      );
      const clearAllLink = screen.getByTestId("link-button-Clear all");
      expect(clearAllLink).toHaveAttribute(
        "data-trailing-icon",
        "cross-large-filled",
      );
      expect(clearAllLink).toHaveAttribute(
        "data-trailing-icon-class",
        "text-sm text-brand-blue-300",
      );
    });

    it("renders Clear all link with custom trailing icon", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Clear all", trailingIcon: "custom-icon" }}
        />,
      );
      const clearAllLink = screen.getByTestId("link-button-Clear all");
      expect(clearAllLink).toHaveAttribute("data-trailing-icon", "custom-icon");
    });

    it("renders Clear all link with leading icon", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{
            text: "Clear all",
            leadingIcon: "refresh",
            trailingIcon: "cross",
          }}
        />,
      );
      const clearAllLink = screen.getByTestId("link-button-Clear all");
      expect(clearAllLink).toHaveAttribute("data-leading-icon", "refresh");
      expect(clearAllLink).toHaveAttribute("data-trailing-icon", "cross");
    });

    it("renders View more link with custom icons", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          viewMoreCta={{
            text: "View More",
            leadingIcon: "eye",
            trailingIcon: "arrow-right",
          }}
        />,
      );
      const viewMoreLink = screen.getByTestId("link-button-View More");
      expect(viewMoreLink).toHaveAttribute("data-leading-icon", "eye");
      expect(viewMoreLink).toHaveAttribute("data-trailing-icon", "arrow-right");
    });
  });

  describe("interactions", () => {
    it("calls onClearAll when Clear all link is clicked", () => {
      const handleClearAll = jest.fn();
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Clear all" }}
          onClearAll={handleClearAll}
        />,
      );

      const clearAllLink = screen.getByTestId("link-button-Clear all");
      fireEvent.click(clearAllLink);

      expect(handleClearAll).toHaveBeenCalledTimes(1);
    });

    it("calls onViewMore when View more link is clicked", () => {
      const handleViewMore = jest.fn();
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          viewMoreCta={{ text: "View More" }}
          onViewMore={handleViewMore}
        />,
      );

      const viewMoreLink = screen.getByTestId("link-button-View More");
      fireEvent.click(viewMoreLink);

      expect(handleViewMore).toHaveBeenCalledTimes(1);
    });

    it("calls onSelectedFilterRemove when a selected filter is clicked", () => {
      const handleSelectedFilterRemove = jest.fn();
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          onSelectedFilterRemove={handleSelectedFilterRemove}
        />,
      );

      const selectedFilterButton = screen.getByTestId("filter-chip-selected-1");
      fireEvent.click(selectedFilterButton);

      expect(handleSelectedFilterRemove).toHaveBeenCalledTimes(1);
      expect(handleSelectedFilterRemove).toHaveBeenCalledWith(
        expect.any(Object),
        { id: "selected-1", label: "Selected 1" },
      );
    });
  });

  describe("edge cases", () => {
    it("handles undefined selectedFilters gracefully", () => {
      const { container } = render(
        <AppliedFiltersBar selectedFilters={undefined} />,
      );
      expect(container.firstChild).toBeNull();
    });

    it("handles empty selectedFilters array", () => {
      const { container } = render(<AppliedFiltersBar selectedFilters={[]} />);
      expect(container.firstChild).toBeNull();
    });
  });

  describe("loading state", () => {
    it("renders 6 skeleton chips when isLoading is true", () => {
      const { container } = render(<AppliedFiltersBar isLoading={true} />);
      const skeletons = container.querySelectorAll(".animate-pulse");
      expect(skeletons).toHaveLength(6);
    });

    it("renders component even with empty selectedFilters when isLoading is true", () => {
      const { container } = render(
        <AppliedFiltersBar selectedFilters={[]} isLoading={true} />,
      );
      expect(container.firstChild).toBeInTheDocument();
    });

    it("does not render selected filter chips when isLoading is true", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          isLoading={true}
        />,
      );
      expect(
        screen.queryByTestId("filter-chip-selected-1"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("filter-chip-selected-2"),
      ).not.toBeInTheDocument();
    });

    it("does not render clearAllCta when isLoading is true", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Clear all" }}
          isLoading={true}
        />,
      );
      expect(
        screen.queryByTestId("link-button-Clear all"),
      ).not.toBeInTheDocument();
    });

    it("does not render viewMoreCta when isLoading is true", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          viewMoreCta={{ text: "View More" }}
          isLoading={true}
        />,
      );
      expect(
        screen.queryByTestId("link-button-View More"),
      ).not.toBeInTheDocument();
    });

    it("renders filters normally when isLoading is false", () => {
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          isLoading={false}
        />,
      );
      expect(screen.getByTestId("filter-chip-selected-1")).toBeInTheDocument();
      expect(screen.queryByTestId(".animate-pulse")).not.toBeInTheDocument();
    });
  });

  describe("expose prop", () => {
    it("exposes scrollToStart method", () => {
      const exposeMock = jest.fn();
      render(
        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          expose={exposeMock}
        />,
      );

      expect(exposeMock).toHaveBeenCalledWith(
        expect.objectContaining({
          scrollToStart: expect.any(Function),
        }),
      );
    });
  });
});
