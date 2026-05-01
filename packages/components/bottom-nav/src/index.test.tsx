import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BottomNav from "./index";
import type { NavItem } from "./index";

// Mock window.scrollY and related functions
Object.defineProperty(window, "scrollY", {
  value: 0,
  writable: true,
});

// Mock requestAnimationFrame
global.requestAnimationFrame = jest.fn((cb) => {
  cb(0);
  return 0;
});

// Mock navigation items for testing
const mockNavItems: NavItem[] = [
  { id: "home", label: "Home", icon: "icon-home" },
  { id: "search", label: "Search", icon: "icon-search" },
  { id: "profile", label: "Profile", icon: "icon-user" },
];

describe("BottomNav", () => {
  it("renders with default nav items", () => {
    render(<BottomNav />);

    // nothing should be rendered
    expect(screen.queryByLabelText("Home")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Search")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Profile")).not.toBeInTheDocument();
  });

  it("renders with custom nav items", () => {
    render(<BottomNav navItems={mockNavItems} />);

    expect(screen.getByLabelText("Home")).toBeInTheDocument();
    expect(screen.getByLabelText("Search")).toBeInTheDocument();
    expect(screen.getByLabelText("Profile")).toBeInTheDocument();

    // Should not render default items
    expect(screen.queryByLabelText("Explore")).not.toBeInTheDocument();
  });

  it("applies light theme styling by default", () => {
    render(<BottomNav navItems={mockNavItems} />);
    const nav = screen.getByRole("navigation");

    expect(nav).toHaveClass("bg-white", "border-gray-200");
  });

  it("applies dark theme styling when theme is dark", () => {
    render(<BottomNav navItems={mockNavItems} theme="dark" />);
    const nav = screen.getByRole("navigation");

    expect(nav).toHaveClass("bg-slate-900", "border-slate-700");
  });

  it("highlights active tab correctly", () => {
    render(<BottomNav navItems={mockNavItems} activeTab="search" />);

    const searchButton = screen.getByLabelText("Search");
    expect(searchButton).toHaveAttribute("aria-pressed", "true");

    const homeButton = screen.getByLabelText("Home");
    expect(homeButton).toHaveAttribute("aria-pressed", "false");
  });

  it("calls onTabChange with tabId and event when tab is clicked", () => {
    const mockOnTabChange = jest.fn();
    render(
      <BottomNav
        navItems={mockNavItems}
        activeTab="home"
        onTabChange={mockOnTabChange}
      />,
    );

    const searchButton = screen.getByLabelText("Search");
    fireEvent.click(searchButton);

    expect(mockOnTabChange).toHaveBeenCalledWith("search", expect.any(Object));
  });

  it("shows active indicator for active tab", () => {
    render(<BottomNav navItems={mockNavItems} activeTab="home" />);

    const homeButton = screen.getByLabelText("Home");
    const indicator = homeButton.querySelector("div");

    expect(indicator).toHaveClass("absolute", "-top-px", "w-full", "h-0.5");
  });

  it("applies custom className", () => {
    render(<BottomNav navItems={mockNavItems} className="custom-nav" />);
    const nav = screen.getByRole("navigation");

    expect(nav).toHaveClass("custom-nav");
  });

  it("renders icon classes correctly", () => {
    render(<BottomNav navItems={mockNavItems} />);

    const homeButton = screen.getByLabelText("Home");
    const icon = homeButton.querySelector("i");

    expect(icon).toHaveClass("icon-home", "w-6", "h-6", "mb-1");
  });

  it("applies correct text styling", () => {
    render(<BottomNav navItems={mockNavItems} activeTab="home" />);

    const label = screen.getByText("Home");

    expect(label).toHaveClass("text-xs", "font-semibold", "leading-[130%]");
  });

  it("handles hideOnScroll prop", () => {
    render(<BottomNav navItems={mockNavItems} hideOnScroll={false} />);
    const nav = screen.getByRole("navigation");

    // Should not have translate-y-full class when hideOnScroll is false
    expect(nav).not.toHaveClass("translate-y-full");
  });

  it("maintains fixed positioning and z-index", () => {
    render(<BottomNav navItems={mockNavItems} />);
    const nav = screen.getByRole("navigation");

    expect(nav).toHaveClass("fixed", "bottom-0", "left-0", "right-0", "z-50");
  });

  it("applies transition classes for animations", () => {
    render(<BottomNav navItems={mockNavItems} />);
    const nav = screen.getByRole("navigation");

    expect(nav).toHaveClass(
      "transition-transform",
      "duration-300",
      "ease-out",
      "will-change-transform",
    );
  });

  it("uses selectedIcon for active tab when provided", () => {
    const itemsWithSelectedIcon: NavItem[] = [
      {
        id: "home",
        label: "Home",
        icon: "icon-home-outline",
        selectedIcon: "icon-home-filled",
      },
      { id: "search", label: "Search", icon: "icon-search" },
    ];
    render(<BottomNav navItems={itemsWithSelectedIcon} activeTab="home" />);

    const homeButton = screen.getByLabelText("Home");
    const icon = homeButton.querySelector("i");
    expect(icon).toHaveClass("icon-home-filled");

    const searchButton = screen.getByLabelText("Search");
    const searchIcon = searchButton.querySelector("i");
    expect(searchIcon).toHaveClass("icon-search");
  });

  it("uses icon when selectedIcon not provided", () => {
    render(<BottomNav navItems={mockNavItems} activeTab="home" />);
    const homeButton = screen.getByLabelText("Home");
    const icon = homeButton.querySelector("i");
    expect(icon).toHaveClass("icon-home");
  });

  it("applies color and selectedColor as inline styles when provided", () => {
    const itemsWithColors: NavItem[] = [
      {
        id: "home",
        label: "Home",
        icon: "icon-home",
        color: "#90A1B9",
        selectedColor: "#4736FE",
      },
      {
        id: "search",
        label: "Search",
        icon: "icon-search",
        color: "#90A1B9",
        selectedColor: "#4736FE",
      },
    ];
    render(<BottomNav navItems={itemsWithColors} activeTab="home" />);

    const homeButton = screen.getByLabelText("Home");
    const icon = homeButton.querySelector("i");
    const label = homeButton.querySelector("span");
    expect(icon).toHaveStyle({ color: "rgb(71, 54, 254)" });
    expect(label).toHaveStyle({ color: "rgb(71, 54, 254)" });

    const searchButton = screen.getByLabelText("Search");
    const searchIcon = searchButton.querySelector("i");
    const searchLabel = searchButton.querySelector("span");
    expect(searchIcon).toHaveStyle({ color: "rgb(144, 161, 185)" });
    expect(searchLabel).toHaveStyle({ color: "rgb(144, 161, 185)" });
  });

  it("uses CSS module gradient and --indicator-via when item has selectedColor", () => {
    const itemsWithSelectedColor: NavItem[] = [
      {
        id: "home",
        label: "Home",
        icon: "icon-home",
        selectedColor: "#4736FE",
      },
      { id: "search", label: "Search", icon: "icon-search" },
    ];
    render(
      <BottomNav
        navItems={itemsWithSelectedColor}
        activeTab="home"
        theme="light"
      />,
    );

    const homeButton = screen.getByLabelText("Home");
    const indicator = homeButton.querySelector("div");
    expect(indicator).toBeInTheDocument();
    // With selectedColor, indicator uses CSS module gradient and custom --indicator-via
    expect(indicator).toHaveStyle({ ["--indicator-via" as string]: "#4736FE" });
  });

  it("uses dark theme CSS module gradient when item has selectedColor and theme is dark", () => {
    const itemsWithSelectedColor: NavItem[] = [
      {
        id: "home",
        label: "Home",
        icon: "icon-home",
        selectedColor: "#4736FE",
      },
      { id: "search", label: "Search", icon: "icon-search" },
    ];
    render(
      <BottomNav
        navItems={itemsWithSelectedColor}
        activeTab="home"
        theme="dark"
      />,
    );

    const homeButton = screen.getByLabelText("Home");
    const indicator = homeButton.querySelector("div");
    expect(indicator).toBeInTheDocument();
    expect(indicator).toHaveStyle({ ["--indicator-via" as string]: "#4736FE" });
  });

  it("uses Tailwind gradient for indicator when item has no selectedColor", () => {
    render(<BottomNav navItems={mockNavItems} activeTab="home" />);
    const homeButton = screen.getByLabelText("Home");
    const indicator = homeButton.querySelector("div");
    expect(indicator).toHaveClass("absolute", "-top-px", "w-full", "h-0.5");
  });

  it("renders as <a> tags when href is provided", () => {
    const linkNavItems: NavItem[] = [
      { id: "home", label: "Home", icon: "icon-home", href: "/" },
      { id: "search", label: "Search", icon: "icon-search", href: "/search" },
      {
        id: "profile",
        label: "Profile",
        icon: "icon-user",
        href: "/profile",
      },
    ];
    render(<BottomNav navItems={linkNavItems} activeTab="home" />);

    const homeLink = screen.getByLabelText("Home");
    expect(homeLink.tagName).toBe("A");
    expect(homeLink).toHaveAttribute("href", "/");

    const searchLink = screen.getByLabelText("Search");
    expect(searchLink.tagName).toBe("A");
    expect(searchLink).toHaveAttribute("href", "/search");
  });

  it("uses aria-current='page' on active <a> tag", () => {
    const linkNavItems: NavItem[] = [
      { id: "home", label: "Home", icon: "icon-home", href: "/" },
      { id: "search", label: "Search", icon: "icon-search", href: "/search" },
    ];
    render(<BottomNav navItems={linkNavItems} activeTab="home" />);

    const homeLink = screen.getByLabelText("Home");
    expect(homeLink).toHaveAttribute("aria-current", "page");

    const searchLink = screen.getByLabelText("Search");
    expect(searchLink).not.toHaveAttribute("aria-current");
  });

  it("calls onTabChange with tabId and event when <a> tag is clicked", () => {
    const mockOnTabChange = jest.fn();
    const linkNavItems: NavItem[] = [
      { id: "home", label: "Home", icon: "icon-home", href: "/" },
      { id: "search", label: "Search", icon: "icon-search", href: "/search" },
    ];
    render(
      <BottomNav
        navItems={linkNavItems}
        activeTab="home"
        onTabChange={mockOnTabChange}
      />,
    );

    const searchLink = screen.getByLabelText("Search");
    fireEvent.click(searchLink);

    expect(mockOnTabChange).toHaveBeenCalledWith("search", expect.any(Object));
  });

  it("allows parent to preventDefault on <a> tag click", () => {
    const mockOnTabChange = jest.fn((_, e: React.MouseEvent) => {
      e.preventDefault();
    });
    const linkNavItems: NavItem[] = [
      { id: "home", label: "Home", icon: "icon-home", href: "/" },
      { id: "search", label: "Search", icon: "icon-search", href: "/search" },
    ];
    render(
      <BottomNav
        navItems={linkNavItems}
        activeTab="home"
        onTabChange={mockOnTabChange}
      />,
    );

    const searchLink = screen.getByLabelText("Search");
    fireEvent.click(searchLink);

    expect(mockOnTabChange).toHaveBeenCalledWith("search", expect.any(Object));
    const event = mockOnTabChange.mock.calls[0][1];
    expect(event.defaultPrevented).toBe(true);
  });

  it("renders as <button> when href is not provided", () => {
    render(<BottomNav navItems={mockNavItems} activeTab="home" />);

    const homeButton = screen.getByLabelText("Home");
    expect(homeButton.tagName).toBe("BUTTON");
    expect(homeButton).not.toHaveAttribute("href");
  });

  it("supports mixed href and non-href items", () => {
    const mixedNavItems: NavItem[] = [
      { id: "home", label: "Home", icon: "icon-home", href: "/" },
      { id: "search", label: "Search", icon: "icon-search" },
    ];
    render(<BottomNav navItems={mixedNavItems} />);

    const homeLink = screen.getByLabelText("Home");
    expect(homeLink.tagName).toBe("A");
    expect(homeLink).toHaveAttribute("href", "/");

    const searchButton = screen.getByLabelText("Search");
    expect(searchButton.tagName).toBe("BUTTON");
  });
});
