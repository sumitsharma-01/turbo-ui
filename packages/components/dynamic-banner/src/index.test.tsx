import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import DynamicBanner from "./index";
import type { DynamicBannerProps } from "./types";

const defaultProps: DynamicBannerProps = {
  media: {
    url: "https://example.com/image.jpg",
    type: "image",
    alt: "Test Banner",
  },
  title: {
    text: "Test Title",
  },
};

describe("DynamicBanner", () => {
  it("should render with title", () => {
    render(<DynamicBanner {...defaultProps} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("should render with subTitle", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        title={{ text: "Test Title", subTitle: "Test SubTitle" }}
      />,
    );
    expect(screen.getByText("Test SubTitle")).toBeInTheDocument();
  });

  it("should render with description", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        title={{
          text: "Test Title",
          description: "Test Description",
        }}
      />,
    );
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("should apply default styling", () => {
    const { container } = render(<DynamicBanner {...defaultProps} />);
    const banner = container.firstChild;
    expect(banner).toHaveClass("bg-white-500");
  });

  it("should apply dark theme", () => {
    const { container } = render(
      <DynamicBanner {...defaultProps} configuration={{ theme: "dark" }} />,
    );
    const banner = container.firstChild;
    expect(banner).toHaveClass("text-white-500");
  });

  it("should render background image", () => {
    render(<DynamicBanner {...defaultProps} />);
    const img = screen.getByAltText("Test Banner");
    expect(img).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("should use fallbackUrl when url is empty", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        media={{
          url: "",
          type: "image",
          alt: "Test Banner",
          fallbackUrl: "https://example.com/fallback.jpg",
        }}
      />,
    );
    const img = screen.getByAltText("Test Banner");
    expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("should render pointers", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        pointers={[
          {
            id: "1",
            text: "Pointer 1",
            description: "Description 1",
          },
          {
            id: "2",
            text: "Pointer 2",
            description: "Description 2",
          },
        ]}
      />,
    );
    expect(screen.getByText("Pointer 1")).toBeInTheDocument();
    expect(screen.getByText("Pointer 2")).toBeInTheDocument();
  });

  it("should render divider between pointers", () => {
    const { container } = render(
      <DynamicBanner
        {...defaultProps}
        pointers={[
          { id: "1", text: "Pointer 1" },
          { id: "2", text: "Pointer 2" },
        ]}
      />,
    );
    const dividers = container.querySelectorAll(".w-px");
    expect(dividers).toHaveLength(1);
  });

  it("should not render divider when no pointers", () => {
    const { container } = render(<DynamicBanner {...defaultProps} />);
    const dividers = container.querySelectorAll(".w-px");
    expect(dividers).toHaveLength(0);
  });

  it("should render widget slot", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        widgetSlot={<div data-testid="widget">Widget Content</div>}
      />,
    );
    expect(screen.getByTestId("widget")).toBeInTheDocument();
  });

  it("should call onBannerClick when banner is clicked", () => {
    const onBannerClick = jest.fn();
    const { container } = render(
      <DynamicBanner {...defaultProps} onBannerClick={onBannerClick} />,
    );
    const banner = container.firstChild as HTMLElement;
    fireEvent.click(banner);
    expect(onBannerClick).toHaveBeenCalled();
  });

  it("should apply light theme by default", () => {
    const { container } = render(<DynamicBanner {...defaultProps} />);
    const banner = container.firstChild;
    expect(banner).toHaveClass("text-slate-900");
  });

  it("should render dividers with theme-specific colors", () => {
    const { container } = render(
      <DynamicBanner
        {...defaultProps}
        configuration={{ theme: "dark" }}
        pointers={[
          { id: "1", text: "Pointer 1" },
          { id: "2", text: "Pointer 2" },
        ]}
      />,
    );
    const divider = container.querySelector(".w-px");
    expect(divider).toHaveClass("bg-white-500");
  });

  it("should truncate title to 2 lines", () => {
    render(<DynamicBanner {...defaultProps} />);
    const title = screen.getByText("Test Title");
    expect(title).toHaveClass("line-clamp-2");
  });

  it("should render pointers in flex layout", () => {
    const { container } = render(
      <DynamicBanner
        {...defaultProps}
        pointers={[
          { id: "1", text: "Pointer 1" },
          { id: "2", text: "Pointer 2" },
        ]}
      />,
    );
    const pointersContainer = container.querySelector(".flex.gap-6");
    expect(pointersContainer).toBeInTheDocument();
  });

  it("should handle empty pointers array", () => {
    const { container } = render(
      <DynamicBanner {...defaultProps} pointers={[]} />,
    );
    const pointersContainer = container.querySelector(".flex.gap-6");
    expect(pointersContainer).not.toBeInTheDocument();
  });

  it("should render title and description with correct classes", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        title={{
          text: "Test Title",
          description: "Test Description",
        }}
      />,
    );
    const title = screen.getByText("Test Title");
    const description = screen.getByText("Test Description");
    expect(title).toHaveClass("text-fs-400");
    expect(description).toHaveClass("text-base");
  });

  it("should render subTitle with same typography as title", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        title={{
          text: "Test Title",
          subTitle: "Test SubTitle",
        }}
      />,
    );
    const title = screen.getByText("Test Title");
    const subTitle = screen.getByText("Test SubTitle");
    expect(title).toHaveClass("text-fs-400", "font-semibold");
    expect(subTitle).toHaveClass("text-fs-400", "font-semibold");
  });

  it("should render title, subTitle and description together", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        title={{
          text: "Test Title",
          subTitle: "Test SubTitle",
          description: "Test Description",
        }}
      />,
    );
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test SubTitle")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("should render pointer icons", () => {
    const { container } = render(
      <DynamicBanner
        {...defaultProps}
        pointers={[
          {
            id: "1",
            text: "Pointer 1",
            icon: "test-icon",
          },
        ]}
      />,
    );
    const icon = container.querySelector(".test-icon");
    expect(icon).toBeInTheDocument();
  });

  it("should render pointers without icons", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        pointers={[
          {
            id: "1",
            text: "Pointer 1",
          },
        ]}
      />,
    );
    expect(screen.getByText("Pointer 1")).toBeInTheDocument();
  });

  it("should render pointers without description", () => {
    render(
      <DynamicBanner
        {...defaultProps}
        pointers={[
          {
            id: "1",
            text: "Pointer 1",
          },
        ]}
      />,
    );
    expect(screen.getByText("Pointer 1")).toBeInTheDocument();
  });

  it("should use index as key when pointer id is not provided", () => {
    const { container } = render(
      <DynamicBanner
        {...defaultProps}
        pointers={[
          {
            id: "",
            text: "Pointer 1",
          },
        ]}
      />,
    );
    expect(container.querySelector(".flex.gap-6")).toBeInTheDocument();
  });

  describe("CTA (Call-to-Action)", () => {
    it("should render CTA button with text", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should render CTA with left icon", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
            leftIcon: "left-icon",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should render CTA with right icon", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
            rightIcon: "right-icon",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should render CTA with both left and right icons", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
            leftIcon: "left-icon",
            rightIcon: "right-icon",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should call onCtaClick when CTA button is clicked", () => {
      const onCtaClick = jest.fn();
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
          }}
          onCtaClick={onCtaClick}
        />,
      );
      const button = screen.getByText("Click Me");
      fireEvent.click(button);
      expect(onCtaClick).toHaveBeenCalled();
    });

    it("should stop propagation when CTA is clicked", () => {
      const onBannerClick = jest.fn();
      const onCtaClick = jest.fn();
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
          }}
          onBannerClick={onBannerClick}
          onCtaClick={onCtaClick}
        />,
      );
      const button = screen.getByText("Click Me");
      fireEvent.click(button);
      expect(onCtaClick).toHaveBeenCalled();
      expect(onBannerClick).not.toHaveBeenCalled();
    });

    it("should not render CTA when cta prop is not provided", () => {
      const { container } = render(<DynamicBanner {...defaultProps} />);
      const button = container.querySelector("button");
      expect(button).not.toBeInTheDocument();
    });

    it("should render CTA with custom variant", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
            variant: "primary",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should apply correct theme variant in light mode", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          configuration={{ theme: "light" }}
          cta={{
            text: "Click Me",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should apply correct theme variant in dark mode", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          configuration={{ theme: "dark" }}
          cta={{
            text: "Click Me",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should render CTA with custom size", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
            size: "large",
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("should render CTA after pointers section", () => {
      const { container } = render(
        <DynamicBanner
          {...defaultProps}
          pointers={[{ id: "1", text: "Pointer 1" }]}
          cta={{
            text: "Click Me",
          }}
        />,
      );
      const contentDiv = container.querySelector(".flex.flex-col.gap-12");
      expect(contentDiv).toBeInTheDocument();
    });

    it("should not call onCtaClick when onCtaClick is not provided", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          cta={{
            text: "Click Me",
          }}
        />,
      );
      const button = screen.getByText("Click Me");
      expect(() => fireEvent.click(button)).not.toThrow();
    });
  });

  describe("ImageLoader support", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
      onError,
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        onError={onError}
        data-testid="custom-image-loader"
      />
    );

    it("uses fallbackUrl when url is empty and ImageLoader is provided", () => {
      const mediaWithFallback = {
        url: "",
        type: "image" as const,
        alt: "Test Banner",
        fallbackUrl: "https://example.com/fallback.jpg",
      };

      render(
        <DynamicBanner
          {...defaultProps}
          media={mediaWithFallback}
          ImageLoader={MockImageLoader}
        />,
      );

      const img = screen.getByTestId("custom-image-loader");
      expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
    });

    it("uses empty string when both url and fallbackUrl are empty with ImageLoader", () => {
      const mediaWithoutUrls = {
        url: "",
        type: "image" as const,
        alt: "Test Banner",
        fallbackUrl: "",
      };

      render(
        <DynamicBanner
          {...defaultProps}
          media={mediaWithoutUrls}
          ImageLoader={MockImageLoader}
        />,
      );

      const img = screen.getByTestId("custom-image-loader");
      expect(img).toHaveAttribute("src", "");
    });

    it("uses fallbackUrl in ImageLoader onError handler", () => {
      const mediaWithFallback = {
        url: "https://example.com/image.jpg",
        type: "image" as const,
        alt: "Test Banner",
        fallbackUrl: "https://example.com/fallback.jpg",
      };

      render(
        <DynamicBanner
          {...defaultProps}
          media={mediaWithFallback}
          ImageLoader={MockImageLoader}
        />,
      );

      const img = screen.getByTestId("custom-image-loader");

      // Simulate error event
      fireEvent.error(img, {
        currentTarget: img,
      });

      // After error, src should be updated to fallbackUrl
      expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
    });

    it("handles ImageLoader onError when fallbackUrl is not provided", () => {
      const mediaWithoutFallback = {
        url: "https://example.com/image.jpg",
        type: "image" as const,
        alt: "Test Banner",
      };

      render(
        <DynamicBanner
          {...defaultProps}
          media={mediaWithoutFallback}
          ImageLoader={MockImageLoader}
        />,
      );

      const img = screen.getByTestId("custom-image-loader");

      // Should not throw when fallbackUrl is undefined
      expect(() => {
        fireEvent.error(img, {
          currentTarget: img,
        });
      }).not.toThrow();
    });
  });

  describe("Image error handling", () => {
    it("uses fallbackUrl when url is empty and ImageLoader is not provided", () => {
      const mediaWithFallback = {
        url: "",
        type: "image" as const,
        alt: "Test Banner",
        fallbackUrl: "https://example.com/fallback.jpg",
      };

      render(<DynamicBanner {...defaultProps} media={mediaWithFallback} />);

      const img = screen.getByAltText("Test Banner");
      expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
    });

    it("uses empty string when both url and fallbackUrl are empty without ImageLoader", () => {
      const mediaWithoutUrls = {
        url: "",
        type: "image" as const,
        alt: "Test Banner",
        fallbackUrl: "",
      };

      render(<DynamicBanner {...defaultProps} media={mediaWithoutUrls} />);

      const img = screen.getByAltText("Test Banner");
      expect(img).toHaveAttribute("src", "");
    });

    it("uses fallbackUrl in img onError handler when ImageLoader is not provided", () => {
      const mediaWithFallback = {
        url: "https://example.com/image.jpg",
        type: "image" as const,
        alt: "Test Banner",
        fallbackUrl: "https://example.com/fallback.jpg",
      };

      render(<DynamicBanner {...defaultProps} media={mediaWithFallback} />);

      const img = screen.getByAltText("Test Banner") as HTMLImageElement;

      // Simulate error event
      fireEvent.error(img, {
        currentTarget: img,
      });

      // After error, src should be updated to fallbackUrl
      expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
    });

    it("handles img onError when fallbackUrl is not provided", () => {
      const mediaWithoutFallback = {
        url: "https://example.com/image.jpg",
        type: "image" as const,
        alt: "Test Banner",
      };

      const { container } = render(
        <DynamicBanner {...defaultProps} media={mediaWithoutFallback} />,
      );

      const img = container.querySelector("img") as HTMLImageElement;

      expect(img).toBeInTheDocument();

      // Should not throw when fallbackUrl is empty
      expect(() => {
        fireEvent.error(img, {
          currentTarget: img,
        });
      }).not.toThrow();
    });
  });

  describe("Widget URL support", () => {
    it("should render iframe when widgetUrl is provided", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          widgetUrl="https://example.com/widget"
        />,
      );

      const widget = screen.getByTestId("dynamic-banner-widget");
      expect(widget).toBeInTheDocument();

      const iframe = screen.getByTestId("dynamic-banner-widget-iframe");
      expect(iframe).toBeInTheDocument();
      expect(iframe).toHaveAttribute("src", "https://example.com/widget");
    });

    it("should render widgetSlot when provided", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          widgetSlot={<div data-testid="custom-widget">Custom Widget</div>}
        />,
      );

      const widget = screen.getByTestId("dynamic-banner-widget");
      expect(widget).toBeInTheDocument();

      const customWidget = screen.getByTestId("custom-widget");
      expect(customWidget).toBeInTheDocument();
      expect(customWidget).toHaveTextContent("Custom Widget");
    });

    it("should prioritize widgetUrl over widgetSlot when both are provided", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          widgetUrl="https://example.com/widget"
          widgetSlot={<div data-testid="custom-widget">Custom Widget</div>}
        />,
      );

      const iframe = screen.getByTestId("dynamic-banner-widget-iframe");
      expect(iframe).toBeInTheDocument();

      const customWidget = screen.queryByTestId("custom-widget");
      expect(customWidget).not.toBeInTheDocument();
    });

    it("should not render widget when neither widgetUrl nor widgetSlot is provided", () => {
      render(<DynamicBanner {...defaultProps} />);

      const widget = screen.queryByTestId("dynamic-banner-widget");
      expect(widget).not.toBeInTheDocument();
    });

    it("should render widget with correct styling", () => {
      render(
        <DynamicBanner
          {...defaultProps}
          widgetUrl="https://example.com/widget"
        />,
      );

      const widget = screen.getByTestId("dynamic-banner-widget");
      expect(widget).toBeInTheDocument();
      expect(widget).toHaveClass("w-90", "h-115");

      // Check that inner wrapper has correct styling
      const innerWrapper = widget.querySelector(".bg-white-500");
      expect(innerWrapper).toBeInTheDocument();
      expect(innerWrapper).toHaveClass(
        "overflow-hidden",
        "rounded-2xl",
        "w-full",
        "h-full",
      );
    });
  });
});
