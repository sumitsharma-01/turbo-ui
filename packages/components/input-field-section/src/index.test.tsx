import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import InputFieldSection from "./index";
import "@testing-library/jest-dom";

describe("InputFieldSection", () => {
  it("renders with label and placeholder", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{
          header: {
            label: "Title left 15px",
          },
          placeholder: "Placeholder",
        }}
      />,
    );
    expect(screen.getByText("Title left 15px")).toBeInTheDocument();
    const textarea = screen.getByPlaceholderText("Placeholder");
    expect(textarea).toBeInTheDocument();
  });

  it("shows required star when required is true", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
          value: "",
        }}
        widgetHeader={{
          title: "Feedback",
        }}
        properties={{
          header: {
            label: "Label",
          },
        }}
      />,
    );
    const star = screen.getByText("*");
    expect(star).toBeInTheDocument();
  });

  it("disables textarea when disabled is true", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isDisabled: true,
          value: "",
        }}
        properties={{}}
      />,
    );
    const textarea = screen.getByRole("textbox");
    expect(textarea).toBeDisabled();
  });

  it("renders helper text when provided", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
        }}
        properties={{
          helperText: "Helper text",
        }}
      />,
    );
    expect(screen.getByText("Helper text")).toBeInTheDocument();
  });

  it("renders error message when error is true", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          error: true,
        }}
        properties={{
          errorMessage: "Invalid input",
        }}
      />,
    );
    expect(screen.getByText("Invalid input")).toBeInTheDocument();
  });

  it("renders character counter when max is set", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "test",
        }}
        properties={{
          max: 300,
        }}
      />,
    );
    expect(screen.getByText("4/300")).toBeInTheDocument();
  });

  it("does not render character counter when max is 0", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
        }}
        properties={{
          max: 0,
        }}
      />,
    );
    expect(screen.queryByText(/\d+\/\d+/)).not.toBeInTheDocument();
  });

  it("calls onChange when textarea value changes", () => {
    const handleChange = jest.fn();
    const TestComponent = () => {
      const [value, setValue] = React.useState("");
      return (
        <InputFieldSection
          configuration={{
            theme: "light",
            backgroundColor: "#FFFFFF",
            addExtraPadding: false,
            value,
          }}
          properties={{
            placeholder: "Type",
          }}
          onChange={(e) => {
            setValue(e.target.value);
            handleChange(e);
          }}
        />
      );
    };

    render(<TestComponent />);
    const textarea = screen.getByPlaceholderText("Type") as HTMLTextAreaElement;
    fireEvent.change(textarea, { target: { value: "hello" } });
    expect(textarea.value).toBe("hello");

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({
          value: "hello",
        }),
      }),
    );
  });

  it("calls onFocus when textarea is focused", () => {
    const handleFocus = jest.fn();
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{
          header: {
            label: "Focus",
          },
        }}
        onFocus={handleFocus}
      />,
    );
    const textarea = screen.getByRole("textbox");
    fireEvent.focus(textarea);
    expect(handleFocus).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "focus",
      }),
      "",
    );
  });

  it("calls onBlur when textarea loses focus", () => {
    const handleBlur = jest.fn();
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "test",
        }}
        properties={{
          header: {
            label: "Blur",
          },
        }}
        onBlur={handleBlur}
      />,
    );
    const textarea = screen.getByRole("textbox");
    fireEvent.blur(textarea);
    expect(handleBlur).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "blur",
      }),
      "test",
    );
  });

  it("uses widgetHeader.title as label when properties.header.label is not provided", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{}}
        widgetHeader={{ title: "Widget Title" }}
      />,
    );
    expect(screen.getByText("Widget Title")).toBeInTheDocument();
  });

  it("shows both widgetHeader.title and properties.header.label when both are provided", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{
          header: {
            label: "Properties Label",
          },
        }}
        widgetHeader={{ title: "Widget Title" }}
      />,
    );
    expect(screen.getByText("Properties Label")).toBeInTheDocument();
    expect(screen.getByText("Widget Title")).toBeInTheDocument();
  });

  it("respects max attribute", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{
          max: 100,
        }}
      />,
    );
    const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;
    expect(textarea.maxLength).toBe(100);
  });

  it("respects min attribute", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{
          min: 5,
        }}
      />,
    );
    const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;
    expect(textarea.minLength).toBe(5);
  });

  it("respects rows attribute", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
          rows: 6,
        }}
        properties={{}}
      />,
    );
    const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;
    expect(textarea.rows).toBe(6);
  });

  it("applies custom className", () => {
    const { container } = render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{}}
        className="custom-class"
      />,
    );
    const element = container.querySelector(".custom-class");
    expect(element).toBeInTheDocument();
  });

  it("updates character counter as value changes", () => {
    const TestComponent = () => {
      const [value, setValue] = React.useState("");
      return (
        <InputFieldSection
          configuration={{
            theme: "light",
            backgroundColor: "#FFFFFF",
            addExtraPadding: false,
            value,
          }}
          properties={{
            max: 300,
          }}
          onChange={(e) => setValue(e.target.value)}
        />
      );
    };

    render(<TestComponent />);
    const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;

    expect(screen.getByText("0/300")).toBeInTheDocument();

    fireEvent.change(textarea, { target: { value: "Hello" } });
    expect(screen.getByText("5/300")).toBeInTheDocument();

    fireEvent.change(textarea, { target: { value: "Hello World" } });
    expect(screen.getByText("11/300")).toBeInTheDocument();
  });

  it("shows error state styling when error is true", () => {
    const { container } = render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          error: true,
          value: "",
        }}
        properties={{
          errorMessage: "Error message",
        }}
      />,
    );
    const textareaContainer = container.querySelector(
      '[data-testid="text-area-container"]',
    );
    const textareaWrapper = textareaContainer?.querySelector("div > div");
    expect(textareaWrapper).toHaveClass("border-red-600");
  });

  it("shows disabled state styling when disabled is true", () => {
    const { container } = render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isDisabled: true,
          value: "",
        }}
        properties={{}}
      />,
    );
    const textareaContainer = container.querySelector(
      '[data-testid="text-area-container"]',
    );
    const textareaWrapper = textareaContainer?.querySelector("div > div");
    expect(textareaWrapper).toHaveClass("cursor-not-allowed");
  });

  it("renders info icon when provided", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{
          header: {
            label: "Field",
            info: {
              icon: "info-circle-outline",
              detail: "This is helpful information",
            },
          },
        }}
      />,
    );
    const infoIcon = screen.getByTestId("field-label-info");
    expect(infoIcon).toBeInTheDocument();
    expect(screen.getByText("This is helpful information")).toBeInTheDocument();
  });

  it("renders infoText when provided", () => {
    render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
        }}
        properties={{
          header: {
            label: "Field",
            infoText: "Additional information",
          },
        }}
      />,
    );
    expect(screen.getByText("Additional information")).toBeInTheDocument();
  });

  it("renders startIcon when provided", () => {
    const { container } = render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
          inputType: "inputField",
        }}
        properties={{
          startIcon: "message-outline",
        }}
      />,
    );
    const icon = container.querySelector(".message-outline");
    expect(icon).toBeInTheDocument();
  });

  it("renders endIcon when provided", () => {
    const { container } = render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          value: "",
          inputType: "inputField",
        }}
        properties={{
          endIcon: "send-outline",
        }}
      />,
    );
    const icon = container.querySelector(".send-outline");
    expect(icon).toBeInTheDocument();
  });

  it("applies backgroundColor from configuration", () => {
    const { container } = render(
      <InputFieldSection
        configuration={{
          theme: "light",
          backgroundColor: "#F0F0F0",
          addExtraPadding: false,
          value: "",
        }}
        properties={{}}
      />,
    );
    const section = container.querySelector("section");
    expect(section).toHaveStyle({ backgroundColor: "#F0F0F0" });
  });

  it("applies theme classes correctly", () => {
    const { container } = render(
      <InputFieldSection
        configuration={{
          theme: "dark",
          backgroundColor: "#121217",
          addExtraPadding: false,
          value: "",
        }}
        properties={{}}
      />,
    );
    const section = container.querySelector("section");
    expect(section).toHaveClass("text-white");
  });
});
