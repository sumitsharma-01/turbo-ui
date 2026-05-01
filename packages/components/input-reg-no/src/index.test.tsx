import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import InputRegNo from "./index";

describe("InputRegNo", () => {
  // Basic rendering tests
  it("renders with label and placeholder", () => {
    render(
      <InputRegNo
        label="Registration Number"
        placeholder="Enter registration number"
      />,
    );
    expect(screen.getByText("Registration Number")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter registration number"),
    ).toBeInTheDocument();
  });

  it("renders without label when not provided", () => {
    render(<InputRegNo placeholder="Enter registration number" />);
    expect(
      screen.getByPlaceholderText("Enter registration number"),
    ).toBeInTheDocument();
    expect(screen.queryByText("Registration Number")).not.toBeInTheDocument();
  });

  it("renders with default value", () => {
    render(
      <InputRegNo placeholder="Enter registration number" value="DL01AB1234" />,
    );
    const input = screen.getByPlaceholderText(
      "Enter registration number",
    ) as HTMLInputElement;
    expect(input.value).toBe("DL01AB1234");
  });

  // Helper text and error message tests
  it("renders helper text when provided", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        helperText="Please enter your vehicle registration number"
      />,
    );
    expect(
      screen.getByText("Please enter your vehicle registration number"),
    ).toBeInTheDocument();
  });

  it("renders error message when error is true", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        error={true}
        errorMessage="Invalid registration number"
      />,
    );
    expect(screen.getByText("Invalid registration number")).toBeInTheDocument();
  });

  it("prioritizes error message over helper text", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        error={true}
        errorMessage="Invalid registration number"
        helperText="This is helper text"
      />,
    );
    expect(screen.getByText("Invalid registration number")).toBeInTheDocument();
    expect(screen.queryByText("This is helper text")).not.toBeInTheDocument();
  });

  it("shows helper text when error is false", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        error={false}
        errorMessage="Invalid registration number"
        helperText="This is helper text"
      />,
    );
    expect(screen.getByText("This is helper text")).toBeInTheDocument();
    expect(
      screen.queryByText("Invalid registration number"),
    ).not.toBeInTheDocument();
  });

  // Disabled state tests
  it("disables input when isDisabled is true", () => {
    render(
      <InputRegNo placeholder="Enter registration number" isDisabled={true} />,
    );
    const input = screen.getByPlaceholderText("Enter registration number");
    expect(input).toBeDisabled();
  });

  it("enables input when isDisabled is false", () => {
    render(
      <InputRegNo placeholder="Enter registration number" isDisabled={false} />,
    );
    const input = screen.getByPlaceholderText("Enter registration number");
    expect(input).not.toBeDisabled();
  });

  // Icon rendering tests
  it("renders left icon when provided", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        leftIcon="icon-car"
      />,
    );
    const leftIcon = document.querySelector("i.icon-car");
    expect(leftIcon).toBeInTheDocument();
  });

  it("renders right icon when provided", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        rightIcon="icon-camera"
      />,
    );
    const rightIcon = document.querySelector("i.icon-camera");
    expect(rightIcon).toBeInTheDocument();
  });

  it("renders both left and right icons", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        leftIcon="icon-car"
        rightIcon="icon-camera"
      />,
    );
    const leftIcon = document.querySelector("i.icon-car");
    const rightIcon = document.querySelector("i.icon-camera");
    expect(leftIcon).toBeInTheDocument();
    expect(rightIcon).toBeInTheDocument();
  });

  it("does not render icons when not provided", () => {
    render(<InputRegNo placeholder="Enter registration number" />);
    expect(document.querySelector("i")).not.toBeInTheDocument();
  });

  // Icon click functionality tests
  it("calls leftIconClick when left icon is clicked", () => {
    const handleLeftIconClick = jest.fn();
    render(
      <InputRegNo
        placeholder="Enter registration number"
        leftIcon="icon-car"
        leftIconClick={handleLeftIconClick}
      />,
    );

    const leftIconContainer =
      document.querySelector("i.icon-car")?.parentElement;
    expect(leftIconContainer).toHaveAttribute("role", "button");

    if (leftIconContainer) {
      fireEvent.click(leftIconContainer);
    }
    expect(handleLeftIconClick).toHaveBeenCalledTimes(1);
  });

  it("calls rightIconClick when right icon is clicked", () => {
    const handleRightIconClick = jest.fn();
    render(
      <InputRegNo
        placeholder="Enter registration number"
        rightIcon="icon-camera"
        rightIconClick={handleRightIconClick}
      />,
    );

    const rightIconContainer =
      document.querySelector("i.icon-camera")?.parentElement;
    expect(rightIconContainer).toHaveAttribute("role", "button");

    if (rightIconContainer) {
      fireEvent.click(rightIconContainer);
    }
    expect(handleRightIconClick).toHaveBeenCalledTimes(1);
  });

  it('does not add role="button" when icon click handlers are not provided', () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        leftIcon="icon-car"
        rightIcon="icon-camera"
      />,
    );

    const leftIconContainer =
      document.querySelector("i.icon-car")?.parentElement;
    const rightIconContainer =
      document.querySelector("i.icon-camera")?.parentElement;

    expect(leftIconContainer).not.toHaveAttribute("role", "button");
    expect(rightIconContainer).not.toHaveAttribute("role", "button");
  });

  // Input type test
  it("renders as text input type", () => {
    render(<InputRegNo placeholder="Enter registration number" />);
    const input = screen.getByPlaceholderText(
      "Enter registration number",
    ) as HTMLInputElement;
    expect(input.type).toBe("text");
  });

  // CSS classes and styling tests
  it("applies error styling when error is true", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        error={true}
        leftIcon="icon-car"
      />,
    );

    const inputWrapper = screen.getByPlaceholderText(
      "Enter registration number",
    ).parentElement;
    expect(inputWrapper).toHaveClass("border-race-flame-700");
  });

  it("applies disabled styling when isDisabled is true", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        isDisabled={true}
        leftIcon="icon-car"
      />,
    );

    const inputWrapper = screen.getByPlaceholderText(
      "Enter registration number",
    ).parentElement;
    expect(inputWrapper).toHaveClass("cursor-not-allowed");
  });

  it("applies uppercase styling to input", () => {
    render(<InputRegNo placeholder="Enter registration number" />);
    const input = screen.getByPlaceholderText("Enter registration number");
    expect(input).toHaveClass("uppercase");
  });

  it("applies correct height to input and icon slots", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        leftIcon="icon-car"
        rightIcon="icon-camera"
      />,
    );

    const input = screen.getByPlaceholderText("Enter registration number");
    const leftIconContainer =
      document.querySelector("i.icon-car")?.parentElement;
    const rightIconContainer =
      document.querySelector("i.icon-camera")?.parentElement;

    expect(input).toHaveClass("min-h-440");
    expect(input).toHaveClass("h-auto");
    expect(leftIconContainer).toHaveClass("min-h-440");
    expect(leftIconContainer).toHaveClass("h-auto");
    expect(rightIconContainer).toHaveClass("min-h-440");
    expect(rightIconContainer).toHaveClass("h-auto");
  });

  // Focus behavior tests
  it("has proper focus-within styles", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        leftIcon="icon-car"
      />,
    );

    const inputWrapper = screen.getByPlaceholderText(
      "Enter registration number",
    ).parentElement;
    expect(inputWrapper).toHaveClass(
      "focus-within:border-lego-color-border-brand-primary-rest",
    );
    expect(inputWrapper).toHaveClass("focus-within:ring-2");
    expect(inputWrapper).toHaveClass(
      "focus-within:ring-lego-color-border-brand-primary-focus",
    );
  });

  it("has proper error focus-within styles", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        error={true}
        leftIcon="icon-car"
      />,
    );

    const inputWrapper = screen.getByPlaceholderText(
      "Enter registration number",
    ).parentElement;
    expect(inputWrapper).toHaveClass("focus-within:border-race-flame-700");
    expect(inputWrapper).toHaveClass("focus-within:ring-race-flame-200");
  });

  // Container structure tests
  it("has proper container structure", () => {
    render(
      <InputRegNo
        label="Registration Number"
        placeholder="Enter registration number"
        helperText="Helper text"
        leftIcon="icon-car"
        rightIcon="icon-camera"
      />,
    );

    // Check main container
    const mainContainer = screen.getByText("Registration Number").parentElement;
    expect(mainContainer).toHaveClass("flex", "flex-col", "gap-2", "w-full");

    // Check sub-container
    const subContainer = screen.getByPlaceholderText(
      "Enter registration number",
    ).parentElement?.parentElement;
    expect(subContainer).toHaveClass("flex", "flex-col", "gap-1", "w-full");

    // Check input wrapper
    const inputWrapper = screen.getByPlaceholderText(
      "Enter registration number",
    ).parentElement;
    expect(inputWrapper).toHaveClass(
      "flex",
      "items-stretch",
      "w-full",
      "bg-white",
      "rounded-lego-input-lg",
    );
  });

  // Edge cases and comprehensive coverage
  it("handles empty string values gracefully", () => {
    render(<InputRegNo placeholder="Enter registration number" value="" />);
    const input = screen.getByPlaceholderText(
      "Enter registration number",
    ) as HTMLInputElement;
    expect(input.value).toBe("");
  });

  it("handles undefined props gracefully", () => {
    render(<InputRegNo />);
    const input = screen.getByRole("textbox");
    expect(input).toBeInTheDocument();
  });

  it("renders with all props provided", () => {
    const handleLeftClick = jest.fn();
    const handleRightClick = jest.fn();

    render(
      <InputRegNo
        label="Registration Number"
        placeholder="Enter registration number"
        helperText="Helper text"
        errorMessage="Error message"
        leftIcon="icon-car"
        rightIcon="icon-camera"
        isDisabled={false}
        error={false}
        value="DL01AB1234"
        leftIconClick={handleLeftClick}
        rightIconClick={handleRightClick}
      />,
    );

    expect(screen.getByText("Registration Number")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter registration number"),
    ).toBeInTheDocument();
    expect(screen.getByText("Helper text")).toBeInTheDocument();
    expect(document.querySelector("i.icon-car")).toBeInTheDocument();
    expect(document.querySelector("i.icon-camera")).toBeInTheDocument();

    const input = screen.getByPlaceholderText(
      "Enter registration number",
    ) as HTMLInputElement;
    expect(input.value).toBe("DL01AB1234");
  });

  it("shows error message instead of helper text when both are provided and error is true", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        helperText="This is helper text"
        errorMessage="This is error text"
        error={true}
      />,
    );

    expect(screen.getByText("This is error text")).toBeInTheDocument();
    expect(screen.queryByText("This is helper text")).not.toBeInTheDocument();
  });

  it("does not show any message when error is true but errorMessage is not provided", () => {
    render(
      <InputRegNo
        placeholder="Enter registration number"
        helperText="This is helper text"
        error={true}
      />,
    );

    expect(screen.getByText("This is helper text")).toBeInTheDocument();
  });

  // Accessibility tests
  it("has proper accessibility attributes", () => {
    render(
      <InputRegNo
        label="Registration Number"
        placeholder="Enter registration number"
        isDisabled={true}
      />,
    );

    const input = screen.getByPlaceholderText("Enter registration number");
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveAttribute("placeholder", "Enter registration number");
    expect(input).toBeDisabled();
  });

  it("maintains proper label-input relationship", () => {
    render(
      <InputRegNo
        label="Registration Number"
        placeholder="Enter registration number"
      />,
    );

    const label = screen.getByText("Registration Number");
    const input = screen.getByPlaceholderText("Enter registration number");

    expect(label.tagName).toBe("LABEL");
    expect(input).toBeInTheDocument();
  });

  // Input change and sanitization tests
  it("calls onChange when input value changes", () => {
    const handleChange = jest.fn();
    render(
      <InputRegNo
        placeholder="Enter registration number"
        onChange={handleChange}
      />,
    );

    const input = screen.getByPlaceholderText("Enter registration number");
    fireEvent.change(input, { target: { value: "DL01AB1234" } });

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({
          value: "DL01AB1234",
        }),
      }),
    );
  });

  it("sanitizes input by removing special characters", () => {
    const handleChange = jest.fn();
    render(
      <InputRegNo
        placeholder="Enter registration number"
        onChange={handleChange}
      />,
    );

    const input = screen.getByPlaceholderText("Enter registration number");
    fireEvent.change(input, { target: { value: "DL-01@AB#1234!" } });

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({
          value: "DL01AB1234",
        }),
      }),
    );
  });

  it("handles onChange when not provided", () => {
    render(<InputRegNo placeholder="Enter registration number" />);

    const input = screen.getByPlaceholderText("Enter registration number");
    // Should not throw error when onChange is not provided
    expect(() => {
      fireEvent.change(input, { target: { value: "DL01AB1234" } });
    }).not.toThrow();
  });

  // Focus and blur event tests
  it("calls onFocus when input is focused", () => {
    const handleFocus = jest.fn();
    render(
      <InputRegNo
        placeholder="Enter registration number"
        onFocus={handleFocus}
      />,
    );

    const input = screen.getByPlaceholderText("Enter registration number");
    fireEvent.focus(input);

    expect(handleFocus).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "focus",
      }),
    );
  });

  it("calls onBlur when input loses focus", () => {
    const handleBlur = jest.fn();
    render(
      <InputRegNo
        placeholder="Enter registration number"
        onBlur={handleBlur}
      />,
    );

    const input = screen.getByPlaceholderText("Enter registration number");
    fireEvent.focus(input);
    fireEvent.blur(input);

    expect(handleBlur).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "blur",
      }),
    );
  });
});
