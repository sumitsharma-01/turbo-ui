import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import React from "react";
import Loader from "./index";

describe("Loader", () => {
  describe("Rendering", () => {
    it("renders without crashing", () => {
      const { container } = render(<Loader />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("renders with default props", () => {
      const { container } = render(<Loader />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toBeInTheDocument();
      expect(loader).toHaveClass("h-240", "w-240");
    });

    it("renders with aria-label", () => {
      render(<Loader />);
      const loader = screen.getByLabelText("Loading");
      expect(loader).toBeInTheDocument();
    });

    it("renders with sr-only text", () => {
      render(<Loader />);
      expect(screen.getByText("Loading...")).toHaveClass("sr-only");
    });
  });

  describe("Size variants", () => {
    it("renders small size", () => {
      const { container } = render(<Loader size="sm" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("h-160", "w-160");
    });

    it("renders medium size (default)", () => {
      const { container } = render(<Loader size="md" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("h-240", "w-240");
    });

    it("renders large size", () => {
      const { container } = render(<Loader size="lg" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("h-320", "w-320");
    });

    it("renders extra large size", () => {
      const { container } = render(<Loader size="xl" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("h-400", "w-400");
    });
  });

  describe("Color variants", () => {
    it("renders primary color (default)", () => {
      const { container } = render(<Loader color="primary" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass(
        "border-brand-blue-200",
        "border-t-brand-blue-300",
      );
    });

    it("renders white color", () => {
      const { container } = render(<Loader color="white" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("border-white-alpha-30", "border-t-white-500");
    });

    it("renders dark color", () => {
      const { container } = render(<Loader color="dark" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("border-slate-300", "border-t-slate-900");
    });
  });

  describe("Custom styling", () => {
    it("applies custom className", () => {
      const { container } = render(<Loader className="custom-class" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("custom-class");
    });

    it("applies animation class", () => {
      const { container } = render(<Loader />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("animate-spin");
    });

    it("applies rounded-full class", () => {
      const { container } = render(<Loader />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass("rounded-full");
    });
  });

  describe("Overlay mode", () => {
    it("renders without overlay by default", () => {
      const { container } = render(<Loader />);
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).not.toBeInTheDocument();
    });

    it("renders with overlay when overlay prop is true", () => {
      const { container } = render(<Loader overlay={true} />);
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).toBeInTheDocument();
    });

    it("applies default overlay background", () => {
      const { container } = render(<Loader overlay={true} />);
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).toHaveStyle({ backgroundColor: "rgba(0, 0, 0, 0.5)" });
    });

    it("applies custom overlay background", () => {
      const { container } = render(
        <Loader overlay={true} overlayBg="rgba(255, 255, 255, 0.9)" />,
      );
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).toHaveStyle({
        backgroundColor: "rgba(255, 255, 255, 0.9)",
      });
    });

    it("centers loader in overlay", () => {
      const { container } = render(<Loader overlay={true} />);
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).toHaveClass("flex", "items-center", "justify-center");
    });

    it("applies z-50 to overlay", () => {
      const { container } = render(<Loader overlay={true} />);
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).toHaveClass("z-50");
    });
  });

  describe("Combination of props", () => {
    it("renders large primary loader", () => {
      const { container } = render(<Loader size="lg" color="primary" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass(
        "h-320",
        "w-320",
        "border-brand-blue-200",
        "border-t-brand-blue-300",
      );
    });

    it("renders small white loader with overlay", () => {
      const { container } = render(
        <Loader size="sm" color="white" overlay={true} />,
      );
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass(
        "h-160",
        "w-160",
        "border-white-alpha-30",
        "border-t-white-500",
      );
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).toBeInTheDocument();
    });

    it("renders with all custom props", () => {
      const { container } = render(
        <Loader
          size="xl"
          color="dark"
          className="my-custom-class"
          overlay={true}
          overlayBg="rgba(100, 100, 100, 0.7)"
        />,
      );
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass(
        "h-400",
        "w-400",
        "border-slate-300",
        "border-t-slate-900",
        "my-custom-class",
      );
      const overlay = container.querySelector(".fixed.inset-0");
      expect(overlay).toHaveStyle({
        backgroundColor: "rgba(100, 100, 100, 0.7)",
      });
    });
  });

  describe("Accessibility", () => {
    it("has role status", () => {
      render(<Loader />);
      const loader = screen.getByRole("status");
      expect(loader).toBeInTheDocument();
    });

    it("has aria-label for screen readers", () => {
      render(<Loader />);
      const loader = screen.getByLabelText("Loading");
      expect(loader).toBeInTheDocument();
    });

    it("has visually hidden text for screen readers", () => {
      render(<Loader />);
      const srText = screen.getByText("Loading...");
      expect(srText).toHaveClass("sr-only");
    });
  });
});
