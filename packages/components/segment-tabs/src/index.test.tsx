import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SegmentTabs, { EmptyState } from "./index";
import type { SegmentTab, EmptyStateData } from "./index";

const mockTabs: SegmentTab[] = [
  { id: "tab1", label: "Tab 1" },
  { id: "tab2", label: "Tab 2" },
  { id: "tab3", label: "Tab 3" },
];

const mockTabsWithIcons: SegmentTab[] = [
  { id: "tab1", label: "Home", leadingIcon: "home" },
  { id: "tab2", label: "Profile", leadingIcon: "user" },
  { id: "tab3", label: "Settings", trailingIcon: "gear" },
];

describe("SegmentTabs", () => {
  const mockOnTabChange = jest.fn();

  beforeEach(() => {
    mockOnTabChange.mockClear();
  });

  it("renders all tabs correctly", () => {
    render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
      />,
    );
    expect(screen.getByText("Tab 1")).toBeInTheDocument();
    expect(screen.getByText("Tab 2")).toBeInTheDocument();
    expect(screen.getByText("Tab 3")).toBeInTheDocument();
  });

  it("renders specified active tab", () => {
    render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab2"
        onTabChange={mockOnTabChange}
      />,
    );
    const secondTab = screen.getByText("Tab 2").closest("button");
    expect(secondTab).toHaveClass("text-slate-900");
  });

  it("calls onTabChange when tab is clicked", () => {
    const handleTabChange = jest.fn();
    render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={handleTabChange}
      />,
    );

    const secondTab = screen.getByText("Tab 2");
    fireEvent.click(secondTab);

    expect(handleTabChange).toHaveBeenCalledWith("tab2");
  });

  it("does not call onTabChange when disabled tab is clicked", () => {
    const handleTabChange = jest.fn();
    const tabsWithDisabled = [
      ...mockTabs,
      { id: "tab4", label: "Disabled Tab", disabled: true },
    ];
    render(
      <SegmentTabs
        tabs={tabsWithDisabled}
        activeTabId="tab1"
        onTabChange={handleTabChange}
      />,
    );

    const disabledTab = screen.getByText("Disabled Tab");
    fireEvent.click(disabledTab);

    expect(handleTabChange).not.toHaveBeenCalledWith("tab4");
  });

  it("applies light variant styling", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        variant="light"
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("bg-slate-100");
  });

  it("applies dark variant styling", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        variant="dark"
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("bg-slate-900");
  });

  it("applies brand variant styling", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        variant="brand"
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("bg-slate-100");
  });

  it("applies brand variant with white text on active tab", () => {
    render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        variant="brand"
      />,
    );
    const activeTab = screen.getByText("Tab 1").closest("button");
    expect(activeTab).toHaveClass("text-white-500");
  });

  it("applies size classes correctly - small", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        size="sm"
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("rounded-xl");
  });

  it("applies size classes correctly - medium", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        size="md"
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("rounded-2xl");
  });

  it("applies size classes correctly - large", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        size="lg"
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("rounded-2xl");
  });

  it("is always full width", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("w-full");
  });

  it("applies custom className", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        className="custom-class"
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("custom-class");
  });

  it("renders leading icons correctly", () => {
    render(
      <SegmentTabs
        tabs={mockTabsWithIcons}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
      />,
    );
    const homeTab = screen.getByText("Home").closest("button");
    const iconSpan = homeTab?.querySelector(".icon-home");
    expect(iconSpan).toBeInTheDocument();
  });

  it("renders trailing icons correctly", () => {
    render(
      <SegmentTabs
        tabs={mockTabsWithIcons}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
      />,
    );
    const settingsTab = screen.getByText("Settings").closest("button");
    const iconSpan = settingsTab?.querySelector(".icon-gear");
    expect(iconSpan).toBeInTheDocument();
  });

  it("renders label in span tag", () => {
    render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
      />,
    );
    const label = screen.getByText("Tab 1");
    expect(label.tagName).toBe("SPAN");
  });

  it("disabled tab has correct styling", () => {
    const tabsWithDisabled = [
      { id: "tab1", label: "Tab 1", disabled: true },
      { id: "tab2", label: "Tab 2" },
    ];
    render(
      <SegmentTabs
        tabs={tabsWithDisabled}
        activeTabId="tab2"
        onTabChange={mockOnTabChange}
      />,
    );

    const disabledTab = screen.getByText("Tab 1").closest("button");
    expect(disabledTab).toHaveClass("opacity-50", "cursor-not-allowed");
    expect(disabledTab).toBeDisabled();
  });

  it("handles multiple tabs with mixed states", () => {
    const complexTabs = [
      { id: "tab1", label: "Active", leadingIcon: "check" },
      { id: "tab2", label: "Normal" },
      { id: "tab3", label: "Disabled", disabled: true },
      {
        id: "tab4",
        label: "With Icons",
        leadingIcon: "star",
        trailingIcon: "arrow",
      },
    ];

    render(
      <SegmentTabs
        tabs={complexTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
      />,
    );

    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Normal")).toBeInTheDocument();
    expect(screen.getByText("Disabled")).toBeInTheDocument();
    expect(screen.getByText("With Icons")).toBeInTheDocument();
  });

  it("prefers key over id for identification (backend format)", () => {
    const handleTabChange = jest.fn();
    const backendTabs = [
      {
        id: "94dbd659-8ea4-4a19-8b32-2171e9c97c54",
        key: "alerts",
        label: "Alerts",
        emptyData: {},
      },
      {
        id: "35e65d27-0958-4690-917d-9830c10b5a21",
        key: "orders",
        label: "Orders",
        emptyData: {},
      },
    ];

    render(
      <SegmentTabs
        tabs={backendTabs}
        activeTabId="alerts"
        onTabChange={handleTabChange}
      />,
    );

    // Click on Orders tab
    const ordersTab = screen.getByText("Orders");
    fireEvent.click(ordersTab);

    // Should call with 'orders' (key) not the UUID
    expect(handleTabChange).toHaveBeenCalledWith("orders");
  });

  it("uses id when key is not present", () => {
    const handleTabChange = jest.fn();
    const tabsWithoutKey = [
      { id: "tab1", label: "Tab 1" },
      { id: "tab2", label: "Tab 2" },
    ];

    render(
      <SegmentTabs
        tabs={tabsWithoutKey}
        activeTabId="tab1"
        onTabChange={handleTabChange}
      />,
    );

    const secondTab = screen.getByText("Tab 2");
    fireEvent.click(secondTab);

    expect(handleTabChange).toHaveBeenCalledWith("tab2");
  });

  it("applies rounded-full when rounded prop is true", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        rounded={true}
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("rounded-full");
  });

  it("applies default rounded classes when rounded prop is false", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
        rounded={false}
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("rounded-2xl");
  });

  it("applies default rounded classes when rounded prop is not provided", () => {
    const { container } = render(
      <SegmentTabs
        tabs={mockTabs}
        activeTabId="tab1"
        onTabChange={mockOnTabChange}
      />,
    );
    const tabsContainer = container.querySelector(".flex");
    expect(tabsContainer).toHaveClass("rounded-2xl");
  });
});

