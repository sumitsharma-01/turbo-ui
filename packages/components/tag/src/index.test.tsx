import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Tag from "./index";

describe("Tag", () => {
  it("renders children correctly", () => {
    render(<Tag>Test Content</Tag>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies default light mode styling", () => {
    render(<Tag>Light Mode</Tag>);
    const element = screen.getByText("Light Mode");
    expect(element).toHaveClass("bg-red-700", "text-white");
  });

  it("applies light mode styling when specified", () => {
    render(<Tag mode="light">Light Mode</Tag>);
    const element = screen.getByText("Light Mode");
    expect(element).toHaveClass("bg-red-700", "text-white");
  });

  it("applies dark mode styling when specified", () => {
    render(<Tag mode="dark">Dark Mode</Tag>);
    const element = screen.getByText("Dark Mode");
    expect(element).toHaveClass("bg-slate-200", "text-slate-900");
  });

  it("applies fixed sizing and styling", () => {
    render(<Tag>Fixed Size</Tag>);
    const element = screen.getByText("Fixed Size");
    expect(element).toHaveClass("h-200", "px-80", "text-xs", "rounded-full");
  });

  it("applies large size for character type", () => {
    render(
      <Tag size="large" type="character">
        Large Character
      </Tag>,
    );
    const element = screen.getByText("Large Character");
    expect(element).toHaveClass("h-200", "px-80", "text-xs");
  });

  it("renders dot type with size tokens and keeps colors from mode", () => {
    render(
      <Tag size="small" type="dot">
        Dot Label
      </Tag>,
    );
    // The accessible label should still be present in the document
    const label = screen.getByText("Dot Label");
    expect(label).toBeInTheDocument();
    // Styles applied to container
    const container = label.parentElement as HTMLElement;
    expect(container).toHaveClass("w-120", "h-120", "rounded-full");
  });

  it("renders large dot with 16x16 size tokens", () => {
    render(
      <Tag size="large" type="dot">
        Large Dot Label
      </Tag>,
    );
    const label = screen.getByText("Large Dot Label");
    const container = label.parentElement as HTMLElement;
    expect(container).toHaveClass("w-160", "h-160", "rounded-full");
  });
});
