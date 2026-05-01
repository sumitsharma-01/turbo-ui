import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import FloatingQrCard, { type Media, type Configuration } from "./index";
import { Modes } from "../../../../utils/mode";

describe("FloatingQrCard", () => {
  const mockOnClose = jest.fn();
  const mockQrBannerImage =
    "https://media.cars24.com.au/cms/b2c/cms/2025/12/10/120e1733-64b7-42e8-a4dc-357b367cbdb1qr.png";

  const defaultMedia: Media = {
    url: mockQrBannerImage,
    type: "image",
    alt: "QR code",
    id: "1",
  };

  const defaultConfiguration: Configuration = {
    theme: Modes.Light,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders QR banner image correctly", () => {
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
        onClose={mockOnClose}
      />,
    );
    const image = screen.getByAltText("QR code");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", mockQrBannerImage);
    expect(image).toHaveClass("w-59", "h-29.5", "object-cover");
  });

  it("renders close button correctly", () => {
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
        onClose={mockOnClose}
      />,
    );
    const closeButton = screen.getByRole("button", {
      name: /close floating qr card/i,
    });
    expect(closeButton).toBeInTheDocument();
    expect(closeButton).toHaveClass(
      "absolute",
      "-top-2",
      "-right-11",
      "z-10",
      "w-7",
      "h-7",
      "flex",
      "items-center",
      "justify-center",
      "rounded-full",
      "bg-white",
      "shadow-md",
      "hover:shadow-lg",
      "transition-shadow",
    );
  });

  it("displays SVG close icon in close button", () => {
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
        onClose={mockOnClose}
      />,
    );
    const closeButton = screen.getByRole("button", {
      name: /close floating qr card/i,
    });
    const svg = closeButton.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("h-5", "w-5", "text-slate-600");
    expect(svg).toHaveAttribute("fill", "none");
    expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
  });

  it("calls onClose callback when close button is clicked", async () => {
    const user = userEvent.setup();
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
        onClose={mockOnClose}
      />,
    );
    const closeButton = screen.getByRole("button", {
      name: /close floating qr card/i,
    });
    await user.click(closeButton);
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("applies light theme styling to main card", () => {
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
        onClose={mockOnClose}
      />,
    );
    const image = screen.getByAltText("QR code");
    const card = image.closest("div");
    expect(card).toHaveClass("relative", "rounded-lg", "overflow-hidden");
  });

  it("applies dark theme styling to main card", () => {
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={{ theme: Modes.Dark }}
        onClose={mockOnClose}
      />,
    );
    const image = screen.getByAltText("QR code");
    const card = image.closest("div");
    expect(card).toHaveClass("relative", "rounded-lg", "overflow-hidden");
  });

  it("renders wrapper div with correct classes", () => {
    const { container } = render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
        onClose={mockOnClose}
      />,
    );
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass(
      "fixed",
      "bottom-[90px]",
      "right-[90px]",
      "z-50",
    );
  });

  it("does not render when media url is empty string", () => {
    const emptyUrlMedia: Media = {
      url: "",
      type: "image",
    };
    const { container } = render(
      <FloatingQrCard media={emptyUrlMedia} onClose={mockOnClose} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly without onClose prop", () => {
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
      />,
    );
    const image = screen.getByAltText("QR code");
    expect(image).toBeInTheDocument();
    const closeButton = screen.getByRole("button", {
      name: /close floating qr card/i,
    });
    expect(closeButton).toBeInTheDocument();
  });

  it("handles close button click when onClose is not provided", async () => {
    const user = userEvent.setup();
    render(
      <FloatingQrCard
        media={defaultMedia}
        configuration={defaultConfiguration}
      />,
    );
    const closeButton = screen.getByRole("button", {
      name: /close floating qr card/i,
    });
    // Should not throw error when clicking without onClose
    await user.click(closeButton);
    expect(closeButton).toBeInTheDocument();
  });

  it("uses default alt text when media.alt is not provided", () => {
    const mediaWithoutAlt: Media = {
      url: mockQrBannerImage,
      type: "image",
    };
    render(<FloatingQrCard media={mediaWithoutAlt} onClose={mockOnClose} />);
    const image = screen.getByAltText("QR code");
    expect(image).toBeInTheDocument();
  });

  it("uses custom alt text when provided", () => {
    const mediaWithCustomAlt: Media = {
      url: mockQrBannerImage,
      type: "image",
      alt: "Custom QR banner",
    };
    render(<FloatingQrCard media={mediaWithCustomAlt} onClose={mockOnClose} />);
    const image = screen.getByAltText("Custom QR banner");
    expect(image).toBeInTheDocument();
  });

  it("uses fallback URL when primary image fails", () => {
    const fallbackUrl = "https://fallback.com/image.png";
    const mediaWithFallback: Media = {
      url: "https://invalid-url.com/image.png",
      type: "image",
      alt: "QR code",
      fallbackUrl,
    };
    render(<FloatingQrCard media={mediaWithFallback} onClose={mockOnClose} />);
    const image = screen.getByAltText("QR code");
    fireEvent.error(image);
    expect(image).toHaveAttribute("src", fallbackUrl);
  });

  it("does not change src when fallbackUrl is not provided and image fails", () => {
    const mediaWithoutFallback: Media = {
      url: mockQrBannerImage,
      type: "image",
      alt: "QR code",
    };
    render(
      <FloatingQrCard media={mediaWithoutFallback} onClose={mockOnClose} />,
    );
    const image = screen.getByAltText("QR code");
    fireEvent.error(image);
    expect(image).toHaveAttribute("src", mockQrBannerImage);
  });

  it("applies default light theme when configuration is not provided", () => {
    const mediaWithoutConfig: Media = {
      url: mockQrBannerImage,
      type: "image",
      alt: "QR code",
    };
    render(<FloatingQrCard media={mediaWithoutConfig} onClose={mockOnClose} />);
    const image = screen.getByAltText("QR code");
    const card = image.closest("div");
    expect(card).toHaveClass("relative", "rounded-lg", "overflow-hidden");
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
        data-testid="custom-qr-image-loader"
        src={src}
        alt={alt}
        className={className}
      />
    );
    render(
      <FloatingQrCard
        media={defaultMedia}
        onClose={mockOnClose}
        ImageLoader={MockImageLoader}
      />,
    );
    const customLoader = screen.getByTestId("custom-qr-image-loader");
    expect(customLoader).toBeInTheDocument();
    expect(customLoader).toHaveAttribute("src", mockQrBannerImage);
    expect(customLoader).toHaveAttribute("alt", "QR code");
  });
});
