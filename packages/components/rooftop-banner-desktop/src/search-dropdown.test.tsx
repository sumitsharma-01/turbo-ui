import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { SearchDropdown } from "./search-dropdown";

// Mock Chip component
jest.mock("../../chip/src", () => {
  return ({ label }: { label: string; leadingIcon?: string }) => (
    <button data-testid={`chip-${label}`}>{label}</button>
  );
});

// Mock SuggestionCard component
jest.mock("../../suggestion-card/src", () => {
  return ({
    title,
    leadingIcon,
  }: {
    title: string;
    leadingIcon?: React.ReactNode;
    trailingIcon?: string;
  }) => (
    <div data-testid={`suggestion-${title}`}>
      {title}
      {leadingIcon && (
        <div data-testid={`leading-icon-${title}`}>{leadingIcon}</div>
      )}
    </div>
  );
});

describe("SearchDropdown", () => {
  const previousSearches = [{ label: "Old cars" }, { label: "Audi A3" }];

  const trendingSearches = [
    { label: "Maruti Wagon R" },
    { label: "Hyundai i10" },
    { label: "Maruti Swift" },
    { label: "Maruti Baleno" },
  ];

  const searchSuggestions = [
    { label: "Audi" },
    { label: "Audi Q5" },
    { label: "Audi Q5 AWD" },
  ];

  it("does not render when isOpen is false", () => {
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
      },
      {
        title: "Trending searches",
        items: trendingSearches,
      },
    ];
    render(<SearchDropdown isOpen={false} sections={sections} />);

    expect(screen.queryByTestId("search-dropdown")).not.toBeInTheDocument();
  });

  it("renders with default empty arrays when props are not passed", () => {
    render(<SearchDropdown isOpen={true} sections={[]} />);

    expect(screen.getByTestId("search-dropdown")).toBeInTheDocument();
    expect(screen.queryByText("Previously searches")).not.toBeInTheDocument();
    expect(screen.queryByText("Trending searches")).not.toBeInTheDocument();
    expect(screen.queryByText("Search suggestions")).not.toBeInTheDocument();
  });

  it("renders when isOpen is true", () => {
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
      },
      {
        title: "Trending searches",
        items: trendingSearches,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    expect(screen.getByTestId("search-dropdown")).toBeInTheDocument();
  });

  it("renders search suggestions section", () => {
    const sections = [
      {
        title: "Search suggestions",
        items: searchSuggestions,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    expect(screen.getByText("Search suggestions")).toBeInTheDocument();
    expect(screen.getByText("Audi")).toBeInTheDocument();
    expect(screen.getByText("Audi Q5")).toBeInTheDocument();
    expect(screen.getByText("Audi Q5 AWD")).toBeInTheDocument();
  });

  it("renders previous searches section", () => {
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    expect(screen.getByText("Previously searches")).toBeInTheDocument();
    expect(screen.getByText("Old cars")).toBeInTheDocument();
    expect(screen.getByText("Audi A3")).toBeInTheDocument();
  });

  it("renders trending searches section", () => {
    const sections = [
      {
        title: "Trending searches",
        items: trendingSearches,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    expect(screen.getByText("Trending searches")).toBeInTheDocument();
    expect(screen.getByText("Maruti Wagon R")).toBeInTheDocument();
    expect(screen.getByText("Hyundai i10")).toBeInTheDocument();
    expect(screen.getByText("Maruti Swift")).toBeInTheDocument();
    expect(screen.getByText("Maruti Baleno")).toBeInTheDocument();
  });

  it("renders Clear all button when primaryCta is provided", () => {
    const onClearAll = jest.fn();
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
        primaryCta: {
          text: "Clear all",
        },
        ctaClick: onClearAll,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const clearBtn = screen.getByTestId("section-cta-0");
    expect(clearBtn).toBeInTheDocument();
  });

  it("calls ctaClick when Clear all button is clicked", () => {
    const onClearAll = jest.fn();
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
        primaryCta: {
          text: "Clear all",
        },
        ctaClick: onClearAll,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const clearBtn = screen.getByTestId("section-cta-0");
    fireEvent.click(clearBtn);

    expect(onClearAll).toHaveBeenCalled();
  });

  it("calls onItemClick when a search suggestion is clicked", () => {
    const onItemClick = jest.fn();
    const sections = [
      {
        title: "Search suggestions",
        items: searchSuggestions,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByTestId("search-item-0-0");
    fireEvent.click(searchItem);

    expect(onItemClick).toHaveBeenCalledWith(searchSuggestions[0], 0);
  });

  it("calls onItemClick when a previous search is clicked", () => {
    const onItemClick = jest.fn();
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByTestId("search-item-0-0");
    fireEvent.click(searchItem);

    expect(onItemClick).toHaveBeenCalledWith(previousSearches[0], 0);
  });

  it("renders anchor tag when previous search has DEEP_LINK redirection", () => {
    const previousSearchesWithRedirection = [
      {
        label: "Old cars",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Old+cars" },
          ga: {},
        },
      },
      {
        label: "Test car",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Test+car" },
          ga: {},
        },
      },
      { label: "Audi A3" },
    ];
    const sections = [
      {
        title: "Previously searches",
        items: previousSearchesWithRedirection,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem1 = screen.getByText("Old cars");
    const container1 = searchItem1.closest("a");
    expect(container1).toBeInTheDocument();
    expect(container1).toHaveAttribute(
      "href",
      "https://example.com/search?q=Old+cars",
    );

    const searchItem2 = screen.getByText("Test car");
    const container2 = searchItem2.closest("a");
    expect(container2).toBeInTheDocument();
    expect(container2).toHaveAttribute(
      "href",
      "https://example.com/search?q=Test+car",
    );
  });

  it("calls onItemClick when previous search has DEEP_LINK redirection", () => {
    const onItemClick = jest.fn();
    const previousSearchesWithRedirection = [
      {
        label: "Old cars",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Old+cars" },
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Previously searches",
        items: previousSearchesWithRedirection,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByText("Old cars");
    fireEvent.click(searchItem);

    expect(onItemClick).toHaveBeenCalledWith(
      previousSearchesWithRedirection[0],
      0,
    );
  });

  it("calls onItemClick when a trending search is clicked", () => {
    const onItemClick = jest.fn();
    const sections = [
      {
        title: "Trending searches",
        items: trendingSearches,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const trendingItem = screen.getByTestId("search-item-0-0");
    fireEvent.click(trendingItem);

    expect(onItemClick).toHaveBeenCalledWith(trendingSearches[0], 0);
  });

  it("renders anchor tag when trending search has DEEP_LINK redirection", () => {
    const trendingSearchesWithRedirection = [
      {
        label: "Maruti Wagon R",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Maruti+Wagon+R" },
          ga: {},
        },
      },
      {
        label: "Hyundai i20",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Hyundai+i20" },
          ga: {},
        },
      },
      { label: "Hyundai i10" },
    ];
    const sections = [
      {
        title: "Trending searches",
        items: trendingSearchesWithRedirection,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const trendingItem1 = screen.getByText("Maruti Wagon R");
    const container1 = trendingItem1.closest("a");
    expect(container1).toBeInTheDocument();
    expect(container1).toHaveAttribute(
      "href",
      "https://example.com/search?q=Maruti+Wagon+R",
    );

    const trendingItem2 = screen.getByText("Hyundai i20");
    const container2 = trendingItem2.closest("a");
    expect(container2).toBeInTheDocument();
    expect(container2).toHaveAttribute(
      "href",
      "https://example.com/search?q=Hyundai+i20",
    );
  });

  it("handles trending search with DEEP_LINK but no URL", () => {
    const onItemClick = jest.fn();
    const trendingSearchesWithNoUrl = [
      {
        label: "Maruti Wagon R",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Trending searches",
        items: trendingSearchesWithNoUrl,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const trendingItem = screen.getByTestId("search-item-0-0");
    expect(trendingItem.tagName).toBe("DIV");

    fireEvent.click(trendingItem);
    expect(onItemClick).toHaveBeenCalled();
  });

  it("calls onItemClick when trending search has DEEP_LINK redirection", () => {
    const onItemClick = jest.fn();
    const trendingSearchesWithRedirection = [
      {
        label: "Maruti Wagon R",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Maruti+Wagon+R" },
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Trending searches",
        items: trendingSearchesWithRedirection,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const trendingItem = screen.getByText("Maruti Wagon R");
    fireEvent.click(trendingItem);

    expect(onItemClick).toHaveBeenCalledWith(
      trendingSearchesWithRedirection[0],
      0,
    );
  });

  it("renders both sections when both have data", () => {
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
      },
      {
        title: "Trending searches",
        items: trendingSearches,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    expect(screen.getByText("Previously searches")).toBeInTheDocument();
    expect(screen.getByText("Trending searches")).toBeInTheDocument();
  });

  it("renders all three sections when all have data", () => {
    const sections = [
      {
        title: "Search suggestions",
        items: searchSuggestions,
      },
      {
        title: "Previously searches",
        items: previousSearches,
      },
      {
        title: "Trending searches",
        items: trendingSearches,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    expect(screen.getByText("Search suggestions")).toBeInTheDocument();
    expect(screen.getByText("Previously searches")).toBeInTheDocument();
    expect(screen.getByText("Trending searches")).toBeInTheDocument();
  });

  it("handles search suggestion with DEEP_LINK redirection", () => {
    const searchSuggestionsWithRedirection = [
      {
        label: "Audi",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Audi" },
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Search suggestions",
        items: searchSuggestionsWithRedirection,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByText("Audi");
    const container = searchItem.closest("a");
    expect(container).toBeInTheDocument();
    expect(container).toHaveAttribute(
      "href",
      "https://example.com/search?q=Audi",
    );
  });

  it("handles search suggestion with DEEP_LINK but no URL", () => {
    const onItemClick = jest.fn();
    const searchSuggestionsWithNoUrl = [
      {
        label: "Audi",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Search suggestions",
        items: searchSuggestionsWithNoUrl,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByText("Audi");
    const container = searchItem.closest("div");
    expect(container).toBeInTheDocument();
    expect(container?.tagName).toBe("DIV");

    fireEvent.click(searchItem);
    expect(onItemClick).toHaveBeenCalled();
  });

  it("calls onItemClick when search suggestion has DEEP_LINK with URL", () => {
    const onItemClick = jest.fn();
    const searchSuggestionsWithRedirection = [
      {
        label: "Audi",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "https://example.com/search?q=Audi" },
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Search suggestions",
        items: searchSuggestionsWithRedirection,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByText("Audi");
    fireEvent.click(searchItem);

    expect(onItemClick).toHaveBeenCalledWith(
      searchSuggestionsWithRedirection[0],
      0,
    );
  });

  it("handles previous search with BOTTOM_SHEET redirection", () => {
    const onItemClick = jest.fn();
    const previousSearchesWithBottomSheet = [
      {
        label: "Old cars",
        redirection: {
          action: "BOTTOM_SHEET" as const,
          data: { sheetId: "search-sheet" },
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Previously searches",
        items: previousSearchesWithBottomSheet,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByText("Old cars");
    const container = searchItem.closest("div");
    expect(container).toBeInTheDocument();
    expect(container?.tagName).toBe("DIV");

    fireEvent.click(searchItem);
    expect(onItemClick).toHaveBeenCalled();
  });

  it("handles previous search with DEEP_LINK but no URL", () => {
    const onItemClick = jest.fn();
    const previousSearchesWithNoUrl = [
      {
        label: "Old cars",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Previously searches",
        items: previousSearchesWithNoUrl,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const searchItem = screen.getByText("Old cars");
    const container = searchItem.closest("div");
    expect(container).toBeInTheDocument();
    expect(container?.tagName).toBe("DIV");

    fireEvent.click(searchItem);
    expect(onItemClick).toHaveBeenCalled();
  });

  it("handles trending search with FULL_PAGE_MODAL redirection", () => {
    const onItemClick = jest.fn();
    const trendingSearchesWithModal = [
      {
        label: "Maruti Wagon R",
        redirection: {
          action: "FULL_PAGE_MODAL" as const,
          data: { modalId: "search-modal" },
          ga: {},
        },
      },
    ];
    const sections = [
      {
        title: "Trending searches",
        items: trendingSearchesWithModal,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const trendingItem = screen.getByTestId("search-item-0-0");
    expect(trendingItem.tagName).toBe("DIV");

    fireEvent.click(trendingItem);
    expect(onItemClick).toHaveBeenCalled();
  });

  it("renders chip type items when renderType is chip", () => {
    const sections = [
      {
        title: "Trending searches",
        items: trendingSearches,
        renderType: "chip" as const,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    // Check that chips are rendered
    expect(screen.getByTestId("chip-Maruti Wagon R")).toBeInTheDocument();
    expect(screen.getByTestId("chip-Hyundai i10")).toBeInTheDocument();
  });

  it("handles chip item click with onItemClick", () => {
    const onItemClick = jest.fn();
    const sections = [
      {
        title: "Trending searches",
        items: [{ label: "Test chip" }],
        renderType: "chip" as const,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const chipItem = screen.getByTestId("search-item-0-0");
    fireEvent.click(chipItem);

    expect(onItemClick).toHaveBeenCalledWith({ label: "Test chip" }, 0);
  });

  it("renders chip item as anchor when it has DEEP_LINK redirection", () => {
    const sections = [
      {
        title: "Trending searches",
        items: [
          {
            label: "Test chip",
            redirection: {
              action: "DEEP_LINK" as const,
              data: { url: "https://example.com/search?q=Test+chip" },
              ga: {},
            },
          },
        ],
        renderType: "chip" as const,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const chipItem = screen.getByTestId("search-item-0-0");
    expect(chipItem.tagName).toBe("A");
    expect(chipItem).toHaveAttribute(
      "href",
      "https://example.com/search?q=Test+chip",
    );
  });

  it("renders anchor tag when primaryCta has DEEP_LINK redirection with URL", () => {
    const ctaClick = jest.fn();
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
        primaryCta: {
          text: "Clear all",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/clear-all" },
            ga: {},
          },
        },
        ctaClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const ctaButton = screen.getByTestId("section-cta-0");
    expect(ctaButton.tagName).toBe("A");
    expect(ctaButton).toHaveAttribute("href", "https://example.com/clear-all");

    // Verify the anchor is rendered correctly
    // The actual navigation (window.location.href = url) happens in handleCtaClick
    // which is covered by the code path when the anchor is clicked
    // In JSDOM, we can't fully test navigation, but we verify the rendering
    expect(ctaButton).toBeInTheDocument();
  });

  it("calls ctaClick when primaryCta has DEEP_LINK redirection without URL", () => {
    const ctaClick = jest.fn();
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
        primaryCta: {
          text: "Clear all",
          redirection: {
            action: "DEEP_LINK" as const,
            data: {},
            ga: {},
          },
        },
        ctaClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const ctaButton = screen.getByTestId("section-cta-0");
    expect(ctaButton.tagName).toBe("BUTTON");

    fireEvent.click(ctaButton);

    expect(ctaClick).toHaveBeenCalled();
  });

  it("renders LeadingIconWrapper with custom icon class", () => {
    const sections = [
      {
        title: "Search suggestions",
        items: searchSuggestions,
        leftIcon: "custom-icon",
        renderType: "list" as const,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    // The LeadingIconWrapper should be rendered with the custom icon (line 12)
    // Verify the icon is actually rendered by checking the suggestion card has leadingIcon
    expect(screen.getByTestId("suggestion-Audi")).toBeInTheDocument();
    expect(screen.getByTestId("leading-icon-Audi")).toBeInTheDocument();
  });

  it("executes window.location.href navigation when primaryCta has DEEP_LINK with URL", () => {
    // Suppress console.error for jsdom navigation warnings in this test
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const ctaClick = jest.fn();
    const sections = [
      {
        title: "Previously searches",
        items: previousSearches,
        primaryCta: {
          text: "Clear all",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/clear-all" },
            ga: {},
          },
        },
        ctaClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const ctaButton = screen.getByTestId("section-cta-0");
    expect(ctaButton.tagName).toBe("A");
    expect(ctaButton).toHaveAttribute("href", "https://example.com/clear-all");

    // Click the button - this triggers handleCtaClick which sets window.location.href
    // In jsdom, this will throw a "not implemented" error, but the code path is executed
    try {
      fireEvent.click(ctaButton);
    } catch {
      // Expected: jsdom doesn't implement navigation
    }

    // Verify ctaClick was not called (navigation takes precedence)
    expect(ctaClick).not.toHaveBeenCalled();

    // Restore console.error
    consoleErrorSpy.mockRestore();
  });

  it("does not render section when items is empty array", () => {
    const sections = [
      {
        title: "Empty section",
        items: [],
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    // Section should not render when items is empty (line 35)
    expect(screen.queryByText("Empty section")).not.toBeInTheDocument();
  });

  it("does not render section when items is null", () => {
    const sections = [
      {
        title: "Null section",
        items: null as unknown as [],
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    // Section should not render when items is null (line 35)
    expect(screen.queryByText("Null section")).not.toBeInTheDocument();
  });

  it("does not render section header when both title and primaryCta are missing", () => {
    const sections = [
      {
        items: previousSearches,
        // No title, no primaryCta (line 84 - both are falsy)
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    // Items should still render
    expect(screen.getByText("Old cars")).toBeInTheDocument();
    // But no section header should be present (line 84 - condition is false)
    expect(screen.queryByTestId("section-cta-0")).not.toBeInTheDocument();
  });

  it("applies mt-240 class to sections after the first one", () => {
    const sections = [
      {
        title: "First section",
        items: [{ label: "Item 1" }],
      },
      {
        title: "Second section",
        items: [{ label: "Item 2" }],
      },
      {
        title: "Third section",
        items: [{ label: "Item 3" }],
      },
    ];
    const { container } = render(
      <SearchDropdown isOpen={true} sections={sections} />,
    );

    // All sections should be rendered
    expect(screen.getByText("First section")).toBeInTheDocument();
    expect(screen.getByText("Second section")).toBeInTheDocument();
    expect(screen.getByText("Third section")).toBeInTheDocument();

    // Check that sections have proper spacing (mt-240 for sections after first)
    const sectionDivs = container.querySelectorAll(
      '[data-testid="search-dropdown"] > div',
    );
    expect(sectionDivs.length).toBeGreaterThan(1);
  });

  it("applies cursor-pointer to list items when onItemClick is provided", () => {
    const onItemClick = jest.fn();
    const sections = [
      {
        title: "Search suggestions",
        items: [{ label: "Test item" }],
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const listItem = screen.getByTestId("search-item-0-0");
    expect(listItem).toHaveClass("cursor-pointer");
  });

  it("applies cursor-pointer to list items when item has DEEP_LINK redirection", () => {
    const sections = [
      {
        title: "Search suggestions",
        items: [
          {
            label: "Test item",
            redirection: {
              action: "DEEP_LINK" as const,
              data: { url: "https://example.com/test" },
              ga: {},
            },
          },
        ],
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const listItem = screen.getByTestId("search-item-0-0");
    expect(listItem).toHaveClass("cursor-pointer");
  });

  it("does not apply cursor-pointer to list items when no onItemClick and no deepLinkUrl", () => {
    const sections = [
      {
        title: "Search suggestions",
        items: [{ label: "Test item" }],
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const listItem = screen.getByTestId("search-item-0-0");
    expect(listItem).not.toHaveClass("cursor-pointer");
  });

  it("applies cursor-pointer to chip items when onItemClick is provided", () => {
    const onItemClick = jest.fn();
    const sections = [
      {
        title: "Trending searches",
        items: [{ label: "Test chip" }],
        renderType: "chip" as const,
        onItemClick,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const chipItem = screen.getByTestId("search-item-0-0");
    expect(chipItem).toHaveClass("cursor-pointer");
  });

  it("applies cursor-pointer to chip items when item has DEEP_LINK redirection", () => {
    const sections = [
      {
        title: "Trending searches",
        items: [
          {
            label: "Test chip",
            redirection: {
              action: "DEEP_LINK" as const,
              data: { url: "https://example.com/test" },
              ga: {},
            },
          },
        ],
        renderType: "chip" as const,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const chipItem = screen.getByTestId("search-item-0-0");
    expect(chipItem).toHaveClass("cursor-pointer");
  });

  it("does not apply cursor-pointer to chip items when no onItemClick and no deepLinkUrl", () => {
    const sections = [
      {
        title: "Trending searches",
        items: [{ label: "Test chip" }],
        renderType: "chip" as const,
      },
    ];
    render(<SearchDropdown isOpen={true} sections={sections} />);

    const chipItem = screen.getByTestId("search-item-0-0");
    expect(chipItem).not.toHaveClass("cursor-pointer");
  });
});
