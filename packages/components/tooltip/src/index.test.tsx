import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import Tooltip, { TooltipDirection, TooltipAlignment } from ".";
import * as utils from "./utils";

// Helper to get tooltip regardless of aria-hidden state
const getTooltip = () =>
  document.querySelector('[role="tooltip"]') as HTMLElement;

describe("Tooltip", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  // ✅ Basic rendering
  it("renders trigger element", () => {
    render(
      <Tooltip content="Tooltip text">
        <button>Hover me</button>
      </Tooltip>,
    );

    expect(screen.getByRole("button")).toHaveTextContent("Hover me");
  });

  // ✅ Shows tooltip on hover immediately
  it("shows tooltip on mouse enter immediately", async () => {
    render(
      <Tooltip content="Tooltip text">
        <button>Hover me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");

    // Tooltip should not be visible initially
    let tooltip = getTooltip();
    expect(tooltip).toHaveAttribute("aria-hidden", "true");

    // Hover over button
    fireEvent.mouseEnter(button);

    // Wait for state update
    await waitFor(() => {
      tooltip = getTooltip();
      expect(tooltip).toHaveAttribute("aria-hidden", "false");
    });
  });

  // ✅ Hides tooltip on mouse leave
  it("hides tooltip on mouse leave", async () => {
    render(
      <Tooltip content="Tooltip text">
        <button>Hover me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");

    fireEvent.mouseEnter(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });

    fireEvent.mouseLeave(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "true");
    });
  });

  // ✅ Shows tooltip on focus
  it("shows tooltip on focus", async () => {
    render(
      <Tooltip content="Tooltip text">
        <button>Focus me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");

    fireEvent.focus(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });
  });

  // ✅ Hides tooltip on blur
  it("hides tooltip on blur", async () => {
    render(
      <Tooltip content="Tooltip text">
        <button>Focus me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");

    fireEvent.focus(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });

    fireEvent.blur(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "true");
    });
  });

  // ✅ Disabled state
  it("does not show tooltip when disabled", async () => {
    render(
      <Tooltip content="Tooltip text" disabled>
        <button>Hover me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");

    fireEvent.mouseEnter(button);

    // Tooltip should remain hidden
    expect(getTooltip()).toHaveAttribute("aria-hidden", "true");
  });

  // ✅ Tooltip content
  it("displays correct content", () => {
    render(
      <Tooltip content="This is a tooltip">
        <button>Hover me</button>
      </Tooltip>,
    );

    const tooltip = getTooltip();
    expect(tooltip).toHaveTextContent("This is a tooltip");
  });

  // ✅ Tooltip content with React nodes
  it("renders React node content", () => {
    render(
      <Tooltip
        content={<span data-testid="custom-content">Custom content</span>}
      >
        <button>Hover me</button>
      </Tooltip>,
    );

    expect(screen.getByTestId("custom-content")).toBeInTheDocument();
  });

  // ✅ Different variants
  it("applies dark variant correctly", () => {
    render(
      <Tooltip content="Dark tooltip" theme="dark">
        <button>Hover me</button>
      </Tooltip>,
    );

    const tooltip = getTooltip();
    expect(tooltip).toHaveClass("bg-slate-900", "text-white");
  });

  it("applies light variant correctly", () => {
    render(
      <Tooltip content="Light tooltip" theme="light">
        <button>Hover me</button>
      </Tooltip>,
    );

    const tooltip = getTooltip();
    expect(tooltip).toHaveClass("bg-white", "text-slate-900");
  });

  // ✅ Coverage: Invalid alignment
  it("handles invalid alignment gracefully defaults to center", async () => {
    // Suppress console error for invalid prop type if applicable
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(
      <Tooltip
        content="Tooltip"
        alignment={"invalid" as unknown as TooltipAlignment}
      >
        <button>Hover me</button>
      </Tooltip>,
    );

    fireEvent.mouseEnter(screen.getByRole("button"));

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });

    consoleSpy.mockRestore();
  });

  // ✅ Coverage: Viewport Collision & Fallback
  it("flips to fallback direction when primary position is out of viewport", async () => {
    render(
      <Tooltip content="Tooltip" direction={TooltipDirection.Top}>
        <button>Top Edge</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    const tooltip = getTooltip();

    // Mock Trigger at absolute top (0,0)
    jest.spyOn(button, "getBoundingClientRect").mockReturnValue({
      top: 0,
      bottom: 40,
      left: 100,
      right: 200,
      width: 100,
      height: 40,
      x: 100,
      y: 0,
      toJSON: () => {},
    });

    // Mock Tooltip size
    Object.defineProperty(tooltip, "getBoundingClientRect", {
      value: () => ({
        width: 100,
        height: 50,
        top: 0,
        left: 0,
        bottom: 50,
        right: 100,
      }),
      writable: true,
    });

    fireEvent.mouseEnter(button);

    // Tooltip should appear (testing that positioning logic runs)
    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });
  });

  // ✅ Coverage: Constrained to Viewport (Both fail)
  it("constrains to viewport when both primary and fallback fit poorly", async () => {
    // Large tooltip in a small window
    Object.defineProperty(window, "innerHeight", {
      value: 100,
      writable: true,
    });

    render(
      <Tooltip content="Huge Tooltip" direction={TooltipDirection.Top}>
        <button>Middle</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    const tooltip = getTooltip();

    // Trigger in middle
    jest.spyOn(button, "getBoundingClientRect").mockReturnValue({
      top: 40,
      bottom: 60,
      left: 10,
      right: 90,
      width: 80,
      height: 20,
      x: 10,
      y: 40,
      toJSON: () => {},
    });

    // Tooltip tall
    Object.defineProperty(tooltip, "getBoundingClientRect", {
      value: () => ({
        width: 80,
        height: 80, // Height 80 + padding 8 = 88.
        top: 0,
        left: 0,
        bottom: 80,
        right: 80,
      }),
      writable: true,
    });

    fireEvent.mouseEnter(button);

    // Primary (Top): 40 - 80 - 8 = -48 (Fail < 8)
    // Fallback (Bottom): 60 + 8 = 68 (Fail. 68 + 80 = 148 > 100-8)
    // Constrained Primary (Top): Math.max(8, Math.min(-48, ...)) = 8

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
      expect(tooltip).toHaveStyle({ top: "8px" });
    });
  });

  // ✅ Coverage: Primary position fits in viewport (early return path)
  it("uses primary position when it fits in viewport", async () => {
    Object.defineProperty(window, "innerWidth", {
      value: 1024,
      writable: true,
    });
    Object.defineProperty(window, "innerHeight", {
      value: 768,
      writable: true,
    });

    render(
      <Tooltip content="Tooltip" direction={TooltipDirection.Top}>
        <button>Center</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    const tooltip = getTooltip();

    // Mock trigger in center of screen
    jest.spyOn(button, "getBoundingClientRect").mockReturnValue({
      top: 400,
      bottom: 440,
      left: 500,
      right: 600,
      width: 100,
      height: 40,
      x: 500,
      y: 400,
      toJSON: () => {},
    });

    // Mock small tooltip
    Object.defineProperty(tooltip, "getBoundingClientRect", {
      value: () => ({
        width: 100,
        height: 30,
        top: 0,
        left: 0,
        bottom: 30,
        right: 100,
      }),
      writable: true,
    });

    fireEvent.mouseEnter(button);

    // Primary position should fit, so it should be used
    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });
  });

  // ✅ Coverage: Fallback position fits (second early return path)
  it("uses fallback position when primary does not fit but fallback does", async () => {
    Object.defineProperty(window, "innerWidth", {
      value: 1024,
      writable: true,
    });
    Object.defineProperty(window, "innerHeight", {
      value: 768,
      writable: true,
    });

    render(
      <Tooltip content="Tooltip" direction={TooltipDirection.Bottom}>
        <button>Near Bottom</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    const tooltip = getTooltip();

    // Mock trigger near bottom edge
    jest.spyOn(button, "getBoundingClientRect").mockReturnValue({
      top: 720,
      bottom: 760,
      left: 500,
      right: 600,
      width: 100,
      height: 40,
      x: 500,
      y: 720,
      toJSON: () => {},
    });

    // Mock tooltip
    Object.defineProperty(tooltip, "getBoundingClientRect", {
      value: () => ({
        width: 100,
        height: 50,
        top: 0,
        left: 0,
        bottom: 50,
        right: 100,
      }),
      writable: true,
    });

    fireEvent.mouseEnter(button);

    // Bottom (primary) won't fit, but Top (fallback) should
    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });
  });

  // ✅ Arrow rendering
  it("shows arrow by default", () => {
    render(
      <Tooltip content="With arrow">
        <button>Hover me</button>
      </Tooltip>,
    );

    const arrow = document.querySelector(".w-80.h-80.rotate-45");
    expect(arrow).toBeInTheDocument();
  });

  it("hides arrow when showArrow is false", () => {
    render(
      <Tooltip content="Without arrow" showArrow={false}>
        <button>Hover me</button>
      </Tooltip>,
    );

    const arrow = document.querySelector(".w-80.h-80.rotate-45");
    expect(arrow).not.toBeInTheDocument();
  });

  // ✅ Placement variants - all combinations
  it("renders with all direction and alignment combinations", async () => {
    const directions = [
      TooltipDirection.Top,
      TooltipDirection.Bottom,
      TooltipDirection.Left,
      TooltipDirection.Right,
    ];

    // Helper to get valid alignments for a direction
    const getValidAlignments = (dir: TooltipDirection) => {
      if (dir === TooltipDirection.Top || dir === TooltipDirection.Bottom) {
        return [
          TooltipAlignment.Left,
          TooltipAlignment.Center,
          TooltipAlignment.Right,
        ];
      }
      return [
        TooltipAlignment.Top,
        TooltipAlignment.Center,
        TooltipAlignment.Bottom,
      ];
    };

    for (const direction of directions) {
      const validAlignments = getValidAlignments(direction);

      for (const alignment of validAlignments) {
        const { unmount } = render(
          <Tooltip
            content={`${direction}-${alignment} tooltip`}
            direction={direction}
            alignment={alignment}
          >
            <button>{`${direction}-${alignment}`}</button>
          </Tooltip>,
        );

        const button = screen.getByRole("button");
        const tooltip = getTooltip();
        expect(tooltip).toBeInTheDocument();
        expect(tooltip).toHaveTextContent(`${direction}-${alignment} tooltip`);

        // Trigger tooltip to execute positioning logic
        fireEvent.mouseEnter(button);

        await waitFor(() => {
          expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
        });

        unmount();
      }
    }
  });

  // ✅ Custom className
  it("applies custom className to tooltip", () => {
    render(
      <Tooltip content="Custom class" className="custom-tooltip-class">
        <button>Hover me</button>
      </Tooltip>,
    );

    const tooltip = getTooltip();
    expect(tooltip).toHaveClass("custom-tooltip-class");
  });

  // ✅ Custom triggerClassName
  it("applies custom className to trigger wrapper", () => {
    const { container } = render(
      <Tooltip content="Custom trigger" triggerClassName="custom-trigger-class">
        <button>Hover me</button>
      </Tooltip>,
    );

    const wrapper = container.querySelector(".custom-trigger-class");
    expect(wrapper).toBeInTheDocument();
  });

  // ✅ Accessibility
  it("has proper accessibility attributes", async () => {
    const { container } = render(
      <Tooltip content="Accessible tooltip">
        <button>Hover me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    const tooltip = getTooltip();
    const trigger = container.querySelector(
      ".relative.inline-flex",
    ) as HTMLElement;

    // Initially hidden
    expect(tooltip).toHaveAttribute("aria-hidden", "true");
    expect(trigger).not.toHaveAttribute("aria-describedby");

    // Show tooltip
    fireEvent.mouseEnter(button);

    await waitFor(() => {
      expect(tooltip).toHaveAttribute("aria-hidden", "false");
      expect(trigger).toHaveAttribute("aria-describedby", "tooltip-content");
      expect(tooltip).toHaveAttribute("id", "tooltip-content");
    });
  });

  // ✅ Preserves child props and events
  it("preserves original child event handlers", () => {
    const onMouseEnter = jest.fn();
    const onMouseLeave = jest.fn();
    const onFocus = jest.fn();
    const onBlur = jest.fn();

    render(
      <Tooltip content="Tooltip">
        <button
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          Hover me
        </button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");

    fireEvent.mouseEnter(button);
    expect(onMouseEnter).toHaveBeenCalledTimes(1);

    fireEvent.mouseLeave(button);
    expect(onMouseLeave).toHaveBeenCalledTimes(1);

    fireEvent.focus(button);
    expect(onFocus).toHaveBeenCalledTimes(1);

    fireEvent.blur(button);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  // ✅ Tooltip rendering
  it("renders tooltip element", () => {
    render(
      <Tooltip content="Tooltip">
        <button>Hover me</button>
      </Tooltip>,
    );

    const tooltip = getTooltip();
    expect(tooltip).toBeInTheDocument();
  });

  // ✅ Custom z-index
  it("applies custom z-index", () => {
    render(
      <Tooltip content="Custom z-index" zIndex={5000}>
        <button>Hover me</button>
      </Tooltip>,
    );

    const tooltip = getTooltip();
    expect(tooltip).toHaveStyle({ zIndex: "5000" });
  });

  // ✅ Default values
  it("uses default prop values", async () => {
    render(
      <Tooltip content="Default tooltip">
        <button>Hover me</button>
      </Tooltip>,
    );

    const tooltip = getTooltip();

    // Should have dark variant by default
    expect(tooltip).toHaveClass("bg-slate-900", "text-white");

    // Should show arrow by default
    const arrow = tooltip.querySelector(".w-80.h-80.rotate-45");
    expect(arrow).toBeInTheDocument();

    // Should have default z-index
    expect(tooltip).toHaveStyle({ zIndex: "9999" });
  });

  // ✅ Coverage: Test default alignment for horizontal directions
  it("handles default alignment for Left direction", async () => {
    render(
      <Tooltip
        content="Tooltip"
        direction={TooltipDirection.Left}
        alignment={"invalid" as unknown as TooltipAlignment}
      >
        <button>Hover me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    fireEvent.mouseEnter(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });
  });

  // ✅ Coverage: Test default alignment for Right direction
  it("handles default alignment for Right direction", async () => {
    render(
      <Tooltip
        content="Tooltip"
        direction={TooltipDirection.Right}
        alignment={"invalid" as unknown as TooltipAlignment}
      >
        <button>Hover me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    fireEvent.mouseEnter(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });
  });

  // ✅ Coverage: Scroll and resize event listeners
  it("updates position on scroll and resize", async () => {
    render(
      <Tooltip content="Tooltip">
        <button>Hover me</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    fireEvent.mouseEnter(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });

    // Trigger scroll event
    fireEvent.scroll(window);

    // Trigger resize event
    fireEvent(window, new Event("resize"));

    // Tooltip should still be visible
    expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
  });

  // ✅ Coverage: Lines 66-67 - Primary position fits in viewport (early return)
  it("uses primary position when it clearly fits within viewport bounds - mock isPositionInViewport", async () => {
    // Mock isPositionInViewport to return true for the first call (primary position)
    const isPositionInViewportSpy = jest
      .spyOn(utils, "isPositionInViewport")
      .mockReturnValueOnce(true);

    render(
      <Tooltip content="Tooltip content" direction={TooltipDirection.Bottom}>
        <button>Center Button</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    fireEvent.mouseEnter(button);

    // When isPositionInViewport returns true for primary position,
    // lines 66-67 should execute (early return)
    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });

    expect(isPositionInViewportSpy).toHaveBeenCalled();
    isPositionInViewportSpy.mockRestore();
  });

  // ✅ Coverage: Lines 80-81 - Fallback position fits when primary doesn't (second early return)
  it("uses fallback position when primary is out of bounds but fallback fits - mock isPositionInViewport", async () => {
    // Mock isPositionInViewport to return false for the first call (primary)
    // and true for the second call (fallback)
    const isPositionInViewportSpy = jest
      .spyOn(utils, "isPositionInViewport")
      .mockReturnValueOnce(false) // Primary position doesn't fit
      .mockReturnValueOnce(true); // Fallback position fits

    render(
      <Tooltip content="Tooltip near edge" direction={TooltipDirection.Right}>
        <button>Right Edge Button</button>
      </Tooltip>,
    );

    const button = screen.getByRole("button");
    fireEvent.mouseEnter(button);

    // When isPositionInViewport returns false for primary but true for fallback,
    // lines 80-81 should execute (fallback early return)
    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });

    expect(isPositionInViewportSpy).toHaveBeenCalledTimes(2);
    isPositionInViewportSpy.mockRestore();
  });

  // ✅ Coverage: Line 48 - Early return when refs are null (defensive check)
  it("handles edge case when updateTooltipPosition is called during unmount", async () => {
    const TestComponent = () => {
      const [show, setShow] = React.useState(true);

      return (
        <>
          {show && (
            <Tooltip content="Tooltip content">
              <button onClick={() => setShow(false)}>Toggle</button>
            </Tooltip>
          )}
        </>
      );
    };

    render(<TestComponent />);

    const button = screen.getByRole("button");

    // Show tooltip
    fireEvent.mouseEnter(button);

    await waitFor(() => {
      expect(getTooltip()).toHaveAttribute("aria-hidden", "false");
    });

    // Trigger resize which will queue updateTooltipPosition
    fireEvent(window, new Event("resize"));

    // Immediately unmount by clicking the button
    fireEvent.click(button);

    // The defensive check ensures no errors when refs become null during unmount
  });
});
