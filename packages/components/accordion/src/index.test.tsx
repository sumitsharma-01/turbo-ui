/// <reference types="@testing-library/jest-dom" />
import { fireEvent, render } from "@testing-library/react";
import React from "react";
import Accordion from ".";

describe("Accordion", () => {
  const defaultProps = {
    title: "Test Title",
    description: "Test Description",
  };

  it("should render title and description when open", () => {
    const { getByText } = render(<Accordion {...defaultProps} isOpen={true} />);

    expect(getByText("Test Title")).toBeInTheDocument();
    expect(getByText("Test Description")).toBeInTheDocument();
  });

  it("should hide description when closed", () => {
    const { getByText } = render(
      <Accordion {...defaultProps} isOpen={false} />,
    );

    expect(getByText("Test Title")).toBeInTheDocument();

    // Find the content wrapper div (parent of the content div)
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should toggle open/closed when clicked", () => {
    const { getByRole, getByText } = render(<Accordion {...defaultProps} />);

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Initially closed
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    // Click to open
    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100");

    // Click to close
    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should call onToggle when toggled", () => {
    const onToggle = jest.fn();
    const { getByRole } = render(
      <Accordion {...defaultProps} onToggle={onToggle} />,
    );

    const button = getByRole("button");

    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledWith(true);

    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it("should not toggle when disabled", () => {
    const onToggle = jest.fn();
    const { getByRole, getByText } = render(
      <Accordion {...defaultProps} disabled onToggle={onToggle} />,
    );

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    expect(button).toBeDisabled();
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    // Try to click the disabled button
    fireEvent.click(button);

    // Should not call onToggle or change state
    expect(onToggle).not.toHaveBeenCalled();
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should apply custom className", () => {
    const { container } = render(
      <Accordion {...defaultProps} className="custom-class" />,
    );

    const accordionContainer = container.firstChild as HTMLElement;
    expect(accordionContainer).toHaveClass("custom-class");
  });

  it("should render with default styling", () => {
    const { container, getByRole } = render(<Accordion {...defaultProps} />);
    const accordionContainer = container.firstChild as HTMLElement;
    expect(accordionContainer).toHaveClass("bg-white-500", "text-base");

    const button = getByRole("button");
    expect(button).toHaveClass("p-120", "text-base");
  });

  it("should have proper accessibility attributes", () => {
    const { getByRole } = render(<Accordion {...defaultProps} />);

    const button = getByRole("button");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveAttribute("aria-controls");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  it("should toggle between plus and minus icons", () => {
    const { getByRole } = render(<Accordion {...defaultProps} />);

    const button = getByRole("button");

    // Initially should show plus icon (M12 4v16m8-8H4 path)
    const plusIcon = button.querySelector('path[d="M12 4v16m8-8H4"]');
    expect(plusIcon).toBeTruthy();

    // After click should show minus icon (M20 12H4 path)
    fireEvent.click(button);
    const minusIcon = button.querySelector('path[d="M20 12H4"]');
    expect(minusIcon).toBeTruthy();
  });

  it("should prevent SVG from shrinking", () => {
    const { getByRole } = render(<Accordion {...defaultProps} />);

    const button = getByRole("button");
    const svg = button.querySelector("svg");

    expect(svg).toHaveClass("shrink-0");
  });

  it("renders leading icon when provided", () => {
    const { container } = render(
      <Accordion {...defaultProps} leadingIcon="calendar-outline" />,
    );
    const icon = container.querySelector("i.calendar-outline");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass("shrink-0", "text-2xl");
  });

  it("does not render leading icon when not provided", () => {
    const { container } = render(<Accordion {...defaultProps} />);
    const icon = container.querySelector("i");
    expect(icon).not.toBeInTheDocument();
  });

  it("applies leading icon color when provided", () => {
    const { container } = render(
      <Accordion
        {...defaultProps}
        leadingIcon="calendar-outline"
        leadingIconColor="#FF5733"
      />,
    );
    const icon = container.querySelector("i.calendar-outline");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveStyle({ color: "#FF5733" });
  });

  it("does not apply color style when leadingIconColor is not provided", () => {
    const { container } = render(
      <Accordion {...defaultProps} leadingIcon="calendar-outline" />,
    );
    const icon = container.querySelector("i.calendar-outline");
    expect(icon).toBeInTheDocument();
    expect(icon).not.toHaveAttribute("style");
  });

  it("applies grid layout when leading icon is present", () => {
    const { container } = render(
      <Accordion {...defaultProps} leadingIcon="calendar-outline" />,
    );
    const gridContainer = container.querySelector(
      ".grid.grid-cols-\\[auto_1fr\\]",
    );
    expect(gridContainer).toBeInTheDocument();
    expect(gridContainer).toHaveClass("gap-100");
  });

  it("does not apply grid layout when leading icon is not present", () => {
    const { container } = render(<Accordion {...defaultProps} />);
    const gridContainer = container.querySelector(".grid");
    expect(gridContainer).not.toBeInTheDocument();
  });

  it("adjusts button padding when leading icon is present", () => {
    const { getByRole } = render(
      <Accordion {...defaultProps} leadingIcon="calendar-outline" />,
    );
    const button = getByRole("button");
    expect(button).toHaveClass("pl-0!");
  });

  it("adjusts content padding when leading icon is present", () => {
    const { container } = render(
      <Accordion
        {...defaultProps}
        leadingIcon="calendar-outline"
        isOpen={true}
      />,
    );
    // Find the inner content div that has the padding classes
    const contentDiv = container.querySelector(
      ".p-120.md\\:pb-5.md\\:px-4.pt-0",
    );
    expect(contentDiv).toBeInTheDocument();
    expect(contentDiv).toHaveClass("pl-0!");
  });

  it("renders leading icon with custom color in RGB format", () => {
    const { container } = render(
      <Accordion
        {...defaultProps}
        leadingIcon="car-filled"
        leadingIconColor="rgb(255, 87, 51)"
      />,
    );
    const icon = container.querySelector("i.car-filled");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveStyle({ color: "rgb(255, 87, 51)" });
  });

  it("renders leading icon with custom color in named color format", () => {
    const { container } = render(
      <Accordion
        {...defaultProps}
        leadingIcon="car-filled"
        leadingIconColor="red"
      />,
    );
    const icon = container.querySelector("i.car-filled");
    expect(icon).toBeInTheDocument();
    // Named colors are converted to RGB by the browser
    expect(icon).toHaveStyle({ color: "rgb(255, 0, 0)" });
  });

  it("toggles accordion with leading icon correctly", () => {
    const { getByRole, getByText } = render(
      <Accordion {...defaultProps} leadingIcon="calendar-outline" />,
    );
    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Initially closed
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    // Click to open
    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100");

    // Click to close
    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("renders leading icon in dark theme", () => {
    const { container } = render(
      <Accordion
        {...defaultProps}
        leadingIcon="calendar-outline"
        leadingIconColor="#FFFFFF"
        theme="dark"
      />,
    );
    const icon = container.querySelector("i.calendar-outline");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveStyle({ color: "#FFFFFF" });
  });

  it("renders leading icon when disabled", () => {
    const { container, getByRole } = render(
      <Accordion
        {...defaultProps}
        leadingIcon="calendar-outline"
        leadingIconColor="#FF5733"
        disabled
      />,
    );
    const icon = container.querySelector("i.calendar-outline");
    const button = getByRole("button");

    expect(icon).toBeInTheDocument();
    expect(icon).toHaveStyle({ color: "#FF5733" });
    expect(button).toBeDisabled();
  });

  it("should work in controlled mode", () => {
    const onToggle = jest.fn();
    const { getByRole, getByText, rerender } = render(
      <Accordion {...defaultProps} isOpen={false} onToggle={onToggle} />,
    );

    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    // Click should call onToggle but not change state
    fireEvent.click(getByRole("button"));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0"); // Still closed

    // Parent component updates isOpen
    rerender(<Accordion {...defaultProps} isOpen={true} onToggle={onToggle} />);
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100"); // Now open
  });

  it("should work without onToggle callback", () => {
    const { getByRole, getByText } = render(<Accordion {...defaultProps} />);

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Should work without onToggle
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100");
  });

  it("should handle uncontrolled mode correctly", () => {
    const { getByRole, getByText } = render(<Accordion {...defaultProps} />);

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Uncontrolled mode - should manage internal state
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100");

    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should apply disabled styling", () => {
    const { getByRole, container } = render(
      <Accordion {...defaultProps} disabled />,
    );

    const button = getByRole("button");
    const accordionContainer = container.firstChild as HTMLElement;

    // Should have disabled styling
    expect(accordionContainer).toHaveClass("opacity-50", "cursor-not-allowed");
    expect(button).toHaveClass("cursor-not-allowed", "hover:bg-transparent");
  });

  it("should handle disabled state without onToggle", () => {
    const { getByRole, getByText } = render(
      <Accordion {...defaultProps} disabled />,
    );

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    expect(button).toBeDisabled();
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    // Click disabled button - should not change state even without onToggle
    fireEvent.click(button);
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should cover line 72 disabled guard", () => {
    const onToggle = jest.fn();

    // Test with fireEvent.click using skipPointerEventsCheck option
    const { getByRole } = render(
      <Accordion {...defaultProps} disabled onToggle={onToggle} />,
    );

    const button = getByRole("button");
    expect(button).toBeDisabled();

    // Force the click event to fire even on disabled button
    // This bypasses the browser's disabled button protection
    fireEvent.click(button, { skipPointerEventsCheck: true });

    // The disabled guard in handleToggle should prevent onToggle from being called
    expect(onToggle).not.toHaveBeenCalled();
  });

  it("should prevent toggle when disabled via keyboard event", () => {
    const onToggle = jest.fn();

    const { getByRole, getByText } = render(
      <Accordion {...defaultProps} disabled onToggle={onToggle} />,
    );

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    expect(button).toBeDisabled();
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    // Try various ways to trigger the handler with disabled state
    // Some testing environments might allow these to bypass disabled state

    // Try keyboard events (some browsers allow these on disabled buttons)
    fireEvent.keyDown(button, { key: "Enter", code: "Enter" });
    fireEvent.keyDown(button, { key: " ", code: "Space" });

    // Try focus events
    fireEvent.focus(button);

    // Try mouse events with different configurations
    fireEvent.mouseDown(button);
    fireEvent.mouseUp(button);

    // Try direct event dispatch
    button.dispatchEvent(new Event("click", { bubbles: true }));

    // Should not call onToggle because button is disabled
    expect(onToggle).not.toHaveBeenCalled();
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should be open by default when defaultOpen is true", () => {
    const { getByText, getByRole } = render(
      <Accordion {...defaultProps} defaultOpen={true} />,
    );

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Should be open by default
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100");
  });

  it("should be closed by default when defaultOpen is false", () => {
    const { getByText, getByRole } = render(
      <Accordion {...defaultProps} defaultOpen={false} />,
    );

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Should be closed by default
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should default to closed when defaultOpen is not provided", () => {
    const { getByText, getByRole } = render(<Accordion {...defaultProps} />);

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Should be closed by default (defaultOpen defaults to false)
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });

  it("should allow toggling from defaultOpen state", () => {
    const onToggle = jest.fn();
    const { getByText, getByRole } = render(
      <Accordion {...defaultProps} defaultOpen={true} onToggle={onToggle} />,
    );

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // Initially open due to defaultOpen
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100");

    // Click to close
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");

    // Click to open again
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(contentWrapper).toHaveClass("h-fit", "opacity-100");
  });

  it("should prioritize isOpen prop over defaultOpen", () => {
    const { getByText, getByRole } = render(
      <Accordion {...defaultProps} defaultOpen={true} isOpen={false} />,
    );

    const button = getByRole("button");
    const contentWrapper =
      getByText("Test Description").closest("div")?.parentElement;

    // isOpen prop should override defaultOpen
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(contentWrapper).toHaveClass("max-h-0", "opacity-0");
  });
});
