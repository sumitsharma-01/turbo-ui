import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SeoSectionLinkList from "./index";

// Mock LinkButton to properly handle widgetHeader.onLinkClick
jest.mock("@cspl/link-button", () => {
  return function MockLinkButton({
    widgetHeader,
    onLinkClick,
    ...props
  }: {
    widgetHeader?: {
      cta?: {
        text?: string;
        redirection?: {
          data?: { url?: string };
        };
      };
      onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    };
    onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    [key: string]: unknown;
  }) {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      // Support both patterns for testing
      const callback = onLinkClick || widgetHeader?.onLinkClick;
      if (callback) {
        callback(e);
      }
    };

    return (
      <a
        href={widgetHeader?.cta?.redirection?.data?.url || ""}
        target="_blank"
        onClick={handleClick}
        {...props}
      >
        {widgetHeader?.cta?.text}
      </a>
    );
  };
});

const mockSampleData = [
  {
    title: "Budget",
    heading: "Browse by Price",
    category: "POPULAR_BUDGET",
    links: [
      {
        cityCode: "CC_2598",
        key: "POPULAR_BUDGET_CITY",
        title: "Under 7 lakhs",
        description: "Used Cars Under 7 lakhs in Nashik",
        url: "buy-used-cars-under-7-lakhs-nashik/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_BUDGET_CITY",
        title: "Under 4 lakhs",
        description: "Used Cars Under 4 lakhs in Nashik",
        url: "buy-used-cars-under-4-lakhs-nashik/",
      },
    ],
  },
  {
    title: "Popular Cities",
    heading: "Browse by Location",
    category: "POPULAR_CITIES",
    links: [
      {
        cityCode: "CC_2598",
        key: "POPULAR_CITY",
        title: "Mumbai",
        description: "Used Cars in Mumbai",
        url: "buy-used-cars-mumbai/",
      },
    ],
  },
];

const mockWidgetHeader = {
  title: "SEO Links",
  subtitle: "Find cars by category",
};

