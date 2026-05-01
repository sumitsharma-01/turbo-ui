import React from "react";
import { render, screen } from "@testing-library/react";
import FieldLabel from "./index";
import "@testing-library/jest-dom";

describe("FieldLabel", () => {
  it("returns null when label is not provided", () => {
    const { container } = render(<FieldLabel />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when label is empty string", () => {
    const { container } = render(<FieldLabel label="" />);
    expect(container.firstChild).toBeNull();
  });

  it("renders label correctly", () => {
    render(<FieldLabel label="Title left 15px" />);
    expect(screen.getByText("Title left 15px")).toBeInTheDocument();
  });

  it("shows required star when required is true", () => {
    render(<FieldLabel label="Field Label" isRequired={true} />);
    const star = screen.getByText("*");
    expect(star).toBeInTheDocument();
    expect(star).toHaveAttribute("data-testid", "field-label-required");
  });

  it("does not show required star when required is false", () => {
    render(<FieldLabel label="Field Label" isRequired={false} />);
    expect(screen.queryByText("*")).not.toBeInTheDocument();
  });

  it("applies disabled styling when disabled is true", () => {
    const { container } = render(
      <FieldLabel label="Field Label" isDisabled={true} />,
    );
    const labelElement = container.querySelector(
      '[data-testid="field-label-container"]',
    );
    const labelText = labelElement?.querySelector("div");
    expect(labelText).toHaveClass("opacity-50");
  });

  it("renders info icon when provided", () => {
    render(
      <FieldLabel
        label="Field Label"
        info={{
          icon: "info-circle-outline",
          detail: "This is helpful information",
        }}
      />,
    );
    const infoIcon = screen.getByTitle("This is helpful information");
    expect(infoIcon).toBeInTheDocument();
    expect(infoIcon).toHaveAttribute("data-testid", "field-label-info");
  });

  it("does not render info icon when not provided", () => {
    render(<FieldLabel label="Field Label" />);
    expect(screen.queryByTestId("field-label-info")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <FieldLabel label="Field Label" className="custom-class" />,
    );
    const element = container.querySelector(".custom-class");
    expect(element).toBeInTheDocument();
  });

  it("renders with all props correctly", () => {
    render(
      <FieldLabel
        label="Complete Label"
        isRequired={true}
        isDisabled={false}
        info={{
          icon: "info-circle-outline",
          detail: "Tooltip text",
        }}
        className="test-class"
      />,
    );
    expect(screen.getByText("Complete Label")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
    expect(screen.getByTitle("Tooltip text")).toBeInTheDocument();
  });

  it("allows label text to wrap without truncation", () => {
    const { container } = render(
      <FieldLabel label="Very long label text that can wrap to multiple lines" />,
    );
    const labelSpan = container.querySelector("span[title]");
    expect(labelSpan).toBeInTheDocument();
    expect(labelSpan).toHaveTextContent(
      "Very long label text that can wrap to multiple lines",
    );
  });
});