describe("EmptyState", () => {
  const mockEmptyStateData: EmptyStateData = {
    media: {
      url: "https://example.com/empty-state.png",
      aspectRatio: 1,
      type: "IMAGE",
    },
    title: "You're all caught up!",
    description: "There are no alerts right now. Check back later for updates.",
  };

  it("renders empty state with all elements", () => {
    render(<EmptyState data={mockEmptyStateData} />);

    expect(screen.getByText("You're all caught up!")).toBeInTheDocument();
    expect(
      screen.getByText(
        "There are no alerts right now. Check back later for updates.",
      ),
    ).toBeInTheDocument();
  });

  it("renders image with correct src and alt text", () => {
    render(<EmptyState data={mockEmptyStateData} />);

    const image = screen.getByAltText("You're all caught up!");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/empty-state.png");
  });

  it("applies correct aspect ratio to image", () => {
    const { container } = render(<EmptyState data={mockEmptyStateData} />);

    const image = container.querySelector("img");
    expect(image).toHaveStyle({ aspectRatio: "1" });
  });

  it("handles different aspect ratios", () => {
    const dataWithDifferentRatio: EmptyStateData = {
      ...mockEmptyStateData,
      media: { ...mockEmptyStateData.media, aspectRatio: 16 / 9 },
    };
    const { container } = render(<EmptyState data={dataWithDifferentRatio} />);

    const image = container.querySelector("img");
    expect(image).toHaveStyle({ aspectRatio: String(16 / 9) });
  });

  it("renders without image if url is empty", () => {
    const dataWithoutImage: EmptyStateData = {
      ...mockEmptyStateData,
      media: { ...mockEmptyStateData.media, url: "" },
    };
    const { container } = render(<EmptyState data={dataWithoutImage} />);

    const image = container.querySelector("img");
    expect(image).not.toBeInTheDocument();
  });

  it("renders without title if title is empty", () => {
    const dataWithoutTitle: EmptyStateData = {
      ...mockEmptyStateData,
      title: "",
    };
    render(<EmptyState data={dataWithoutTitle} />);

    const title = screen.queryByRole("heading");
    expect(title).not.toBeInTheDocument();
  });

  it("renders without description if description is empty", () => {
    const dataWithoutDescription: EmptyStateData = {
      ...mockEmptyStateData,
      description: "",
    };
    render(<EmptyState data={dataWithoutDescription} />);

    expect(
      screen.queryByText(
        "There are no alerts right now. Check back later for updates.",
      ),
    ).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <EmptyState data={mockEmptyStateData} className="custom-empty-class" />,
    );

    const emptyStateContainer = container.querySelector(".flex");
    expect(emptyStateContainer).toHaveClass("custom-empty-class");
  });

  it("renders title as h3 element", () => {
    render(<EmptyState data={mockEmptyStateData} />);

    const title = screen.getByText("You're all caught up!");
    expect(title.tagName).toBe("H3");
  });

  it("renders description as p element", () => {
    render(<EmptyState data={mockEmptyStateData} />);

    const description = screen.getByText(
      "There are no alerts right now. Check back later for updates.",
    );
    expect(description.tagName).toBe("P");
  });

  it("integrates with SegmentTab type (emptyData field)", () => {
    const tabsWithEmptyData: SegmentTab[] = [
      {
        id: "94dbd659-8ea4-4a19-8b32-2171e9c97c54",
        key: "alerts",
        label: "Alerts",
        emptyData: mockEmptyStateData,
      },
    ];

    // Should not throw type errors
    expect(tabsWithEmptyData[0].emptyData).toBeDefined();
    expect(tabsWithEmptyData[0].emptyData?.title).toBe("You're all caught up!");
  });
});
