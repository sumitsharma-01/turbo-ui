import React from "react";
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { LeftNotch, RightNotch, CurrentLocationIcon } from "./icons";

describe("Icons", () => {
  describe("LeftNotch", () => {
    it("renders without crashing", () => {
      const { container } = render(<LeftNotch />);
      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it("has responsive dimensions", () => {
      const { container } = render(<LeftNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "100%");
      expect(svg).toHaveAttribute("height", "100%");
    });

    it("has correct viewBox", () => {
      const { container } = render(<LeftNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("viewBox", "0 0 104 104");
    });

    it("has preserveAspectRatio none for stretching", () => {
      const { container } = render(<LeftNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("preserveAspectRatio", "none");
    });

    it("has responsive className", () => {
      const { container } = render(<LeftNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveClass("w-full", "h-full");
    });
  });

  describe("RightNotch", () => {
    it("renders without crashing", () => {
      const { container } = render(<RightNotch />);
      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it("has responsive dimensions", () => {
      const { container } = render(<RightNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "100%");
      expect(svg).toHaveAttribute("height", "100%");
    });

    it("has correct viewBox", () => {
      const { container } = render(<RightNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("viewBox", "0 0 104 104");
    });

    it("has preserveAspectRatio none for stretching", () => {
      const { container } = render(<RightNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("preserveAspectRatio", "none");
    });

    it("has responsive className", () => {
      const { container } = render(<RightNotch />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveClass("w-full", "h-full");
    });
  });

  describe("CurrentLocationIcon", () => {
    it("renders without crashing", () => {
      const { container } = render(<CurrentLocationIcon />);
      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it("has correct dimensions", () => {
      const { container } = render(<CurrentLocationIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "18");
      expect(svg).toHaveAttribute("height", "18");
    });
  });
});
