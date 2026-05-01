import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BottomTabBar from "./index";
import type { NavItem } from "./types";

const mockScrollDirection = jest.fn();
mockScrollDirection.mockReturnValue(true);

jest.mock("@/utils/use-scroll-direction", () => ({
  __esModule: true,
  default: () => mockScrollDirection(),
}));

const mockNavItems: NavItem[] = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline",
    activeIcon: "home-round-door-filled",
  },
  { id: "search", label: "Search", icon: "magnifying-glass-outline" },
  {
    id: "profile",
    label: "Profile",
    icon: "people-circle-user-circle-avatar-profile-outline",
  },
];

describe("BottomTabBar", () => {
  beforeEach(() => {
    mockScrollDirection.mockReturnValue(true);
  });
  describe("rendering", () => {
    it("renders with nav items", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      expect(screen.getByLabelText("Home")).toBeInTheDocument();
      expect(screen.getByLabelText("Search")).toBeInTheDocument();
      expect(screen.getByLabelText("Profile")).toBeInTheDocument();
    });

    it("renders empty when no nav items provided", () => {
      render(<BottomTabBar />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("renders a nav element", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      expect(screen.getByRole("navigation")).toBeInTheDocument();
    });

    it("renders correct number of buttons matching navItems length", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      expect(screen.getAllByRole("button")).toHaveLength(mockNavItems.length);
    });

    it("renders label text for each nav item", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Search")).toBeInTheDocument();
      expect(screen.getByText("Profile")).toBeInTheDocument();
    });

    it("renders icon elements for each nav item", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      const buttons = screen.getAllByRole("button");
      buttons.forEach((button) => {
        const icon = button.querySelector("i");
        expect(icon).toBeInTheDocument();
      });
    });

    it("renders all buttons with type=button", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      const buttons = screen.getAllByRole("button");
      buttons.forEach((button) => {
        expect(button).toHaveAttribute("type", "button");
      });
    });
  });

  describe("active tab", () => {
    it("highlights active tab with aria-pressed", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="search" />);

      expect(screen.getByLabelText("Search")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      expect(screen.getByLabelText("Home")).toHaveAttribute(
        "aria-pressed",
        "false",
      );
      expect(screen.getByLabelText("Profile")).toHaveAttribute(
        "aria-pressed",
        "false",
      );
    });

    it("applies light surface background to active tab", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const homeButton = screen.getByLabelText("Home");
      expect(homeButton).toHaveClass("bg-lego-color-surface-light-rest");
    });

    it("does not apply light surface background to inactive tabs", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const searchButton = screen.getByLabelText("Search");
      expect(searchButton).not.toHaveClass("bg-lego-color-surface-light-rest");
    });

    it("applies transparent background to inactive tabs", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const searchButton = screen.getByLabelText("Search");
      expect(searchButton).toHaveClass("bg-transparent");
    });

    it("marks all tabs inactive when no activeTab is provided", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      const buttons = screen.getAllByRole("button");
      buttons.forEach((button) => {
        expect(button).toHaveAttribute("aria-pressed", "false");
        expect(button).toHaveClass("bg-transparent");
        expect(button).not.toHaveClass("bg-lego-color-surface-light-rest");
      });
    });

    it("marks all tabs inactive when activeTab does not match any item", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="nonexistent" />);

      const buttons = screen.getAllByRole("button");
      buttons.forEach((button) => {
        expect(button).toHaveAttribute("aria-pressed", "false");
        expect(button).not.toHaveClass("bg-lego-color-surface-light-rest");
      });
    });
  });

  describe("icon variants", () => {
    it("applies brand primary color to active tab icon", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const homeButton = screen.getByLabelText("Home");
      const icon = homeButton.querySelector("i");
      expect(icon).toHaveClass("text-lego-color-icon-brand-primary-rest");
    });

    it("applies white color to inactive tab icon", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const searchButton = screen.getByLabelText("Search");
      const icon = searchButton.querySelector("i");
      expect(icon).toHaveClass("text-white");
    });

    it("uses activeIcon when item is active and activeIcon is provided", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const homeButton = screen.getByLabelText("Home");
      const icon = homeButton.querySelector("i");
      expect(icon).toHaveClass("home-round-door-filled");
    });

    it("falls back to regular icon when item is active but no activeIcon", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="search" />);

      const searchButton = screen.getByLabelText("Search");
      const icon = searchButton.querySelector("i");
      expect(icon).toHaveClass("magnifying-glass-outline");
    });

    it("uses regular icon when item is inactive even if activeIcon exists", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="search" />);

      const homeButton = screen.getByLabelText("Home");
      const icon = homeButton.querySelector("i");
      expect(icon).toHaveClass("home-round-door-outline");
    });
  });

  describe("label variants", () => {
    it("applies brand primary text color to active tab label", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const label = screen.getByText("Home");
      expect(label).toHaveClass("text-lego-color-text-brand-primary-rest");
    });

    it("applies white text to inactive tab label", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      const label = screen.getByText("Search");
      expect(label).toHaveClass("text-white");
    });
  });

  describe("interactions", () => {
    it("calls onTabChange when tab is clicked", () => {
      const mockOnTabChange = jest.fn();
      render(
        <BottomTabBar
          navItems={mockNavItems}
          activeTab="home"
          onTabChange={mockOnTabChange}
        />,
      );

      fireEvent.click(screen.getByLabelText("Search"));
      expect(mockOnTabChange).toHaveBeenCalledWith("search");
    });

    it("calls onTabChange with correct id for each tab", () => {
      const mockOnTabChange = jest.fn();
      render(
        <BottomTabBar
          navItems={mockNavItems}
          activeTab="home"
          onTabChange={mockOnTabChange}
        />,
      );

      fireEvent.click(screen.getByLabelText("Search"));
      fireEvent.click(screen.getByLabelText("Profile"));
      fireEvent.click(screen.getByLabelText("Home"));

      expect(mockOnTabChange).toHaveBeenCalledTimes(3);
      expect(mockOnTabChange).toHaveBeenNthCalledWith(1, "search");
      expect(mockOnTabChange).toHaveBeenNthCalledWith(2, "profile");
      expect(mockOnTabChange).toHaveBeenNthCalledWith(3, "home");
    });

    it("does not throw when onTabChange is not provided", () => {
      render(<BottomTabBar navItems={mockNavItems} activeTab="home" />);

      expect(() => {
        fireEvent.click(screen.getByLabelText("Search"));
      }).not.toThrow();
    });
  });

  describe("home indicator", () => {
    it("renders home indicator when showHomeIndicator is true", () => {
      const { container } = render(
        <BottomTabBar navItems={mockNavItems} showHomeIndicator />,
      );

      const indicator = container.querySelector(
        ".bg-lego-color-surface-dark-rest",
      );
      expect(indicator).toBeInTheDocument();
    });

    it("does not render home indicator by default", () => {
      const { container } = render(<BottomTabBar navItems={mockNavItems} />);

      const indicator = container.querySelector(
        ".bg-lego-color-surface-dark-rest",
      );
      expect(indicator).not.toBeInTheDocument();
    });

    it("does not render home indicator when showHomeIndicator is false", () => {
      const { container } = render(
        <BottomTabBar navItems={mockNavItems} showHomeIndicator={false} />,
      );

      const indicator = container.querySelector(
        ".bg-lego-color-surface-dark-rest",
      );
      expect(indicator).not.toBeInTheDocument();
    });

    it("home indicator has rounded-full styling", () => {
      const { container } = render(
        <BottomTabBar navItems={mockNavItems} showHomeIndicator />,
      );

      const indicator = container.querySelector(
        ".bg-lego-color-surface-dark-rest",
      );
      expect(indicator).toHaveClass("rounded-full");
    });
  });

  describe("layout and positioning", () => {
    it("maintains fixed positioning", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      const container = screen.getByTestId("bottom-tab-bar");
      expect(container).toHaveClass(
        "fixed",
        "bottom-0",
        "left-0",
        "right-0",
        "z-50",
      );
    });

    it("applies transition classes for animations", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      const container = screen.getByTestId("bottom-tab-bar");
      expect(container).toHaveClass(
        "transition-transform",
        "duration-300",
        "ease-out",
        "will-change-transform",
      );
    });

    it("applies custom className", () => {
      render(<BottomTabBar navItems={mockNavItems} className="custom-class" />);

      const container = screen.getByTestId("bottom-tab-bar");
      expect(container).toHaveClass("custom-class");
    });
  });

  describe("scroll behavior", () => {
    it("does not hide when hideOnScroll is false", () => {
      render(<BottomTabBar navItems={mockNavItems} hideOnScroll={false} />);

      const container = screen.getByTestId("bottom-tab-bar");
      expect(container).not.toHaveClass("translate-y-full");
      expect(container).toHaveClass("translate-y-0");
    });

    it("shows translate-y-0 by default when visible", () => {
      render(<BottomTabBar navItems={mockNavItems} />);

      const container = screen.getByTestId("bottom-tab-bar");
      expect(container).toHaveClass("translate-y-0");
    });

    it("hides with translate-y-full when scrolling down and hideOnScroll is true", () => {
      mockScrollDirection.mockReturnValue(false);

      render(<BottomTabBar navItems={mockNavItems} hideOnScroll />);

      const container = screen.getByTestId("bottom-tab-bar");
      expect(container).toHaveClass("translate-y-full");
      expect(container).not.toHaveClass("translate-y-0");
    });

    it("does not hide on scroll down when hideOnScroll is false", () => {
      mockScrollDirection.mockReturnValue(false);

      render(<BottomTabBar navItems={mockNavItems} hideOnScroll={false} />);

      const container = screen.getByTestId("bottom-tab-bar");
      expect(container).not.toHaveClass("translate-y-full");
      expect(container).toHaveClass("translate-y-0");
    });
  });
});
