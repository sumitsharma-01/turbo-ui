import React from "react";
import { render, screen } from "@testing-library/react";
import { Slotmain } from "./Slotmain";

describe("Slotmain", () => {
  const defaultProps = {
    theme: "light" as const,
    className: "test-class",
  };

  describe("Basic Rendering", () => {
    it("renders with default props", () => {
      const { container } = render(<Slotmain {...defaultProps} />);

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toBeInTheDocument();
      expect(mainDiv).toHaveClass("test-class");
    });

    it("renders placeholder text when no imageSrc is provided", () => {
      render(<Slotmain {...defaultProps} />);

      expect(screen.getByText("↳ Place image")).toBeInTheDocument();
    });

    it("renders image when imageSrc is provided", () => {
      const imageUrl = "https://example.com/test-image.jpg";
      render(<Slotmain {...defaultProps} imageSrc={imageUrl} />);

      const image = screen.getByAltText("Stylized page banner image");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", imageUrl);
      expect(image).toHaveClass(
        "w-full",
        "h-full",
        "object-cover",
        "rounded-lg",
      );
    });
  });

  describe("Theme Functionality", () => {
    it("applies light theme styling", () => {
      const { container } = render(
        <Slotmain {...defaultProps} theme="light" />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass(
        "top-5",
        "bg-drive-pink-50",
        "border-drive-pink-400",
      );

      const placeholder = screen.getByText("↳ Place image");
      expect(placeholder).toHaveClass("text-drive-pink-700");
    });

    it("applies dark theme styling", () => {
      const { container } = render(<Slotmain {...defaultProps} theme="dark" />);

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass(
        "top-[25rem]",
        "bg-drive-pink-900",
        "border-drive-pink-200",
      );

      const placeholder = screen.getByText("↳ Place image");
      expect(placeholder).toHaveClass("text-drive-pink-200");
    });
  });

  describe("Image Functionality", () => {
    it("renders image with correct attributes when imageSrc is provided", () => {
      const imageUrl = "https://example.com/test-image.jpg";
      render(<Slotmain {...defaultProps} imageSrc={imageUrl} />);

      const image = screen.getByAltText("Stylized page banner image");
      expect(image).toHaveAttribute("src", imageUrl);
      expect(image).toHaveAttribute("loading", "lazy");
    });

    it("does not render placeholder when imageSrc is provided", () => {
      const imageUrl = "https://example.com/test-image.jpg";
      render(<Slotmain {...defaultProps} imageSrc={imageUrl} />);

      expect(screen.queryByText("↳ Place image")).not.toBeInTheDocument();
    });

    it("renders placeholder when imageSrc is not provided", () => {
      render(<Slotmain {...defaultProps} />);

      expect(screen.getByText("↳ Place image")).toBeInTheDocument();
      expect(
        screen.queryByAltText("Stylized page banner image"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Styling and Classes", () => {
    it("applies custom className", () => {
      const { container } = render(
        <Slotmain {...defaultProps} className="custom-class" />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("custom-class");
    });

    it("applies base container classes", () => {
      const { container } = render(<Slotmain {...defaultProps} />);

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass(
        "flex",
        "w-[22.5rem]",
        "h-[22.5rem]",
        "items-center",
        "justify-center",
        "gap-2.5",
        "p-2.5",
        "relative",
        "border",
        "border-dashed",
      );
    });

    it("applies placeholder text classes correctly", () => {
      render(<Slotmain {...defaultProps} theme="light" />);

      const placeholder = screen.getByText("↳ Place image");
      expect(placeholder).toHaveClass(
        "relative",
        "w-fit",
        "font-mobile-cap-9-regular",
        "text-[length:var(--mobile-cap-9-regular-font-size)]",
        "tracking-[var(--mobile-cap-9-regular-letter-spacing)]",
        "leading-[var(--mobile-cap-9-regular-line-height)]",
        "whitespace-nowrap",
        "[font-style:var(--mobile-cap-9-regular-font-style)]",
      );
    });
  });

  describe("Edge Cases", () => {
    it("handles empty imageSrc", () => {
      render(<Slotmain {...defaultProps} imageSrc="" />);

      expect(screen.getByText("↳ Place image")).toBeInTheDocument();
    });

    it("handles undefined imageSrc", () => {
      render(<Slotmain {...defaultProps} imageSrc={undefined} />);

      expect(screen.getByText("↳ Place image")).toBeInTheDocument();
    });

    it("handles invalid imageSrc", () => {
      render(<Slotmain {...defaultProps} imageSrc="invalid-url" />);

      const image = screen.getByAltText("Stylized page banner image");
      expect(image).toHaveAttribute("src", "invalid-url");
    });
  });

  describe("Accessibility", () => {
    it("renders image with proper alt text", () => {
      const imageUrl = "https://example.com/test-image.jpg";
      render(<Slotmain {...defaultProps} imageSrc={imageUrl} />);

      const image = screen.getByAltText("Stylized page banner image");
      expect(image).toBeInTheDocument();
    });

    it("renders placeholder text for screen readers", () => {
      render(<Slotmain {...defaultProps} />);

      const placeholder = screen.getByText("↳ Place image");
      expect(placeholder).toBeInTheDocument();
    });
  });
});
