import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import CornerBadge from "./index";
import { cornerBadgeClass } from "./styles";
import type { CornerBadgeVariant } from "./types";

describe("CornerBadge", () => {
  describe("Rendering", () => {
    it("should render title correctly", () => {
      render(<CornerBadge title="Recommended" variant="pink" />);
      expect(screen.getByText("Recommended")).toBeInTheDocument();
    });

    it("should render with default variant when not specified", () => {
      render(<CornerBadge title="Default Badge" />);
      expect(screen.getByText("Default Badge")).toBeInTheDocument();
    });

    it("should render with leftIcon", () => {
      const { container } = render(
        <CornerBadge
          title="Recommended"
          leftIcon="sparkle-filled"
          variant="pink"
        />,
      );
      expect(screen.getByText("Recommended")).toBeInTheDocument();
      const icon = container.querySelector("i.sparkle-filled");
      expect(icon).toBeInTheDocument();
    });

    it("should render without leftIcon", () => {
      const { container } = render(
        <CornerBadge title="Upcoming" variant="pink" />,
      );
      expect(screen.getByText("Upcoming")).toBeInTheDocument();
      const icon = container.querySelector("i");
      expect(icon).not.toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("should apply primary variant styling", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="primary" />,
      );
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("bg-brand-blue-400");
      expect(content?.className).toContain("text-white-500");
    });

    it("should apply warning variant styling", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="warning" />,
      );
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("bg-amber-300");
      expect(content?.className).toContain("text-slate-900");
    });

    it("should apply error variant styling", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="error" />,
      );
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("bg-red-700");
      expect(content?.className).toContain("text-white-500");
    });

    it("should apply neutral variant styling", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="neutral" />,
      );
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("bg-slate-500");
    });

    it("should apply success variant styling", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="success" />,
      );
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("bg-green-600");
    });

    it("should apply pink variant styling", () => {
      const { container } = render(<CornerBadge title="Test" variant="pink" />);
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("bg-pink-500");
    });
  });

  describe("Sizes", () => {
    it("should apply large size by default", () => {
      const { container } = render(<CornerBadge title="Test" />);
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("h-200");
      expect(content?.className).toContain("text-fs-110");
    });

    it("should apply small size styling", () => {
      const { container } = render(<CornerBadge title="Test" size="small" />);
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("h-180");
      expect(content?.className).toContain("text-3xs");
    });

    it("should apply large size styling", () => {
      const { container } = render(<CornerBadge title="Test" size="large" />);
      const wrapper = container.firstChild as HTMLElement;
      const content = wrapper.querySelector("div");
      expect(content?.className).toContain("h-200");
      expect(content?.className).toContain("text-fs-110");
    });

    it("should apply correct icon size for small", () => {
      const { container } = render(
        <CornerBadge title="Test" leftIcon="sparkle-filled" size="small" />,
      );
      const icon = container.querySelector("i");
      expect(icon?.className).toContain("text-4xs");
    });

    it("should apply correct icon size for large", () => {
      const { container } = render(
        <CornerBadge title="Test" leftIcon="sparkle-filled" size="large" />,
      );
      const icon = container.querySelector("i");
      expect(icon?.className).toContain("text-xs");
    });
  });

  describe("SVG Tail", () => {
    it("should render SVG tail", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="primary" />,
      );
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should have correct SVG viewBox for large size", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="pink" size="large" />,
      );
      const svg = container.querySelector("svg");
      expect(svg?.getAttribute("viewBox")).toBe("0 0 24 20");
      expect(svg?.getAttribute("preserveAspectRatio")).toBe("none");
    });

    it("should have correct SVG viewBox for small size", () => {
      const { container } = render(
        <CornerBadge title="Test" variant="pink" size="small" />,
      );
      const svg = container.querySelector("svg");
      expect(svg?.getAttribute("viewBox")).toBe("0 0 24 18");
      expect(svg?.getAttribute("preserveAspectRatio")).toBe("none");
    });

    it("should render tail for all variants", () => {
      const variants: CornerBadgeVariant[] = [
        "primary",
        "success",
        "warning",
        "neutral",
        "error",
        "pink",
        "bright-blue",
      ];

      variants.forEach((variant) => {
        const { container, unmount } = render(
          <CornerBadge title="Test" variant={variant} />,
        );
        const svg = container.querySelector("svg");
        expect(svg).toBeInTheDocument();
        unmount();
      });
    });
  });

  describe("cornerBadgeClass", () => {
    it("generates correct classes for different variants", () => {
      const variants: CornerBadgeVariant[] = [
        "primary",
        "success",
        "warning",
        "neutral",
        "error",
        "pink",
        "bright-blue",
      ];

      variants.forEach((variant) => {
        const className = cornerBadgeClass({ variant });
        expect(className).toContain("flex");
        expect(className).toContain("items-center");
        expect(className).toContain("font-semibold");
        expect(className).toContain("text-fs-110");
      });
    });
  });
});
