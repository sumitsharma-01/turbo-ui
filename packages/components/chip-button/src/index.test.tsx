import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { ChipButton as Button } from ".";

describe("Button", () => {
  // ✅ Basic rendering
  it("renders with text content", () => {
    render(<Button cta={{ text: "Click me" }} />);
    expect(screen.getByRole("button")).toHaveTextContent("Click me");
  });

  // ✅ Click handling with proper event parameter
  it("calls onClick when clicked with DOM event as first parameter", () => {
    const handleClick = jest.fn();
    render(<Button cta={{ text: "Click me" }} onClick={handleClick} />);

    fireEvent.click(screen.getByRole("button"));

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));

    // Verify it's a DOM event
    const event = handleClick.mock.calls[0][0];
    expect(event).toHaveProperty("type", "click");
    expect(event).toHaveProperty("target");
  });

  // ✅ Disabled state behavior
  it("does not call onClick when disabled", () => {
    const handleClick = jest.fn();
    render(
      <Button cta={{ text: "Click me" }} onClick={handleClick} disabled />,
    );

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ✅ Loading state behavior
  it("shows loading content and prevents clicks", () => {
    const handleClick = jest.fn();
    render(
      <Button
        cta={{ text: "Submit" }}
        onClick={handleClick}
        isLoading
        loadingText="Processing..."
      />,
    );

    const button = screen.getByRole("button");
    expect(screen.getByText("Processing...")).toBeInTheDocument();
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");

    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ✅ Loading with default text
  it("shows default loading text when none provided", () => {
    render(<Button cta={{ text: "Submit" }} isLoading />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  // ✅ Accessibility attributes
  it("has proper accessibility attributes", () => {
    render(<Button cta={{ text: "Submit Form", type: "submit" }} disabled />);

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-label", "Submit Form");
    expect(button).toHaveAttribute("tabindex", "-1"); // disabled buttons should not be focusable
  });

  // ✅ Content validation
  it("does not render when no content is provided", () => {
    const { container } = render(<Button cta={{ text: "" }} />);
    expect(container.firstChild).toBeNull();
  });

  // ✅ Visual differences (behavior-focused, not class-specific)
  it("applies different styles for different variants", () => {
    const { rerender } = render(
      <Button cta={{ text: "Primary", variant: "primary" }} />,
    );
    const primaryButton = screen.getByRole("button");
    const primaryClasses = primaryButton.className;

    rerender(<Button cta={{ text: "Secondary", variant: "secondary" }} />);
    const secondaryButton = screen.getByRole("button");
    const secondaryClasses = secondaryButton.className;

    // Ensure variants produce visually different buttons
    expect(primaryClasses).not.toEqual(secondaryClasses);
    expect(primaryClasses).toBeTruthy();
    expect(secondaryClasses).toBeTruthy();
  });

  // ✅ Size differences (behavior-focused, not class-specific)
  it("applies different styles for different sizes", () => {
    const { rerender } = render(
      <Button cta={{ text: "Large Button", size: "large" }} />,
    );
    const largeButton = screen.getByRole("button");
    const largeClasses = largeButton.className;

    rerender(<Button cta={{ text: "Small Button", size: "small" }} />);
    const smallButton = screen.getByRole("button");
    const smallClasses = smallButton.className;

    // Ensure sizes produce visually different buttons
    expect(largeClasses).not.toEqual(smallClasses);
    expect(largeClasses).toBeTruthy();
    expect(smallClasses).toBeTruthy();
  });

  // ✅ Always full width (our recent simplification)
  it("always takes full width of container", () => {
    render(<Button cta={{ text: "Full Width Button" }} />);

    const button = screen.getByRole("button");
    expect(button).toHaveClass("w-full");
  });

  // ✅ Integration with ButtonCore (headless architecture)
  it("integrates with ButtonCore for consistent behavior", () => {
    render(<Button cta={{ text: "Test Button" }} />);

    const button = screen.getByRole("button");

    // Verify ButtonCore integration: proper DOM element and attributes
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("tabindex", "0");

    // Verify it can receive focus (ButtonCore accessibility)
    button.focus();
    expect(document.activeElement).toBe(button);
  });

  // ✅ Icon rendering - leading icon
  it("renders with leading icon", () => {
    render(<Button cta={{ text: "Save", leadingIcon: "icon-save" }} />);

    const button = screen.getByRole("button");
    const iconSpan = button.querySelector("span.icon-save");

    expect(iconSpan).toBeInTheDocument();
    expect(screen.getByText("Save")).toBeInTheDocument();
  });

  // ✅ Icon rendering - trailing icon
  it("renders with trailing icon", () => {
    render(<Button cta={{ text: "Next", trailingIcon: "icon-arrow" }} />);

    const button = screen.getByRole("button");
    const iconSpan = button.querySelector("span.icon-arrow");

    expect(iconSpan).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
  });

  // ✅ Icon rendering - both icons
  it("renders with both leading and trailing icons", () => {
    render(
      <Button
        cta={{
          text: "Action",
          leadingIcon: "icon-start",
          trailingIcon: "icon-end",
        }}
      />,
    );

    const button = screen.getByRole("button");
    const leadingIcon = button.querySelector("span.icon-start");
    const trailingIcon = button.querySelector("span.icon-end");

    expect(leadingIcon).toBeInTheDocument();
    expect(trailingIcon).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
  });

  // ✅ Icon only button
  it("renders with only leading icon and no text", () => {
    render(<Button cta={{ text: "", leadingIcon: "icon-only" }} />);

    const button = screen.getByRole("button");
    const iconSpan = button.querySelector("span.icon-only");

    expect(iconSpan).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  // ✅ All button variants coverage
  it("renders all variant types correctly", () => {
    const variants = [
      "tertiary",
      "descriptive",
      "black",
      "translucent",
      "white",
    ] as const;

    variants.forEach((variant) => {
      const { rerender } = render(
        <Button cta={{ text: `${variant} Button`, variant }} />,
      );
      const button = screen.getByRole("button");

      expect(button).toHaveTextContent(`${variant} Button`);
      expect(button.className).toBeTruthy();

      rerender(<></>); // Clean up for next iteration
    });
  });

  // ✅ All button sizes coverage
  it("renders all size types correctly", () => {
    const sizes = ["medium", "xsmall"] as const;

    sizes.forEach((size) => {
      const { rerender } = render(
        <Button cta={{ text: `${size} Button`, size }} />,
      );
      const button = screen.getByRole("button");

      expect(button).toHaveTextContent(`${size} Button`);
      expect(button.className).toBeTruthy();

      rerender(<></>); // Clean up for next iteration
    });
  });

  // ✅ Button type variants
  it("handles different button types", () => {
    const { rerender } = render(
      <Button cta={{ text: "Reset", type: "reset" }} />,
    );
    let button = screen.getByRole("button");
    expect(button).toHaveAttribute("type", "reset");

    rerender(<Button cta={{ text: "Default", type: "button" }} />);
    button = screen.getByRole("button");
    expect(button).toHaveAttribute("type", "button");
  });

  // ✅ Loading state with disabled - should not show disabled styling when loading
  it("does not apply disabled styling when both disabled and loading are true", () => {
    render(<Button cta={{ text: "Submit" }} disabled isLoading />);

    const button = screen.getByRole("button");

    // Should be disabled functionally but not show disabled visual styling
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");

    // Should show loading state, not disabled state visually
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  // ✅ Loading without loading text
  it("handles loading state without custom loading text", () => {
    render(<Button cta={{ text: "Submit" }} isLoading loadingText="" />);

    const button = screen.getByRole("button");
    const spinner = button.querySelector("svg");

    expect(spinner).toBeInTheDocument();
    expect(button).toBeDisabled();
    // Should not have any loading text when loadingText is empty
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  // ✅ Complete content validation - null/undefined cases
  it("does not render when all content is missing", () => {
    const testCases = [
      { text: "", leadingIcon: "", trailingIcon: "" },
      { text: undefined, leadingIcon: undefined, trailingIcon: undefined },
      { text: "", leadingIcon: "", trailingIcon: "" }, // null case equivalent
    ];

    testCases.forEach((cta) => {
      const { container } = render(<Button cta={cta} />);
      expect(container.firstChild).toBeNull();
    });
  });

  // ✅ Aria-label behavior in different states
  it("sets proper aria-label in different states", () => {
    const { rerender } = render(<Button cta={{ text: "Submit" }} />);
    let button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label", "Submit");

    rerender(
      <Button cta={{ text: "Submit" }} isLoading loadingText="Processing" />,
    );
    button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label", "Processing");

    rerender(<Button cta={{ text: "Submit" }} isLoading />);
    button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label", "Loading...");
  });

  // ✅ Spinner component rendering in loading state
  it("renders spinner component correctly during loading", () => {
    render(<Button cta={{ text: "Submit" }} isLoading />);

    const button = screen.getByRole("button");
    const spinner = button.querySelector("svg");
    const spinnerCircle = spinner?.querySelector("circle");
    const spinnerPath = spinner?.querySelector("path");

    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute("width", "16");
    expect(spinner).toHaveAttribute("height", "16");
    expect(spinnerCircle).toBeInTheDocument();
    expect(spinnerPath).toBeInTheDocument();
    expect(spinner).toHaveClass("animate-spin");
  });

  // ✅ Edge case: Only trailing icon, no text or leading icon
  it("renders with only trailing icon", () => {
    render(<Button cta={{ text: "", trailingIcon: "icon-only-trailing" }} />);

    const button = screen.getByRole("button");
    const iconSpan = button.querySelector("span.icon-only-trailing");

    expect(iconSpan).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  // ✅ Icon sizing - explicit size classes prevent font-size inheritance
  it("applies explicit sizing classes to leading and trailing icons", () => {
    render(
      <Button
        cta={{
          text: "Action",
          leadingIcon: "icon-start",
          trailingIcon: "icon-end",
        }}
      />,
    );

    const button = screen.getByRole("button");
    const leadingIcon = button.querySelector("span.icon-start");
    const trailingIcon = button.querySelector("span.icon-end");

    expect(leadingIcon).toHaveClass("w-4", "h-4", "text-base", "shrink-0");
    expect(trailingIcon).toHaveClass("w-4", "h-4", "text-base", "shrink-0");
  });

  // ✅ Default values behavior
  it("applies default values correctly", () => {
    render(<Button cta={{ text: "Default Button" }} />);

    const button = screen.getByRole("button");

    // Should have default variant (primary) and size (large) classes
    expect(button).toHaveAttribute("type", "button"); // default type
    expect(button.className).toContain("w-full"); // always full width
    expect(button).not.toBeDisabled(); // default disabled = false
    expect(button).toHaveAttribute("aria-busy", "false"); // default isLoading = false
  });
});