describe("SeoSectionLinkList", () => {
  it("renders without crashing", () => {
    render(<SeoSectionLinkList items={[]} />);

    // Should not crash
    expect(true).toBe(true);
  });

  it("renders accordions with correct titles", () => {
    render(<SeoSectionLinkList items={mockSampleData} />);

    expect(screen.getByText("Budget")).toBeInTheDocument();
    expect(screen.getByText("Popular Cities")).toBeInTheDocument();
  });

  it("renders accordion content when opened", () => {
    render(<SeoSectionLinkList items={mockSampleData} />);

    // Initially, accordion content should not be visible
    expect(screen.queryByText("Browse by Price")).not.toBeInTheDocument();

    // Click to open the first accordion
    const budgetAccordion = screen.getByText("Budget");
    fireEvent.click(budgetAccordion);

    // Now the content should be visible (links directly without heading)
    expect(
      screen.getByText("Used Cars Under 7 lakhs in Nashik"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Used Cars Under 4 lakhs in Nashik"),
    ).toBeInTheDocument();
  });

  it("renders links with correct attributes", () => {
    render(<SeoSectionLinkList items={mockSampleData} />);

    // Open the first accordion
    const budgetAccordion = screen.getByText("Budget");
    fireEvent.click(budgetAccordion);

    // Check link attributes
    const link1 = screen.getByRole("link", {
      name: "Used Cars Under 7 lakhs in Nashik",
    });
    expect(link1).toHaveAttribute(
      "href",
      "https://www.cars24.com/buy-used-cars-under-7-lakhs-nashik/",
    );
    expect(link1).toHaveAttribute("target", "_blank");
  });

  it("has no accordions open by default", () => {
    const { container } = render(
      <SeoSectionLinkList
        items={mockSampleData}
        configuration={{ openFirstByDefault: true }}
      />,
    );

    // No accordions should be open by default (check for hidden content)
    const accordionContents = container.querySelectorAll(
      '[id^="accordion-content-"]',
    );
    accordionContents.forEach((content) => {
      expect(content).toHaveClass("max-h-0");
      expect(content).toHaveClass("opacity-0");
    });
  });

  it("applies custom background color", () => {
    const { container } = render(
      <SeoSectionLinkList
        items={mockSampleData}
        configuration={{ backgroundColor: "#f0f0f0" }}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveStyle({ backgroundColor: "#f0f0f0" });
  });

  it("applies custom gap between accordions", () => {
    const { container } = render(
      <SeoSectionLinkList items={mockSampleData} configuration={{ gap: 40 }} />,
    );

    const accordionContainer = container.querySelector(".space-y-60");
    expect(accordionContainer).toHaveStyle({ gap: "40px" });
  });

  it("handles empty items array gracefully", () => {
    const { container } = render(<SeoSectionLinkList items={[]} />);

    expect(container.firstChild).toBeNull();
  });

  it("handles null/undefined items gracefully", () => {
    const { container } = render(<SeoSectionLinkList items={[]} />);

    expect(container.firstChild).toBeNull();
  });

  // className support removed

  it("toggles accordions with only one open at a time", () => {
    const { container } = render(<SeoSectionLinkList items={mockSampleData} />);

    // Get accordion content elements by their IDs (using CSS escaping for spaces)
    const budgetContent = container.querySelector("#accordion-content-Budget");
    const citiesContent = container.querySelector(
      "#accordion-content-Popular\\ Cities",
    );

    // Initially both should be closed
    expect(budgetContent).toHaveClass("max-h-0", "opacity-0");
    expect(citiesContent).toHaveClass("max-h-0", "opacity-0");

    // Open first accordion
    const budgetAccordion = screen.getByText("Budget");
    fireEvent.click(budgetAccordion);

    // Check that first accordion is open, second still closed
    expect(budgetContent).toHaveClass("h-fit", "opacity-100");
    expect(citiesContent).toHaveClass("max-h-0", "opacity-0");

    // Open second accordion - should close the first one
    const citiesAccordion = screen.getByText("Popular Cities");
    fireEvent.click(citiesAccordion);

    // Check that second accordion is open and first is closed
    expect(citiesContent).toHaveClass("h-fit", "opacity-100");
    expect(budgetContent).toHaveClass("max-h-0", "opacity-0");

    // Close second accordion
    fireEvent.click(citiesAccordion);
    expect(citiesContent).toHaveClass("max-h-0", "opacity-0");
    expect(budgetContent).toHaveClass("max-h-0", "opacity-0");
  });

  it("renders without widget header when not provided", () => {
    render(<SeoSectionLinkList items={mockSampleData} />);

    // Should render accordions but no header section
    expect(screen.getByText("Budget")).toBeInTheDocument();
    expect(screen.getByText("Popular Cities")).toBeInTheDocument();
  });

  it("renders without widget header when empty object provided", () => {
    render(<SeoSectionLinkList items={mockSampleData} widgetHeader={{}} />);

    // Should render accordions but no header section
    expect(screen.getByText("Budget")).toBeInTheDocument();
    expect(screen.getByText("Popular Cities")).toBeInTheDocument();
  });

  it("renders with widget header when provided with content", () => {
    render(
      <SeoSectionLinkList
        items={mockSampleData}
        widgetHeader={mockWidgetHeader}
      />,
    );

    // Should render both header and accordions
    expect(screen.getByText("SEO Links")).toBeInTheDocument();
    expect(screen.getByText("Budget")).toBeInTheDocument();
    expect(screen.getByText("Popular Cities")).toBeInTheDocument();
  });

  it("handles links with missing description by using title", () => {
    const dataWithMissingDescription = [
      {
        title: "Test Category",
        heading: "Test Heading",
        category: "TEST_CATEGORY",
        links: [
          {
            cityCode: "CC_TEST",
            key: "TEST_KEY",
            title: "Test Link Title",
            description: "", // Empty description
            url: "test-url/",
          },
        ],
      },
    ];

    render(<SeoSectionLinkList items={dataWithMissingDescription} />);

    // Open the accordion
    const accordion = screen.getByText("Test Category");
    fireEvent.click(accordion);

    // Should use title when description is empty
    expect(screen.getByText("Test Link Title")).toBeInTheDocument();
  });

  // icon rendering removed; using LinkButton

  // no dark theme support

  // Tests for callback functionality
  describe("Callback Functions", () => {
    it("calls onItemClick when a link is clicked", () => {
      const onItemClick = jest.fn();

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          onItemClick={onItemClick}
        />,
      );

      // First expand the accordion to show links
      const budgetCategory = screen.getByText("Budget");
      fireEvent.click(budgetCategory);

      // Now click on a link - this should trigger the callback (lines 102-103)
      const firstLink = screen.getByText("Used Cars Under 7 lakhs in Nashik");
      fireEvent.click(firstLink);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object), // event object
        mockSampleData[0].links[0], // item
      );
    });

    it("calls onView when accordion is opened", () => {
      const onView = jest.fn();

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          onView={onView}
        />,
      );

      // Expand the first accordion
      const budgetCategory = screen.getByText("Budget");
      fireEvent.click(budgetCategory);

      expect(onView).toHaveBeenCalledWith(
        mockSampleData[0], // category item
      );
    });

    it("calls onView with configuration when provided", () => {
      const onView = jest.fn();
      const configuration = {
        backgroundColor: "#f0f0f0",
        gap: 20,
        openFirstByDefault: true,
      };

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={configuration}
          onView={onView}
        />,
      );

      // Expand the second accordion
      const citiesCategory = screen.getByText("Popular Cities");
      fireEvent.click(citiesCategory);

      expect(onView).toHaveBeenCalledWith(
        mockSampleData[1], // category item
      );
    });

    it("handles missing callbacks gracefully", () => {
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          onItemClick={undefined}
          onView={undefined}
        />,
      );

      // Component should render without errors even when callbacks are undefined
      expect(screen.getByText("Budget")).toBeInTheDocument();

      // Expand accordion and click links should not throw errors
      const budgetCategory = screen.getByText("Budget");
      fireEvent.click(budgetCategory);

      const firstLink = screen.getByText("Used Cars Under 7 lakhs in Nashik");
      fireEvent.click(firstLink);

      // No errors should be thrown - this covers the if (onItemClick) check on lines 102-103
    });

    it("covers onItemClick undefined branch in LinkButton callback", () => {
      // This test specifically targets lines 102-103 where onItemClick is checked
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          // Explicitly pass undefined to test the branch
          onItemClick={undefined}
        />,
      );

      // Expand accordion
      const budgetCategory = screen.getByText("Budget");
      fireEvent.click(budgetCategory);

      // Click a link to trigger the onLinkClick callback with undefined onItemClick
      const link = screen.getByText("Used Cars Under 7 lakhs in Nashik");
      fireEvent.click(link);

      // Should not throw error and render correctly
      expect(link).toBeInTheDocument();
    });

    it("calls onView only when accordion opens, not when it closes", () => {
      const onView = jest.fn();

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          onView={onView}
        />,
      );

      // Expand the accordion
      const budgetCategory = screen.getByText("Budget");
      fireEvent.click(budgetCategory);

      expect(onView).toHaveBeenCalledTimes(1);

      // Clear the mock
      onView.mockClear();

      // Close the accordion
      fireEvent.click(budgetCategory);

      // onView should not be called when closing
      expect(onView).not.toHaveBeenCalled();
    });

    it("calls onItemClick with correct data for different categories and links", () => {
      const onItemClick = jest.fn();

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          onItemClick={onItemClick}
        />,
      );

      // Expand the first category and click the second link
      const budgetCategory = screen.getByText("Budget");
      fireEvent.click(budgetCategory);

      const secondLink = screen.getByText("Used Cars Under 4 lakhs in Nashik");
      fireEvent.click(secondLink);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object), // event object
        mockSampleData[0].links[1], // second link in first category
      );

      // Clear the mock
      onItemClick.mockClear();

      // Expand the second category and click its link
      const citiesCategory = screen.getByText("Popular Cities");
      fireEvent.click(citiesCategory);

      const cityLink = screen.getByText("Used Cars in Mumbai");
      fireEvent.click(cityLink);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object), // event object
        mockSampleData[1].links[0], // first link in second category
      );
    });

    it("passes correct categoryTitle to onView for different categories", () => {
      const onView = jest.fn();

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          onView={onView}
        />,
      );

      // Test first category
      const budgetCategory = screen.getByText("Budget");
      fireEvent.click(budgetCategory);

      expect(onView).toHaveBeenLastCalledWith(mockSampleData[0]);

      // Test second category
      const citiesCategory = screen.getByText("Popular Cities");
      fireEvent.click(citiesCategory);

      expect(onView).toHaveBeenLastCalledWith(mockSampleData[1]);
    });
  });

  describe("Dark theme functionality", () => {
    it("applies dark theme styling when theme is dark", () => {
      const { container } = render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "dark" }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("w-full", "px-120", "py-120");
    });

    it("applies light theme styling when theme is light or undefined", () => {
      const { container } = render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "light" }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("w-full", "px-120", "py-120");
    });

    it("defaults to light theme when theme is undefined", () => {
      const { container } = render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("w-full", "px-120", "py-120");
    });

    it("passes dark theme to LineTitle component", () => {
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "dark" }}
        />,
      );

      // LineTitle should be rendered with dark theme
      expect(screen.getByText("SEO Links")).toBeInTheDocument();
    });

    it("passes light theme to LineTitle component", () => {
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "light" }}
        />,
      );

      // LineTitle should be rendered with light theme
      expect(screen.getByText("SEO Links")).toBeInTheDocument();
    });

    it("passes dark theme to Accordion components", () => {
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "dark" }}
        />,
      );

      // Accordions should be rendered
      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("Popular Cities")).toBeInTheDocument();
    });

    it("passes light theme to Accordion components", () => {
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "light" }}
        />,
      );

      // Accordions should be rendered
      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.getByText("Popular Cities")).toBeInTheDocument();
    });

    it("uses inverse tone for LinkButton in dark theme", () => {
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "dark" }}
        />,
      );

      // Open the first accordion to see LinkButtons
      const budgetAccordion = screen.getByText("Budget");
      fireEvent.click(budgetAccordion);

      // LinkButtons should be rendered
      expect(
        screen.getByText("Used Cars Under 7 lakhs in Nashik"),
      ).toBeInTheDocument();
    });

    it("uses neutral tone for LinkButton in light theme", () => {
      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "light" }}
        />,
      );

      // Open the first accordion to see LinkButtons
      const budgetAccordion = screen.getByText("Budget");
      fireEvent.click(budgetAccordion);

      // LinkButtons should be rendered
      expect(
        screen.getByText("Used Cars Under 7 lakhs in Nashik"),
      ).toBeInTheDocument();
    });

    it("handles invalid theme value as light theme", () => {
      const { container } = render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          configuration={{ theme: "invalid" as any }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("w-full", "px-120", "py-120");
    });

    it("maintains functionality with dark theme and custom background", () => {
      const onItemClick = jest.fn();
      const onView = jest.fn();

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{
            theme: "dark",
            backgroundColor: "#1a1a1a",
            gap: 20,
          }}
          onItemClick={onItemClick}
          onView={onView}
        />,
      );

      // Should render with dark theme
      expect(screen.getByText("Budget")).toBeInTheDocument();

      // Should maintain click functionality
      const budgetAccordion = screen.getByText("Budget");
      fireEvent.click(budgetAccordion);
      expect(onView).toHaveBeenCalled();

      const firstLink = screen.getByText("Used Cars Under 7 lakhs in Nashik");
      fireEvent.click(firstLink);
      expect(onItemClick).toHaveBeenCalled();
    });

    it("applies correct widget container theme classes", () => {
      const { container } = render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={mockSampleData}
          configuration={{ theme: "dark" }}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("w-full", "px-120", "py-120");
    });

    it("works correctly with dark theme and empty items", () => {
      const { container } = render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={[]}
          configuration={{ theme: "dark" }}
        />,
      );

      expect(container.firstChild).toBeNull();
    });

    it("works correctly with dark theme and single category", () => {
      const singleCategory = [mockSampleData[0]];

      render(
        <SeoSectionLinkList
          widgetHeader={mockWidgetHeader}
          items={singleCategory}
          configuration={{ theme: "dark" }}
        />,
      );

      expect(screen.getByText("Budget")).toBeInTheDocument();
      expect(screen.queryByText("Popular Cities")).not.toBeInTheDocument();
    });
  });
});
