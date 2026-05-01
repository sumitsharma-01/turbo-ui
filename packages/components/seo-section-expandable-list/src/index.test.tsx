import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import SeoSectionExpandableList from "./index";

// JSDOM/environment mocks
beforeAll(() => {
  // matchMedia
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: jest.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(), // deprecated
      removeListener: jest.fn(), // deprecated
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });

  // scrollIntoView
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    value: jest.fn(),
    configurable: true,
  });
});

// No ResizeObserver mocking needed; component no longer uses it

const buildItems = (count: number) =>
  Array.from({ length: count }).map((_, i) => ({
    url: `#${i}`,
    description: `Item ${i + 1}`,
    trailingIcon: "chevron-right-outline",
  }));

const widgetHeader = { cta: { text: "Title" } };

describe("SeoSectionExpandableList", () => {
  it("renders link button with provided cta text", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{ numberOfItems: 2, theme: "light" }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    expect(screen.getByText("View all")).toBeInTheDocument();
  });

  it("hides items beyond collapsedCount using grid-rows", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{
          numberOfItems: "2" as unknown as number,
          theme: "light",
        }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    const region = screen.getByRole("region");
    const children = Array.from(region.children) as HTMLElement[];

    // First 2 items should be visible (grid-rows-[1fr], opacity-100)
    expect(children[0].className).toContain("grid-rows-[1fr]");
    expect(children[0].className).toContain("opacity-100");
    expect(children[1].className).toContain("grid-rows-[1fr]");
    expect(children[1].className).toContain("opacity-100");

    // Items 3-5 should be hidden (grid-rows-[0fr], opacity-0)
    expect(children[2].className).toContain("grid-rows-[0fr]");
    expect(children[2].className).toContain("opacity-0");
    expect(children[3].className).toContain("grid-rows-[0fr]");
    expect(children[3].className).toContain("opacity-0");
    expect(children[4].className).toContain("grid-rows-[0fr]");
    expect(children[4].className).toContain("opacity-0");
  });

  it("expands items and rotates chevron on button click", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{
          numberOfItems: "2" as unknown as number,
          theme: "light",
        }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    const region = screen.getByRole("region");
    const button = screen.getByText("View all");

    // Initially collapsed: hidden items have grid-rows-[0fr], icon points right (rotate-90)
    const children = Array.from(region.children) as HTMLElement[];
    expect(children[2].className).toContain("grid-rows-[0fr]");
    expect(children[2].className).toContain("opacity-0");

    const link = button.closest("a") as HTMLElement;
    const icon = link.querySelector("span.icon") as HTMLElement;
    expect(icon.className).toContain("rotate-90");

    // Expand
    fireEvent.click(button);
    expect(children[2].className).toContain("grid-rows-[1fr]");
    expect(children[2].className).toContain("opacity-100");
    expect(icon.className).toContain("-rotate-90");

    // Collapse
    fireEvent.click(button);
    expect(children[2].className).toContain("grid-rows-[0fr]");
    expect(children[2].className).toContain("opacity-0");
    expect(icon.className).toContain("rotate-90");
  });

  it("hides CTA when items are not expandable", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(2)}
        configuration={{
          numberOfItems: "5" as unknown as number,
          theme: "light",
        }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    expect(screen.queryByText("View all")).not.toBeInTheDocument();
  });
});

