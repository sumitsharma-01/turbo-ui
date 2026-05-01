import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Tag from "./index";

describe("Tag", () => {
  it("renders children correctly", () => {
    render(<Tag>Test Content</Tag>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies default styling (red, high priority, small)", () => {
    render(<Tag>Label</Tag>);
    const element = screen.getByText("Label");
    expect(element).toHaveClass(
      "bg-danger-base",
      "text-primary-inverse",
      "h-16",
      "rounded-full",
    );
  });

  it("applies red high priority styling", () => {
    render(
      <Tag color="red" priority="high">
        Red High
      </Tag>,
    );
    const element = screen.getByText("Red High");
    expect(element).toHaveClass("bg-danger-base", "text-primary-inverse");
  });

  it("applies neutral low priority styling", () => {
    render(
      <Tag color="neutral" priority="low">
        Neutral Low
      </Tag>,
    );
    const element = screen.getByText("Neutral Low");
    expect(element).toHaveClass("bg-tertiary", "text-primary");
  });

  it("applies small size for character type", () => {
    render(<Tag size="small">Small</Tag>);
    const element = screen.getByText("Small");
    expect(element).toHaveClass("h-16", "px-6", "rounded-full");
  });

  it("applies large size for character type", () => {
    render(
      <Tag size="large" type="character">
        Large Character
      </Tag>,
    );
    const element = screen.getByText("Large Character");
    expect(element).toHaveClass("h-20", "px-8", "rounded-full");
  });

  it("renders dot type with size tokens", () => {
    render(
      <Tag size="small" type="dot">
        Dot Label
      </Tag>,
    );
    const label = screen.getByText("Dot Label");
    expect(label).toBeInTheDocument();
    const container = label.parentElement as HTMLElement;
    expect(container).toHaveClass("w-12", "h-12", "rounded-full");
  });

  it("renders large dot with 16x16 size tokens", () => {
    render(
      <Tag size="large" type="dot">
        Large Dot Label
      </Tag>,
    );
    const label = screen.getByText("Large Dot Label");
    const container = label.parentElement as HTMLElement;
    expect(container).toHaveClass("w-16", "h-16", "rounded-full");
  });
});
