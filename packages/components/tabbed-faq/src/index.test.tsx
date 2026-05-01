/// <reference types="@testing-library/jest-dom" />
import { fireEvent, render } from "@testing-library/react";
import React from "react";
import TabbedFAQ from ".";
import type { Configuration, TabbedFAQTab, WidgetHeader } from "./types";

// Mock dependencies
jest.mock("@cspl/line-title", () => {
  return {
    __esModule: true,
    default: ({ widgetHeader }: { widgetHeader?: WidgetHeader }) => {
      return (
        <div data-testid="line-title-mock">
          <h2 data-testid="line-title-title">{widgetHeader?.title}</h2>
        </div>
      );
    },
  };
});

jest.mock("@cspl/slider", () => {
  return {
    __esModule: true,
    default: ({ children }: { children: React.ReactNode }) => {
      return <div data-testid="slider-mock">{children}</div>;
    },
  };
});

jest.mock("@cspl/chip", () => {
  return {
    __esModule: true,
    default: ({
      id,
      label,
      active,
      onChipClick,
    }: {
      id: string;
      label: string;
      active: boolean;
      onChipClick?: (id: string) => void;
    }) => {
      return (
        <button
          data-testid={`chip-${id}`}
          data-active={active}
          onClick={() => onChipClick?.(id)}
        >
          {label}
        </button>
      );
    },
  };
});

const mockWidgetHeader: WidgetHeader = {
  title: "Tabbed FAQ",
};

const mockConfiguration: Configuration = {
  gap: 12,
  backgroundColor: "#ffffff",
  theme: "light",
};

const mockDarkThemeConfiguration: Configuration = {
  gap: 12,
  backgroundColor: "#1f2937",
  theme: "dark",
};

const mockTabs: TabbedFAQTab[] = [
  {
    iid: "tab1-iid",
    text: "General",
    key: "general",
    icon: "help-circle-outline",
    id: "tab1",
    items: [
      {
        id: "item1",
        title: "What is this?",
        description: "<p>This is a <strong>general</strong> question.</p>",
      },
      {
        id: "item2",
        title: "How does it work?",
        description: "<p>It works <em>great</em>!</p>",
      },
    ],
  },
  {
    iid: "tab2-iid",
    text: "Technical",
    key: "technical",
    icon: "code-outline",
    id: "tab2",
    items: [
      {
        id: "item3",
        title: "Technical question 1",
        description: "<p>Technical answer 1</p>",
      },
    ],
  },
];

