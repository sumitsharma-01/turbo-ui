import type { Configuration, Media, Redirection } from "./index";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import SingleBanner from "./index";

// Mock the FullBleedBanner component
jest.mock("@cspl/full-bleed-banner", () => {
  return {
    __esModule: true,
    default: (props: {
      media: Media;
      redirection: Redirection;
      configuration: Configuration;
      onItemClick: (event: React.MouseEvent, media: Media) => void;
    }) => {
      const { media, configuration, onItemClick } = props;

      if (!media) {
        return (
          <div data-testid="full-bleed-banner">No contract data (no media)</div>
        );
      }

      return (
        <div
          data-testid="full-bleed-banner"
          onClick={(event) => onItemClick?.(event, media)}
          role="button"
          tabIndex={0}
          style={{ aspectRatio: configuration?.aspectRatioValue }}
        >
          <img src={media.url} alt={media.alt} data-testid="banner-image" />
        </div>
      );
    },
  };
});

describe("SingleBanner", () => {
  // Mock data using the new API structure
  const mockMedia: Media = {
    url: "https://example.com/test-image.jpg",
    type: "image",
    alt: "Test banner image",
    fallbackUrl: "https://example.com/fallback.jpg",
    id: "test-1",
  };

  const mockRedirection: Redirection = {
    action: "DEEP_LINK",
    data: { url: "/test-page" },
    ga: { event: "test_click", category: "banner" },
  };

  const mockConfiguration: Configuration = {
    aspectRatio: 0.5625,
    aspectRatioValue: "16/9",
  };

  // Helper function to create default props for the new API
  const createDefaultProps = () => ({
    media: mockMedia,
    redirection: mockRedirection,
    configuration: mockConfiguration,
  });

  describe("Component Rendering", () => {
    it("renders FullBleedBanner component", () => {
      render(<SingleBanner {...createDefaultProps()} />);

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      expect(fullBleedBanner).toBeInTheDocument();
    });
  });

  describe("Props Passing", () => {
    it("passes props to FullBleedBanner correctly", () => {
      render(<SingleBanner {...createDefaultProps()} />);

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      expect(fullBleedBanner).toBeInTheDocument();

      const image = screen.getByTestId("banner-image");
      expect(image).toHaveAttribute("src", mockMedia.url);
      expect(image).toHaveAttribute("alt", mockMedia.alt);
    });

    it("renders image with correct src and alt", () => {
      render(<SingleBanner {...createDefaultProps()} />);

      const image = screen.getByTestId("banner-image");
      expect(image).toHaveAttribute(
        "src",
        "https://example.com/test-image.jpg",
      );
      expect(image).toHaveAttribute("alt", "Test banner image");
    });

    it("handles different aspect ratios", () => {
      const propsWithSquareRatio = createDefaultProps();
      propsWithSquareRatio.configuration = {
        aspectRatio: 1.0,
        aspectRatioValue: "1/1",
      };

      render(<SingleBanner {...propsWithSquareRatio} />);
      const fullBleedBanner = screen.getByTestId("full-bleed-banner");

      expect(fullBleedBanner).toHaveStyle({ aspectRatio: "1/1" });
    });
  });

  describe("Click Interaction", () => {
    it("handles onItemClick callback correctly", () => {
      const onItemClick = jest.fn();
      render(
        <SingleBanner {...createDefaultProps()} onItemClick={onItemClick} />,
      );

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      fireEvent.click(fullBleedBanner);

      expect(onItemClick).toHaveBeenCalledTimes(1);
      expect(onItemClick).toHaveBeenCalledWith(expect.any(Object), mockMedia);
    });

    it("works without onItemClick callback", () => {
      expect(() => {
        render(<SingleBanner {...createDefaultProps()} />);
        const fullBleedBanner = screen.getByTestId("full-bleed-banner");
        fireEvent.click(fullBleedBanner);
      }).not.toThrow();
    });

    it("passes correct media and redirection data to onItemClick", () => {
      const onItemClick = jest.fn();
      render(
        <SingleBanner {...createDefaultProps()} onItemClick={onItemClick} />,
      );

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      fireEvent.click(fullBleedBanner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          url: "https://example.com/test-image.jpg",
          type: "image",
          alt: "Test banner image",
          id: "test-1",
        }),
      );
    });
  });

  describe("Redirection Actions", () => {
    it("supports DEEP_LINK action", () => {
      const propsWithDeepLink = createDefaultProps();
      propsWithDeepLink.redirection = {
        action: "DEEP_LINK",
        data: { url: "/deep-link-page" },
        ga: { event: "deep_link_click" },
      };

      const onItemClick = jest.fn();
      render(<SingleBanner {...propsWithDeepLink} onItemClick={onItemClick} />);

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      fireEvent.click(fullBleedBanner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
      );
    });

    it("supports BOTTOM_SHEET action", () => {
      const propsWithBottomSheet = createDefaultProps();
      propsWithBottomSheet.redirection = {
        action: "BOTTOM_SHEET",
        data: { content: "sheet-content" },
        ga: { event: "bottom_sheet_click" },
      };

      const onItemClick = jest.fn();
      render(
        <SingleBanner {...propsWithBottomSheet} onItemClick={onItemClick} />,
      );

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      fireEvent.click(fullBleedBanner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
      );
    });

    it("supports FULL_PAGE_MODAL action", () => {
      const propsWithModal = createDefaultProps();
      propsWithModal.redirection = {
        action: "FULL_PAGE_MODAL",
        data: { modalType: "fullscreen" },
        ga: { event: "modal_open", category: "media" },
      };

      const onItemClick = jest.fn();
      render(<SingleBanner {...propsWithModal} onItemClick={onItemClick} />);

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      fireEvent.click(fullBleedBanner);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
      );
    });
  });

  describe("Component Structure", () => {
    it("has correct DOM structure", () => {
      const { container } = render(<SingleBanner {...createDefaultProps()} />);

      // Outer wrapper with padding
      const wrapper = container.firstChild as HTMLElement;
      const fullBleedBanner = screen.getByTestId("full-bleed-banner");

      expect(wrapper).toBeInTheDocument();
      expect(fullBleedBanner).toBeInTheDocument();
    });

    it("maintains proper component hierarchy", () => {
      const { container } = render(<SingleBanner {...createDefaultProps()} />);

      const wrapper = container.firstChild as HTMLElement;
      const fullBleedBanner = screen.getByTestId("full-bleed-banner");

      expect(wrapper).toBeInTheDocument();
      expect(fullBleedBanner).toBeInTheDocument();
      expect(wrapper).toContainElement(fullBleedBanner as HTMLElement);
    });
  });

  describe("Type Safety and Exports", () => {
    it("exports types correctly", () => {
      // This test ensures types are properly exported and can be used
      const media: Media = mockMedia;
      const redirection: Redirection = mockRedirection;
      const configuration: Configuration = mockConfiguration;

      expect(media).toBeDefined();
      expect(redirection).toBeDefined();
      expect(configuration).toBeDefined();
      expect(media.url).toBe("https://example.com/test-image.jpg");
      expect(redirection.action).toBe("DEEP_LINK");
    });

    it("handles different media properties", () => {
      const customProps = createDefaultProps();
      customProps.media = {
        url: "https://custom.com/image.png",
        type: "image",
        alt: "Custom image",
        fallbackUrl: "https://custom.com/fallback.png",
        id: "custom-1",
      };

      render(<SingleBanner {...customProps} />);

      const image = screen.getByTestId("banner-image");
      expect(image).toHaveAttribute("src", "https://custom.com/image.png");
      expect(image).toHaveAttribute("alt", "Custom image");
    });
  });

  describe("Edge Cases", () => {
    it("handles empty onClick gracefully", () => {
      render(
        <SingleBanner {...createDefaultProps()} onItemClick={undefined} />,
      );

      const fullBleedBanner = screen.getByTestId("full-bleed-banner");
      expect(() => {
        fireEvent.click(fullBleedBanner);
      }).not.toThrow();
    });

    it("handles complex configurations", () => {
      const complexProps = createDefaultProps();
      complexProps.configuration = {
        aspectRatio: 0.75,
        aspectRatioValue: "auto",
      };
      complexProps.redirection = {
        action: "FULL_PAGE_MODAL",
        data: {
          modalType: "image-gallery",
          imageSetId: "gallery-123",
          startIndex: 2,
        },
        ga: {
          event: "open_image_gallery",
          category: "media_interaction",
          label: "banner_gallery_open",
        },
      };

      expect(() => {
        render(<SingleBanner {...complexProps} />);
      }).not.toThrow();
    });

    it("renders with minimal props", () => {
      const minimalProps = {
        media: {
          url: "https://example.com/minimal.jpg",
          type: "image" as const,
          alt: "Minimal",
          fallbackUrl: "",
          id: "minimal",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        configuration: {
          aspectRatio: 1,
          aspectRatioValue: "auto",
        },
      };

      expect(() => {
        render(<SingleBanner {...minimalProps} />);
      }).not.toThrow();
    });
  });
});
