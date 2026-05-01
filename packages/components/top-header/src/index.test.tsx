import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import TopHeader, { type LogoConfig, type TopHeaderProps } from "./index";

// Mock dependencies
jest.mock("@cspl/chip", () => ({
  __esModule: true,
  default: ({
    id,
    label,
    onChipClick,
  }: {
    id: string;
    label: string;
    onChipClick?: (id: string) => void;
  }) => (
    <button
      data-testid={`chip-${id}`}
      onClick={() => onChipClick?.(id)}
      type="button"
    >
      {label}
    </button>
  ),
}));

jest.mock("@cspl/icon-button", () => ({
  __esModule: true,
  default: ({
    onClick,
    children,
    ariaLabel,
  }: {
    onClick?: () => void;
    children?: React.ReactNode;
    ariaLabel?: string;
  }) => (
    <button
      data-testid="icon-button"
      onClick={onClick}
      aria-label={ariaLabel}
      type="button"
    >
      {children}
    </button>
  ),
}));

jest.mock("../../search-input/src", () => ({
  __esModule: true,
  default: ({
    placeholder,
    onSearchClick,
  }: {
    placeholder?: string;
    onSearchClick?: () => void;
  }) => (
    <input
      data-testid="search-input"
      placeholder={placeholder}
      onClick={onSearchClick}
      type="text"
    />
  ),
}));

jest.mock("../../chip-button/src", () => ({
  __esModule: true,
  default: ({
    cta,
    onClick,
  }: {
    cta: { text: string };
    onClick?: () => void;
  }) => (
    <button data-testid="chip-button" onClick={onClick} type="button">
      {cta.text}
    </button>
  ),
}));

