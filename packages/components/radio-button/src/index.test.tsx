/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import RadioButton from "./index";

describe("RadioButton", () => {
  const getRadioDiv = () => {
    const element = document.querySelector('div[role="radio"]');
    if (!element) {
      throw new Error("Radio div not found");
    }
    return element;
  };

  it("renders unselected by default", () => {
    render(<RadioButton />);
    const radio = getRadioDiv();
    (expect(radio) as any).toHaveAttribute("aria-checked", "false");
  });

  it("renders selected when checked prop is true", () => {
    render(<RadioButton checked={true} />);
    const radio = getRadioDiv();
    (expect(radio) as any).toHaveAttribute("aria-checked", "true");
  });

  it("calls onChange with true when clicked from unchecked", () => {
    const handleChange = jest.fn();
    render(<RadioButton onChange={handleChange} />);
    const radio = getRadioDiv();
    fireEvent.click(radio);
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it("does not toggle off when already checked", () => {
    const handleChange = jest.fn();
    render(<RadioButton checked={true} onChange={handleChange} />);
    const radio = getRadioDiv();
    fireEvent.click(radio);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("does not call onChange when disabled", () => {
    const handleChange = jest.fn();
    render(<RadioButton disabled={true} onChange={handleChange} />);
    const radio = getRadioDiv();
    fireEvent.click(radio);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("has correct tabIndex when enabled/disabled", () => {
    const { rerender } = render(<RadioButton />);
    let radio = getRadioDiv();
    (expect(radio) as any).toHaveAttribute("tabindex", "0");
    rerender(<RadioButton disabled={true} />);
    radio = getRadioDiv();
    (expect(radio) as any).toHaveAttribute("tabindex", "-1");
  });

  it("displays dot icon when selected", () => {
    render(<RadioButton checked={true} />);
    const radio = getRadioDiv();
    const svg = radio.querySelector("svg");
    (expect(svg) as any).toBeInTheDocument();
    (expect(svg?.classList.contains("opacity-100")) as any).toBe(true);
    // Dot should be white on blue background to match checkbox checked UI
    (expect(svg) as any).toHaveClass("text-white");
    const circle = svg?.querySelector('circle[cx="12"][cy="12"]');
    (expect(circle) as any).toBeInTheDocument();
  });

  it("hides dot icon (via opacity) when unselected", () => {
    render(<RadioButton checked={false} />);
    const radio = getRadioDiv();
    const svg = radio.querySelector("svg");
    (expect(svg) as any).toBeInTheDocument();
    (expect(svg?.classList.contains("opacity-0")) as any).toBe(true);
  });

  it("applies gradient background and brand border on checked container", () => {
    render(<RadioButton checked={true} />);
    const radio = getRadioDiv();
    (expect(radio) as any).toHaveClass("border-brand-blue-300");
    (expect(radio) as any).toHaveStyle(
      "background: linear-gradient(0deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 100%), #4E34FF",
    );
  });

  it("applies correct compound variant classes for disabled checked state", () => {
    render(<RadioButton checked={true} disabled={true} />);
    const radio = getRadioDiv();
    (expect(radio) as any).toHaveClass(
      "bg-brand-blue-50",
      "border-brand-blue-50",
    );
  });

  it("applies correct compound variant classes for disabled unchecked state", () => {
    render(<RadioButton checked={false} disabled={true} />);
    const radio = getRadioDiv();
    (expect(radio) as any).toHaveClass("bg-slate-50", "border-slate-300");
  });

  it("does not apply gradient background when disabled and checked", () => {
    render(<RadioButton checked={true} disabled={true} />);
    const radio = getRadioDiv();
    (expect(radio) as any).not.toHaveStyle(
      "background: linear-gradient(0deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.20) 100%), #4E34FF",
    );
  });

  it("applies focus box-shadow when focused", () => {
    render(<RadioButton />);
    const radio = getRadioDiv();
    fireEvent.focus(radio);
    (expect(radio) as any).toHaveStyle(
      "box-shadow: 0 0 0 1px #FFF, 0 0 0 3px #C7C1FF, 0 1.5px 1px 0 rgba(255, 255, 255, 0.15) inset, 0 0 0 1px rgba(13, 23, 45, 0.24) inset",
    );
  });

  it("removes focus box-shadow on blur and does not apply when disabled", () => {
    const { rerender } = render(<RadioButton />);
    let radio = getRadioDiv();
    fireEvent.focus(radio);
    fireEvent.blur(radio);
    (expect(radio) as any).not.toHaveStyle(
      "box-shadow: 0 0 0 1px #FFF, 0 0 0 3px #C7C1FF, 0 1.5px 1px 0 rgba(255, 255, 255, 0.15) inset, 0 0 0 1px rgba(13, 23, 45, 0.24) inset",
    );

    rerender(<RadioButton disabled={true} />);
    radio = getRadioDiv();
    // Attempt to focus should not add style since tabIndex is -1 and we don't set focus state for disabled interactions
    fireEvent.focus(radio);
    (expect(radio) as any).not.toHaveStyle(
      "box-shadow: 0 0 0 1px #FFF, 0 0 0 3px #C7C1FF, 0 1.5px 1px 0 rgba(255, 255, 255, 0.15) inset, 0 0 0 1px rgba(13, 23, 45, 0.24) inset",
    );
  });

  it("applies correct base classes", () => {
    render(<RadioButton />);
    const radio = getRadioDiv();
    (expect(radio) as any).toHaveClass(
      "relative",
      "inline-flex",
      "items-center",
      "justify-center",
      "rounded-full",
    );
  });

  it("applies correct size classes", () => {
    const { rerender } = render(<RadioButton size="sm" />);
    let radio = getRadioDiv();
    (expect(radio) as any).toHaveClass("w-160", "h-160");

    rerender(<RadioButton size="md" />);
    radio = getRadioDiv();
    (expect(radio) as any).toHaveClass("w-200", "h-200");

    rerender(<RadioButton size="lg" />);
    radio = getRadioDiv();
    (expect(radio) as any).toHaveClass("w-240", "h-240");
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<RadioButton onClick={handleClick} />);
    const radio = getRadioDiv();
    fireEvent.click(radio);
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
  });

  it("does not call onClick when disabled", () => {
    const handleClick = jest.fn();
    render(<RadioButton disabled={true} onClick={handleClick} />);
    const radio = getRadioDiv();
    fireEvent.click(radio);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("sets aria-labelledby correctly when label and id are provided", () => {
    render(<RadioButton label="Test label" id="test-radio" />);
    const radio = getRadioDiv();
    (expect(radio) as any).toHaveAttribute(
      "aria-labelledby",
      "test-radio-label",
    );
  });

  it("does not set aria-labelledby when no id is provided", () => {
    render(<RadioButton label="Test label" />);
    const radio = getRadioDiv();
    (expect(radio) as any).not.toHaveAttribute("aria-labelledby");
  });

  it("sets correct label id when id is provided", () => {
    render(<RadioButton label="Test label" id="test-radio" />);
    const label = screen.getByText("Test label");
    (expect(label) as any).toHaveAttribute("id", "test-radio-label");
  });

  it("renders required asterisk when required prop is true", () => {
    render(
      <RadioButton
        label="Required field"
        required={true}
        id="required-radio"
      />,
    );
    const asterisk = screen.getByLabelText("required");
    (expect(asterisk) as any).toBeInTheDocument();
    (expect(asterisk) as any).toHaveTextContent("*");
    (expect(asterisk) as any).toHaveClass("text-race-flame-700", "ml-1");
  });

  it("does not render required asterisk when required is false", () => {
    render(
      <RadioButton
        label="Optional field"
        required={false}
        id="optional-radio"
      />,
    );
    const asterisk = screen.queryByLabelText("required");
    (expect(asterisk) as any).not.toBeInTheDocument();
  });

  it("handles label click selection", () => {
    const handleChange = jest.fn();
    render(
      <RadioButton
        onChange={handleChange}
        label="Test label"
        id="test-radio"
      />,
    );
    const label = screen.getByText("Test label");
    fireEvent.click(label);
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it("does not call onChange when label is clicked and disabled", () => {
    const handleChange = jest.fn();
    render(
      <RadioButton
        onChange={handleChange}
        disabled={true}
        label="Disabled label"
        id="disabled-radio"
      />,
    );
    const label = screen.getByText("Disabled label");
    fireEvent.click(label);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("does not call onChange when label is clicked and already checked", () => {
    const handleChange = jest.fn();
    render(
      <RadioButton
        checked={true}
        onChange={handleChange}
        label="Checked label"
        id="checked-radio"
      />,
    );
    const label = screen.getByText("Checked label");
    fireEvent.click(label);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("calls onClick when label is clicked", () => {
    const handleClick = jest.fn();
    render(
      <RadioButton
        onClick={handleClick}
        label="Clickable label"
        id="clickable-radio"
      />,
    );
    const label = screen.getByText("Clickable label");
    fireEvent.click(label);
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
  });

  // Coverage for handleChange (lines 41-44)
  it("calls onChange when native input is clicked from unchecked", () => {
    const handleChange = jest.fn();
    render(<RadioButton onChange={handleChange} id="native-radio" />);

    const input = document.querySelector(
      'input[type="radio"]',
    ) as HTMLInputElement;
    (expect(input) as any).toBeInTheDocument();
    fireEvent.click(input);

    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it("does not call onChange from native input when already checked", () => {
    const handleChange = jest.fn();
    render(
      <RadioButton
        checked={true}
        onChange={handleChange}
        id="native-radio-checked"
      />,
    );

    const input = document.querySelector(
      'input[type="radio"]',
    ) as HTMLInputElement;
    (expect(input) as any).toBeInTheDocument();
    fireEvent.click(input);

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("does not call onChange from native input when disabled", () => {
    const handleChange = jest.fn();
    render(
      <RadioButton
        disabled={true}
        onChange={handleChange}
        id="native-radio-disabled"
      />,
    );

    const input = document.querySelector(
      'input[type="radio"]',
    ) as HTMLInputElement;
    (expect(input) as any).toBeInTheDocument();
    fireEvent.click(input);

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("calls onChange with true when native input is clicked from unchecked (covers line 43)", () => {
    const handleChange = jest.fn();
    render(<RadioButton onChange={handleChange} id="native-change-radio" />);

    const input = document.querySelector(
      'input[type="radio"]',
    ) as HTMLInputElement;
    (expect(input) as any).toBeInTheDocument();
    fireEvent.click(input);

    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it("handles native input click without onChange (optional chain false branch at line 43)", () => {
    render(<RadioButton id="native-no-onchange" />);

    const input = document.querySelector(
      'input[type="radio"]',
    ) as HTMLInputElement;
    (expect(input) as any).toBeInTheDocument();

    const radio = document.querySelector('div[role="radio"]') as HTMLDivElement;
    (expect(radio) as any).toHaveAttribute("aria-checked", "false");

    fireEvent.click(input);

    // Still unchecked because component is controlled by props; ensures no exception and optional chaining evaluated to no-op
    (expect(radio) as any).toHaveAttribute("aria-checked", "false");
  });

  it("does not call onChange when native input is clicked while already checked (covers false branch at line 43)", () => {
    const handleChange = jest.fn();
    render(
      <RadioButton
        checked={true}
        onChange={handleChange}
        id="native-change-checked"
      />,
    );

    const input = document.querySelector(
      'input[type="radio"]',
    ) as HTMLInputElement;
    (expect(input) as any).toBeInTheDocument();

    // Click the native input to trigger handleChange with checked === true
    fireEvent.click(input);

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("dispatches a native change event while checked to exercise line 43 false branch", () => {
    const handleChange = jest.fn();
    render(
      <RadioButton
        checked={true}
        onChange={handleChange}
        id="native-dispatch-change-checked"
      />,
    );

    const input = document.querySelector(
      'input[type="radio"]',
    ) as HTMLInputElement;
    (expect(input) as any).toBeInTheDocument();

    // Dispatch a native 'change' event; handleChange should run but not invoke onChange due to checked === true
    input.dispatchEvent(new Event("change", { bubbles: true }));

    expect(handleChange).not.toHaveBeenCalled();
  });
});