describe("Additional coverage", () => {
  it("applies transition-all class for smooth animations", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{
          numberOfItems: "2" as unknown as number,
          theme: "light",
        }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    const region = screen.getByRole("region");
    const children = Array.from(region.children) as HTMLElement[];

    // All items should have transition-all for smooth animation
    children.forEach((child) => {
      expect(child.className).toContain("transition-all");
      expect(child.className).toContain("duration-300");
      expect(child.className).toContain("ease-in-out");
    });
  });

  it("invokes onItemClick with item and index when an item is clicked", () => {
    const onItemClick = jest.fn();
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(3)}
        configuration={{
          numberOfItems: "2" as unknown as number,
          theme: "light",
        }}
        onItemClick={onItemClick}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    const firstLink = screen.getByText("Item 1").closest("a") as HTMLElement;
    fireEvent.click(firstLink);

    expect(onItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      expect.objectContaining({ url: "#0", description: "Item 1" }),
      0,
    );
  });

  it("returns null when items is empty", () => {
    const { container } = render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={[]}
        configuration={{ numberOfItems: 2 }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("calls scrollIntoView on collapse", () => {
    const rafSpy = jest
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb: FrameRequestCallback) => {
        cb(0);
        return 1 as unknown as number;
      });
    const scrollSpy = Element.prototype.scrollIntoView as jest.Mock;
    scrollSpy.mockClear();

    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{ numberOfItems: 2, theme: "light" }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    const button = screen.getByText("View all");
    fireEvent.click(button); // expand
    fireEvent.click(button); // collapse

    expect(scrollSpy).toHaveBeenCalled();
    rafSpy.mockRestore();
  });

  it("sets proper accessibility attributes on hidden items", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{
          numberOfItems: "2" as unknown as number,
          theme: "light",
        }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    // Hidden items should have tabIndex=-1 and aria-hidden="true"
    const hiddenLink = screen.getByText("Item 3").closest("a") as HTMLElement;
    expect(hiddenLink).toHaveAttribute("tabIndex", "-1");
    expect(hiddenLink).toHaveAttribute("aria-hidden", "true");

    // Visible items should not have these attributes
    const visibleLink = screen.getByText("Item 1").closest("a") as HTMLElement;
    expect(visibleLink).not.toHaveAttribute("tabIndex");
    expect(visibleLink).not.toHaveAttribute("aria-hidden");
  });

  it("invokes onViewAllClick with correct expanded state", () => {
    const onViewAllClick = jest.fn();
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{ numberOfItems: 2, theme: "light" }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
        onViewAllClick={onViewAllClick}
      />,
    );

    const button = screen.getByText("View all");

    // Expand - should be called with false (was not expanded)
    fireEvent.click(button);
    expect(onViewAllClick).toHaveBeenCalledWith(false);

    // Collapse - should be called with true (was expanded)
    fireEvent.click(button);
    expect(onViewAllClick).toHaveBeenCalledWith(true);
  });

  it("applies dark mode classes and text color", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(3)}
        configuration={{ numberOfItems: 2, theme: "dark" }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    // One item should be visible initially, check dark styles on the row
    const row = screen.getByText("Item 1").closest("a") as HTMLElement;
    expect(row.querySelector(".border-slate-700")).toBeTruthy();
    const text = screen.getByText("Item 1");
    expect(text.className).toContain("text-white/90");
  });

  it("applies background color on root container", () => {
    const { container } = render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(3)}
        configuration={{
          numberOfItems: 2,
          theme: "light",
          backgroundColor: "rgb(1, 2, 3)",
        }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
      />,
    );

    const root = container.firstChild as HTMLElement;
    expect(root).toHaveStyle({ backgroundColor: "rgb(1, 2, 3)" });
  });

  it("falls back to default when numberOfItems is an invalid string (covers num fallback)", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(3)}
        configuration={{
          numberOfItems: "invalid" as unknown as number,
          theme: "light",
        }}
        cta={{ text: "View all" }}
      />,
    );
    // default collapsedCount is 10, so not expandable with 3 items
    expect(screen.queryByText("View all")).not.toBeInTheDocument();
  });

  it("uses default items=[] when items prop is omitted (covers parameter default)", () => {
    const { container } = render(
      // omit items prop by casting component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      React.createElement(SeoSectionExpandableList as any, {
        widgetHeader,
        configuration: { numberOfItems: 2, theme: "light" },
        cta: { text: "View all" },
      }),
    );
    // With default items=[], component returns null
    expect(container.firstChild).toBeNull();
  });

  it("displays secondaryCta text when expanded", () => {
    render(
      <SeoSectionExpandableList
        widgetHeader={widgetHeader}
        items={buildItems(5)}
        configuration={{ numberOfItems: 2, theme: "light" }}
        cta={{ text: "View all", rightIcon: "chevron-right-outline" }}
        secondaryCta={{ text: "View less", rightIcon: "chevron-right-outline" }}
      />,
    );

    // Initially collapsed, shows primary CTA
    expect(screen.getByText("View all")).toBeInTheDocument();
    expect(screen.queryByText("View less")).not.toBeInTheDocument();

    // After expanding, shows secondary CTA
    const button = screen.getByText("View all");
    fireEvent.click(button);
    expect(screen.getByText("View less")).toBeInTheDocument();
    expect(screen.queryByText("View all")).not.toBeInTheDocument();

    // After collapsing, shows primary CTA again
    const buttonCollapse = screen.getByText("View less");
    fireEvent.click(buttonCollapse);
    expect(screen.getByText("View all")).toBeInTheDocument();
    expect(screen.queryByText("View less")).not.toBeInTheDocument();
  });
});
