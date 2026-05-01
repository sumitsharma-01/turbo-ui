import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import FullBleedBanner, {
  type BannerContract,
  type Configuration,
  type Media,
  type Redirection,
  type ViewGa,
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
    bannerProps: contract.data.bannerProps,
    widgetHeader: contract.data.widgetHeader,
  });

  // Helper to create minimal props
  const createMinimalProps = () => ({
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
      const banner = container.firstChild as HTMLElement;
      const image = banner.querySelector("img") as HTMLImageElement;
      const link = banner.querySelector("a") as HTMLAnchorElement;

      expect(banner).toHaveClass("w-full", "relative");
      expect(link).toHaveClass("block", "w-full", "h-full");
      expect(image).toHaveClass("w-full", "h-full", "object-cover", "block");
    });

    it("applies correct inline styles", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );
      const banner = container.firstChild as HTMLElement;

      expect(banner).toHaveStyle({ aspectRatio: "16/9" });
    });

    it("uses dark theme text colors by default for title and description", () => {
      render(
        <FullBleedBanner
          {...createMinimalProps()}
          configuration={{
            aspectRatio: 1,
            aspectRatioValue: "1/1",
            theme: "dark",
          }}
          bannerProps={{
            title: "Dark title",
            description: "Dark description",
          }}
        />,
      );

      expect(screen.getByText("Dark title")).toHaveClass("text-white-500");
      expect(screen.getByText("Dark description")).toHaveClass(
        "text-white-500",
      );
    });

    it("preserves explicit title and description color overrides", () => {
      render(
        <FullBleedBanner
          {...createMinimalProps()}
          bannerProps={{
            title: "Custom title",
            description: "Custom description",
            titleColor: "#123456",
            descriptionColor: "#654321",
          }}
        />,
      );

      expect(screen.getByText("Custom title")).toHaveStyle({
        color: "rgb(18, 52, 86)",
      });
      expect(screen.getByText("Custom description")).toHaveStyle({
        color: "rgb(101, 67, 33)",
      });
    });

    it("centers the text content block vertically when seo copy is present", () => {
      render(
        <FullBleedBanner
          {...createMinimalProps()}
          bannerProps={{
            title: "Centered title",
            description: "Centered description",
          }}
        />,
      );

      expect(
        screen.getByTestId("homepage-top-banner-text-content"),
      ).toHaveClass("justify-center");
      expect(
        screen.getByTestId("homepage-top-banner-text-content"),
      ).not.toHaveClass("items-center", "text-center");
    });

    it("passes defensive non-fill styles to custom ImageLoader", () => {
      const ImageLoader = jest.fn(
        (
          props: React.ImgHTMLAttributes<HTMLImageElement> & {
            src: string;
            alt: string;
          },
        ) => <img data-testid="custom-image-loader" {...props} />,
      );

      render(
        <FullBleedBanner
          {...createPropsFromContract(mockContract)}
          ImageLoader={ImageLoader}
        />,
      );

      const image = screen.getByTestId("custom-image-loader");
      expect(image).toHaveStyle({ position: "static" });
      expect(ImageLoader).toHaveBeenCalledWith(
        expect.objectContaining({
          style: expect.objectContaining({
            position: "static",
          }),
        }),
        expect.anything(),
      );
    });
  });

  describe("Aspect Ratio Support", () => {
    it("applies string aspect ratio values correctly", () => {
      const aspectRatios = ["16/9", "1/1", "4/5", "3/2", "2/1"];

      aspectRatios.forEach((ratio) => {
        const props = createMinimalProps();
        props.configuration.aspectRatioValue = ratio;

        const { container, rerender } = render(<FullBleedBanner {...props} />);
        const banner = container.firstChild as HTMLElement;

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
      const banner = container.firstChild as HTMLElement;

      expect(banner).toHaveStyle({ aspectRatio: "1.5" });
    });

    it("applies auto aspect ratio values correctly", () => {
      const props = createMinimalProps();
      props.configuration.aspectRatioValue = "auto";

      const { container } = render(<FullBleedBanner {...props} />);
      const banner = container.firstChild as HTMLElement;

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

      const banner = container.firstChild as HTMLElement;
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

      const banner = container.firstChild as HTMLElement;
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

      const banner = container.firstElementChild as HTMLElement;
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

      const banner = container.firstElementChild as HTMLElement;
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

      const banner = container.firstElementChild as HTMLElement;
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

      const banner = container.firstChild as HTMLElement;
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
      const banner = container.firstChild as HTMLElement;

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

      const banner = container.firstChild as HTMLElement;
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
      const banner = container.firstChild as HTMLElement;
      const image = banner.querySelector("img") as HTMLImageElement;

      // Test that CVA functions generate the expected classes
      expect(banner.className).toContain("w-full");
      expect(banner.className).toContain("relative");
      expect(image.className).toContain("w-full");
      expect(image.className).toContain("object-cover");
      expect(image.className).toContain("block");
    });

    it("verifies all CSS classes are present", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );
      const banner = container.firstChild as HTMLElement;
      const image = banner.querySelector("img") as HTMLImageElement;

      // Ensure all expected classes from CVA are applied
      const bannerClasses = banner.className.split(" ");
      const imageClasses = image.className.split(" ");

      expect(bannerClasses).toContain("w-full");
      expect(bannerClasses).toContain("relative");
      expect(imageClasses).toContain("w-full");
      expect(imageClasses).toContain("h-full");
      expect(imageClasses).toContain("object-cover");
      expect(imageClasses).toContain("block");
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

      const banner = container.firstChild as HTMLElement;
      const classes = banner.className;

      // Check for responsive min-height classes with design tokens
      expect(classes).toContain("min-h-[120px]"); // Still hardcoded (no exact token available)
      expect(classes).toContain("sm:min-h-1620"); // Design token for 162px
      expect(classes).toContain("md:min-h-[200px]"); // Still hardcoded (no exact token available)
      expect(classes).toContain("lg:min-h-2400"); // Design token for 240px
      expect(classes).toContain("xl:min-h-2880"); // Design token for 288px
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

  describe("SEO-Compatible Content", () => {
    const longTitle =
      "This is a placeholder text section for hero This is a placeholder text section for";
    const longDescription =
      "This is just a placeholder description in this  hero section banner of cars24 Geography˝";

    it("renders bannerProps title and description when provided", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: "SEO heading title",
            description: "SEO description text",
          }}
        />,
      );

      expect(
        screen.getByRole("heading", { name: "SEO heading title" }),
      ).toBeInTheDocument();
      expect(screen.getByText("SEO description text")).toBeInTheDocument();
    });

    it("renders custom typography tags from bannerProps", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: "Typed title",
            description: "Typed description",
            typography: "h3",
            descriptionTypography: "h5",
          }}
          configuration={{
            ...props.configuration,
            backgroundColor: "#f8fafc",
          }}
        />,
      );

      expect(screen.getByText("Typed title").tagName.toLowerCase()).toBe("h3");
      expect(screen.getByText("Typed description").tagName.toLowerCase()).toBe(
        "h5",
      );
    });

    it("uses default title and description tags when typography fields are absent", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: "Default typed title",
            description: "Default typed description",
          }}
          configuration={{
            ...props.configuration,
            backgroundColor: "#f8fafc",
          }}
        />,
      );

      expect(
        screen.getByText("Default typed title").tagName.toLowerCase(),
      ).toBe("h1");
      expect(
        screen.getByText("Default typed description").tagName.toLowerCase(),
      ).toBe("p");
    });

    it("applies typography tags in background image mode", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: "Background typed title",
            description: "Background typed description",
            typography: "h4",
            descriptionTypography: "h6",
          }}
          configuration={{
            ...props.configuration,
            backgroundColor: "#0f172a",
            useBackgroundImage: true,
          }}
        />,
      );

      expect(
        screen.getByText("Background typed title").tagName.toLowerCase(),
      ).toBe("h4");
      expect(
        screen.getByText("Background typed description").tagName.toLowerCase(),
      ).toBe("h6");
    });

    it("applies custom title and description colors", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: "Colored title",
            description: "Colored description",
            titleColor: "#111827",
            descriptionColor: "#374151",
          }}
          configuration={{
            ...props.configuration,
            backgroundColor: "#f8fafc",
          }}
        />,
      );

      expect(
        screen.getByRole("heading", { name: "Colored title" }),
      ).toHaveStyle({
        color: "#111827",
      });
      expect(screen.getByText("Colored description")).toHaveStyle({
        color: "#374151",
      });
    });

    it("applies configuration.backgroundColor and renders CTA with icons", () => {
      const props = createPropsFromContract(mockContract);
      const { container } = render(
        <FullBleedBanner
          {...props}
          configuration={{
            ...props.configuration,
            backgroundColor: "#f3f4f6",
          }}
          bannerProps={{
            title: "SEO title",
            description: "SEO description",
            cta: {
              label: "Explore now",
              leftIcon: "celebrate-party-confetti-filled",
              rightIcon: "arrow-right-filled",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/offers" },
                ga: {},
              },
            },
          }}
        />,
      );

      const banner = container.firstChild as HTMLElement;
      expect(banner).toHaveStyle({ backgroundColor: "#f3f4f6" });

      const ctaButton = screen.getByRole("button", { name: "Explore now" });
      expect(ctaButton).toBeInTheDocument();
      expect(ctaButton.className).toContain(
        "bg-lego-color-surface-brand-primary-rest",
      );
      expect(ctaButton.className).toContain("text-white");
      expect(ctaButton.querySelectorAll("span").length).toBeGreaterThan(1);
    });

    it("keeps legacy rendering when widgetHeader and cta are absent", () => {
      const { container } = render(
        <FullBleedBanner {...createPropsFromContract(mockContract)} />,
      );

      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
      expect(screen.queryByText("Explore now")).not.toBeInTheDocument();

      const banner = container.firstChild as HTMLElement;
      expect(banner.querySelector("a")?.getAttribute("href")).toBe(
        "/test-link",
      );
    });

    it("renders split image mode by default when SEO content exists", () => {
      const props = createPropsFromContract(mockContract);
      const { container } = render(
        <FullBleedBanner
          {...props}
          bannerProps={{ title: "Split mode title" }}
          configuration={{
            ...props.configuration,
            backgroundColor: "#ffffff",
          }}
        />,
      );

      const banner = container.firstChild as HTMLElement;
      expect(banner.querySelector(".basis-2\\/5")).toBeInTheDocument();
    });

    it("falls back to widgetHeader.media when SEO media url is missing", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          media={{
            ...props.media,
            url: "",
            alt: "",
            id: "",
          }}
          bannerProps={{ title: "Split mode title" }}
          widgetHeader={{
            media: {
              url: "https://static-cdn.cars24.com/qa/cms/2026/03/09/header.png",
            },
          }}
        />,
      );

      const image = document.querySelector("img");
      expect(image).toHaveAttribute(
        "src",
        "https://static-cdn.cars24.com/qa/cms/2026/03/09/header.png",
      );
      expect(image).toHaveAttribute("alt", "");
    });

    it("uses media.url for non-SEO content even when widgetHeader.media is present", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          media={{
            ...props.media,
            url: "https://static-cdn.cars24.com/qa/cms/2026/03/12/non-seo.png",
          }}
          widgetHeader={{
            media: {
              url: "https://static-cdn.cars24.com/qa/cms/2026/03/12/widget-header.png",
            },
          }}
        />,
      );

      const image = screen.getByRole("img");
      expect(image).toHaveAttribute(
        "src",
        "https://static-cdn.cars24.com/qa/cms/2026/03/12/non-seo.png",
      );
    });

    it("renders background image mode when useBackgroundImage is true", () => {
      const props = createPropsFromContract(mockContract);
      const { container } = render(
        <FullBleedBanner
          {...props}
          bannerProps={{ title: "Background mode title" }}
          configuration={{
            ...props.configuration,
            backgroundColor: "#ffffff",
            useBackgroundImage: true,
          }}
        />,
      );

      const banner = container.firstChild as HTMLElement;
      expect(banner.querySelector(".basis-2\\/5")).not.toBeInTheDocument();
      expect(screen.getByRole("img")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: "Background mode title" }),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("homepage-top-banner-text-content"),
      ).toHaveClass("basis-3/5");
    });

    it("falls back to widgetHeader.media when SEO media url is missing in background mode", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          media={{
            ...props.media,
            url: "",
            alt: "",
            id: "",
          }}
          bannerProps={{ title: "Background mode title" }}
          widgetHeader={{
            media: {
              url: "https://static-cdn.cars24.com/qa/cms/2026/03/09/header.png",
            },
          }}
          configuration={{
            ...props.configuration,
            useBackgroundImage: true,
          }}
        />,
      );

      const image = document.querySelector("img");
      expect(image).toHaveAttribute(
        "src",
        "https://static-cdn.cars24.com/qa/cms/2026/03/09/header.png",
      );
      expect(image).toHaveAttribute("alt", "");
    });

    it("passes resolved fallback media to onItemClick when SEO media url is missing", () => {
      const props = createPropsFromContract(mockContract);
      const onItemClick = jest.fn();

      const { container } = render(
        <FullBleedBanner
          {...props}
          onItemClick={onItemClick}
          bannerProps={{ title: "SEO click fallback" }}
          media={{
            ...props.media,
            url: "",
            alt: "",
            id: "",
          }}
          widgetHeader={{
            media: {
              url: "https://static-cdn.cars24.com/qa/cms/2026/03/09/header.png",
            },
          }}
        />,
      );

      fireEvent.click(container.firstChild as HTMLElement);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          url: "https://static-cdn.cars24.com/qa/cms/2026/03/09/header.png",
          alt: "",
        }),
      );
    });

    it("calls onCtaClick when CTA button is clicked", () => {
      const props = createPropsFromContract(mockContract);
      const onCtaClick = jest.fn();

      render(
        <FullBleedBanner
          {...props}
          onCtaClick={onCtaClick}
          bannerProps={{
            title: "CTA click title",
            cta: {
              label: "Explore now",
              leftIcon: "celebrate-party-confetti-filled",
              rightIcon: "arrow-right-filled",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/offers" },
                ga: {},
              },
            },
          }}
          configuration={{
            ...props.configuration,
            backgroundColor: "#f3f4f6",
          }}
        />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Explore now" }));
      expect(onCtaClick).toHaveBeenCalledTimes(1);
    });

    it("passes cta.redirection through onCtaClick", () => {
      const props = createPropsFromContract(mockContract);
      const onCtaClick = jest.fn();

      render(
        <FullBleedBanner
          {...props}
          onCtaClick={onCtaClick}
          bannerProps={{
            title: "CTA redirect title",
            cta: {
              text: "Buy now",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.com.au/buy-used-cars-australia",
                },
                ga: {},
              },
            },
          }}
        />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Buy now" }));

      expect(onCtaClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          text: "Buy now",
          redirection: expect.objectContaining({
            action: "DEEP_LINK",
            data: expect.objectContaining({
              url: "https://www.cars24.com.au/buy-used-cars-australia",
            }),
          }),
        }),
      );
    });

    it("uses white CTA variant in dark theme", () => {
      const props = createPropsFromContract(mockContract);
      render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: "Dark theme title",
            cta: {
              label: "Explore now",
              leftIcon: "celebrate-party-confetti-filled",
              rightIcon: "arrow-right-filled",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/offers" },
                ga: {},
              },
            },
          }}
          configuration={{
            ...props.configuration,
            theme: "dark",
          }}
        />,
      );

      const ctaButton = screen.getByRole("button", { name: "Explore now" });
      expect(ctaButton.className).toContain("bg-white");
      expect(ctaButton.className).toContain("text-black");
    });

    it("renders long text copy in split mode", () => {
      const props = createPropsFromContract(mockContract);
      const { container } = render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: longTitle,
            description: longDescription,
          }}
          configuration={{
            ...props.configuration,
            aspectRatioValue: "2/1",
            backgroundColor: "#f8fafc",
            useBackgroundImage: false,
          }}
        />,
      );

      expect(screen.getByText(longTitle)).toBeInTheDocument();
      expect(
        screen.getByText(
          /This is just a placeholder description in this\s+hero section banner of cars24 Geography˝/,
        ),
      ).toBeInTheDocument();
      expect(container.firstChild as HTMLElement).toHaveStyle({
        aspectRatio: "2/1",
      });
    });

    it("renders long text copy in background mode", () => {
      const props = createPropsFromContract(mockContract);
      const { container } = render(
        <FullBleedBanner
          {...props}
          bannerProps={{
            title: longTitle,
            description: longDescription,
          }}
          configuration={{
            ...props.configuration,
            aspectRatioValue: "2/1",
            backgroundColor: "#0f172a",
            useBackgroundImage: true,
          }}
        />,
      );

      expect(screen.getByText(longTitle)).toBeInTheDocument();
      expect(
        screen.getByText(
          /This is just a placeholder description in this\s+hero section banner of cars24 Geography˝/,
        ),
      ).toBeInTheDocument();
      expect(container.firstChild as HTMLElement).toHaveStyle({
        aspectRatio: "2/1",
      });
    });
  });
});
