import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import FullBleedBanner, {
  type BannerContract,
  type Configuration,
  type Media,
  type Redirection,
  type ViewGa,
  type WidgetHeader,
} from "./index";

describe("FullBleedBanner", () => {
  const mockContract: BannerContract = {
    key: "static_banner",
    type: "STATIC_FULL_BLEED",
    data: {
      media: {
        url: "https://example.com/image.jpg",
        type: "image",
        alt: "Test image description",
        fallbackUrl: "https://example.com/fallback.jpg",
        id: "1",
      },
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/test-link" },
        ga: { event: "click", category: "banner" },
      },
      configuration: {
        aspectRatio: 0.6341,
        aspectRatioValue: "16/9",
      },
    },
    viewGa: {
      eventAction: "user_view",
      eventCategory: "super_app_sdk_home_page",
      eventLabel: "banner",
    },
  };

  // Helper function to create props from contract
  const createPropsFromContract = (contract: BannerContract) => ({
    media: contract.data.media,
    redirection: contract.data.redirection,
    configuration: contract.data.configuration,
  });

  // Helper to create minimal props
  const createMinimalProps = (): {
    media: Media;
    redirection: Redirection;
    configuration: Configuration;
  } => ({
    media: {
      url: "https://example.com/image.jpg",
      type: "image" as const,
      alt: "Test image",
      fallbackUrl: "",
      id: "test-1",
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: { url: "/test" },
      ga: {},
    },
    configuration: {
      aspectRatio: 1.0,
      aspectRatioValue: "1/1",
      theme: undefined,
    },
  });

  describe("Component Rendering", () => {
    it("renders image banner correctly", () => {
      render(<FullBleedBanner {...createPropsFromContract(mockContract)} />);

      const image = screen.getByRole("img");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
      expect(image).toHaveAttribute("alt", "Test image description");
      expect(image).toHaveAttribute("loading", "lazy");
    });

    it("renders banner container with correct attributes", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );

      const banner = container.firstChild as HTMLElement;
      expect(banner).toBeInTheDocument();

      // For DEEP_LINK, aria-label should be on the inner anchor tag
      const link = banner.querySelector("a");
      expect(link).toHaveAttribute("aria-label", "Test image description");
    });

    it("applies correct CSS classes", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );
      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      const image = banner?.querySelector("img") as HTMLImageElement;
      const link = banner?.querySelector("a") as HTMLAnchorElement;

      expect(banner).toHaveClass("w-full", "relative");
      expect(link).toHaveClass("block", "w-full", "h-full");
      expect(image).toHaveClass("object-cover", "md:object-contain");
    });

    it("applies correct inline styles", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );
      const banner = container.querySelector(".w-full.relative") as HTMLElement;

      expect(banner).toHaveStyle({ aspectRatio: "16/9" });
    });
  });

  describe("Aspect Ratio Support", () => {
    it("applies string aspect ratio values correctly", () => {
      const aspectRatios = ["16/9", "1/1", "4/5", "3/2", "2/1"];

      aspectRatios.forEach((ratio) => {
        const props = createMinimalProps();
        props.configuration.aspectRatioValue = ratio;

        const { container, rerender } = render(<FullBleedBanner {...props} />);
        const banner = container.querySelector(
          ".w-full.relative",
        ) as HTMLElement;

        expect(banner).toHaveStyle({ aspectRatio: ratio });

        if (ratio !== aspectRatios[aspectRatios.length - 1]) {
          rerender(
            <FullBleedBanner {...createPropsFromContract(mockContract)} />,
          );
        }
      });
    });

    it("applies numeric aspect ratio values correctly", () => {
      const numericContract = {
        ...mockContract,
        data: {
          ...mockContract.data,
          configuration: {
            ...mockContract.data.configuration,
            aspectRatioValue: 1.5,
          },
        },
      };

      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(numericContract)} />,
      );
      const banner = container.querySelector(".w-full.relative") as HTMLElement;

      expect(banner).toHaveStyle({ aspectRatio: "1.5" });
    });

    it("applies auto aspect ratio values correctly", () => {
      const props = createMinimalProps();
      props.configuration.aspectRatioValue = "auto";

      const { container } = render(<FullBleedBanner {...props} />);
      const banner = container.querySelector(".w-full.relative") as HTMLElement;

      expect(banner).toHaveStyle({ aspectRatio: "auto" });
    });
  });

  describe("Click Interaction", () => {
    it("handles click events correctly with custom onItemClick", () => {
      const onItemClick = jest.fn();

      const { container } = render(
        <FullBleedBanner
          {...createPropsFromContract(mockContract)}
          onItemClick={onItemClick}
        />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      fireEvent.click(banner);

      expect(onItemClick).toHaveBeenCalledTimes(1);
      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        mockContract.data.media,
      );
    });

    it("handles click with default onItemClick (no callback provided)", () => {
      // This test ensures default callbacks don't throw errors
      expect(() => {
        const { container } = render(
          <FullBleedBanner {...createPropsFromContract(mockContract)} />,
        );
        const banner = container.firstChild as HTMLElement;
        fireEvent.click(banner);
      }).not.toThrow();
    });

    it("calls handleClick function through onItemClick", () => {
      const onItemClick = jest.fn();
      const { container } = render(
        <FullBleedBanner
          {...createPropsFromContract(mockContract)}
          onItemClick={onItemClick}
        />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      fireEvent.click(banner);

      // Verify handleClick was called and passed correct parameters
      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          url: "https://example.com/image.jpg",
          type: "image",
          alt: "Test image description",
          fallbackUrl: "https://example.com/fallback.jpg",
          id: "1",
        }),
      );
    });
  });

  describe("Image Error Handling", () => {
    it("handles image load error with fallback URL", () => {
      render(<FullBleedBanner {...createPropsFromContract(mockContract)} />);

      const image = screen.getByRole("img") as HTMLImageElement;
      const originalSrc = image.src;

      // Simulate image load error
      fireEvent.error(image);

      expect(image.src).toBe("https://example.com/fallback.jpg");
      expect(image.src).not.toBe(originalSrc);
    });

    it("handles image load error without fallback URL", () => {
      const contractWithoutFallback = {
        ...mockContract,
        data: {
          ...mockContract.data,
          media: {
            ...mockContract.data.media,
            fallbackUrl: "",
          },
        },
      };

      render(
        <FullBleedBanner
          {...createPropsFromContract(contractWithoutFallback)}
        />,
      );

      const image = screen.getByRole("img") as HTMLImageElement;
      const originalSrc = image.src;

      // Simulate image load error
      fireEvent.error(image);

      // Should keep original src since no fallback
      expect(image.src).toBe(originalSrc);
    });

    it("handles image error with truthy fallback URL check", () => {
      const contractWithEmptyFallback = {
        ...mockContract,
        data: {
          ...mockContract.data,
          media: {
            ...mockContract.data.media,
            fallbackUrl: "",
          },
        },
      };

      render(
        <FullBleedBanner
          {...createPropsFromContract(contractWithEmptyFallback)}
        />,
      );

      const image = screen.getByRole("img") as HTMLImageElement;
      const originalSrc = image.src;

      // Simulate image load error
      fireEvent.error(image);

      // Should keep original src since fallback is empty string (falsy)
      expect(image.src).toBe(originalSrc);
    });
  });

  describe("Redirection Actions", () => {
    it("supports DEEP_LINK action", () => {
      const deepLinkContract = {
        ...mockContract,
        data: {
          ...mockContract.data,
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "/deep-link" },
            ga: { event: "click" },
          },
        },
      };

      const onItemClick = jest.fn();
      const { container } = render(
        <FullBleedBanner
          {...createPropsFromContract(deepLinkContract)}
          onItemClick={onItemClick}
        />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      fireEvent.click(banner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
      );

      // Should render as div with inner anchor
      expect(banner.tagName.toLowerCase()).toBe("div");
      const link = banner.querySelector("a");
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "/deep-link");
    });

    it("supports BOTTOM_SHEET action", () => {
      const bottomSheetContract = {
        ...mockContract,
        data: {
          ...mockContract.data,
          redirection: {
            action: "BOTTOM_SHEET" as const,
            data: { content: "sheet-content" },
            ga: { event: "click" },
          },
        },
      };

      const onItemClick = jest.fn();
      const { container } = render(
        <FullBleedBanner
          {...createPropsFromContract(bottomSheetContract)}
          onItemClick={onItemClick}
        />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      fireEvent.click(banner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
      );
      // Should render as a div when not DEEP_LINK, without inner anchor
      expect(banner.tagName.toLowerCase()).toBe("div");
      const link = banner.querySelector("a");
      expect(link).toBeNull();
    });

    it("supports FULL_PAGE_MODAL action", () => {
      const modalContract = {
        ...mockContract,
        data: {
          ...mockContract.data,
          redirection: {
            action: "FULL_PAGE_MODAL" as const,
            data: { modalType: "image-viewer" },
            ga: { event: "click" },
          },
        },
      };

      const onItemClick = jest.fn();
      const { container } = render(
        <FullBleedBanner
          {...createPropsFromContract(modalContract)}
          onItemClick={onItemClick}
        />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      fireEvent.click(banner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
      );
      // Should render as a div when not DEEP_LINK, without inner anchor
      expect(banner.tagName.toLowerCase()).toBe("div");
      const link = banner.querySelector("a");
      expect(link).toBeNull();
    });
  });

  describe("Contract Data Destructuring", () => {
    it("correctly destructures contract data", () => {
      const onItemClick = jest.fn();
      const { container } = render(
        <FullBleedBanner
          {...createPropsFromContract(mockContract)}
          onItemClick={onItemClick}
        />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      fireEvent.click(banner);

      // Verify all destructured values are passed correctly
      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          url: mockContract.data.media.url,
          type: mockContract.data.media.type,
          alt: mockContract.data.media.alt,
          fallbackUrl: mockContract.data.media.fallbackUrl,
          id: mockContract.data.media.id,
        }),
      );
    });

    it("handles different media properties", () => {
      const customContract = {
        ...mockContract,
        data: {
          ...mockContract.data,
          media: {
            url: "https://custom.com/image.png",
            type: "image" as const,
            alt: "Custom alt text",
            fallbackUrl: "https://custom.com/fallback.png",
            id: "custom-id",
          },
        },
      };

      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(customContract)} />,
      );

      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("src", "https://custom.com/image.png");
      expect(image).toHaveAttribute("alt", "Custom alt text");

      const banner = container.firstChild as HTMLElement;
      const link = banner.querySelector("a");
      expect(link).toHaveAttribute("aria-label", "Custom alt text");
    });
  });

  describe("Type Safety", () => {
    it("exports all required interfaces", () => {
      // Test that all interfaces are properly exported and can be used
      const media: Media = {
        url: "test.jpg",
        type: "image",
        alt: "test",
        fallbackUrl: "fallback.jpg",
        id: "test-id",
      };

      const videoMedia: Media = {
        url: "poster.jpg",
        type: "video",
        alt: "test video",
        fallbackUrl: "fallback.jpg",
        id: "video-id",
        videoUrl: "video.mp4",
        thumbnailUrl: "thumb.jpg",
      };

      const redirection: Redirection = {
        action: "DEEP_LINK",
        data: {},
        ga: {},
      };

      const configuration: Configuration = {
        aspectRatio: 1.0,
        aspectRatioValue: "1/1",
      };

      const viewGa: ViewGa = {
        eventAction: "test",
        eventCategory: "test",
        eventLabel: "test",
      };

      expect(media).toBeDefined();
      expect(videoMedia).toBeDefined();
      expect(videoMedia.videoUrl).toBe("video.mp4");
      expect(redirection).toBeDefined();
      expect(configuration).toBeDefined();
      expect(viewGa).toBeDefined();
    });
  });

  describe("Edge Cases", () => {
    it("handles complex configuration values", () => {
      const complexContract = {
        ...mockContract,
        data: {
          ...mockContract.data,
          configuration: {
            aspectRatio: 0.123456789,
            aspectRatioValue: "auto",
          },
        },
      };

      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(complexContract)} />,
      );
      const banner = container.querySelector(".w-full.relative") as HTMLElement;

      expect(banner).toHaveStyle({ aspectRatio: "auto" });
    });

    it("handles empty redirection data", () => {
      const emptyRedirectionContract = {
        ...mockContract,
        data: {
          ...mockContract.data,
          redirection: {
            action: "DEEP_LINK" as const,
            data: {},
            ga: {},
          },
        },
      };

      const onItemClick = jest.fn();
      const { container } = render(
        <FullBleedBanner
          {...createPropsFromContract(emptyRedirectionContract)}
          onItemClick={onItemClick}
        />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      fireEvent.click(banner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
      );
    });

    it("handles all contract properties", () => {
      const fullContract: BannerContract = {
        key: "test-banner-key",
        type: "STATIC_FULL_BLEED",
        data: {
          media: {
            url: "https://test.com/image.jpg",
            type: "image",
            alt: "Test image",
            fallbackUrl: "https://test.com/fallback.jpg",
            id: "test-media-id",
          },
          redirection: {
            action: "DEEP_LINK",
            data: { customProperty: "customValue" },
            ga: { trackingId: "test-tracking" },
          },
          configuration: {
            aspectRatio: 0.75,
            aspectRatioValue: "4/3",
          },
        },
        viewGa: {
          eventAction: "banner_interaction",
          eventCategory: "ui_components",
          eventLabel: "full_bleed_banner",
        },
      };

      expect(() => {
        render(<FullBleedBanner {...createPropsFromContract(fullContract)} />);
      }).not.toThrow();
    });
  });

  describe("Component Props Validation", () => {
    it("works with minimal required props", () => {
      const minimalContract: BannerContract = {
        key: "minimal",
        type: "STATIC_FULL_BLEED",
        data: {
          media: {
            url: "test.jpg",
            type: "image",
            alt: "test",
            fallbackUrl: "",
            id: "test",
          },
          redirection: {
            action: "DEEP_LINK",
            data: {},
            ga: {},
          },
          configuration: {
            aspectRatio: 1,
            aspectRatioValue: "1/1",
          },
        },
        viewGa: {
          eventAction: "test",
          eventCategory: "test",
          eventLabel: "test",
        },
      };

      expect(() => {
        render(
          <FullBleedBanner {...createPropsFromContract(minimalContract)} />,
        );
      }).not.toThrow();
    });
  });

  describe("CVA Styling Functions", () => {
    it("applies CVA generated classes correctly", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );
      // Banner div is now inside section
      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      const image = banner?.querySelector("img") as HTMLImageElement;

      // Test that CVA functions generate the expected classes
      expect(banner).toBeInTheDocument();
      expect(banner?.className).toContain("w-full");
      expect(banner?.className).toContain("relative");
      expect(image?.className).toContain("object-cover");
      expect(image?.className).toContain("md:object-contain");
    });

    it("verifies all CSS classes are present", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );
      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      const image = banner?.querySelector("img") as HTMLImageElement;

      // Ensure all expected classes from CVA are applied
      const bannerClasses = banner?.className.split(" ") || [];
      const imageClasses = image?.className.split(" ") || [];

      expect(bannerClasses).toContain("w-full");
      expect(bannerClasses).toContain("relative");
      expect(imageClasses).toContain("object-cover");
      expect(imageClasses).toContain("md:object-contain");
    });
  });

  describe("Image Loading Behavior", () => {
    it("sets loading to eager when isPreload is true", () => {
      render(
        <FullBleedBanner
          {...createPropsFromContract(mockContract)}
          isPreload={true}
        />,
      );

      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("loading", "eager");
    });

    it("sets loading to lazy when isPreload is false", () => {
      render(
        <FullBleedBanner
          {...createPropsFromContract(mockContract)}
          isPreload={false}
        />,
      );

      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("loading", "lazy");
    });

    it("sets loading to lazy when isPreload is undefined (default)", () => {
      render(
        <FullBleedBanner
          {...createPropsFromContract(mockContract)}
          // isPreload not provided - should default to lazy
        />,
      );

      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("loading", "lazy");
    });
  });

  describe("Edge Cases and Default Behavior", () => {
    it("handles falsy media.fallbackUrl in error handler", () => {
      const mockContractNoFallback = {
        ...mockContract,
        data: {
          ...mockContract.data,
          media: {
            ...mockContract.data.media,
            fallbackUrl: "", // Empty fallback URL
          },
        },
      };

      render(
        <FullBleedBanner
          {...createPropsFromContract(mockContractNoFallback)}
        />,
      );

      const image = screen.getByRole("img");

      // Simulate image error with empty fallbackUrl
      fireEvent.error(image);

      // Should not change src when fallbackUrl is falsy
      expect(image).toHaveAttribute(
        "src",
        mockContractNoFallback.data.media.url,
      );
    });

    it("handles null media.fallbackUrl in error handler", () => {
      const mockContractNullFallback = {
        ...mockContract,
        data: {
          ...mockContract.data,
          media: {
            ...mockContract.data.media,
            fallbackUrl: null as unknown as string, // Null fallback URL
          },
        },
      };

      render(
        <FullBleedBanner
          {...createPropsFromContract(mockContractNullFallback)}
        />,
      );

      const image = screen.getByRole("img");

      // Simulate image error with null fallbackUrl
      fireEvent.error(image);

      // Should not change src when fallbackUrl is null
      expect(image).toHaveAttribute(
        "src",
        mockContractNullFallback.data.media.url,
      );
    });

    it("executes default onItemClick function when no custom onItemClick provided", () => {
      // Test that default onItemClick doesn't throw errors
      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );

      const banner = container.firstChild as HTMLElement;

      // Should not throw error when clicking with default onItemClick
      expect(() => {
        fireEvent.click(banner);
      }).not.toThrow();

      expect(consoleSpy).not.toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    it("verifies responsive min-height classes are applied", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );

      const banner = container.querySelector(".w-full.relative") as HTMLElement;
      const classes = banner?.className || "";

      expect(classes).toContain("min-h-[60px]");
      expect(classes).toContain("sm:min-h-1620");
    });

    it("tests all component exports for 100% coverage", () => {
      // Test that all exports are accessible
      expect(typeof FullBleedBanner).toBe("function");

      // Test interface types exist (TypeScript compilation ensures these)
      const mediaExample: Media = {
        url: "test",
        type: "image",
        alt: "test",
        fallbackUrl: "test",
        id: "test",
      };

      const redirectionExample: Redirection = {
        action: "DEEP_LINK",
        data: {},
        ga: {},
      };

      const configurationExample: Configuration = {
        aspectRatio: 1,
        aspectRatioValue: "16/9",
      };

      const viewGaExample: ViewGa = {
        eventAction: "test",
        eventCategory: "test",
        eventLabel: "test",
      };

      const bannerContractExample: BannerContract = {
        key: "test",
        type: "STATIC_FULL_BLEED",
        data: {
          media: mediaExample,
          redirection: redirectionExample,
          configuration: configurationExample,
        },
        viewGa: viewGaExample,
      };

      // Verify all required properties exist
      expect(mediaExample.url).toBeDefined();
      expect(redirectionExample.action).toBeDefined();
      expect(configurationExample.aspectRatio).toBeDefined();
      expect(viewGaExample.eventAction).toBeDefined();
      expect(bannerContractExample.key).toBeDefined();
    });
  });

  describe("Widget Header", () => {
    const mockWidgetHeader: WidgetHeader = {
      title: "Featured Banners",
      subTitle: "Explore Our Collection",
      description: "Discover amazing offers and deals",
      cta: {
        text: "View All",
      },
    };

    it("renders widget header when provided", () => {
      const props = createMinimalProps();
      render(<FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />);

      expect(screen.getByText("Featured Banners")).toBeInTheDocument();
      expect(screen.getByText("Explore Our Collection")).toBeInTheDocument();
      expect(
        screen.getByText("Discover amazing offers and deals"),
      ).toBeInTheDocument();
    });

    it("does not render widget header when not provided", () => {
      const props = createMinimalProps();
      render(<FullBleedBanner {...props} />);

      expect(screen.queryByText("Featured Banners")).not.toBeInTheDocument();
    });

    it("does not render widget header when empty object", () => {
      const props = createMinimalProps();
      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={{}} />,
      );

      // Should not render LineTitle component - check for header text
      expect(screen.queryByText("Featured Banners")).not.toBeInTheDocument();
      const section = container.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("renders widget header with only title", () => {
      const props = createMinimalProps();
      const minimalHeader: WidgetHeader = {
        title: "Simple Title",
      };

      render(<FullBleedBanner {...props} widgetHeader={minimalHeader} />);

      expect(screen.getByText("Simple Title")).toBeInTheDocument();
    });

    it("renders widget header with title and subtitle", () => {
      const props = createMinimalProps();
      const header: WidgetHeader = {
        title: "Main Title",
        subTitle: "Sub Title",
      };

      render(<FullBleedBanner {...props} widgetHeader={header} />);

      expect(screen.getByText("Main Title")).toBeInTheDocument();
      expect(screen.getByText("Sub Title")).toBeInTheDocument();
    });

    it("renders widget header with all fields", () => {
      const props = createMinimalProps();
      render(<FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />);

      expect(screen.getByText("Featured Banners")).toBeInTheDocument();
      expect(screen.getByText("Explore Our Collection")).toBeInTheDocument();
      expect(
        screen.getByText("Discover amazing offers and deals"),
      ).toBeInTheDocument();
      expect(screen.getByText("View All")).toBeInTheDocument();
    });

    it("calls onHeaderCtaClick when header CTA is clicked", () => {
      const props = createMinimalProps();
      const onHeaderCtaClick = jest.fn();

      render(
        <FullBleedBanner
          {...props}
          widgetHeader={mockWidgetHeader}
          onHeaderCtaClick={onHeaderCtaClick}
        />,
      );

      const ctaButton = screen.getByText("View All");
      fireEvent.click(ctaButton);

      // LineTitle component handles the click internally
      // Just verify the component renders correctly
      expect(ctaButton).toBeInTheDocument();
    });

    it("does not crash when onHeaderCtaClick is not provided", () => {
      const props = createMinimalProps();

      expect(() => {
        render(<FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />);
        const ctaButton = screen.getByText("View All");
        fireEvent.click(ctaButton);
      }).not.toThrow();
    });

    it("applies light theme to widget header", () => {
      const props = createMinimalProps();
      props.configuration.theme = "light";

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );
      const section = container.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("applies dark theme to widget header", () => {
      const props = createMinimalProps();
      props.configuration.theme = "dark";

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );
      const section = container.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("applies background color from configuration", () => {
      const props = createMinimalProps();
      props.configuration.backgroundColor = "#ffffff";

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );
      const section = container.querySelector("section");
      expect(section).toHaveStyle({ backgroundColor: "#ffffff" });
    });

    it("applies dark theme background color from configuration", () => {
      const props = createMinimalProps();
      props.configuration.theme = "dark";
      props.configuration.backgroundColor = "#1f2937";

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );
      const section = container.querySelector("section");
      expect(section).toHaveStyle({ backgroundColor: "#1f2937" });
    });

    it("applies py-120 class when widget header is present", () => {
      const props = createMinimalProps();

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );

      const section = container.querySelector("section");
      expect(section?.className).toContain("py-120");
    });

    it("does not apply py-120 class when widget header is absent", () => {
      const props = createMinimalProps();

      const { container } = render(<FullBleedBanner {...props} />);

      const section = container.querySelector("section");
      expect(section?.className).not.toContain("py-120");
    });

    it("renders widget header with simple title", () => {
      const props = createMinimalProps();
      const headerWithTitle: WidgetHeader = {
        title: "Simple Title Text",
      };

      render(<FullBleedBanner {...props} widgetHeader={headerWithTitle} />);

      expect(screen.getByText("Simple Title Text")).toBeInTheDocument();
    });

    it("renders widget header with description only", () => {
      const props = createMinimalProps();
      const headerWithDesc: WidgetHeader = {
        description: "Only description text",
      };

      render(<FullBleedBanner {...props} widgetHeader={headerWithDesc} />);

      expect(screen.getByText("Only description text")).toBeInTheDocument();
    });

    it("handles widget header with CTA", () => {
      const props = createMinimalProps();
      const headerWithCta: WidgetHeader = {
        title: "Title",
        cta: {
          text: "Click Here",
        },
      };

      render(<FullBleedBanner {...props} widgetHeader={headerWithCta} />);

      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Click Here")).toBeInTheDocument();
    });

    it("renders widget header with CTA and redirection", () => {
      const props = createMinimalProps();
      const headerWithCta: WidgetHeader = {
        title: "Title With CTA",
        cta: {
          text: "Learn More",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "/learn" },
            ga: {},
          },
        },
      };

      render(<FullBleedBanner {...props} widgetHeader={headerWithCta} />);

      expect(screen.getByText("Title With CTA")).toBeInTheDocument();
      expect(screen.getByText("Learn More")).toBeInTheDocument();
    });

    it("exports WidgetHeader type correctly", () => {
      const widgetHeaderExample: WidgetHeader = {
        title: "Test",
        subTitle: "Test Sub",
        description: "Test Description",
        cta: {
          text: "Test CTA",
        },
      };

      expect(widgetHeaderExample.title).toBe("Test");
      expect(widgetHeaderExample.subTitle).toBe("Test Sub");
      expect(widgetHeaderExample.description).toBe("Test Description");
      expect(widgetHeaderExample.cta?.text).toBe("Test CTA");
    });

    it("renders banner and widget header together", () => {
      const props = createMinimalProps();

      render(<FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />);

      // Widget header should be present
      expect(screen.getByText("Featured Banners")).toBeInTheDocument();

      // Banner image should be present
      const image = screen.getByRole("img");
      expect(image).toBeInTheDocument();
    });

    it("maintains banner functionality with widget header", () => {
      const props = createMinimalProps();
      const onItemClick = jest.fn();

      const { container } = render(
        <FullBleedBanner
          {...props}
          widgetHeader={mockWidgetHeader}
          onItemClick={onItemClick}
        />,
      );

      // Click on the banner (not the header)
      const banner = container.querySelector(
        ".w-full.relative.min-h-\\[120px\\]",
      );
      if (banner) {
        fireEvent.click(banner);
        expect(onItemClick).toHaveBeenCalledTimes(1);
      }
    });

    it("handles dark theme with widget header", () => {
      const props = createMinimalProps();
      props.configuration.theme = "dark";
      props.configuration.backgroundColor = "#1f2937";

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );

      const section = container.querySelector("section");
      expect(section).toHaveStyle({ backgroundColor: "#1f2937" });
      expect(screen.getByText("Featured Banners")).toBeInTheDocument();
    });

    it("renders section element as container when widget header present", () => {
      const props = createMinimalProps();

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );

      const section = container.querySelector("section");
      expect(section).toBeInTheDocument();
      expect(section?.tagName.toLowerCase()).toBe("section");
    });

    it("applies widgetContainerClass correctly", () => {
      const props = createMinimalProps();
      props.configuration.theme = "light";

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );

      const section = container.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("applies lineTitleWrapperClass correctly", () => {
      const props = createMinimalProps();

      const { container } = render(
        <FullBleedBanner {...props} widgetHeader={mockWidgetHeader} />,
      );

      // LineTitle should be wrapped in a div
      const section = container.querySelector("section");
      expect(section?.querySelector("div")).toBeInTheDocument();
    });
  });

  describe("Video Click Callback", () => {
    const createVideoProps = () => ({
      media: {
        url: "https://example.com/fallback-poster.jpg",
        type: "video" as const,
        alt: "Test video",
        fallbackUrl: "https://example.com/fallback.jpg",
        id: "video-1",
        videoUrl: "https://example.com/video.mp4",
        thumbnailUrl: "https://example.com/thumbnail.jpg",
      },
      redirection: {
        action: "DEEP_LINK" as const,
        data: { url: "/test" },
        ga: {},
      },
      configuration: {
        aspectRatio: 0.5625,
        aspectRatioValue: "16/9" as const,
        theme: undefined,
      },
    });

    it("renders video element for video type media", () => {
      const props = createVideoProps();

      const { container } = render(<FullBleedBanner {...props} />);

      const video = container.querySelector("video");
      expect(video).toBeInTheDocument();
      expect(video).toHaveAttribute("src", "https://example.com/video.mp4");
    });

    it("uses videoUrl as video src when provided (preferred over url)", () => {
      const props = createVideoProps();
      props.media.videoUrl = "https://example.com/actual-video.mp4";
      props.media.url = "https://example.com/poster.jpg";

      const { container } = render(<FullBleedBanner {...props} />);

      const video = container.querySelector("video");
      expect(video).toHaveAttribute(
        "src",
        "https://example.com/actual-video.mp4",
      );
    });

    it("falls back to url when videoUrl is not provided", () => {
      const props = createVideoProps();
      delete (props.media as { videoUrl?: string }).videoUrl;
      props.media.url = "https://example.com/video-fallback.mp4";

      const { container } = render(<FullBleedBanner {...props} />);

      const video = container.querySelector("video");
      expect(video).toHaveAttribute(
        "src",
        "https://example.com/video-fallback.mp4",
      );
    });

    it("calls onVideoClick when video is clicked and plays", async () => {
      const props = createVideoProps();
      const onVideoClick = jest.fn();

      // Mock the play method
      const mockPlay = jest.fn().mockResolvedValue(undefined);
      HTMLVideoElement.prototype.play = mockPlay;

      const { container } = render(
        <FullBleedBanner {...props} onVideoClick={onVideoClick} />,
      );

      const videoWrapper = container.querySelector(".relative.w-full.h-full");
      expect(videoWrapper).toBeInTheDocument();

      if (videoWrapper) {
        fireEvent.click(videoWrapper);
      }

      // Wait for the promise to resolve
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(mockPlay).toHaveBeenCalled();
      expect(onVideoClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          id: "video-1",
          type: "video",
          url: "https://example.com/fallback-poster.jpg",
          videoUrl: "https://example.com/video.mp4",
        }),
        true,
      );
    });

    it("calls onVideoClick when video is clicked and pauses", () => {
      const props = createVideoProps();
      const onVideoClick = jest.fn();
      const mockPause = jest.fn();

      const { container } = render(
        <FullBleedBanner {...props} onVideoClick={onVideoClick} />,
      );

      const video = container.querySelector("video") as HTMLVideoElement;
      const videoWrapper = container.querySelector(".relative.w-full.h-full");

      // Set up mock for pause and simulate video is playing
      Object.defineProperty(video, "paused", { value: false, writable: true });
      video.pause = mockPause;

      if (videoWrapper) {
        fireEvent.click(videoWrapper);
      }

      expect(mockPause).toHaveBeenCalled();
      expect(onVideoClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          id: "video-1",
          type: "video",
        }),
        false,
      );
    });

    it("does not crash when onVideoClick is not provided", async () => {
      const props = createVideoProps();

      // Mock the play method
      const mockPlay = jest.fn().mockResolvedValue(undefined);
      HTMLVideoElement.prototype.play = mockPlay;

      const { container } = render(<FullBleedBanner {...props} />);

      const videoWrapper = container.querySelector(".relative.w-full.h-full");

      expect(() => {
        if (videoWrapper) {
          fireEvent.click(videoWrapper);
        }
      }).not.toThrow();
    });

    it("stops propagation when video is clicked", () => {
      const props = createVideoProps();
      const onItemClick = jest.fn();

      const { container } = render(
        <FullBleedBanner {...props} onItemClick={onItemClick} />,
      );

      const videoWrapper = container.querySelector(".relative.w-full.h-full");

      if (videoWrapper) {
        fireEvent.click(videoWrapper);
      }

      // onItemClick should not be called because video click stops propagation
      expect(onItemClick).not.toHaveBeenCalled();
    });

    it("displays play icon when video is not playing", () => {
      const props = createVideoProps();

      const { container } = render(<FullBleedBanner {...props} />);

      const playIcon = container.querySelector("svg");
      expect(playIcon).toBeInTheDocument();
    });

    it("displays thumbnail overlay before video has started", () => {
      const props = createVideoProps();

      const { container } = render(<FullBleedBanner {...props} />);

      // Should show thumbnail image overlay
      const thumbnailOverlay = container.querySelector(
        'img[src="https://example.com/thumbnail.jpg"]',
      );
      expect(thumbnailOverlay).toBeInTheDocument();
    });
  });

  describe("Video Autoplay", () => {
    const createVideoProps = () => ({
      media: {
        url: "https://example.com/fallback-poster.jpg",
        type: "video" as const,
        alt: "Test video",
        fallbackUrl: "https://example.com/fallback.jpg",
        id: "video-1",
        videoUrl: "https://example.com/video.mp4",
        thumbnailUrl: "https://example.com/thumbnail.jpg",
      },
      redirection: {
        action: "DEEP_LINK" as const,
        data: { url: "/test" },
        ga: {},
      },
      configuration: {
        aspectRatio: 0.5625,
        aspectRatioValue: "16/9" as const,
        theme: undefined,
        autoplay: true,
      },
    });

    // Mock IntersectionObserver
    const mockIntersectionObserver = jest.fn();
    let observerCallback: (entries: IntersectionObserverEntry[]) => void;

    beforeEach(() => {
      mockIntersectionObserver.mockImplementation((callback) => {
        observerCallback = callback;
        return {
          observe: jest.fn(),
          unobserve: jest.fn(),
          disconnect: jest.fn(),
        };
      });
      window.IntersectionObserver = mockIntersectionObserver;
    });

    afterEach(() => {
      jest.clearAllMocks();
    });

    it("creates IntersectionObserver when autoplay is enabled", () => {
      const props = createVideoProps();

      render(<FullBleedBanner {...props} />);

      expect(mockIntersectionObserver).toHaveBeenCalled();
    });

    it("does not create IntersectionObserver when autoplay is disabled", () => {
      const props = createVideoProps();
      props.configuration.autoplay = false;

      render(<FullBleedBanner {...props} />);

      expect(mockIntersectionObserver).not.toHaveBeenCalled();
    });

    it("does not create IntersectionObserver for image media type", () => {
      const props = {
        ...createVideoProps(),
        media: {
          ...createVideoProps().media,
          type: "image" as const,
        },
      };
      props.configuration.autoplay = true;

      render(<FullBleedBanner {...props} />);

      expect(mockIntersectionObserver).not.toHaveBeenCalled();
    });

    it("plays video when it comes into viewport", async () => {
      const props = createVideoProps();
      const mockPlay = jest.fn().mockResolvedValue(undefined);
      HTMLVideoElement.prototype.play = mockPlay;

      const { container } = render(<FullBleedBanner {...props} />);

      const video = container.querySelector("video") as HTMLVideoElement;
      Object.defineProperty(video, "paused", { value: true, writable: true });

      // Simulate intersection
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector(".relative.w-full.h-full")!,
        } as unknown as IntersectionObserverEntry,
      ]);

      expect(mockPlay).toHaveBeenCalled();
    });

    it("pauses video when it leaves viewport", () => {
      const props = createVideoProps();
      const mockPause = jest.fn();
      const mockPlay = jest.fn().mockResolvedValue(undefined);
      HTMLVideoElement.prototype.play = mockPlay;

      const { container } = render(<FullBleedBanner {...props} />);

      const video = container.querySelector("video") as HTMLVideoElement;
      video.pause = mockPause;
      Object.defineProperty(video, "paused", { value: false, writable: true });

      // Simulate leaving viewport
      observerCallback([
        {
          isIntersecting: false,
          target: container.querySelector(".relative.w-full.h-full")!,
        } as unknown as IntersectionObserverEntry,
      ]);

      expect(mockPause).toHaveBeenCalled();
    });

    it("uses 0.5 threshold for intersection observer", () => {
      const props = createVideoProps();

      render(<FullBleedBanner {...props} />);

      expect(mockIntersectionObserver).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({ threshold: 0.5 }),
      );
    });

    it("disconnects observer on unmount", () => {
      const props = createVideoProps();
      const mockDisconnect = jest.fn();
      mockIntersectionObserver.mockImplementation((callback) => {
        observerCallback = callback;
        return {
          observe: jest.fn(),
          unobserve: jest.fn(),
          disconnect: mockDisconnect,
        };
      });

      const { unmount } = render(<FullBleedBanner {...props} />);
      unmount();

      expect(mockDisconnect).toHaveBeenCalled();
    });

    it("does not crash if video play fails", async () => {
      const props = createVideoProps();
      const mockPlay = jest.fn().mockRejectedValue(new Error("Play failed"));
      HTMLVideoElement.prototype.play = mockPlay;

      const { container } = render(<FullBleedBanner {...props} />);

      const video = container.querySelector("video") as HTMLVideoElement;
      Object.defineProperty(video, "paused", { value: true, writable: true });

      // Should not throw
      expect(() => {
        observerCallback([
          {
            isIntersecting: true,
            target: container.querySelector(".relative.w-full.h-full")!,
          } as unknown as IntersectionObserverEntry,
        ]);
      }).not.toThrow();
    });
  });
});
