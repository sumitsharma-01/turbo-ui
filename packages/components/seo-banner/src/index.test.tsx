import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SeoBanner from "./index";
import { Modes } from "../../../../utils/mode";

describe("SeoBanner", () => {
  const defaultProps = {
    media: {
      url: "https://example.com/image.jpg",
      type: "image",
      alt: "Banner image",
      fallbackUrl: "",
    },
    title: {
      text: "Test Title",
      description: "",
      properties: {
        characterLimit: null,
        lineLimit: 2,
      },
    },
  };

  it("renders title correctly", () => {
    render(<SeoBanner {...defaultProps} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    const propsWithDescription = {
      ...defaultProps,
      title: {
        ...defaultProps.title,
        description: "Test Description",
      },
    };
    render(<SeoBanner {...propsWithDescription} />);
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("does not render description when not provided", () => {
    render(<SeoBanner {...defaultProps} />);
    expect(screen.queryByText("Test Description")).not.toBeInTheDocument();
  });

  it("renders image with correct src and alt", () => {
    const propsWithCustomAlt = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        alt: "Custom alt text",
      },
    };
    render(<SeoBanner {...propsWithCustomAlt} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
    expect(image).toHaveAttribute("alt", "Custom alt text");
  });

  it("uses default alt text when media.alt is not provided", () => {
    const propsWithoutAlt = {
      ...defaultProps,
      media: {
        url: "https://example.com/image.jpg",
        type: "image",
      },
    };
    render(<SeoBanner {...propsWithoutAlt} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("alt", "Banner image");
  });

  it("applies custom backgroundColor", () => {
    const propsWithBgColor = {
      ...defaultProps,
      configuration: {
        backgroundColor: "#FF5733",
      },
    };
    const { container } = render(<SeoBanner {...propsWithBgColor} />);
    const innerDiv = container.querySelector("section > div") as HTMLElement;
    expect(innerDiv).toHaveStyle({ backgroundColor: "#FF5733" });
  });

  it("applies default backgroundColor (white) when not provided", () => {
    const { container } = render(<SeoBanner {...defaultProps} />);
    const innerDiv = container.querySelector("section > div") as HTMLElement;
    expect(innerDiv).toHaveStyle({ backgroundColor: "rgb(255, 255, 255)" });
  });

  it("applies backgroundImage when provided", () => {
    const propsWithBgImage = {
      ...defaultProps,
      configuration: {
        backgroundImage: {
          url: "https://example.com/bg.webp",
          type: "image",
          alt: "Background image",
        },
      },
    };
    const { container } = render(<SeoBanner {...propsWithBgImage} />);
    const bgImage = container.querySelector(
      "img[aria-hidden='true']",
    ) as HTMLImageElement;
    expect(bgImage).toBeInTheDocument();
    expect(bgImage).toHaveAttribute("src", "https://example.com/bg.webp");
    expect(bgImage).toHaveAttribute("alt", "Background image");
  });

  it("applies default theme classes", () => {
    const propsWithLightTheme = {
      ...defaultProps,
      configuration: {
        theme: Modes.Light,
      },
    };
    render(<SeoBanner {...propsWithLightTheme} />);
    const heading = screen.getByText("Test Title");
    expect(heading).toHaveClass("text-slate-900");
  });

  it("applies dark theme classes", () => {
    const propsWithDarkTheme = {
      ...defaultProps,
      configuration: {
        theme: Modes.Dark,
      },
    };
    render(<SeoBanner {...propsWithDarkTheme} />);
    const heading = screen.getByText("Test Title");
    expect(heading).toHaveClass("text-white");
  });

  it("applies dark theme to description", () => {
    const propsWithDarkDescription = {
      ...defaultProps,
      title: {
        ...defaultProps.title,
        description: "Dark description",
      },
      configuration: {
        theme: Modes.Dark,
      },
    };
    render(<SeoBanner {...propsWithDarkDescription} />);
    const description = screen.getByText("Dark description");
    expect(description).toHaveClass("text-white/80");
  });

  it("applies default theme to description", () => {
    const propsWithLightDescription = {
      ...defaultProps,
      title: {
        ...defaultProps.title,
        description: "Default description",
      },
      configuration: {
        theme: Modes.Light,
      },
    };
    render(<SeoBanner {...propsWithLightDescription} />);
    const description = screen.getByText("Default description");
    expect(description).toHaveClass("text-slate-700");
  });

  it("has fixed border radius", () => {
    const { container } = render(<SeoBanner {...defaultProps} />);
    const innerDiv = container.querySelector("section > div") as HTMLElement;
    expect(innerDiv).toHaveClass("rounded-3xl");
  });

  it("applies custom className", () => {
    const { container } = render(
      <SeoBanner {...defaultProps} className="custom-class" />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("sets image as non-draggable", () => {
    render(<SeoBanner {...defaultProps} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("draggable", "false");
  });

  it("has responsive height with 30rem on desktop", () => {
    const { container } = render(<SeoBanner {...defaultProps} />);
    const innerDiv = container.querySelector("section > div") as HTMLElement;
    expect(innerDiv).toHaveClass("h-auto", "md:h-96", "lg:h-[30rem]");
  });

  it("has responsive gap between content and image", () => {
    const { container } = render(<SeoBanner {...defaultProps} />);
    const innerDiv = container.querySelector("section > div") as HTMLElement;
    expect(innerDiv).toHaveClass("gap-4", "md:gap-6", "lg:gap-11");
  });

  it("has background image with proper classes when provided", () => {
    const propsWithBgImage = {
      ...defaultProps,
      configuration: {
        backgroundImage: {
          url: "https://example.com/bg.webp",
          type: "image",
          alt: "Background",
        },
      },
    };
    const { container } = render(<SeoBanner {...propsWithBgImage} />);
    const bgImage = container.querySelector(
      "img[aria-hidden='true']",
    ) as HTMLImageElement;
    expect(bgImage).toHaveClass("object-cover", "object-center");
  });

  it("renders with all props correctly", () => {
    const fullProps = {
      media: {
        url: "https://example.com/full.jpg",
        type: "image",
        alt: "Full image",
        fallbackUrl: "",
      },
      title: {
        text: "Full Test",
        description: "Full description",
        properties: {
          characterLimit: null,
          lineLimit: 3,
        },
      },
      configuration: {
        theme: Modes.Dark,
        backgroundColor: "#123456",
        backgroundImage: {
          url: "https://example.com/bg.webp",
          type: "image",
          alt: "Background",
        },
      },
      className: "full-test-class",
    };

    const { container } = render(<SeoBanner {...fullProps} />);

    expect(screen.getByText("Full Test")).toBeInTheDocument();
    expect(screen.getByText("Full description")).toBeInTheDocument();

    const innerDiv = container.querySelector("section > div") as HTMLElement;
    expect(container.firstChild).toHaveClass("full-test-class");
    expect(innerDiv).toHaveClass("rounded-3xl");
    expect(innerDiv).toHaveStyle({
      backgroundColor: "#123456",
    });

    const bgImage = container.querySelector(
      "img[aria-hidden='true']",
    ) as HTMLImageElement;
    expect(bgImage).toHaveAttribute("src", "https://example.com/bg.webp");

    const mainImage = screen.getByAltText("Full image");
    expect(mainImage).toHaveAttribute("src", "https://example.com/full.jpg");
  });

  it("renders download links when provided", () => {
    const propsWithDownloadLinks = {
      ...defaultProps,
      downloadLinks: [
        {
          media: {
            url: "https://example.com/appstore.svg",
            type: "image",
            alt: "App Store",
          },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://apps.apple.com" },
            ga: {},
          },
        },
      ],
    };

    render(<SeoBanner {...propsWithDownloadLinks} />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBe(2); // Main image + download link image
    expect(images[0]).toHaveAttribute("alt", "App Store");
  });

  it("does not render download links when empty array", () => {
    const propsWithEmptyDownloadLinks = {
      ...defaultProps,
      downloadLinks: [],
    };

    render(<SeoBanner {...propsWithEmptyDownloadLinks} />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBe(1); // Only main image
  });

  it("applies line limit styles when lineLimit is provided", () => {
    const propsWithLineLimit = {
      ...defaultProps,
      title: {
        text: "Long title that should be clamped",
        properties: {
          lineLimit: 2,
        },
      },
    };

    render(<SeoBanner {...propsWithLineLimit} />);
    const heading = screen.getByText("Long title that should be clamped");
    expect(heading).toHaveStyle({
      display: "-webkit-box",
      overflow: "hidden",
    });
  });

  it("does not apply line limit styles when lineLimit is not provided", () => {
    const propsWithoutLineLimit = {
      ...defaultProps,
      title: {
        text: "Title without line limit",
      },
    };

    render(<SeoBanner {...propsWithoutLineLimit} />);
    const heading = screen.getByText("Title without line limit");
    expect(heading).not.toHaveStyle({
      display: "-webkit-box",
    });
  });

  it("uses fallbackUrl when image fails to load", () => {
    const propsWithFallback = {
      ...defaultProps,
      media: {
        url: "https://example.com/broken.jpg",
        type: "image",
        alt: "Test image",
        fallbackUrl: "https://example.com/fallback.jpg",
      },
    };

    render(<SeoBanner {...propsWithFallback} />);
    const image = screen.getByRole("img");

    fireEvent.error(image);

    expect(image).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("does not change src when fallbackUrl is not provided and image fails", () => {
    const propsWithoutFallback = {
      ...defaultProps,
      media: {
        url: "https://example.com/broken.jpg",
        type: "image",
        alt: "Test image",
      },
    };

    render(<SeoBanner {...propsWithoutFallback} />);
    const image = screen.getByRole("img");

    fireEvent.error(image);

    expect(image).toHaveAttribute("src", "https://example.com/broken.jpg");
  });

  it("does not render download link when media.url is empty and skips in map", () => {
    const propsWithEmptyLinkUrl = {
      ...defaultProps,
      downloadLinks: [
        {
          media: { url: "", type: "image", alt: "Empty" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com" },
            ga: {},
          },
        },
        {
          media: {
            url: "https://example.com/valid.svg",
            type: "image",
            alt: "Valid",
          },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://valid.com" },
            ga: {},
          },
        },
      ],
    };
    render(<SeoBanner {...propsWithEmptyLinkUrl} />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBe(2);
    expect(screen.getByAltText("Valid")).toBeInTheDocument();
  });

  it("does not render download link when media.url is empty", () => {
    const propsWithEmptyMediaUrl = {
      ...defaultProps,
      downloadLinks: [
        {
          media: {
            url: "",
            type: "image",
            alt: "Empty URL",
          },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://apps.apple.com" },
            ga: {},
          },
        },
      ],
    };

    render(<SeoBanner {...propsWithEmptyMediaUrl} />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBe(1); // Only main image, download link not rendered
  });

  it("uses default href when redirection.data.url is not provided", () => {
    const propsWithoutRedirectionUrl = {
      ...defaultProps,
      downloadLinks: [
        {
          media: {
            url: "https://example.com/appstore.svg",
            type: "image",
            alt: "App Store",
          },
          redirection: {
            action: "DEEP_LINK",
            data: {},
            ga: {},
          },
        },
      ],
    };

    render(<SeoBanner {...propsWithoutRedirectionUrl} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "#");
  });

  it("uses default alt for download link when alt is not provided", () => {
    const propsWithoutAlt = {
      ...defaultProps,
      downloadLinks: [
        {
          media: {
            url: "https://example.com/appstore.svg",
            type: "image",
          },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://apps.apple.com" },
            ga: {},
          },
        },
      ],
    };

    render(<SeoBanner {...propsWithoutAlt} />);
    const images = screen.getAllByRole("img");
    expect(images[0]).toHaveAttribute("alt", "Download link");
  });

  it("renders download link without redirection object", () => {
    const propsWithoutRedirection = {
      ...defaultProps,
      downloadLinks: [
        {
          media: {
            url: "https://example.com/appstore.svg",
            type: "image",
            alt: "App Store",
          },
        },
      ],
    };

    render(<SeoBanner {...propsWithoutRedirection} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "#");
  });

  it("uses fallbackUrl for backgroundImage when image fails to load", () => {
    const propsWithBgFallback = {
      ...defaultProps,
      configuration: {
        backgroundImage: {
          url: "https://example.com/broken-bg.webp",
          type: "image",
          alt: "Background",
          fallbackUrl: "https://example.com/fallback-bg.webp",
        },
      },
    };

    const { container } = render(<SeoBanner {...propsWithBgFallback} />);
    const bgImage = container.querySelector(
      "img[aria-hidden='true']",
    ) as HTMLImageElement;

    fireEvent.error(bgImage);

    expect(bgImage).toHaveAttribute(
      "src",
      "https://example.com/fallback-bg.webp",
    );
  });

  it("does not change backgroundImage src when fallbackUrl is not provided and image fails", () => {
    const propsWithoutBgFallback = {
      ...defaultProps,
      configuration: {
        backgroundImage: {
          url: "https://example.com/broken-bg.webp",
          type: "image",
          alt: "Background",
        },
      },
    };

    const { container } = render(<SeoBanner {...propsWithoutBgFallback} />);
    const bgImage = container.querySelector(
      "img[aria-hidden='true']",
    ) as HTMLImageElement;

    fireEvent.error(bgImage);

    expect(bgImage).toHaveAttribute(
      "src",
      "https://example.com/broken-bg.webp",
    );
  });

  it("uses empty alt for backgroundImage when alt is not provided", () => {
    const propsWithoutBgAlt = {
      ...defaultProps,
      configuration: {
        backgroundImage: {
          url: "https://example.com/bg.webp",
          type: "image",
        },
      },
    };

    const { container } = render(<SeoBanner {...propsWithoutBgAlt} />);
    const bgImage = container.querySelector(
      "img[aria-hidden='true']",
    ) as HTMLImageElement;

    expect(bgImage).toHaveAttribute("alt", "");
  });

  it("does not render background image when backgroundImage.url is empty", () => {
    const propsWithEmptyBgUrl = {
      ...defaultProps,
      configuration: {
        backgroundImage: {
          url: "",
          type: "image",
          alt: "Background",
        },
      },
    };

    const { container } = render(<SeoBanner {...propsWithEmptyBgUrl} />);
    const bgImage = container.querySelector("img[aria-hidden='true']");

    expect(bgImage).not.toBeInTheDocument();
  });

  it("does not render main image when media.url is empty", () => {
    const propsWithEmptyMediaUrl = {
      ...defaultProps,
      media: {
        url: "",
        type: "image",
        alt: "Banner image",
      },
    };

    render(<SeoBanner {...propsWithEmptyMediaUrl} />);
    const images = screen.queryAllByRole("img");
    expect(images.length).toBe(0);
  });

  it("calls onDownloadLinkClick when download link is clicked", () => {
    const mockOnDownloadLinkClick = jest.fn();
    const downloadLink = {
      media: {
        url: "https://example.com/appstore.svg",
        type: "image",
        alt: "App Store",
      },
      redirection: {
        action: "DEEP_LINK",
        data: { url: "https://apps.apple.com" },
        ga: {},
      },
    };

    const propsWithAction = {
      ...defaultProps,
      downloadLinks: [downloadLink],
      actions: {
        onDownloadLinkClick: mockOnDownloadLinkClick,
      },
    };

    render(<SeoBanner {...propsWithAction} />);
    const link = screen.getByRole("link");
    fireEvent.click(link);

    expect(mockOnDownloadLinkClick).toHaveBeenCalledTimes(1);
    expect(mockOnDownloadLinkClick).toHaveBeenCalledWith(downloadLink, 0);
  });

  it("uses ImageLoader for background image when provided", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-bg-image-loader" />;
    const propsWithBg = {
      ...defaultProps,
      media: { url: "", type: "image", alt: "" },
      configuration: {
        backgroundImage: {
          url: "https://example.com/bg.webp",
          type: "image",
          alt: "Background",
          fallbackUrl: "https://example.com/fallback-bg.webp",
        },
      },
    };
    const { container } = render(
      <SeoBanner {...propsWithBg} ImageLoader={MockImageLoader} />,
    );
    const bgImage = container.querySelector(
      'img[src="https://example.com/bg.webp"]',
    ) as HTMLImageElement;
    expect(bgImage).toBeInTheDocument();
    expect(bgImage).toHaveAttribute("data-testid", "seo-bg-image-loader");
    fireEvent.error(bgImage);
    expect(bgImage).toHaveAttribute(
      "src",
      "https://example.com/fallback-bg.webp",
    );
  });

  it("uses ImageLoader for background image with empty alt when alt not provided", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-bg-no-alt" />;
    const propsWithBgNoAlt = {
      ...defaultProps,
      media: { url: "", type: "image", alt: "" },
      configuration: {
        backgroundImage: {
          url: "https://example.com/bg.webp",
          type: "image",
        },
      },
    };
    const { container } = render(
      <SeoBanner {...propsWithBgNoAlt} ImageLoader={MockImageLoader} />,
    );
    const bgImage = container.querySelector(
      'img[data-testid="seo-bg-no-alt"]',
    ) as HTMLImageElement;
    expect(bgImage).toHaveAttribute("alt", "");
  });

  it("uses ImageLoader for background image onError when fallbackUrl is not set", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-bg-loader" />;
    const propsWithBgNoFallback = {
      ...defaultProps,
      media: { url: "", type: "image", alt: "" },
      configuration: {
        backgroundImage: {
          url: "https://example.com/bg.webp",
          type: "image",
          alt: "Background",
        },
      },
    };
    const { container } = render(
      <SeoBanner {...propsWithBgNoFallback} ImageLoader={MockImageLoader} />,
    );
    const bgImage = container.querySelector(
      'img[src="https://example.com/bg.webp"]',
    ) as HTMLImageElement;
    fireEvent.error(bgImage);
    expect(bgImage).toHaveAttribute("src", "https://example.com/bg.webp");
  });

  it("uses ImageLoader for main media when provided", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-media-image-loader" />;
    const propsWithFallback = {
      ...defaultProps,
      media: {
        url: "https://example.com/main.jpg",
        type: "image",
        alt: "Banner",
        fallbackUrl: "https://example.com/fallback-main.jpg",
      },
    };
    render(<SeoBanner {...propsWithFallback} ImageLoader={MockImageLoader} />);
    const mediaImage = screen.getByTestId("seo-media-image-loader");
    expect(mediaImage).toHaveAttribute("src", "https://example.com/main.jpg");
    fireEvent.error(mediaImage);
    expect(mediaImage).toHaveAttribute(
      "src",
      "https://example.com/fallback-main.jpg",
    );
  });

  it("uses ImageLoader for main media with default alt when alt not provided", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-media-no-alt" />;
    const propsNoAlt = {
      ...defaultProps,
      media: {
        url: "https://example.com/main.jpg",
        type: "image",
      },
    };
    render(<SeoBanner {...propsNoAlt} ImageLoader={MockImageLoader} />);
    const mediaImage = screen.getByTestId("seo-media-no-alt");
    expect(mediaImage).toHaveAttribute("alt", "Banner image");
  });

  it("uses ImageLoader for main media onError when fallbackUrl is not set", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-media-loader" />;
    const propsNoFallback = {
      ...defaultProps,
      media: {
        url: "https://example.com/main.jpg",
        type: "image",
        alt: "Banner",
      },
    };
    render(<SeoBanner {...propsNoFallback} ImageLoader={MockImageLoader} />);
    const mediaImage = screen.getByTestId("seo-media-loader");
    fireEvent.error(mediaImage);
    expect(mediaImage).toHaveAttribute("src", "https://example.com/main.jpg");
  });

  it("uses ImageLoader for download links when provided", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-download-image-loader" />;
    const propsWithDownload = {
      ...defaultProps,
      media: {
        url: "https://example.com/main.jpg",
        type: "image",
        alt: "Main",
      },
      downloadLinks: [
        {
          media: {
            url: "https://example.com/store.svg",
            type: "image",
            alt: "Store",
          },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://store.com" },
            ga: {},
          },
        },
      ],
    };
    render(<SeoBanner {...propsWithDownload} ImageLoader={MockImageLoader} />);
    const downloadImage = screen.getByAltText("Store");
    expect(downloadImage).toHaveAttribute(
      "src",
      "https://example.com/store.svg",
    );
    expect(downloadImage).toHaveAttribute(
      "data-testid",
      "seo-download-image-loader",
    );
  });

  it("uses ImageLoader for download link with default alt when link.media.alt is missing", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="seo-download-loader" />;
    const propsWithDownloadNoAlt = {
      ...defaultProps,
      media: {
        url: "https://example.com/main.jpg",
        type: "image",
        alt: "Main",
      },
      downloadLinks: [
        {
          media: { url: "https://example.com/store.svg", type: "image" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://store.com" },
            ga: {},
          },
        },
      ],
    };
    render(
      <SeoBanner {...propsWithDownloadNoAlt} ImageLoader={MockImageLoader} />,
    );
    const downloadImage = screen.getByAltText("Download link");
    expect(downloadImage).toHaveAttribute(
      "src",
      "https://example.com/store.svg",
    );
  });
});
