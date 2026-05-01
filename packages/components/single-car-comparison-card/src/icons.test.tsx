import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  LaurelBranchLeftIcon,
  LaurelBranchRightIcon,
} from "./icons";

describe("Icons", () => {
  describe("ArrowLeftIcon", () => {
    it("renders with default className", () => {
      const { container } = render(<ArrowLeftIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg?.getAttribute("class")).toBe("");
    });

    it("renders with custom className", () => {
      const { container } = render(<ArrowLeftIcon className="custom-class" />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass("custom-class");
    });

    it("renders SVG with correct attributes", () => {
      const { container } = render(<ArrowLeftIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "28");
      expect(svg).toHaveAttribute("height", "21");
      expect(svg).toHaveAttribute("viewBox", "0 0 28 21");
      expect(svg).toHaveAttribute("fill", "none");
    });

    it("renders path with correct fill attribute", () => {
      const { container } = render(<ArrowLeftIcon />);
      const path = container.querySelector("path");
      expect(path).toBeInTheDocument();
      expect(path).toHaveAttribute("fill", "url(#paint0_linear_8948_202)");
    });

    it("renders linearGradient with correct id", () => {
      const { container } = render(<ArrowLeftIcon />);
      const gradient = container.querySelector("#paint0_linear_8948_202");
      expect(gradient).toBeInTheDocument();
    });
  });

  describe("ArrowRightIcon", () => {
    it("renders with default className", () => {
      const { container } = render(<ArrowRightIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg?.getAttribute("class")).toBe("");
    });

    it("renders with custom className", () => {
      const { container } = render(<ArrowRightIcon className="custom-class" />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass("custom-class");
    });

    it("renders SVG with correct attributes", () => {
      const { container } = render(<ArrowRightIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "28");
      expect(svg).toHaveAttribute("height", "21");
      expect(svg).toHaveAttribute("viewBox", "0 0 28 21");
      expect(svg).toHaveAttribute("fill", "none");
    });

    it("renders path with correct fill attribute", () => {
      const { container } = render(<ArrowRightIcon />);
      const path = container.querySelector("path");
      expect(path).toBeInTheDocument();
      expect(path).toHaveAttribute("fill", "url(#paint0_linear_8963_211)");
    });

    it("renders linearGradient with correct id", () => {
      const { container } = render(<ArrowRightIcon />);
      const gradient = container.querySelector("#paint0_linear_8963_211");
      expect(gradient).toBeInTheDocument();
    });
  });

  describe("LaurelBranchLeftIcon", () => {
    it("renders with default className", () => {
      const { container } = render(<LaurelBranchLeftIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg?.getAttribute("class")).toBe("");
    });

    it("renders with custom className", () => {
      const { container } = render(
        <LaurelBranchLeftIcon className="custom-class" />,
      );
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass("custom-class");
    });

    it("renders SVG with correct attributes", () => {
      const { container } = render(<LaurelBranchLeftIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "43");
      expect(svg).toHaveAttribute("height", "56");
      expect(svg).toHaveAttribute("viewBox", "0 0 43 56");
      expect(svg).toHaveAttribute("fill", "none");
    });

    it("renders path elements with correct attributes", () => {
      const { container } = render(<LaurelBranchLeftIcon />);
      const paths = container.querySelectorAll("path");
      expect(paths.length).toBeGreaterThan(0);
      expect(paths[0]).toHaveAttribute("fill", "url(#paint0_linear_8963_206)");
      expect(paths[1]).toHaveAttribute(
        "stroke",
        "url(#paint1_linear_8963_206)",
      );
    });

    it("renders filter with correct id", () => {
      const { container } = render(<LaurelBranchLeftIcon />);
      const filter = container.querySelector("#filter0_d_8963_206");
      expect(filter).toBeInTheDocument();
    });

    it("renders linearGradients with correct ids", () => {
      const { container } = render(<LaurelBranchLeftIcon />);
      const gradient1 = container.querySelector("#paint0_linear_8963_206");
      const gradient2 = container.querySelector("#paint1_linear_8963_206");
      expect(gradient1).toBeInTheDocument();
      expect(gradient2).toBeInTheDocument();
    });
  });

  describe("LaurelBranchRightIcon", () => {
    it("renders with default className", () => {
      const { container } = render(<LaurelBranchRightIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg?.getAttribute("class")).toBe("");
    });

    it("renders with custom className", () => {
      const { container } = render(
        <LaurelBranchRightIcon className="custom-class" />,
      );
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass("custom-class");
    });

    it("renders SVG with correct attributes", () => {
      const { container } = render(<LaurelBranchRightIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "43");
      expect(svg).toHaveAttribute("height", "56");
      expect(svg).toHaveAttribute("viewBox", "0 0 43 56");
      expect(svg).toHaveAttribute("fill", "none");
    });

    it("renders SVG with transform style for mirroring", () => {
      const { container } = render(<LaurelBranchRightIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("style", "transform: scaleX(-1);");
    });

    it("renders path elements with correct attributes", () => {
      const { container } = render(<LaurelBranchRightIcon />);
      const paths = container.querySelectorAll("path");
      expect(paths.length).toBeGreaterThan(0);
      expect(paths[0]).toHaveAttribute(
        "fill",
        "url(#paint0_linear_8963_206_right)",
      );
      expect(paths[1]).toHaveAttribute(
        "stroke",
        "url(#paint1_linear_8963_206_right)",
      );
    });

    it("renders filter with correct id", () => {
      const { container } = render(<LaurelBranchRightIcon />);
      const filter = container.querySelector("#filter0_d_8963_206_right");
      expect(filter).toBeInTheDocument();
    });

    it("renders linearGradients with correct ids", () => {
      const { container } = render(<LaurelBranchRightIcon />);
      const gradient1 = container.querySelector(
        "#paint0_linear_8963_206_right",
      );
      const gradient2 = container.querySelector(
        "#paint1_linear_8963_206_right",
      );
      expect(gradient1).toBeInTheDocument();
      expect(gradient2).toBeInTheDocument();
    });
  });
});
