import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TabbedTopHeader from "./index";

describe("TabbedTopHeader", () => {
  it("renders without crashing", () => {
    const { container } = render(<TabbedTopHeader />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders with background color", () => {
    const { container } = render(<TabbedTopHeader backgroundColor="#4736fe" />);
    const element = container.firstChild as HTMLElement;
    expect(element).toHaveStyle({ backgroundColor: "#4736fe" });
  });

  it("renders tabs correctly", () => {
    const tabs = [
      { id: "1", text: "Tab 1", active: true },
      { id: "2", text: "Tab 2", active: false },
    ];
    render(<TabbedTopHeader tabs={tabs} />);
    expect(screen.getByText("Tab 1")).toBeInTheDocument();
    expect(screen.getByText("Tab 2")).toBeInTheDocument();
  });

  it("renders chip style tabs", () => {
    const tabs = [
      { id: "1", text: "Chip 1", active: true },
      { id: "2", text: "Chip 2", active: false },
    ];
    render(<TabbedTopHeader tabs={tabs} tabStyle="chip" />);
    expect(screen.getByText("Chip 1")).toBeInTheDocument();
    expect(screen.getByText("Chip 2")).toBeInTheDocument();
  });

  it("renders search input when showSearch is true", () => {
    const { container } = render(
      <TabbedTopHeader showSearch searchPlaceholder="Search here" />,
    );
    const searchInput = container.querySelector(
      'input[placeholder="Search here"]',
    );
    expect(searchInput).toBeInTheDocument();
  });

  it("renders action icon when showActionIcon is true", () => {
    const tabs = [{ id: "1", text: "Tab 1", active: true }];
    const { container } = render(
      <TabbedTopHeader tabs={tabs} showSearch showActionIcon />,
    );
    const actionButtons = container.querySelectorAll("button");
    // Should have at least 2 buttons: tab button and action icon button
    expect(actionButtons.length).toBeGreaterThan(1);
  });

  it("renders banner content", () => {
    const banner = {
      content: <div>Banner Content</div>,
      size: "small" as const,
    };
    render(<TabbedTopHeader banner={banner} />);
    expect(screen.getByText("Banner Content")).toBeInTheDocument();
  });

  it("renders filters bar when filters are provided", () => {
    const filters = [
      { id: "1", label: "Filter 1" },
      { id: "2", label: "Filter 2" },
    ];
    render(<TabbedTopHeader filters={filters} />);
    expect(screen.getByText("Filter 1")).toBeInTheDocument();
    expect(screen.getByText("Filter 2")).toBeInTheDocument();
  });

  it("renders filters with icons", () => {
    const filters = [
      { id: "1", label: "Filter with Icon", icon: "icon-class" },
    ];
    const { container } = render(<TabbedTopHeader filters={filters} />);
    expect(screen.getByText("Filter with Icon")).toBeInTheDocument();
    const iconSpan = container.querySelector(".icon-class");
    expect(iconSpan).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<TabbedTopHeader className="custom-class" />);
    const element = container.firstChild as HTMLElement;
    expect(element).toHaveClass("custom-class");
  });

  it("renders with default background when backgroundColor is undefined", () => {
    const { container } = render(<TabbedTopHeader />);
    const element = container.firstChild as HTMLElement;
    expect(element).toHaveClass("bg-brand-blue-500");
  });

  it("renders large banner correctly", () => {
    const banner = {
      content: <div>Large Banner</div>,
      size: "large" as const,
    };
    render(<TabbedTopHeader banner={banner} />);
    expect(screen.getByText("Large Banner")).toBeInTheDocument();
  });

  it("handles tab clicks", () => {
    const handleClick = jest.fn();
    const tabs = [
      { id: "1", text: "Clickable Tab", active: false, onClick: handleClick },
    ];
    render(<TabbedTopHeader tabs={tabs} />);
    const tab = screen.getByText("Clickable Tab");
    tab.click();
    expect(handleClick).toHaveBeenCalled();
  });

  it("renders tabs with images", () => {
    const tabs = [
      {
        id: "1",
        text: "Tab with Image",
        active: true,
        image: "test-image.jpg",
      },
    ];
    const { container } = render(<TabbedTopHeader tabs={tabs} />);
    const image = container.querySelector('img[alt="Tab with Image"]');
    expect(image).toBeInTheDocument();
  });
});