describe("TabbedFAQ", () => {
  it("should render TabbedFAQ component with header", () => {
    const { getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    expect(getByText("Tabbed FAQ")).toBeInTheDocument();
  });

  it("should render tabs", () => {
    const { getByTestId } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    expect(getByTestId("chip-tab1")).toBeInTheDocument();
    expect(getByTestId("chip-tab2")).toBeInTheDocument();
  });

  it("should render first tab as active by default", () => {
    const { getByTestId } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    const firstTab = getByTestId("chip-tab1");
    expect(firstTab).toHaveAttribute("data-active", "true");
  });

  it("should render FAQ items for active tab", () => {
    const { getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    // First tab items should be visible
    expect(getByText("What is this?")).toBeInTheDocument();
    expect(getByText("How does it work?")).toBeInTheDocument();
  });

  it("should switch tabs when clicked", () => {
    const { getByTestId, getByText, queryByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    // Initially first tab is active
    expect(getByText("What is this?")).toBeInTheDocument();

    // Click second tab
    const secondTab = getByTestId("chip-tab2");
    fireEvent.click(secondTab);

    // Second tab items should be visible
    expect(getByText("Technical question 1")).toBeInTheDocument();

    // First tab items should not be visible
    expect(queryByText("What is this?")).not.toBeInTheDocument();
  });

  it("should call onTabChange when tab is switched", () => {
    const mockOnTabChange = jest.fn();
    const { getByTestId } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
        onTabChange={mockOnTabChange}
      />,
    );

    const secondTab = getByTestId("chip-tab2");
    fireEvent.click(secondTab);

    expect(mockOnTabChange).toHaveBeenCalledWith("tab2");
  });

  it("should toggle accordion items", () => {
    const { getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    const accordionButton = getByText("What is this?").closest("button");

    // Initially closed
    expect(accordionButton).toHaveAttribute("aria-expanded", "false");

    // Click to open
    fireEvent.click(accordionButton!);
    expect(accordionButton).toHaveAttribute("aria-expanded", "true");

    // Click to close
    fireEvent.click(accordionButton!);
    expect(accordionButton).toHaveAttribute("aria-expanded", "false");
  });

  it("should call onView when accordion is toggled", () => {
    const mockOnView = jest.fn();
    const { getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
        onView={mockOnView}
      />,
    );

    const accordionButton = getByText("What is this?").closest("button");
    fireEvent.click(accordionButton!);

    expect(mockOnView).toHaveBeenCalledWith(mockTabs[0].items[0], 0, "tab1");
  });

  it("should render without header when not provided", () => {
    const { queryByText } = render(
      <TabbedFAQ configuration={mockConfiguration} tabs={mockTabs} />,
    );

    expect(queryByText("Tabbed FAQ")).not.toBeInTheDocument();
  });

  it("should apply custom background color", () => {
    const customConfiguration: Configuration = {
      ...mockConfiguration,
      backgroundColor: "#ff0000",
    };

    const { container } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={customConfiguration}
        tabs={mockTabs}
      />,
    );

    const faqContainer = container.firstChild as HTMLElement;
    expect(faqContainer).toHaveStyle({ backgroundColor: "#ff0000" });
  });

  it("should apply custom gap", () => {
    const gapConfiguration: Configuration = {
      gap: 24,
    };

    const { container } = render(
      <TabbedFAQ configuration={gapConfiguration} tabs={mockTabs} />,
    );

    const itemsContainer = container.querySelector(".gap-120");
    expect(itemsContainer).toHaveStyle({ gap: "24px" });
  });

  it("should handle empty tabs array", () => {
    const { getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={[]}
      />,
    );

    expect(getByText("No FAQ tabs available.")).toBeInTheDocument();
  });

  it("should open first accordion by default when openFirstByDefault is true", () => {
    const configurationWithFirstOpen: Configuration = {
      ...mockConfiguration,
      openFirstByDefault: true,
    };

    const { getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={configurationWithFirstOpen}
        tabs={mockTabs}
      />,
    );

    const firstAccordionButton = getByText("What is this?").closest("button");
    expect(firstAccordionButton).toHaveAttribute("aria-expanded", "true");
  });

  it("should reset accordion state when switching tabs", () => {
    const configurationWithFirstOpen: Configuration = {
      ...mockConfiguration,
      openFirstByDefault: true,
    };

    const { getByTestId, getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={configurationWithFirstOpen}
        tabs={mockTabs}
      />,
    );

    // First tab, first accordion should be open
    const firstAccordionButton = getByText("What is this?").closest("button");
    expect(firstAccordionButton).toHaveAttribute("aria-expanded", "true");

    // Switch to second tab
    const secondTab = getByTestId("chip-tab2");
    fireEvent.click(secondTab);

    // Second tab, first accordion should be open
    const secondTabFirstAccordion = getByText("Technical question 1").closest(
      "button",
    );
    expect(secondTabFirstAccordion).toHaveAttribute("aria-expanded", "true");
  });

  it("should render HTML content in descriptions", () => {
    const { container } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    const strongElements = container.querySelectorAll("strong");
    expect(strongElements.length).toBeGreaterThan(0);
  });

  it("should apply dark theme styling", () => {
    const { container } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockDarkThemeConfiguration}
        tabs={mockTabs}
      />,
    );

    const faqContainer = container.firstChild as HTMLElement;
    expect(faqContainer).toHaveClass("text-white");
  });

  it("should render tabs with icons", () => {
    const { getByTestId } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    // Tabs should render (icon handling is in Chip component)
    expect(getByTestId("chip-tab1")).toBeInTheDocument();
    expect(getByTestId("chip-tab2")).toBeInTheDocument();
  });

  it("should handle tabs with leading icons in FAQ items", () => {
    const tabsWithIcons: TabbedFAQTab[] = [
      {
        iid: "tab1-iid",
        text: "General",
        key: "general",
        id: "tab1",
        items: [
          {
            id: "item1",
            title: "Question with icon",
            description: "<p>Answer with icon</p>",
            leadingIcon: "car-filled",
            leadingIconColor: "#3C8BFB",
          },
        ],
      },
    ];

    const { container } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={tabsWithIcons}
      />,
    );

    const icon = container.querySelector("i.car-filled");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveStyle({ color: "#3C8BFB" });
  });

  it("should apply custom className", () => {
    const { container } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
        className="custom-tabbed-faq-class"
      />,
    );

    const faqContainer = container.firstChild as HTMLElement;
    expect(faqContainer).toHaveClass("custom-tabbed-faq-class");
  });

  it("should handle tab with empty items array", () => {
    const tabsWithEmptyItems: TabbedFAQTab[] = [
      {
        iid: "tab1-iid",
        text: "Empty Tab",
        key: "empty",
        id: "tab1",
        items: [],
      },
    ];

    const { container } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={tabsWithEmptyItems}
      />,
    );

    const itemsContainer = container.querySelector(".gap-120");
    expect(itemsContainer?.children).toHaveLength(0);
  });

  it("should maintain accordion state within the same tab", () => {
    const { getByText } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={mockConfiguration}
        tabs={mockTabs}
      />,
    );

    const firstAccordion = getByText("What is this?").closest("button");
    const secondAccordion = getByText("How does it work?").closest("button");

    // Open first accordion
    fireEvent.click(firstAccordion!);
    expect(firstAccordion).toHaveAttribute("aria-expanded", "true");
    expect(secondAccordion).toHaveAttribute("aria-expanded", "false");

    // Open second accordion (should close first)
    fireEvent.click(secondAccordion!);
    expect(firstAccordion).toHaveAttribute("aria-expanded", "false");
    expect(secondAccordion).toHaveAttribute("aria-expanded", "true");
  });

  it("should handle configuration without gap", () => {
    const noGapConfiguration: Configuration = {
      backgroundColor: "#f0f0f0",
    };

    const { container } = render(
      <TabbedFAQ
        widgetHeader={mockWidgetHeader}
        configuration={noGapConfiguration}
        tabs={mockTabs}
      />,
    );
    const itemsContainer = container.querySelector(".gap-120");

    // Should not have gap style when gap is not specified
    expect((itemsContainer as HTMLElement)?.style.gap).toBe("");
  });

  it("should show empty state when active tab is not found", () => {
    // Create a wrapper component that can manipulate the tabs dynamically
    const TestWrapper = () => {
      const [tabs, setTabs] = React.useState<TabbedFAQTab[]>(mockTabs);

      return (
        <div>
          <button
            data-testid="remove-tabs-button"
            onClick={() => {
              // Keep tabs array but change all IDs so activeTab won't be found
              setTabs([
                {
                  iid: "new-tab-iid",
                  text: "New Tab",
                  key: "new",
                  id: "new-tab-id-that-wont-match",
                  items: [],
                },
              ]);
            }}
          >
            Change Tabs
          </button>
          <TabbedFAQ
            widgetHeader={mockWidgetHeader}
            configuration={mockConfiguration}
            tabs={tabs}
          />
        </div>
      );
    };

    const { getByText, getByTestId } = render(<TestWrapper />);

    // Initially, first tab should be active and showing items
    expect(getByText("What is this?")).toBeInTheDocument();

    // Change tabs to trigger the edge case where activeTabId doesn't match any tab
    const changeButton = getByTestId("remove-tabs-button");
    fireEvent.click(changeButton);

    // Now the component should show the empty state message
    // because the old activeTabId won't match the new tab IDs
    expect(
      getByText("No FAQ items available for this tab."),
    ).toBeInTheDocument();
  });
});
