import React from "react";
import { render, screen } from "@testing-library/react";
import { Slotmain } from "./Slotmain";

describe("Slotmain", () => {
  it("renders with image when imageUrl is provided", () => {
    render(
      <Slotmain
        imageUrl="https://example.com/car.jpg"
        imageAlt="Test Car Image"
        className="test-class"
      />,
    );

    const img = screen.getByAltText("Test Car Image");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/car.jpg");
    expect(img).toHaveClass("w-full", "h-full", "object-cover");
    expect(img).toHaveAttribute("loading", "lazy");
  });

  it("renders placeholder when no imageUrl is provided", () => {
    render(<Slotmain className="test-class" />);

    expect(screen.getByText("Car Image")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders placeholder when imageUrl is empty string", () => {
    render(<Slotmain imageUrl="" className="test-class" />);

    expect(screen.getByText("Car Image")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<Slotmain className="custom-class" />);

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("custom-class");
  });

  it("applies base classes correctly", () => {
    const { container } = render(<Slotmain />);

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass(
      "flex",
      "items-center",
      "justify-center",
      "rounded-lg",
      "overflow-hidden",
    );
    // Background is not hardcoded, can be controlled via className prop
    expect(mainDiv).not.toHaveClass("bg-slate-600");
  });

  it("uses default imageAlt when not provided", () => {
    render(<Slotmain imageUrl="https://example.com/car.jpg" />);

    const img = screen.getByAltText("Car image");
    expect(img).toBeInTheDocument();
  });

  it("uses custom imageAlt when provided", () => {
    render(
      <Slotmain
        imageUrl="https://example.com/car.jpg"
        imageAlt="Custom Alt Text"
      />,
    );

    const img = screen.getByAltText("Custom Alt Text");
    expect(img).toBeInTheDocument();
  });

  it("renders placeholder with correct styling", () => {
    render(<Slotmain />);

    const placeholder = screen.getByText("Car Image");
    const placeholderContainer = placeholder.parentElement;
    expect(placeholderContainer).toHaveClass(
      "flex",
      "items-center",
      "justify-center",
      "w-full",
      "h-full",
    );

    expect(placeholder).toHaveClass("text-white", "text-xs", "font-medium");
  });

  it("handles invalid imageUrl gracefully", () => {
    render(<Slotmain imageUrl="invalid-url" />);

    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "invalid-url");
  });

  it("handles undefined imageUrl", () => {
    render(<Slotmain imageUrl={undefined} />);

    expect(screen.getByText("Car Image")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("handles null imageUrl", () => {
    render(<Slotmain imageUrl={null as unknown as string} />);

    expect(screen.getByText("Car Image")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders with both image and placeholder elements when imageUrl is provided", () => {
    render(<Slotmain imageUrl="https://example.com/car.jpg" />);

    // Should have the image
    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();

    // Should not have the placeholder text
    expect(screen.queryByText("Car Image")).not.toBeInTheDocument();
  });

  it("renders with only placeholder when no imageUrl", () => {
    render(<Slotmain />);

    // Should not have the image
    expect(screen.queryByRole("img")).not.toBeInTheDocument();

    // Should have the placeholder text
    expect(screen.getByText("Car Image")).toBeInTheDocument();
  });
});