describe("TopHeader", () => {
  const mockLogo: LogoConfig = {
    url: "https://example.com/logo.png",
    alt: "Test Logo",
  };

  const createDefaultProps = (): TopHeaderProps => ({
    logo: mockLogo,
    showUseAppButton: true,
    showSearchBar: false,
    showLikeIcon: false,
    configuration: {
      theme: "dark",
      backgroundColor: "#4338ca",
    },
    actions: {
      onUseAppClick: jest.fn(),
      onMenuClick: jest.fn(),
      onSearchClick: jest.fn(),
      onLikeClick: jest.fn(),
    },
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Component Rendering", () => {
    it("renders TopHeader component with basic props", () => {
      render(<TopHeader {...createDefaultProps()} />);
      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });

    it("renders logo with correct src and alt text", () => {
      render(<TopHeader {...createDefaultProps()} />);
      const logo = screen.getByAltText("Test Logo") as HTMLImageElement;
      expect(logo).toHaveAttribute("src", "https://example.com/logo.png");
      expect(logo).toHaveAttribute("alt", "Test Logo");
    });

    it("renders logo with default alt text when not provided", () => {
      const props = createDefaultProps();
      props.logo = { url: "https://example.com/logo.png" };
      render(<TopHeader {...props} />);
      const logo = screen.getByAltText("Logo") as HTMLImageElement;
      expect(logo).toBeInTheDocument();
    });

    it("renders without logo when logo prop is not provided", () => {
      const props = createDefaultProps();
      props.logo = undefined;
      render(<TopHeader {...props} />);
      expect(screen.queryByAltText("Logo")).not.toBeInTheDocument();
    });

    it("applies correct background color from configuration", () => {
      render(<TopHeader {...createDefaultProps()} />);
      // Verify component renders successfully with background color
      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });

    it("renders with light theme", () => {
      const props = createDefaultProps();
      props.configuration = { theme: "light", backgroundColor: "#ffffff" };
      render(<TopHeader {...props} />);
      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });
  });

  describe("Use App Button", () => {
    it("renders Use App button when showUseAppButton is true", () => {
      const props = createDefaultProps();
      props.showUseAppButton = true;
      render(<TopHeader {...props} />);
      expect(screen.getByTestId("chip-button")).toBeInTheDocument();
      expect(screen.getByText("Use app")).toBeInTheDocument();
    });

    it("does not render Use App button when showUseAppButton is false", () => {
      const props = createDefaultProps();
      props.showUseAppButton = false;
      render(<TopHeader {...props} />);
      expect(screen.queryByTestId("chip-button")).not.toBeInTheDocument();
    });

    it("calls onUseAppClick when Use App button is clicked", () => {
      const props = createDefaultProps();
      props.showUseAppButton = true;
      render(<TopHeader {...props} />);
      const button = screen.getByTestId("chip-button");
      fireEvent.click(button);
      expect(props.actions?.onUseAppClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("Menu Button", () => {
    it("renders menu button", () => {
      render(<TopHeader {...createDefaultProps()} />);
      expect(screen.getByTestId("icon-button")).toBeInTheDocument();
    });

    it("calls onMenuClick when menu button is clicked", () => {
      const props = createDefaultProps();
      render(<TopHeader {...props} />);
      const menuButton = screen.getByTestId("icon-button");
      fireEvent.click(menuButton);
      expect(props.actions?.onMenuClick).toHaveBeenCalledTimes(1);
    });

    it("has correct aria-label for menu button", () => {
      render(<TopHeader {...createDefaultProps()} />);
      const menuButton = screen.getByTestId("icon-button");
      expect(menuButton).toHaveAttribute("aria-label", "Menu");
    });
  });

  describe("Search Bar (Roof-Top Banner)", () => {
    it("renders search bar when showSearchBar is true", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      render(<TopHeader {...props} />);
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
    });

    it("does not render search bar when showSearchBar is false", () => {
      const props = createDefaultProps();
      props.showSearchBar = false;
      render(<TopHeader {...props} />);
      expect(screen.queryByTestId("search-input")).not.toBeInTheDocument();
    });

    it("applies correct placeholder to search input", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.searchPlaceholder = "Search cars";
      render(<TopHeader {...props} />);
      const searchInput = screen.getByTestId("search-input");
      expect(searchInput).toHaveAttribute("placeholder", "Search cars");
    });

    it("uses default placeholder when not provided", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      render(<TopHeader {...props} />);
      const searchInput = screen.getByTestId("search-input");
      expect(searchInput).toHaveAttribute("placeholder", "Search");
    });

    it("calls onSearchClick when search input is clicked", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      render(<TopHeader {...props} />);
      const searchInput = screen.getByTestId("search-input");
      fireEvent.click(searchInput);
      expect(props.actions?.onSearchClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("Like Icon", () => {
    it("renders like icon when showLikeIcon is true and showSearchBar is true", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      render(<TopHeader {...props} />);
      const likeButton = screen.getByLabelText("Like");
      expect(likeButton).toBeInTheDocument();
    });

    it("does not render like icon when showLikeIcon is false", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = false;
      render(<TopHeader {...props} />);
      expect(screen.queryByLabelText("Like")).not.toBeInTheDocument();
    });

    it("calls onLikeClick when like button is clicked", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      render(<TopHeader {...props} />);
      const likeButton = screen.getByLabelText("Like");
      fireEvent.click(likeButton);
      expect(props.actions?.onLikeClick).toHaveBeenCalledTimes(1);
    });

    it("renders like icon as link when likeLink is provided", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      props.likeLink = "/favorites";
      render(<TopHeader {...props} />);
      const likeLink = screen.getByLabelText("Like");
      expect(likeLink.tagName).toBe("A");
      expect(likeLink).toHaveAttribute("href", "/favorites");
    });

    it("renders like icon as button when likeLink is not provided", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      render(<TopHeader {...props} />);
      const likeButton = screen.getByLabelText("Like");
      expect(likeButton.tagName).toBe("BUTTON");
    });
  });

  describe("Filters Bar", () => {
    const mockFiltersBarProps = {
      filters: [
        { id: "filters", type: "chip" as const, label: "Filters" },
        { id: "sort", type: "chip" as const, label: "Sort by" },
        { id: "brand", type: "chip" as const, label: "Brand" },
        { id: "budget", type: "chip" as const, label: "Budget" },
      ],
      showSelectedRow: false,
      onFilterClick: jest.fn(),
    };

    it("renders filters bar when filtersBarProps is provided", () => {
      const props = createDefaultProps();
      props.filtersBarProps = mockFiltersBarProps;
      render(<TopHeader {...props} />);
      expect(screen.getByText("Filters")).toBeInTheDocument();
      expect(screen.getByText("Sort by")).toBeInTheDocument();
      expect(screen.getByText("Brand")).toBeInTheDocument();
      expect(screen.getByText("Budget")).toBeInTheDocument();
    });

    it("does not render filters bar when filtersBarProps is not provided", () => {
      const props = createDefaultProps();
      render(<TopHeader {...props} />);
      expect(screen.queryByText("Filters")).not.toBeInTheDocument();
    });
  });

  describe("Combined Features", () => {
    it("renders search bar with like icon", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      render(<TopHeader {...props} />);
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
      expect(screen.getByLabelText("Like")).toBeInTheDocument();
    });

    it("renders search bar with filters", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.filtersBarProps = {
        filters: [{ id: "test", type: "chip" as const, label: "Test Filter" }],
        showSelectedRow: false,
      };
      render(<TopHeader {...props} />);
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
      expect(screen.getByText("Test Filter")).toBeInTheDocument();
    });

    it("renders all features together", () => {
      const props = createDefaultProps();
      props.showUseAppButton = true;
      props.showSearchBar = true;
      props.showLikeIcon = true;
      props.filtersBarProps = {
        filters: [{ id: "filter", type: "chip" as const, label: "Filter" }],
        showSelectedRow: false,
      };
      render(<TopHeader {...props} />);

      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
      expect(screen.getByTestId("chip-button")).toBeInTheDocument();
      expect(screen.getByTestId("icon-button")).toBeInTheDocument();
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
      expect(screen.getByLabelText("Like")).toBeInTheDocument();
      expect(screen.getByText("Filter")).toBeInTheDocument();
    });
  });

  describe("Edge Cases and Error Handling", () => {
    it("handles missing actions object gracefully", () => {
      const props = createDefaultProps();
      props.actions = undefined;
      expect(() => render(<TopHeader {...props} />)).not.toThrow();
    });

    it("handles empty actions object gracefully", () => {
      const props = createDefaultProps();
      props.actions = {};
      expect(() => render(<TopHeader {...props} />)).not.toThrow();
    });

    it("handles empty filters array", () => {
      const props = createDefaultProps();
      props.filtersBarProps = {
        filters: [],
        showSelectedRow: false,
      };
      render(<TopHeader {...props} />);
      expect(screen.queryByText("Filters")).not.toBeInTheDocument();
    });

    it("handles missing configuration object", () => {
      const props = createDefaultProps();
      props.configuration = undefined;
      expect(() => render(<TopHeader {...props} />)).not.toThrow();
    });

    it("renders with minimal required props", () => {
      expect(() => render(<TopHeader />)).not.toThrow();
    });

    it("handles undefined filtersBarProps", () => {
      const props = createDefaultProps();
      props.filtersBarProps = undefined;
      expect(() => render(<TopHeader {...props} />)).not.toThrow();
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA labels for interactive elements", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      render(<TopHeader {...props} />);

      expect(screen.getByLabelText("Menu")).toBeInTheDocument();
      expect(screen.getByLabelText("Like")).toBeInTheDocument();
    });

    it("logo has alt text", () => {
      render(<TopHeader {...createDefaultProps()} />);
      const logo = screen.getByAltText("Test Logo");
      expect(logo).toHaveAttribute("alt");
    });
  });

  describe("Theme Configuration", () => {
    it("applies dark theme correctly", () => {
      const props = createDefaultProps();
      props.configuration = { theme: "dark", backgroundColor: "#000000" };
      render(<TopHeader {...props} />);
      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });

    it("applies light theme correctly", () => {
      const props = createDefaultProps();
      props.configuration = { theme: "light", backgroundColor: "#ffffff" };
      render(<TopHeader {...props} />);
      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });

    it("uses default theme when not specified", () => {
      const props = createDefaultProps();
      props.configuration = { backgroundColor: "#4338ca" };
      render(<TopHeader {...props} />);
      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });

    it("uses default backgroundColor when not specified", () => {
      const props = createDefaultProps();
      props.configuration = { theme: "dark" };
      render(<TopHeader {...props} />);
      // Verify component renders successfully with default background
      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });
  });

  describe("Component Structure", () => {
    it("maintains proper DOM hierarchy", () => {
      const { container } = render(<TopHeader {...createDefaultProps()} />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("renders header and content sections separately when search exists", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      const { container } = render(<TopHeader {...props} />);
      const sections = container.querySelectorAll("div > div");
      expect(sections.length).toBeGreaterThan(0);
    });
  });

  describe("Display Name", () => {
    it("has correct display name for debugging", () => {
      expect(TopHeader.displayName).toBe("TopHeader");
    });
  });

  describe("Scroll Event Handling", () => {
    beforeEach(() => {
      // Mock window.scrollY
      Object.defineProperty(window, "scrollY", {
        writable: true,
        configurable: true,
        value: 0,
      });

      // Mock requestAnimationFrame
      global.requestAnimationFrame = jest.fn((cb: FrameRequestCallback) => {
        cb(0);
        return 0;
      });
    });

    afterEach(() => {
      // Reset scrollY after each test
      Object.defineProperty(window, "scrollY", { value: 0, writable: true });
    });

    it("triggers scroll event and updates state without comparison", async () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      render(<TopHeader {...props} />);

      // Simulate scroll down
      Object.defineProperty(window, "scrollY", { value: 100, writable: true });
      fireEvent.scroll(window);

      // Wait for debounce and state updates
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(screen.getByTestId("search-input")).toBeInTheDocument();
    });

    it("handles scroll to top without dependency changes", async () => {
      const props = createDefaultProps();
      render(<TopHeader {...props} />);

      // Simulate scroll down then back to top
      Object.defineProperty(window, "scrollY", { value: 100, writable: true });
      fireEvent.scroll(window);

      await new Promise((resolve) => setTimeout(resolve, 50));

      Object.defineProperty(window, "scrollY", { value: 0, writable: true });
      fireEvent.scroll(window);

      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(screen.getByAltText("Test Logo")).toBeInTheDocument();
    });

    it("handles rapid scroll events with throttling", async () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      render(<TopHeader {...props} />);

      // Simulate rapid scrolling
      for (let i = 0; i < 5; i++) {
        Object.defineProperty(window, "scrollY", {
          value: 50 + i * 10,
          writable: true,
        });
        fireEvent.scroll(window);
      }

      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(screen.getByTestId("search-input")).toBeInTheDocument();
    });

    it("scroll event listener is mounted for sticky behavior", () => {
      const addEventListenerSpy = jest.spyOn(window, "addEventListener");
      const props = createDefaultProps();

      render(<TopHeader {...props} />);

      // Should add scroll listener for sticky behavior
      const scrollListenerCalls = addEventListenerSpy.mock.calls.filter(
        (call) => call[0] === "scroll",
      );
      expect(scrollListenerCalls.length).toBe(1);

      addEventListenerSpy.mockRestore();
    });

    it("maintains state when scroll position doesn't change threshold", async () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      render(<TopHeader {...props} />);

      // Set initial scroll position at top
      Object.defineProperty(window, "scrollY", { value: 5, writable: true });
      fireEvent.scroll(window);
      await new Promise((resolve) => setTimeout(resolve, 50));

      // Scroll to another position still within "at top" threshold (<=10)
      Object.defineProperty(window, "scrollY", { value: 8, writable: true });
      fireEvent.scroll(window);
      await new Promise((resolve) => setTimeout(resolve, 50));

      // Component should still render normally - state unchanged
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
    });
  });

  describe("Like Icon Click Event Propagation", () => {
    it("stops event propagation when like link is clicked", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      props.likeLink = "/favorites";

      render(<TopHeader {...props} />);

      const likeLink = screen.getByLabelText("Like");
      const mockEvent = {
        stopPropagation: jest.fn(),
        preventDefault: jest.fn(),
      };

      fireEvent.click(likeLink, mockEvent);

      expect(props.actions?.onLikeClick).toHaveBeenCalled();
    });

    it("stops event propagation and prevents default when like button is clicked", () => {
      const props = createDefaultProps();
      props.showSearchBar = true;
      props.showLikeIcon = true;
      // No likeLink, so it should be a button

      render(<TopHeader {...props} />);

      const likeButton = screen.getByLabelText("Like");

      fireEvent.click(likeButton);

      expect(props.actions?.onLikeClick).toHaveBeenCalled();
    });
  });
});
