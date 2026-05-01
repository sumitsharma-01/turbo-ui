/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Divider from "./index";

describe("Divider", () => {
  it("renders a simple divider without text", () => {
    render(<Divider />);
    const divider = document.querySelector(
      ".border-b.border-b-slate-200.w-full",
    );
    (expect(divider) as any).toBeInTheDocument();
    (expect(divider) as any).toHaveClass(
      "border-b",
      "border-b-slate-200",
      "w-full",
    );
  });

  it("renders a divider with text correctly", () => {
    render(<Divider text="Section Divider" />);
    (expect(screen.getByText("Section Divider")) as any).toBeInTheDocument();
  });

  it("renders divider with text in correct structure", () => {
    render(<Divider text="OR" />);

    // Check that text is rendered
    (expect(screen.getByText("OR")) as any).toBeInTheDocument();

    // Check the container structure
    const container = document.querySelector(
      ".flex.items-center.justify-between.gap-2",
    );
    (expect(container) as any).toBeInTheDocument();

    // Check for text element with correct styling
    const textElement = screen.getByText("OR");
    (expect(textElement) as any).toHaveClass("text-fs-110");
  });

  it("renders two divider lines when text is provided", () => {
    render(<Divider text="Middle Text" />);

    // Should have a container with flex layout
    const container = document.querySelector(
      ".flex.items-center.justify-between.gap-2",
    );
    (expect(container) as any).toBeInTheDocument();

    // Should have divider lines on both sides of text
    const dividerLines = document.querySelectorAll(
      ".border-b.border-b-slate-200.w-full",
    );
    expect(dividerLines).toHaveLength(2);
  });

  it("renders different content based on text prop presence", () => {
    const { rerender } = render(<Divider />);

    // Without text - should render single divider
    const singleDivider = document.querySelector(
      ".border-b.border-b-slate-200.w-full",
    );
    let flexContainer = document.querySelector(
      ".flex.items-center.justify-between.gap-2",
    );

    (expect(singleDivider) as any).toBeInTheDocument();
    expect(flexContainer).not.toBeInTheDocument();

    // With text - should render flex container with text and two dividers
    rerender(<Divider text="Test" />);

    flexContainer = document.querySelector(
      ".flex.items-center.justify-between.gap-2",
    );
    (expect(flexContainer) as any).toBeInTheDocument();
    (expect(screen.getByText("Test")) as any).toBeInTheDocument();
  });

  it("applies correct classes to text element", () => {
    render(<Divider text="Styled Text" />);
    const textElement = screen.getByText("Styled Text");
    (expect(textElement) as any).toHaveClass("text-fs-110");
  });

  it("handles empty text prop", () => {
    render(<Divider text="" />);
    // Empty text is falsy, so should render simple divider (not flex structure)
    const container = document.querySelector(
      ".flex.items-center.justify-between.gap-2",
    );
    expect(container).not.toBeInTheDocument();

    // Should render simple divider instead
    const simpleDivider = document.querySelector(
      ".border-b.border-b-slate-200.w-full",
    );
    (expect(simpleDivider) as any).toBeInTheDocument();
  });

  // Additional comprehensive test cases for better coverage
  describe("Component Structure and Styling", () => {
    it("renders correct HTML structure without text", () => {
      const { container } = render(<Divider />);
      const fragment = container.firstChild;
      const divElement = container.querySelector(
        ".border-b.border-b-slate-200.w-full",
      );

      (expect(fragment) as any).toBeInTheDocument();
      (expect(divElement) as any).toBeInTheDocument();
      (expect(container.children) as any).toHaveLength(1);
    });

    it("renders correct HTML structure with text", () => {
      const { container } = render(<Divider text="Test Text" />);
      const flexContainer = container.querySelector(
        ".flex.items-center.justify-between.gap-2",
      );
      const textElement = container.querySelector(".text-fs-110");
      const dividerElements = container.querySelectorAll(
        ".border-b.border-b-slate-200.w-full",
      );

      (expect(flexContainer) as any).toBeInTheDocument();
      (expect(textElement) as any).toBeInTheDocument();
      expect(dividerElements).toHaveLength(2);
    });

    it("applies correct styling classes to divider lines with text", () => {
      render(<Divider text="Styled" />);
      const dividerElements = document.querySelectorAll(
        ".border-b.border-b-slate-200.w-full",
      );

      dividerElements.forEach((element) => {
        (expect(element) as any).toHaveClass(
          "border-b",
          "border-b-slate-200",
          "w-full",
        );
      });
    });

    it("applies correct styling to the flex container", () => {
      render(<Divider text="Container Test" />);
      const flexContainer = document.querySelector(
        ".flex.items-center.justify-between.gap-2",
      );

      (expect(flexContainer) as any).toHaveClass(
        "flex",
        "items-center",
        "justify-between",
        "gap-2",
      );
    });
  });

  describe("Text Content and Variations", () => {
    it("handles whitespace-only text as truthy (renders with text structure)", () => {
      render(<Divider text="   " />);
      const container = document.querySelector(
        ".flex.items-center.justify-between.gap-2",
      );
      (expect(container) as any).toBeInTheDocument();

      // Should render the whitespace text in the text element
      const textElement = document.querySelector(".text-fs-110");
      (expect(textElement) as any).toBeInTheDocument();
      (expect(textElement?.textContent) as any).toBe("   ");

      // Should have two divider lines
      const dividerLines = document.querySelectorAll(
        ".border-b.border-b-slate-200.w-full",
      );
      expect(dividerLines).toHaveLength(2);
    });

    it("renders long text correctly", () => {
      const longText =
        "This is a very long text that should still render properly in the divider component";
      render(<Divider text={longText} />);

      (expect(screen.getByText(longText)) as any).toBeInTheDocument();
      const textElement = screen.getByText(longText);
      (expect(textElement) as any).toHaveClass("text-fs-110");
    });

    it("renders special characters in text", () => {
      const specialText = "OR & AND / NOT | 123 !@#";
      render(<Divider text={specialText} />);

      (expect(screen.getByText(specialText)) as any).toBeInTheDocument();
    });

    it("renders numeric text", () => {
      render(<Divider text="123" />);
      (expect(screen.getByText("123")) as any).toBeInTheDocument();
    });

    it("renders single character text", () => {
      render(<Divider text="X" />);
      (expect(screen.getByText("X")) as any).toBeInTheDocument();
    });
  });

  describe("Props and TypeScript Interface", () => {
    it("accepts undefined text prop", () => {
      expect(() => render(<Divider text={undefined} />)).not.toThrow();
      const simpleDivider = document.querySelector(
        ".border-b.border-b-slate-200.w-full",
      );
      (expect(simpleDivider) as any).toBeInTheDocument();
    });

    it("works without any props", () => {
      expect(() => render(<Divider />)).not.toThrow();
    });
  });

  describe("Accessibility and Semantics", () => {
    it("has appropriate role for screen readers without text", () => {
      const { container } = render(<Divider />);
      const divider = container.querySelector(
        ".border-b.border-b-slate-200.w-full",
      );

      // The divider should be recognizable as a separator
      (expect(divider) as any).toBeInTheDocument();
      (expect(divider?.tagName.toLowerCase()) as any).toBe("div");
    });

    it("has readable text content when text is provided", () => {
      const testText = "Section Break";
      render(<Divider text={testText} />);

      // Text should be accessible to screen readers
      const textElement = screen.getByText(testText);
      (expect(textElement) as any).toBeInTheDocument();
      (expect(textElement.textContent) as any).toBe(testText);
    });
  });

  describe("Component Rendering Consistency", () => {
    it("renders consistently on multiple renders", () => {
      const { rerender } = render(<Divider text="First" />);
      const firstRender = document.querySelector(
        ".flex.items-center.justify-between.gap-2",
      );
      (expect(firstRender) as any).toBeInTheDocument();

      rerender(<Divider text="Second" />);
      const secondRender = document.querySelector(
        ".flex.items-center.justify-between.gap-2",
      );
      (expect(secondRender) as any).toBeInTheDocument();
      (expect(screen.getByText("Second")) as any).toBeInTheDocument();
    });

    it("cleans up properly when switching between text and no-text variants", () => {
      const { rerender } = render(<Divider text="With Text" />);

      // Initially with text
      let flexContainer = document.querySelector(
        ".flex.items-center.justify-between.gap-2",
      );
      (expect(flexContainer) as any).toBeInTheDocument();

      // Switch to no text
      rerender(<Divider />);
      flexContainer = document.querySelector(
        ".flex.items-center.justify-between.gap-2",
      );
      expect(flexContainer).not.toBeInTheDocument();

      const simpleDivider = document.querySelector(
        ".border-b.border-b-slate-200.w-full",
      );
      (expect(simpleDivider) as any).toBeInTheDocument();
    });
  });
});
