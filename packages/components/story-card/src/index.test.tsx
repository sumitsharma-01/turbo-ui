import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import StoryCard from "./index";

describe("StoryCard", () => {
  const defaultImageUrl =
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face";

  it("renders with image and title", () => {
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Test Story"
        alt="Test Story"
      />,
    );

    const image = screen.getByAltText("Test Story");
    const title = screen.getByText("Test Story");

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", defaultImageUrl);
    expect(title).toBeInTheDocument();
  });

  it("renders with custom alt text", () => {
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Test Story"
        alt="Custom Alt Text"
      />,
    );

    const image = screen.getByAltText("Custom Alt Text");
    expect(image).toBeInTheDocument();
  });

  it("applies default styling classes", () => {
    render(<StoryCard imageUrl={defaultImageUrl} title="Test Story" />);

    const container = screen.getByText("Test Story").parentElement;
    expect(container).toHaveClass("flex", "flex-col", "items-center");
  });

  it("applies unviewed state styling by default", () => {
    render(<StoryCard imageUrl={defaultImageUrl} title="Test Story" />);

    const image = screen.getByRole("img");
    expect(image).toHaveClass("border-2", "border-brand-blue-300");
  });

  it("applies viewed state styling when isViewed is true", () => {
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Test Story"
        isViewed={true}
      />,
    );

    const image = screen.getByRole("img");
    expect(image).not.toHaveClass("border-2", "border-brand-blue-300");
  });

  it("applies unviewed state styling when isViewed is false", () => {
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Test Story"
        isViewed={false}
      />,
    );

    const image = screen.getByRole("img");
    expect(image).toHaveClass("border-2", "border-brand-blue-300");
  });

  it("applies custom className", () => {
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Test Story"
        className="custom-class"
      />,
    );

    const container = screen.getByText("Test Story").parentElement;
    expect(container).toHaveClass("custom-class");
  });

  it("renders with multiple props correctly", () => {
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Multi Props Story"
        isViewed={true}
        className="test-class"
        alt="Multi Props Alt"
      />,
    );

    const container = screen.getByText("Multi Props Story").parentElement;
    expect(container).toHaveClass(
      "flex",
      "flex-col",
      "items-center",
      "test-class",
    );

    const image = screen.getByAltText("Multi Props Alt");
    expect(image).not.toHaveClass("border-2", "border-brand-blue-300");
  });

  it("applies base image styling classes", () => {
    render(<StoryCard imageUrl={defaultImageUrl} title="Test Story" />);

    const image = screen.getByRole("img");
    expect(image).toHaveClass("rounded-full", "aspect-square", "box-content");
  });

  it("handles image with proper attributes", () => {
    render(
      <StoryCard
        imageUrl="https://example.com/test-image.jpg"
        title="Test Image"
      />,
    );

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/test-image.jpg");
    expect(image).toHaveClass("rounded-full", "aspect-square", "box-content");
  });

  it("renders with long title", () => {
    const longTitle =
      "This is a very long story title that demonstrates how the component handles longer text content";

    render(<StoryCard imageUrl={defaultImageUrl} title={longTitle} />);

    const title = screen.getByText(longTitle);
    expect(title).toBeInTheDocument();
  });

  it("handles empty image URL gracefully", () => {
    render(<StoryCard imageUrl="" title="Empty Image Story" />);

    const image = screen.getByRole("img");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "");
  });

  it("handles onClick event", () => {
    const handleClick = jest.fn();

    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Clickable Story"
        onClick={handleClick}
      />,
    );

    const container = screen.getByText("Clickable Story").parentElement;
    fireEvent.click(container!);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("combines custom className with existing classes", () => {
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Custom Class Test"
        className="shadow-lg ring-2 ring-blue-500"
      />,
    );

    const container = screen.getByText("Custom Class Test").parentElement;
    expect(container).toHaveClass(
      "flex",
      "flex-col",
      "items-center",
      "shadow-lg",
      "ring-2",
      "ring-blue-500",
    );
  });

  it("applies title text styling correctly", () => {
    render(<StoryCard imageUrl={defaultImageUrl} title="Title Styling Test" />);

    const title = screen.getByText("Title Styling Test");
    expect(title).toHaveClass(
      "mt-2",
      "line-clamp-1",
      "text-ellipsis",
      "text-center",
      "text-slate-900",
      "text-xs",
      "font-medium",
    );
  });

  it("uses ImageLoader when provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <img
        data-testid="custom-image-loader"
        src={src}
        alt={alt}
        className={className}
      />
    );
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Story with ImageLoader"
        alt="Custom alt"
        ImageLoader={MockImageLoader}
      />,
    );
    const customLoader = screen.getByTestId("custom-image-loader");
    expect(customLoader).toBeInTheDocument();
    expect(customLoader).toHaveAttribute("src", defaultImageUrl);
    expect(customLoader).toHaveAttribute("alt", "Custom alt");
  });

  it("uses ImageLoader with empty alt when alt is not provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <img
        data-testid="custom-image-loader"
        src={src}
        alt={alt}
        className={className}
      />
    );
    render(
      <StoryCard
        imageUrl={defaultImageUrl}
        title="Story no alt"
        ImageLoader={MockImageLoader}
      />,
    );
    const customLoader = screen.getByTestId("custom-image-loader");
    expect(customLoader).toHaveAttribute("alt", "");
  });
});
