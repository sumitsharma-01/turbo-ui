/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Checkbox from "./index";

describe("Checkbox", () => {
  // Helper function to get the interactive checkbox div (not the hidden input)
  const getCheckboxDiv = () => {
    const element = document.querySelector('div[role="checkbox"]');
    if (!element) {
      throw new Error("Checkbox div not found");
    }
    return element;
  };

  it("renders unchecked by default", () => {
    render(<Checkbox />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute("aria-checked", "false");
  });

  it("renders checked when checked prop is true", () => {
    render(<Checkbox checked={true} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute("aria-checked", "true");
  });

  it("renders indeterminate state when indeterminate prop is true", () => {
    render(<Checkbox indeterminate={true} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute("aria-checked", "mixed");
  });

  it("indeterminate state overrides checked prop", () => {
    render(<Checkbox checked={true} indeterminate={true} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute("aria-checked", "mixed");
  });

  it("calls onChange when clicked", () => {
    const handleChange = jest.fn();
    render(<Checkbox onChange={handleChange} />);

    const checkbox = getCheckboxDiv();
    fireEvent.click(checkbox);

    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it("calls onChange with true when indeterminate is clicked", () => {
    const handleChange = jest.fn();
    render(<Checkbox indeterminate={true} onChange={handleChange} />);

    const checkbox = getCheckboxDiv();
    fireEvent.click(checkbox);

    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it("calls onChange with false when checked is clicked", () => {
    const handleChange = jest.fn();
    render(<Checkbox checked={true} onChange={handleChange} />);

    const checkbox = getCheckboxDiv();
    fireEvent.click(checkbox);

    expect(handleChange).toHaveBeenCalledWith(false, expect.any(Object));
  });

  it("does not call onChange when disabled", () => {
    const handleChange = jest.fn();
    render(<Checkbox disabled={true} onChange={handleChange} />);

    const checkbox = getCheckboxDiv();
    fireEvent.click(checkbox);

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("has correct tabIndex when enabled", () => {
    render(<Checkbox />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute("tabindex", "0");
  });

  it("has correct tabIndex when disabled", () => {
    render(<Checkbox disabled={true} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute("tabindex", "-1");
  });

  it("uses explicit tabIndex when provided", () => {
    render(<Checkbox tabIndex={2} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute("tabindex", "2");
  });

  it("displays checkmark icon when checked", () => {
    render(<Checkbox checked={true} />);
    const checkbox = getCheckboxDiv();
    const svgs = checkbox.querySelectorAll("svg");
    (expect(svgs.length) as any).toBe(2);

    // Check for checkmark SVG with opacity-100
    const checkmarkSvg = Array.from(svgs).find(
      (svg) =>
        svg.classList.contains("opacity-100") &&
        svg.querySelector('path[d="M20 6L9 17l-5-5"]'),
    );
    (expect(checkmarkSvg) as any).toBeInTheDocument();

    // Check for dash SVG with opacity-0
    const dashSvg = Array.from(svgs).find(
      (svg) =>
        svg.classList.contains("opacity-0") &&
        svg.querySelector('path[d="M6 12h12"]'),
    );
    (expect(dashSvg) as any).toBeInTheDocument();
  });

  it("displays dash icon when indeterminate", () => {
    render(<Checkbox indeterminate={true} />);
    const checkbox = getCheckboxDiv();
    const svgs = checkbox.querySelectorAll("svg");
    (expect(svgs.length) as any).toBe(2);

    // Check for dash SVG with opacity-100
    const dashSvg = Array.from(svgs).find(
      (svg) =>
        svg.classList.contains("opacity-100") &&
        svg.querySelector('path[d="M6 12h12"]'),
    );
    (expect(dashSvg) as any).toBeInTheDocument();

    // Check for checkmark SVG with opacity-0
    const checkmarkSvg = Array.from(svgs).find(
      (svg) =>
        svg.classList.contains("opacity-0") &&
        svg.querySelector('path[d="M20 6L9 17l-5-5"]'),
    );
    (expect(checkmarkSvg) as any).toBeInTheDocument();
  });

  it("always renders both icons to prevent layout shift", () => {
    render(<Checkbox />);
    const checkbox = getCheckboxDiv();
    const svgs = checkbox.querySelectorAll("svg");
    (expect(svgs.length) as any).toBe(2);

    // In unchecked state, both SVGs should have opacity-0
    const allSvgs = Array.from(svgs);
    allSvgs.forEach((svg) => {
      (expect(svg.classList.contains("opacity-0")) as any).toBe(true);
    });

    // Verify both icon paths exist
    const checkmarkPath = checkbox.querySelector('path[d="M20 6L9 17l-5-5"]');
    const dashPath = checkbox.querySelector('path[d="M6 12h12"]');
    (expect(checkmarkPath) as any).toBeInTheDocument();
    (expect(dashPath) as any).toBeInTheDocument();
  });

  it("applies correct base classes", () => {
    render(<Checkbox />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass(
      "relative",
      "inline-flex",
      "items-center",
      "justify-center",
    );
  });

  it("applies correct size classes", () => {
    const { rerender } = render(<Checkbox size="sm" />);
    let checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass("w-16", "h-16");

    rerender(<Checkbox size="md" />);
    checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass("w-20", "h-20");

    rerender(<Checkbox size="lg" />);
    checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass("w-24", "h-24");
  });

  it("sets the native input indeterminate property", () => {
    render(<Checkbox indeterminate={true} />);
    const hiddenInput = document.querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;
    (expect(hiddenInput) as any).toBeInTheDocument();
    expect(hiddenInput.indeterminate).toBe(true);
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Checkbox onClick={handleClick} />);

    const checkbox = getCheckboxDiv();
    fireEvent.click(checkbox);

    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
  });

  it("calls both onChange and onClick when clicked", () => {
    const handleChange = jest.fn();
    const handleClick = jest.fn();
    render(<Checkbox onChange={handleChange} onClick={handleClick} />);

    const checkbox = getCheckboxDiv();
    fireEvent.click(checkbox);

    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
  });

  it("does not call onClick when disabled", () => {
    const handleClick = jest.fn();
    render(<Checkbox disabled={true} onClick={handleClick} />);

    const checkbox = getCheckboxDiv();
    fireEvent.click(checkbox);

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("calls onClick when label is clicked", () => {
    const handleClick = jest.fn();
    render(
      <Checkbox onClick={handleClick} label="Test label" id="test-checkbox" />,
    );

    const label = screen.getByText("Test label");
    fireEvent.click(label);

    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
  });

  it("handles label click for different checkbox states", () => {
    const handleChange = jest.fn();
    const handleClick = jest.fn();

    // Test unchecked -> checked
    const { rerender } = render(
      <Checkbox
        checked={false}
        onChange={handleChange}
        onClick={handleClick}
        label="Test label"
        id="test-checkbox"
      />,
    );

    const label = screen.getByText("Test label");
    fireEvent.click(label);

    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));

    handleChange.mockClear();
    handleClick.mockClear();

    // Test checked -> unchecked
    rerender(
      <Checkbox
        checked={true}
        onChange={handleChange}
        onClick={handleClick}
        label="Test label"
        id="test-checkbox"
      />,
    );

    fireEvent.click(label);
    expect(handleChange).toHaveBeenCalledWith(false, expect.any(Object));
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));

    handleChange.mockClear();
    handleClick.mockClear();

    // Test indeterminate -> checked
    rerender(
      <Checkbox
        checked={false}
        indeterminate={true}
        onChange={handleChange}
        onClick={handleClick}
        label="Test label"
        id="test-checkbox"
      />,
    );

    fireEvent.click(label);
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
  });

  // Tests for complete coverage

  it("calls handleChange directly from input onChange", () => {
    const handleChange = jest.fn();
    render(<Checkbox onChange={handleChange} id="test-input" />);

    const hiddenInput = document.querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    // Click the input directly to trigger its onChange
    fireEvent.click(hiddenInput);

    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it("does not call onChange when hidden input is clicked and disabled", () => {
    const handleChange = jest.fn();
    render(
      <Checkbox onChange={handleChange} disabled={true} id="test-disabled" />,
    );

    const hiddenInput = document.querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    // Click the disabled input - should not trigger onChange
    fireEvent.click(hiddenInput);

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("does not call onChange when label is clicked and disabled", () => {
    const handleChange = jest.fn();
    render(
      <Checkbox
        onChange={handleChange}
        disabled={true}
        label="Test label"
        id="test-checkbox"
      />,
    );

    const label = screen.getByText("Test label");
    fireEvent.click(label);

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("renders required asterisk when required prop is true", () => {
    render(
      <Checkbox
        label="Required field"
        required={true}
        id="required-checkbox"
      />,
    );

    const asterisk = screen.getByLabelText("required");
    (expect(asterisk) as any).toBeInTheDocument();
    (expect(asterisk) as any).toHaveTextContent("*");
    (expect(asterisk) as any).toHaveClass("text-danger-base");
    (expect(asterisk) as any).not.toHaveClass("ml-1");
  });

  it("does not render required asterisk when required is false", () => {
    render(
      <Checkbox
        label="Optional field"
        required={false}
        id="optional-checkbox"
      />,
    );

    const asterisk = screen.queryByLabelText("required");
    (expect(asterisk) as any).not.toBeInTheDocument();
  });

  it("renders required asterisk with proper styles", () => {
    render(<Checkbox label="Test" required={true} size="sm" id="test-sm" />);
    const asterisk = screen.getByLabelText("required");
    (expect(asterisk) as any).toHaveClass("text-label-2-medium");
    (expect(asterisk) as any).toHaveTextContent("*");

    // Test that the asterisk element has the base styles from requiredAsteriskVariants
    (expect(asterisk) as any).toHaveAttribute("aria-label", "required");
  });

  it("sets aria-labelledby correctly when label and id are provided", () => {
    render(<Checkbox label="Test label" id="test-checkbox" />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveAttribute(
      "aria-labelledby",
      "test-checkbox-label",
    );
  });

  it("does not set aria-labelledby when no id is provided", () => {
    render(<Checkbox label="Test label" />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).not.toHaveAttribute("aria-labelledby");
  });

  it("does not set aria-labelledby when no label is provided", () => {
    render(<Checkbox id="test-checkbox" />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).not.toHaveAttribute("aria-labelledby");
  });

  it("sets correct label id when id is provided", () => {
    render(<Checkbox label="Test label" id="test-checkbox" />);
    const label = screen.getByText("Test label");
    (expect(label) as any).toHaveAttribute("id", "test-checkbox-label");
  });

  it("does not set label id when no id is provided", () => {
    render(<Checkbox label="Test label" />);
    const label = screen.getByText("Test label");
    (expect(label) as any).not.toHaveAttribute("id");
  });

  it("applies disabled styles correctly", () => {
    const { rerender } = render(<Checkbox disabled={true} />);
    let checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass("opacity-50", "cursor-not-allowed");

    rerender(<Checkbox disabled={false} />);
    checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass("hover:opacity-90");
    (expect(checkbox) as any).not.toHaveClass(
      "opacity-50",
      "cursor-not-allowed",
    );
  });

  it("applies correct compound variant classes for disabled checked state", () => {
    render(<Checkbox checked={true} disabled={true} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass("bg-disabled", "border-disabled");
  });

  it("applies correct compound variant classes for disabled indeterminate state", () => {
    render(<Checkbox indeterminate={true} disabled={true} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass("bg-disabled", "border-disabled");
  });

  it("applies correct compound variant classes for disabled unchecked state", () => {
    render(<Checkbox checked={false} disabled={true} />);
    const checkbox = getCheckboxDiv();
    (expect(checkbox) as any).toHaveClass(
      "bg-disabled-subtle",
      "border-disabled",
    );
  });

  it("renders label with correct classes when disabled", () => {
    render(<Checkbox label="Test label" disabled={true} />);
    const label = screen.getByText("Test label");
    (expect(label) as any).toHaveClass("opacity-50", "cursor-not-allowed");
  });

  it("renders label with correct classes when enabled", () => {
    render(<Checkbox label="Test label" disabled={false} />);
    const label = screen.getByText("Test label");
    (expect(label) as any).toHaveClass("hover:text-secondary");
    (expect(label) as any).not.toHaveClass("opacity-50", "cursor-not-allowed");
  });

  it("applies correct icon sizes for different checkbox sizes", () => {
    const { rerender } = render(<Checkbox checked={true} size="sm" />);
    let checkbox = getCheckboxDiv();
    let svgs = checkbox.querySelectorAll("svg");
    svgs.forEach((svg) => {
      (expect(svg) as any).toHaveClass("w-12", "h-12");
    });

    rerender(<Checkbox checked={true} size="md" />);
    checkbox = getCheckboxDiv();
    svgs = checkbox.querySelectorAll("svg");
    svgs.forEach((svg) => {
      (expect(svg) as any).toHaveClass("w-16", "h-16");
    });

    rerender(<Checkbox checked={true} size="lg" />);
    checkbox = getCheckboxDiv();
    svgs = checkbox.querySelectorAll("svg");
    svgs.forEach((svg) => {
      (expect(svg) as any).toHaveClass("w-20", "h-20");
    });
  });

  it("applies correct label text sizes for different checkbox sizes", () => {
    const { rerender } = render(<Checkbox label="Test" size="sm" />);
    let label = screen.getByText("Test");
    (expect(label) as any).toHaveClass("text-label-2-medium");

    rerender(<Checkbox label="Test" size="md" />);
    label = screen.getByText("Test");
    (expect(label) as any).toHaveClass("text-label-1-medium");

    rerender(<Checkbox label="Test" size="lg" />);
    label = screen.getByText("Test");
    (expect(label) as any).toHaveClass("text-label-1-medium");
  });
});
