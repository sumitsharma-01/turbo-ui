import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ContactUsFloater from "./index";

// Create a mock function for useScrollDirection
const mockScrollDirection = jest.fn();
mockScrollDirection.mockReturnValue(true);

// Mock the useScrollDirection hook
jest.mock("@/utils/use-scroll-direction", () => ({
  __esModule: true,
  default: () => mockScrollDirection(),
}));

const mockMedia = {
  url: "https://example.com/image.png",
  alt: "Contact Us",
  fallbackUrl: "https://example.com/fallback.png",
};

const mockRedirection = {
  action: "DEEP_LINK",
  data: {
    url: "https://example.com/contact",
  },
};

describe("ContactUsFloater", () => {
  beforeEach(() => {
    mockScrollDirection.mockReturnValue(true);
  });

  it("renders the image correctly", () => {
    render(<ContactUsFloater media={mockMedia} />);
    const img = screen.getByAltText("Contact Us");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", mockMedia.url);
  });

  it("returns null when media url is not provided", () => {
    const { container } = render(<ContactUsFloater media={{ url: "" }} />);
    expect(container.firstChild).toBeNull();
  });

  it("applies small size classes correctly", () => {
    render(<ContactUsFloater media={mockMedia} size="small" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("w-7", "h-7");
  });

  it("applies medium size classes correctly", () => {
    render(<ContactUsFloater media={mockMedia} size="medium" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("w-11", "h-11");
  });

  it("applies large size classes correctly", () => {
    render(<ContactUsFloater media={mockMedia} size="large" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("w-14", "h-14");
  });

  it("calls onClick with redirection when clicked", () => {
    const handleClick = jest.fn();
    render(
      <ContactUsFloater
        media={mockMedia}
        redirection={mockRedirection}
        onClick={handleClick}
      />,
    );
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledWith(mockRedirection);
  });

  it("applies custom className", () => {
    render(<ContactUsFloater media={mockMedia} className="custom-class" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("custom-class");
  });

  it("uses fallback URL on image error", () => {
    render(<ContactUsFloater media={mockMedia} />);
    const img = screen.getByAltText("Contact Us");
    fireEvent.error(img);
    expect(img).toHaveAttribute("src", mockMedia.fallbackUrl);
  });

  it("has correct aria-label", () => {
    render(<ContactUsFloater media={mockMedia} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label", "Contact Us");
  });

  it("uses default aria-label when alt is not provided", () => {
    render(<ContactUsFloater media={{ url: "https://example.com/img.png" }} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-label", "Contact us");
  });

  it("applies correct bottom position with default bottomNavHeight", () => {
    render(<ContactUsFloater media={mockMedia} />);
    const button = screen.getByRole("button");
    // Default: bottomNavHeight (61) + BASE_BOTTOM_OFFSET (24) = 85px
    expect(button).toHaveStyle({ bottom: "85px" });
  });

  it("applies correct bottom position with custom bottomNavHeight", () => {
    render(<ContactUsFloater media={mockMedia} bottomNavHeight={80} />);
    const button = screen.getByRole("button");
    // Custom: bottomNavHeight (80) + BASE_BOTTOM_OFFSET (24) = 104px
    expect(button).toHaveStyle({ bottom: "104px" });
  });

  it("accepts hideOnScroll prop with true value", () => {
    render(<ContactUsFloater media={mockMedia} hideOnScroll={true} />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("accepts hideOnScroll prop with false value", () => {
    render(<ContactUsFloater media={mockMedia} hideOnScroll={false} />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("does not change fallback when src already equals fallbackUrl", () => {
    const mediaWithFallback = {
      url: "https://example.com/fallback.png",
      alt: "Test",
      fallbackUrl: "https://example.com/fallback.png",
    };
    render(<ContactUsFloater media={mediaWithFallback} />);
    const img = screen.getByAltText("Test");

    // Simulate error when src is already the fallback
    fireEvent.error(img);

    // Should still have the same src (not changed)
    expect(img).toHaveAttribute("src", mediaWithFallback.fallbackUrl);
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
      <ContactUsFloater media={mockMedia} ImageLoader={MockImageLoader} />,
    );
    const customLoader = screen.getByTestId("custom-image-loader");
    expect(customLoader).toBeInTheDocument();
    expect(customLoader).toHaveAttribute("src", mockMedia.url);
    expect(customLoader).toHaveAttribute("alt", "Contact Us");
  });

  it("uses ImageLoader with default alt Contact us when media.alt is missing", () => {
    const MockImageLoader = (props: { src: string; alt: string }) => (
      <img {...props} data-testid="custom-loader-no-alt" />
    );
    const mediaNoAlt = { url: "https://example.com/image.png" };
    render(
      <ContactUsFloater media={mediaNoAlt} ImageLoader={MockImageLoader} />,
    );
    const loader = screen.getByTestId("custom-loader-no-alt");
    expect(loader).toHaveAttribute("alt", "Contact us");
  });

  it("uses ImageLoader with size small (width/height 28)", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        width?: number;
        height?: number;
      },
    ) => (
      <img
        {...props}
        data-testid="custom-loader-small"
        data-width={props.width}
        data-height={props.height}
      />
    );
    render(
      <ContactUsFloater
        media={mockMedia}
        size="small"
        ImageLoader={MockImageLoader}
      />,
    );
    const loader = screen.getByTestId("custom-loader-small");
    expect(loader).toHaveAttribute("data-width", "28");
    expect(loader).toHaveAttribute("data-height", "28");
  });

  it("uses ImageLoader with size large (width/height 56)", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        width?: number;
        height?: number;
      },
    ) => (
      <img
        {...props}
        data-testid="custom-loader-large"
        data-width={props.width}
        data-height={props.height}
      />
    );
    render(
      <ContactUsFloater
        media={mockMedia}
        size="large"
        ImageLoader={MockImageLoader}
      />,
    );
    const loader = screen.getByTestId("custom-loader-large");
    expect(loader).toHaveAttribute("data-width", "56");
    expect(loader).toHaveAttribute("data-height", "56");
  });

  it("uses ImageLoader with size medium (width/height 44)", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        width?: number;
        height?: number;
      },
    ) => (
      <img
        {...props}
        data-testid="custom-loader-medium"
        data-width={props.width}
        data-height={props.height}
      />
    );
    render(
      <ContactUsFloater
        media={mockMedia}
        size="medium"
        ImageLoader={MockImageLoader}
      />,
    );
    const loader = screen.getByTestId("custom-loader-medium");
    expect(loader).toHaveAttribute("data-width", "44");
    expect(loader).toHaveAttribute("data-height", "44");
  });

  it("does not use fallback when fallbackUrl is not provided", () => {
    const mediaWithoutFallback = {
      url: "https://example.com/image.png",
      alt: "Test",
    };
    render(<ContactUsFloater media={mediaWithoutFallback} />);
    const img = screen.getByAltText("Test");

    // Simulate error - should not crash
    fireEvent.error(img);

    // Src remains unchanged since no fallback
    expect(img).toHaveAttribute("src", mediaWithoutFallback.url);
  });

  it("applies base offset when hideOnScroll is true and nav is hidden", () => {
    // Mock scroll direction to return false (scrolling down, nav hidden)
    mockScrollDirection.mockReturnValue(false);

    render(<ContactUsFloater media={mockMedia} hideOnScroll={true} />);
    const button = screen.getByRole("button");

    // When nav is hidden: BASE_BOTTOM_OFFSET (24px)
    expect(button).toHaveStyle({ bottom: "24px" });
  });

  it("does not update visibility when hideOnScroll is false", () => {
    mockScrollDirection.mockReturnValue(false);

    render(<ContactUsFloater media={mockMedia} hideOnScroll={false} />);
    const button = screen.getByRole("button");

    // When hideOnScroll is false, position stays at bottomNavHeight + offset
    expect(button).toHaveStyle({ bottom: "85px" });
  });
});
