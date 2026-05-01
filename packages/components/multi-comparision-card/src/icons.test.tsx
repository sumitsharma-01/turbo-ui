import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ArrowRightLeftSort1SwitchHorizontal } from "./icons";

describe("Icons", () => {
  it("renders ArrowRightLeftSort1SwitchHorizontal with default className", () => {
    const { container } = render(<ArrowRightLeftSort1SwitchHorizontal />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    // Default className is empty string, which means no className attribute
    expect(svg?.getAttribute("class")).toBe("");
  });

  it("renders ArrowRightLeftSort1SwitchHorizontal with custom className", () => {
    const { container } = render(
      <ArrowRightLeftSort1SwitchHorizontal className="custom-class" />,
    );
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("custom-class");
  });

  it("renders SVG with correct attributes", () => {
    const { container } = render(<ArrowRightLeftSort1SwitchHorizontal />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "17");
    expect(svg).toHaveAttribute("height", "17");
    expect(svg).toHaveAttribute("viewBox", "0 0 17 17");
  });

  it("renders path with correct stroke attributes", () => {
    const { container } = render(<ArrowRightLeftSort1SwitchHorizontal />);
    const path = container.querySelector("path");
    expect(path).toBeInTheDocument();
    expect(path).toHaveAttribute("stroke", "white");
    expect(path).toHaveAttribute("stroke-opacity", "1");
    expect(path).toHaveAttribute("stroke-linecap", "round");
    expect(path).toHaveAttribute("stroke-linejoin", "round");
  });
});
