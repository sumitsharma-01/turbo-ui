import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BrandCard from "./index";

describe("BrandCard", () => {
  const mockMedia = {
    url: "https://example.com/brand.png",
    fallbackUrl: "https://example.com/fallback.png",
    alt: "Brand Logo",
  };

  it("renders brand card with name and media", () => {
    render(<BrandCard name="Toyota" media={mockMedia} />);
    expect(screen.getByText("Toyota")).toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-label",
      "Toyota brand",
    );
  });

  it("renders brand card without name", () => {
    render(<BrandCard media={mockMedia} />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "brand brand");
    expect(screen.queryByText("Toyota")).not.toBeInTheDocument();
  });

  it("renders brand card without media", () => {
    render(<BrandCard name="Honda" />);
    expect(screen.getByText("Honda")).toBeInTheDocument();
    const imageContainer = screen.getByRole("button").querySelector("div");
    expect(imageContainer).toBeEmptyDOMElement();
  });

  it("handles click events", () => {
    const onClickMock = jest.fn();
    render(<BrandCard name="Maruti" media={mockMedia} onClick={onClickMock} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    const { container } = render(
      <BrandCard name="Hyundai" media={mockMedia} className="custom-class" />,
    );
    const card = container.querySelector('[role="button"]');
    expect(card).toHaveClass("custom-class");
  });

  it("renders with default classes", () => {
    const { container } = render(<BrandCard name="Tata" media={mockMedia} />);
    const card = container.querySelector('[role="button"]');
    expect(card).toHaveClass("bg-white", "border-slate-200", "h-400", "w-fit");
  });

  it("renders image with URL", () => {
    render(<BrandCard name="Ford" media={mockMedia} />);
    const img = screen.getByAltText("Brand Logo");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", mockMedia.url);
  });

  it("renders image with fallbackUrl when url is missing", () => {
    const mediaWithFallback = {
      fallbackUrl: "https://example.com/fallback.png",
      alt: "Fallback Logo",
    };
    render(<BrandCard name="Nissan" media={mediaWithFallback} />);
    const img = screen.getByAltText("Fallback Logo");
    expect(img).toHaveAttribute("src", mediaWithFallback.fallbackUrl);
  });

  it("handles image error and switches to fallback", () => {
    render(<BrandCard name="BMW" media={mockMedia} />);
    const img = screen.getByAltText("Brand Logo") as HTMLImageElement;
    fireEvent.error(img);
    expect(img.src).toBe(mockMedia.fallbackUrl);
  });

  it("does not switch to fallback if fallbackUrl is missing", () => {
    const mediaWithoutFallback = {
      url: "https://example.com/brand.png",
      alt: "Brand Logo",
    };
    render(<BrandCard name="Audi" media={mediaWithoutFallback} />);
    const img = screen.getByAltText("Brand Logo") as HTMLImageElement;
    const originalSrc = img.src;
    fireEvent.error(img);
    expect(img.src).toBe(originalSrc);
  });

  it("uses custom ImageLoader when provided", () => {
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
        src={src}
        alt={alt}
        className={className}
        data-testid="custom-loader"
      />
    );

    render(
      <BrandCard
        name="Mercedes"
        media={mockMedia}
        ImageLoader={MockImageLoader}
      />,
    );
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });

  it("handles keyboard interactions with tabIndex", () => {
    render(<BrandCard name="Volkswagen" media={mockMedia} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("tabIndex", "0");
  });

  it("renders with multiline name", () => {
    render(<BrandCard name="Maruti\nSuzuki" media={mockMedia} />);
    expect(screen.getByText(/Maruti/)).toBeInTheDocument();
  });

  it("uses name as alt text fallback when media alt is missing", () => {
    const mediaWithoutAlt = {
      url: "https://example.com/brand.png",
      alt: "",
    };
    render(<BrandCard name="Mahindra" media={mediaWithoutAlt} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("alt", "Mahindra");
  });

  it("uses 'brand' as alt text fallback when both name and media alt are missing", () => {
    const mediaWithoutAlt = {
      url: "https://example.com/brand.png",
      alt: "",
    };
    render(<BrandCard media={mediaWithoutAlt} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("alt", "brand");
  });

  it("renders without crashing when all props are missing", () => {
    const { container } = render(<BrandCard />);
    const button = container.querySelector('[role="button"]');
    expect(button).toBeInTheDocument();
  });

  it("handles ImageLoader with error handler", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
      onError,
    }: {
      src: string;
      alt: string;
      className?: string;
      onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        onError={onError}
        data-testid="custom-loader-with-error"
      />
    );

    render(
      <BrandCard name="Jeep" media={mockMedia} ImageLoader={MockImageLoader} />,
    );
    const img = screen.getByTestId(
      "custom-loader-with-error",
    ) as HTMLImageElement;
    fireEvent.error(img);
    expect(img.src).toBe(mockMedia.fallbackUrl);
  });

  it("renders ImageLoader without fallback on error", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
      onError,
    }: {
      src: string;
      alt: string;
      className?: string;
      onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        onError={onError}
        data-testid="custom-loader-no-fallback"
      />
    );

    const mediaNoFallback = {
      url: "https://example.com/brand.png",
      alt: "Brand Logo",
    };

    render(
      <BrandCard
        name="Kia"
        media={mediaNoFallback}
        ImageLoader={MockImageLoader}
      />,
    );
    const img = screen.getByTestId(
      "custom-loader-no-fallback",
    ) as HTMLImageElement;
    const originalSrc = img.src;
    fireEvent.error(img);
    expect(img.src).toBe(originalSrc);
  });
});
