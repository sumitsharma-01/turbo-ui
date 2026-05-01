import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Text from "./index";

describe("Text", () => {
  describe("Rendering", () => {
    it("renders text content", () => {
      render(<Text text="Hello World" />);

      expect(screen.getByText("Hello World")).toBeInTheDocument();
    });

    it("renders as span by default", () => {
      const { container } = render(<Text text="Test" />);

      const element = container.firstChild;
      expect(element?.nodeName).toBe("SPAN");
    });

    it("renders as specified element", () => {
      const { container } = render(<Text text="Test" as="p" />);

      const element = container.firstChild;
      expect(element?.nodeName).toBe("P");
    });

    it("renders as h1", () => {
      const { container } = render(<Text text="Heading" as="h1" />);

      const element = container.firstChild;
      expect(element?.nodeName).toBe("H1");
    });

    it("renders as div", () => {
      const { container } = render(<Text text="Content" as="div" />);

      const element = container.firstChild;
      expect(element?.nodeName).toBe("DIV");
    });
  });

  describe("Text Styling", () => {
    it("applies italics styling", () => {
      render(<Text text="Italic Text" italics={true} />);

      const element = screen.getByText("Italic Text");
      expect(element).toHaveClass("italic");
    });

    it("applies custom color", () => {
      render(<Text text="Colored Text" color="#ff0000" />);

      const element = screen.getByText("Colored Text");
      expect(element).toHaveStyle({ color: "#ff0000" });
    });

    it("applies italics and color together", () => {
      render(<Text text="Styled Text" italics={true} color="#0000ff" />);

      const element = screen.getByText("Styled Text");
      expect(element).toHaveClass("italic");
      expect(element).toHaveStyle({ color: "#0000ff" });
    });

    it("does not apply styles when not specified", () => {
      const { container } = render(<Text text="Plain Text" />);

      const element = container.firstChild as HTMLElement;
      expect(element).not.toHaveClass("italic");
      expect(element).not.toHaveAttribute("style");
    });
  });

  describe("Custom className", () => {
    it("applies custom className", () => {
      render(<Text text="Test" className="text-fs-150 text-slate-900" />);

      const element = screen.getByText("Test");
      expect(element).toHaveClass("text-fs-150");
      expect(element).toHaveClass("text-slate-900");
    });

    it("combines custom className with styles", () => {
      render(<Text text="Test" italics={true} className="text-fs-130" />);

      const element = screen.getByText("Test");
      expect(element).toHaveClass("italic");
      expect(element).toHaveClass("text-fs-130");
    });
  });

  describe("HTML Attributes", () => {
    it("passes through additional HTML attributes", () => {
      render(
        <Text
          text="Test"
          data-testid="custom-text"
          aria-label="Custom label"
        />,
      );

      const element = screen.getByTestId("custom-text");
      expect(element).toHaveAttribute("aria-label", "Custom label");
    });

    it("supports onClick handler", () => {
      const handleClick = jest.fn();
      render(<Text text="Clickable" onClick={handleClick} />);

      const element = screen.getByText("Clickable");
      element.click();

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("supports id attribute", () => {
      render(<Text text="Test" id="custom-id" />);

      const element = screen.getByText("Test");
      expect(element).toHaveAttribute("id", "custom-id");
    });
  });

  describe("Edge Cases", () => {
    it("renders empty text", () => {
      const { container } = render(<Text text="" />);

      const element = container.firstChild;
      expect(element).toBeInTheDocument();
      expect(element).toHaveTextContent("");
    });

    it("renders text with special characters", () => {
      const specialText = "Special: <>&\"'";
      render(<Text text={specialText} />);

      expect(screen.getByText(specialText)).toBeInTheDocument();
    });

    it("renders long text", () => {
      const longText =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(10);
      const { container } = render(<Text text={longText} />);

      const element = container.firstChild as HTMLElement;
      expect(element).toBeInTheDocument();
      expect(element.textContent).toBe(longText);
    });

    it("renders with all heading levels", () => {
      const headings = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;

      headings.forEach((level) => {
        const { container } = render(
          <Text text={`Heading ${level}`} as={level} />,
        );
        const element = container.firstChild;
        expect(element?.nodeName).toBe(level.toUpperCase());
      });
    });
  });

  describe("Color Formats", () => {
    it("supports hex color", () => {
      render(<Text text="Test" color="#ff5733" />);

      const element = screen.getByText("Test");
      expect(element).toHaveStyle({ color: "#ff5733" });
    });

    it("supports rgb color", () => {
      render(<Text text="Test" color="rgb(255, 87, 51)" />);

      const element = screen.getByText("Test");
      expect(element).toHaveStyle({ color: "rgb(255, 87, 51)" });
    });

    it("supports rgba color", () => {
      render(<Text text="Test" color="rgba(255, 87, 51, 0.5)" />);

      const element = screen.getByText("Test");
      expect(element).toHaveStyle({ color: "rgba(255, 87, 51, 0.5)" });
    });

    it("supports named color", () => {
      render(<Text text="Test" color="red" />);

      const element = screen.getByText("Test");
      // Named colors are converted to rgb by the browser
      expect(element).toHaveStyle({ color: "rgb(255, 0, 0)" });
    });
  });
});
