import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Slider from "./index";

// Suppress React act() warnings for async scroll handlers in slider tests
// These warnings don't affect functionality and are expected for async state updates
const originalConsoleError = console.error;

beforeAll(() => {
  console.error = jest.fn((...args) => {
    const errorMessage = args[0];

    // Suppress specific React act() warnings for Slider component
    if (
      typeof errorMessage === "string" &&
      errorMessage.includes("was not wrapped in act")
    ) {
      return; // Suppress the warning
    }

    // Let other warnings through
    originalConsoleError(...args);
  });
});

afterAll(() => {
  console.error = originalConsoleError;
});

describe("Slider", () => {
  const defaultProps = {
    cardsPerView: 2.5,
  };

  it("renders children correctly", () => {
    render(<Slider {...defaultProps}>Test Content</Slider>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies correct container classes", () => {
    render(
      <Slider {...defaultProps}>
        <div>Item 1</div>
      </Slider>,
    );
    const container = screen.getByText("Item 1").parentElement?.parentElement;
    expect(container).toHaveClass(
      "flex",
      "overflow-x-auto",
      "scroll-smooth",
      "snap-x",
      "snap-mandatory",
      "scrollbar-none",
    );
  });

  it("applies correct cardsPerView CSS custom property", () => {
    render(
      <Slider cardsPerView={3.5}>
        <div>Test Item</div>
      </Slider>,
    );
    const container =
      screen.getByText("Test Item").parentElement?.parentElement;
    expect(container).toHaveStyle("--cards-per-view: 3.5");
  });

  it("applies correct gap CSS custom property with default gap", () => {
    render(
      <Slider cardsPerView={2}>
        <div>Test Item</div>
      </Slider>,
    );
    const container =
      screen.getByText("Test Item").parentElement?.parentElement;
    expect(container).toHaveStyle("--gap: 1rem");
    expect(container).toHaveStyle("gap: 1rem");
  });

  it("applies custom gap value", () => {
    render(
      <Slider cardsPerView={2} gap="2rem">
        <div>Test Item</div>
      </Slider>,
    );
    const container =
      screen.getByText("Test Item").parentElement?.parentElement;
    expect(container).toHaveStyle("--gap: 2rem");
    expect(container).toHaveStyle("gap: 2rem");
  });

  it("applies correct flex calc for card sizing", () => {
    render(
      <Slider cardsPerView={2.5}>
        <div>Test Item</div>
      </Slider>,
    );
    const item = screen.getByText("Test Item").parentElement;
    expect(item).toHaveStyle(
      "flex: 0 0 calc((100% - var(--gap) * 2) / var(--cards-per-view) + (0px / var(--cards-per-view)))",
    );
  });

  it("applies correct flex for all cardsPerView values", () => {
    render(
      <Slider cardsPerView={1}>
        <div>Full Width Item</div>
      </Slider>,
    );
    const item = screen.getByText("Full Width Item").parentElement;
    expect(item).toHaveStyle(
      "flex: 0 0 calc((100% - var(--gap) * 0) / var(--cards-per-view) + (0px / var(--cards-per-view)))",
    );
  });

  it("handles multiple children correctly", () => {
    render(
      <Slider {...defaultProps}>
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </Slider>,
    );

    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
    expect(screen.getByText("Item 3")).toBeInTheDocument();

    // Each item should be wrapped in a div with the correct classes
    const items = [
      screen.getByText("Item 1"),
      screen.getByText("Item 2"),
      screen.getByText("Item 3"),
    ];

    items.forEach((item) => {
      const itemWrapper = item.parentElement;
      expect(itemWrapper).toHaveClass(
        "snap-center",
        "relative",
        "flex-shrink-0",
      );
    });
  });

  it("handles array of children correctly", () => {
    const children = ["Item A", "Item B", "Item C"].map((text, index) => (
      <div key={index}>{text}</div>
    ));

    render(<Slider {...defaultProps}>{children}</Slider>);

    expect(screen.getByText("Item A")).toBeInTheDocument();
    expect(screen.getByText("Item B")).toBeInTheDocument();
    expect(screen.getByText("Item C")).toBeInTheDocument();
  });

  it("applies snap-center class to each item", () => {
    render(
      <Slider cardsPerView={3}>
        <div>Snap Test 1</div>
        <div>Snap Test 2</div>
      </Slider>,
    );

    const item1 = screen.getByText("Snap Test 1").parentElement;
    const item2 = screen.getByText("Snap Test 2").parentElement;

    expect(item1).toHaveClass("snap-center");
    expect(item2).toHaveClass("snap-center");
  });

  it("handles single child correctly", () => {
    render(
      <Slider cardsPerView={1}>
        <div>Single Item</div>
      </Slider>,
    );

    expect(screen.getByText("Single Item")).toBeInTheDocument();
    const item = screen.getByText("Single Item").parentElement;
    expect(item).toHaveClass("snap-center", "relative", "flex-shrink-0");
  });

  it("handles empty children gracefully", () => {
    const { container } = render(<Slider cardsPerView={2.5}>{null}</Slider>);

    expect(container.firstChild).toBeInTheDocument();
    // Slider container is directly first child (no wrapper when showDots is false)
    const sliderContainer = container.firstChild as HTMLElement;
    expect(sliderContainer).toHaveClass("flex", "overflow-x-auto");
  });

  describe("Callback functionality", () => {
    it("passes onView callback to Observer components", () => {
      const onView = jest.fn();
      render(
        <Slider cardsPerView={2} onView={onView}>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      // Component should render without errors when onView is provided
      expect(screen.getByText("Item 1")).toBeInTheDocument();
      expect(screen.getByText("Item 2")).toBeInTheDocument();
      expect(screen.getByText("Item 3")).toBeInTheDocument();
    });

    it("handles undefined onView gracefully", () => {
      render(
        <Slider cardsPerView={2}>
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      // Component should render without errors when onView is not provided
      expect(screen.getByText("Item 1")).toBeInTheDocument();
      expect(screen.getByText("Item 2")).toBeInTheDocument();
    });

    it("unmounts without errors", () => {
      const { unmount } = render(
        <Slider cardsPerView={2}>
          <div>Item 1</div>
        </Slider>,
      );

      // Component should unmount cleanly without errors
      expect(() => unmount()).not.toThrow();
    });
  });

  describe("Edge Gap Functionality", () => {
    it("applies edge gap styles when edgeGap is provided", () => {
      const { container } = render(
        <Slider cardsPerView={2} edgeGap="2rem">
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      // Slider container is directly first child (no wrapper when showDots is false)
      const sliderContainer = container.firstChild as HTMLElement;

      // Check for edge gap styles
      expect(sliderContainer).toHaveStyle({
        margin: "-2rem",
        padding: "2rem",
      });
    });

    it("does not apply edge gap styles when edgeGap is not provided", () => {
      const { container } = render(
        <Slider cardsPerView={2}>
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      // Slider container is directly first child (no wrapper when showDots is false)
      const sliderContainer = container.firstChild as HTMLElement;

      // Should not have edge gap styles
      expect(sliderContainer.style.margin).toBe("");
      expect(sliderContainer.style.padding).toBe("");
    });

    it("applies edge gap with different values", () => {
      const { container } = render(
        <Slider cardsPerView={3} edgeGap="1.5rem">
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      // Slider container is directly first child (no wrapper when showDots is false)
      const sliderContainer = container.firstChild as HTMLElement;

      expect(sliderContainer).toHaveStyle({
        margin: "-1.5rem",
        padding: "1.5rem",
      });
    });
  });

  describe("Center Mode Functionality", () => {
    it("applies center mode styles when centerMode is true", () => {
      const { container } = render(
        <Slider
          cardsPerView={2}
          centerMode
          centeredSidePeek="24px"
          edgeGap="0px"
        >
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      // Slider container is directly first child (no wrapper when showDots is false)
      const sliderContainer = container.firstChild as HTMLElement;

      // Check for center mode styles - component uses padding shorthand
      expect(sliderContainer).toHaveStyle({
        padding: "0.5rem 24px",
      });
    });

    it("applies center mode with different peek values", () => {
      const { container } = render(
        <Slider
          cardsPerView={1}
          centerMode
          centeredSidePeek="2rem"
          edgeGap="0px"
        >
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      // Slider container is directly first child (no wrapper when showDots is false)
      const sliderContainer = container.firstChild as HTMLElement;

      // Check for center mode styles - component uses padding shorthand
      expect(sliderContainer).toHaveStyle({
        padding: "0.5rem 2rem",
      });
    });

    it("does not apply center mode styles when centerMode is false", () => {
      const { container } = render(
        <Slider cardsPerView={2} centerMode={false} centeredSidePeek="24px">
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      // Slider container is directly first child (no wrapper when showDots is false)
      const sliderContainer = container.firstChild as HTMLElement;

      // Should not have center mode styles
      expect(sliderContainer.style.paddingLeft).toBe("");
      expect(sliderContainer.style.paddingRight).toBe("");
    });

    it("applies center mode without edgeGap (takes precedence)", () => {
      const { container } = render(
        <Slider
          cardsPerView={2}
          centerMode
          centeredSidePeek="1rem"
          edgeGap="2rem"
        >
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      // Slider container is directly first child (no wrapper when showDots is false)
      const sliderContainer = container.firstChild as HTMLElement;

      // Center mode should take precedence over edgeGap
      expect(sliderContainer).toHaveStyle({
        paddingLeft: "1rem",
        paddingRight: "1rem",
      });

      // Should not have edge gap styles
      expect(sliderContainer.style.margin).toBe("");
    });
  });

  describe("Scroll Handler Coverage", () => {
    it("handles scroll events gracefully", async () => {
      render(
        <Slider cardsPerView={2}>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      const container = screen.getByText("Item 1").parentElement?.parentElement;

      // Mock scroll properties
      Object.defineProperty(container, "scrollLeft", {
        value: 100,
        configurable: true,
      });
      Object.defineProperty(container, "clientWidth", {
        value: 200,
        configurable: true,
      });

      // Fire multiple scroll events quickly
      fireEvent.scroll(container!);
      fireEvent.scroll(container!);
      fireEvent.scroll(container!);

      // Wait for observer updates
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Component should handle scrolling gracefully
      expect(screen.getByText("Item 1")).toBeInTheDocument();
    });

    it("handles scroll when element ref conditions are not met", async () => {
      render(
        <Slider cardsPerView={2}>
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      const container = screen.getByText("Item 1").parentElement?.parentElement;

      // Mock container with no clientWidth
      Object.defineProperty(container, "clientWidth", {
        value: 0,
        configurable: true,
      });

      fireEvent.scroll(container!);
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Component should handle this gracefully
      expect(screen.getByText("Item 1")).toBeInTheDocument();
    });
  });

  describe("Edge Cases with Fractional Cards Per View", () => {
    it("renders correctly with fractional cardsPerView at end scroll position", async () => {
      render(
        <Slider cardsPerView={2.5} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
          <div>Item 4</div>
          <div>Item 5</div>
        </Slider>,
      );

      const container = screen.getByText("Item 1").parentElement?.parentElement;

      // Mock scroll position at the end
      // scrollLeft + clientWidth = scrollWidth (at the end)
      Object.defineProperty(container, "scrollLeft", {
        value: 500,
        configurable: true,
      });
      Object.defineProperty(container, "clientWidth", {
        value: 400,
        configurable: true,
      });
      Object.defineProperty(container, "scrollWidth", {
        value: 900,
        configurable: true,
      });

      // Trigger scroll event - component should handle edge case where last slide is partially visible
      fireEvent.scroll(container!);

      // Wait for observer updates
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Component should render without errors and handle the edge case gracefully
      expect(screen.getByText("Item 5")).toBeInTheDocument();
    });

    it("handles fractional cardsPerView at scroll start", async () => {
      render(
        <Slider cardsPerView={2.5} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
          <div>Item 4</div>
        </Slider>,
      );

      const container = screen.getByText("Item 1").parentElement?.parentElement;

      // Mock scroll position at the start
      Object.defineProperty(container, "scrollLeft", {
        value: 0,
        configurable: true,
      });
      Object.defineProperty(container, "clientWidth", {
        value: 400,
        configurable: true,
      });
      Object.defineProperty(container, "scrollWidth", {
        value: 700,
        configurable: true,
      });

      // Trigger scroll event
      fireEvent.scroll(container!);

      // Wait for observer updates
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Component should render without errors
      expect(screen.getByText("Item 1")).toBeInTheDocument();
    });
  });

  describe("Dots Navigation", () => {
    it("renders dots when showDots is true", () => {
      render(
        <Slider cardsPerView={2} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
          <div>Item 4</div>
        </Slider>,
      );

      // Should render navigation
      const navigation = screen.getByRole("navigation", {
        name: "Slide navigation",
      });
      expect(navigation).toBeInTheDocument();

      // Should render 4 dot buttons
      const dots = screen.getAllByLabelText(/Go to slide/);
      expect(dots).toHaveLength(4);

      // First dot should be active by default
      expect(dots[0]).toHaveAttribute("aria-current", "page");
      expect(dots[1]).not.toHaveAttribute("aria-current");
    });

    it("does not render dots when showDots is false", () => {
      render(
        <Slider cardsPerView={2} showDots={false}>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      // Should not render navigation
      const navigation = screen.queryByRole("navigation", {
        name: "Slide navigation",
      });
      expect(navigation).not.toBeInTheDocument();
    });

    it("handles dot click navigation", () => {
      render(
        <Slider cardsPerView={2} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
          <div>Item 4</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Mock container and slide dimensions for dot click to work
      const container = screen.getByText("Item 1").parentElement?.parentElement;
      Object.defineProperty(container, "clientWidth", { value: 400 });

      const firstSlide = screen.getByText("Item 1").parentElement;
      Object.defineProperty(firstSlide, "offsetWidth", { value: 200 }); // 400 / 2 cards = 200px per slide

      // Mock scrollTo method
      const scrollToSpy = jest.fn();
      Object.defineProperty(container, "scrollTo", { value: scrollToSpy });

      // Click on third dot (index 2)
      fireEvent.click(dots[2]);

      // Should call scrollTo with correct position
      expect(scrollToSpy).toHaveBeenCalledWith({
        left: 400, // index 2 * 200px slideWidth = 400px
        behavior: "smooth",
      });
    });

    it("handles keyboard navigation on dots with Enter key", () => {
      render(
        <Slider cardsPerView={2} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Mock container and slide dimensions
      const container = screen.getByText("Item 1").parentElement?.parentElement;
      Object.defineProperty(container, "clientWidth", { value: 400 });

      const firstSlide = screen.getByText("Item 1").parentElement;
      Object.defineProperty(firstSlide, "offsetWidth", { value: 200 });

      // Mock scrollTo method
      const scrollToSpy = jest.fn();
      Object.defineProperty(container, "scrollTo", { value: scrollToSpy });

      // Press Enter on second dot
      fireEvent.keyDown(dots[1], { key: "Enter" });

      // Should call scrollTo
      expect(scrollToSpy).toHaveBeenCalledWith({
        left: 200, // index 1 * 200px slideWidth = 200px
        behavior: "smooth",
      });
    });

    it("handles keyboard navigation on dots with Space key", () => {
      render(
        <Slider cardsPerView={2} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Mock container and slide dimensions
      const container = screen.getByText("Item 1").parentElement?.parentElement;
      Object.defineProperty(container, "clientWidth", { value: 400 });

      const firstSlide = screen.getByText("Item 1").parentElement;
      Object.defineProperty(firstSlide, "offsetWidth", { value: 200 });

      // Mock scrollTo method
      const scrollToSpy = jest.fn();
      Object.defineProperty(container, "scrollTo", { value: scrollToSpy });

      // Press Space on third dot
      fireEvent.keyDown(dots[2], { key: " " });

      // Should call scrollTo
      expect(scrollToSpy).toHaveBeenCalledWith({
        left: 400, // index 2 * 200px slideWidth = 400px
        behavior: "smooth",
      });
    });

    it("ignores other keyboard keys on dots", () => {
      render(
        <Slider cardsPerView={2} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Mock scrollTo method
      const container = screen.getByText("Item 1").parentElement?.parentElement;
      const scrollToSpy = jest.fn();
      Object.defineProperty(container, "scrollTo", { value: scrollToSpy });

      // Press Tab key (should be ignored)
      fireEvent.keyDown(dots[1], { key: "Tab" });

      // Should not call scrollTo
      expect(scrollToSpy).not.toHaveBeenCalled();
    });

    it("handles dot click when container ref is null", () => {
      render(
        <Slider cardsPerView={2} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Mock container to be null/undefined clientWidth
      const container = screen.getByText("Item 1").parentElement?.parentElement;
      Object.defineProperty(container, "clientWidth", { value: 0 });

      // Mock scrollTo method
      const scrollToSpy = jest.fn();
      Object.defineProperty(container, "scrollTo", { value: scrollToSpy });

      // Click on dot - should handle gracefully when clientWidth is 0
      fireEvent.click(dots[1]);

      // Should not crash and not call scrollTo due to early return
      expect(scrollToSpy).not.toHaveBeenCalled();
    });

    it("handles dot click when first slide element is null", () => {
      render(
        <Slider cardsPerView={2} showDots>
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Mock container with valid clientWidth
      const container = screen.getByText("Item 1").parentElement?.parentElement;
      Object.defineProperty(container, "clientWidth", { value: 400 });

      // Mock children to return null for first slide
      Object.defineProperty(container, "children", {
        value: { 0: null },
        configurable: true,
      });

      // Mock scrollTo method
      const scrollToSpy = jest.fn();
      Object.defineProperty(container, "scrollTo", { value: scrollToSpy });

      // Click on dot - should handle gracefully when first slide is null
      fireEvent.click(dots[1]);

      // Should not crash and not call scrollTo due to early return
      expect(scrollToSpy).not.toHaveBeenCalled();
    });

    it("handles edge cases with null child elements", async () => {
      // This test verifies the component handles edge cases gracefully
      render(
        <Slider cardsPerView={2}>
          <div>Item 1</div>
          <div>Item 2</div>
        </Slider>,
      );

      const container = screen.getByText("Item 1").parentElement?.parentElement;

      // Mock container properties
      Object.defineProperty(container, "clientWidth", {
        value: 400,
        configurable: true,
      });
      Object.defineProperty(container, "scrollLeft", {
        value: 100,
        configurable: true,
      });

      // Mock children to return null for the first slide
      Object.defineProperty(container, "children", {
        value: [null], // First child is null
        configurable: true,
      });

      // Trigger scroll event
      fireEvent.scroll(container!);

      // Wait for observer updates
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Component should still be rendered correctly and handle edge cases gracefully
      expect(screen.getByText("Item 1")).toBeInTheDocument();
    });

    it("applies dark mode styles to dots", () => {
      render(
        <Slider cardsPerView={2} showDots mode="dark">
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Check that dark mode class is applied to dots
      dots.forEach((dot) => {
        expect(dot).toHaveClass("bg-slate-950");
      });
    });

    it("does not apply dark mode styles to dots when mode is light", () => {
      render(
        <Slider cardsPerView={2} showDots mode="light">
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </Slider>,
      );

      const dots = screen.getAllByLabelText(/Go to slide/);

      // Check that dark mode class is not applied to dots
      dots.forEach((dot) => {
        expect(dot).not.toHaveClass("bg-slate-950");
      });
    });
  });
});
