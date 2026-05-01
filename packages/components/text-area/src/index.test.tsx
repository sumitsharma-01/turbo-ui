import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TextArea from "./index";

describe("TextArea", () => {
  it("renders correctly with default props", () => {
    render(
      <TextArea
        configuration={{
          value: "",
          placeholder: "Enter text...",
        }}
      />,
    );
    expect(screen.getByPlaceholderText("Enter text...")).toBeInTheDocument();
  });

  it("renders label from widgetHeader.title", () => {
    render(
      <TextArea
        widgetHeader={{ title: "Test Label" }}
        configuration={{
          value: "",
        }}
      />,
    );
    expect(screen.getByText("Test Label")).toBeInTheDocument();
  });

  it("shows required indicator when isRequired is true", () => {
    render(
      <TextArea
        widgetHeader={{ title: "Required Field" }}
        configuration={{
          value: "",
          isRequired: true,
        }}
      />,
    );
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("shows optional text when optionalText is provided", () => {
    render(
      <TextArea
        widgetHeader={{ title: "Optional Field" }}
        configuration={{
          value: "",
          optionalText: "(optional)",
        }}
      />,
    );
    expect(screen.getByText("(optional)")).toBeInTheDocument();
  });

  it("shows custom optional text", () => {
    render(
      <TextArea
        widgetHeader={{ title: "Optional Field" }}
        configuration={{
          value: "",
          optionalText: "not required",
        }}
      />,
    );
    expect(screen.getByText("not required")).toBeInTheDocument();
  });

  it("shows helper text", () => {
    render(
      <TextArea
        configuration={{
          value: "",
          helperText: "This is helper text",
        }}
      />,
    );
    expect(screen.getByText("This is helper text")).toBeInTheDocument();
  });

  it("shows error text when error is true", () => {
    render(
      <TextArea
        configuration={{
          value: "",
          error: true,
          errorText: "This is an error",
          helperText: "This is helper text",
        }}
      />,
    );
    expect(screen.getByText("This is an error")).toBeInTheDocument();
    expect(screen.queryByText("This is helper text")).not.toBeInTheDocument();
  });

  it("shows character counter", () => {
    render(
      <TextArea
        configuration={{
          value: "Hello",
          showCharacterCounter: true,
          maxLength: 100,
        }}
      />,
    );
    expect(screen.getByText("5/100")).toBeInTheDocument();
  });

  it("shows character counter without maxLength", () => {
    render(
      <TextArea
        configuration={{
          value: "Hello World",
          showCharacterCounter: true,
        }}
      />,
    );
    expect(screen.getByText("11")).toBeInTheDocument();
  });

  it("disables textarea when isDisabled is true", () => {
    render(
      <TextArea
        configuration={{
          value: "",
          placeholder: "Disabled",
          isDisabled: true,
        }}
      />,
    );
    expect(screen.getByPlaceholderText("Disabled")).toBeDisabled();
  });

  it("calls onChange when textarea value changes", () => {
    const handleChange = jest.fn();
    render(
      <TextArea
        configuration={{
          value: "",
          placeholder: "Type here",
        }}
        onChange={handleChange}
      />,
    );

    const textarea = screen.getByPlaceholderText("Type here");
    fireEvent.change(textarea, { target: { value: "New value" } });
    expect(handleChange).toHaveBeenCalled();
  });

  it("calls onFocus when textarea is focused", () => {
    const handleFocus = jest.fn();
    render(
      <TextArea
        configuration={{
          value: "test",
          placeholder: "Focus me",
        }}
        onFocus={handleFocus}
      />,
    );

    const textarea = screen.getByPlaceholderText("Focus me");
    fireEvent.focus(textarea);
    expect(handleFocus).toHaveBeenCalledWith(expect.any(Object));
  });

  it("calls onBlur when textarea loses focus", () => {
    const handleBlur = jest.fn();
    render(
      <TextArea
        configuration={{
          value: "test",
          placeholder: "Blur me",
        }}
        onBlur={handleBlur}
      />,
    );

    const textarea = screen.getByPlaceholderText("Blur me");
    fireEvent.focus(textarea);
    fireEvent.blur(textarea);
    expect(handleBlur).toHaveBeenCalledWith(expect.any(Object));
  });

  it("applies custom className", () => {
    render(
      <TextArea
        configuration={{
          value: "",
        }}
        className="custom-class"
      />,
    );
    expect(screen.getByTestId("text-area-container")).toHaveClass(
      "custom-class",
    );
  });

  it("respects maxLength attribute", () => {
    render(
      <TextArea
        configuration={{
          value: "",
          placeholder: "Limited",
          maxLength: 50,
        }}
      />,
    );
    expect(screen.getByPlaceholderText("Limited")).toHaveAttribute(
      "maxLength",
      "50",
    );
  });

  it("focuses textarea when container is clicked", () => {
    render(
      <TextArea
        configuration={{
          value: "",
          placeholder: "Click container",
        }}
      />,
    );

    const textarea = screen.getByPlaceholderText("Click container");

    // Get the wrapper div (parent of textarea)
    const wrapper = textarea.parentElement;
    fireEvent.click(wrapper!);

    expect(document.activeElement).toBe(textarea);
  });

  it("does not focus textarea when disabled and container is clicked", () => {
    render(
      <TextArea
        configuration={{
          value: "",
          placeholder: "Disabled click",
          isDisabled: true,
        }}
      />,
    );

    const textarea = screen.getByPlaceholderText("Disabled click");

    // Get the wrapper div (parent of textarea)
    const wrapper = textarea.parentElement;
    fireEvent.click(wrapper!);

    expect(document.activeElement).not.toBe(textarea);
  });
});
