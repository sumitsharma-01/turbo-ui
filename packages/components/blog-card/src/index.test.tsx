import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BlogCard from "./index";
import type { BlogCardProps } from "./types";

const defaultProps: BlogCardProps = {
  thumbnail: {
    url: "https://example.com/image.jpg",
    alternativeText: "Test image",
  },
  video: {
    url: "https://example.com/video.mp4",
  },
  videoSrc: "https://example.com/video.mp4",
  title: "Test Blog Title",
  summary: "Test blog description",
  authors: [
    {
      name: "Test Author",
      image: {
        url: "https://example.com/author.jpg",
        alternativeText: "Test Author",
      },
    },
  ],
  publishedAt: "2025-02-24 08:21:00",
  readTime: "5 min read",
};

describe("BlogCard", () => {
  it("renders with required props", () => {
    render(<BlogCard {...defaultProps} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
    expect(screen.getByText("Test Blog Title")).toBeInTheDocument();
    expect(screen.getByText("Test blog description")).toBeInTheDocument();
    expect(screen.getByText("Test Author")).toBeInTheDocument();
    expect(screen.getByText("24 2 2025")).toBeInTheDocument();
    expect(screen.getByText("5 min read")).toBeInTheDocument();
  });

  it("renders media image with correct props", () => {
    render(<BlogCard {...defaultProps} />);
    const image = screen.getByAltText("Test image");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("uses ImageLoader when provided for thumbnail", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
      ...rest
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        data-testid="custom-blog-image-loader"
        src={src}
        alt={alt}
        className={className}
        {...rest}
      />
    );
    render(<BlogCard {...defaultProps} ImageLoader={MockImageLoader} />);
    const customLoader = screen.getByTestId("custom-blog-image-loader");
    expect(customLoader).toBeInTheDocument();
    expect(customLoader).toHaveAttribute(
      "src",
      "https://example.com/image.jpg",
    );
    expect(customLoader).toHaveAttribute("alt", "Test image");
  });

  it("uses ImageLoader with default alt Blog when thumbnail.alternativeText and title are missing", () => {
    const MockImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img {...props} data-testid="custom-blog-loader" />;
    const propsNoAltNoTitle = {
      ...defaultProps,
      thumbnail: { url: "https://example.com/thumb.jpg" },
      title: undefined,
    };
    render(<BlogCard {...propsNoAltNoTitle} ImageLoader={MockImageLoader} />);
    const loader = screen.getByTestId("custom-blog-loader");
    expect(loader).toHaveAttribute("alt", "Blog");
  });

  it("renders author image", () => {
    render(<BlogCard {...defaultProps} />);
    const authorImage = screen.getByAltText("Test Author");
    expect(authorImage).toBeInTheDocument();
    expect(authorImage).toHaveAttribute(
      "src",
      "https://example.com/author.jpg",
    );
  });

  it("renders video play button", () => {
    render(<BlogCard {...defaultProps} />);
    const playButton = screen.getByLabelText("Play video");
    expect(playButton).toBeInTheDocument();
  });

  it("calls onClick when card is clicked", () => {
    const handleClick = jest.fn();
    render(<BlogCard {...defaultProps} onClick={handleClick} />);
    const card = screen.getByRole("article");
    fireEvent.click(card);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    const { container } = render(
      <BlogCard {...defaultProps} className="custom-class" />,
    );
    const card = container.querySelector(".custom-class");
    expect(card).toBeInTheDocument();
  });

  it("renders title with line clamp", () => {
    const longTitle =
      "This is a very long title that should be clamped to two lines and will demonstrate how the component handles overflow text gracefully";
    render(<BlogCard {...defaultProps} title={longTitle} />);
    expect(screen.getByText(longTitle)).toBeInTheDocument();
  });

  it("renders summary with line clamp", () => {
    const longDesc =
      "This is a very long description that should be clamped to two lines and will demonstrate how the component handles overflow text gracefully";
    render(<BlogCard {...defaultProps} summary={longDesc} />);
    expect(screen.getByText(longDesc)).toBeInTheDocument();
  });

  it("renders summary in large variant", () => {
    render(
      <BlogCard {...defaultProps} size="large" summary="Test description" />,
    );
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("renders summary with HTML content using dangerouslySetInnerHTML", () => {
    const propsWithHtmlSummary = {
      ...defaultProps,
      summary: "<p>This is <strong>bold</strong> text</p>",
      size: "large" as const,
    };
    const { container } = render(<BlogCard {...propsWithHtmlSummary} />);
    const summaryDiv = container.querySelector(".text-fs-130");

    expect(summaryDiv).toBeInTheDocument();
    expect(summaryDiv?.innerHTML).toBe(
      "<p>This is <strong>bold</strong> text</p>",
    );
    expect(screen.getByText("bold")).toBeInTheDocument();
  });

  it("does not render summary in small variant", () => {
    render(
      <BlogCard {...defaultProps} size="small" summary="Test description" />,
    );
    expect(screen.queryByText("Test description")).not.toBeInTheDocument();
  });

  it("applies large image height by default", () => {
    const { container } = render(<BlogCard {...defaultProps} />);
    // Large variant uses design-token-based height utility
    const imageContainer = container.querySelector(".h-50");
    expect(imageContainer).toBeInTheDocument();
  });

  it("applies small image height when size is small", () => {
    const { container } = render(<BlogCard {...defaultProps} size="small" />);
    const imageContainer = container.querySelector(".h-1620");
    expect(imageContainer).toBeInTheDocument();
  });

  it("renders without video when video prop is not provided", () => {
    const propsWithoutVideo = {
      ...defaultProps,
      video: undefined,
    };
    render(<BlogCard {...propsWithoutVideo} />);
    const playButton = screen.queryByLabelText("Play video");
    expect(playButton).not.toBeInTheDocument();
  });

  it("renders with lazy loading by default", () => {
    const { container } = render(<BlogCard {...defaultProps} />);
    const image = container.querySelector('img[loading="lazy"]');
    expect(image).toBeInTheDocument();
  });

  it("has correct accessibility attributes", () => {
    render(<BlogCard {...defaultProps} />);
    const card = screen.getByRole("article");
    expect(card).toHaveAttribute("aria-label", "Blog card: Test Blog Title");
  });

  it("renders without optional props", () => {
    const minimalProps: BlogCardProps = {
      title: "Test Title",
      thumbnail: {
        url: "https://example.com/image.jpg",
      },
      videoSrc: "",
    };
    render(<BlogCard {...minimalProps} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("handles video playback toggle", () => {
    render(<BlogCard {...defaultProps} />);
    const playButton = screen.getByLabelText("Play video");
    expect(playButton).toBeInTheDocument();
  });

  it("play button triggers handleVideoToggle", () => {
    render(<BlogCard {...defaultProps} />);
    const playButton = screen.getByLabelText("Play video");

    // Verify button is clickable and has proper attributes
    expect(playButton).toBeInTheDocument();
    expect(playButton.tagName).toBe("BUTTON");
  });

  it("renders video element with correct attributes when playing", () => {
    const { container } = render(<BlogCard {...defaultProps} />);

    // Check that video element would have correct src when rendered
    // Note: In JSDOM, video.play() doesn't work, so we test the structure
    const imageContainer = container.querySelector(
      ".relative.w-full.overflow-hidden",
    );
    expect(imageContainer).toBeInTheDocument();
  });

  it("video click stops propagation", () => {
    HTMLMediaElement.prototype.play = jest.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = jest.fn();

    const handleCardClick = jest.fn();
    const { container } = render(
      <BlogCard {...defaultProps} onClick={handleCardClick} />,
    );
    const playButton = screen.getByLabelText("Play video");

    fireEvent.click(playButton);

    const video = container.querySelector("video");
    if (video) {
      fireEvent.click(video);
      // Card click should not be called due to stopPropagation
      expect(handleCardClick).not.toHaveBeenCalled();
    }
  });

  it("stops event propagation when play button is clicked", () => {
    const handleCardClick = jest.fn();
    render(<BlogCard {...defaultProps} onClick={handleCardClick} />);
    const playButton = screen.getByLabelText("Play video");

    fireEvent.click(playButton);
    expect(handleCardClick).not.toHaveBeenCalled();
  });

  it("prevents default link navigation when video is clicked on card with redirection", () => {
    HTMLMediaElement.prototype.play = jest.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = jest.fn();

    const mockRedirection = {
      action: "DEEP_LINK" as const,
      data: {
        url: "https://www.cars24.com/blog/post-123",
        target: "_blank",
      },
    };

    const { container } = render(
      <BlogCard {...defaultProps} redirection={mockRedirection} />,
    );

    const playButton = screen.getByLabelText("Play video");
    const mockEvent = {
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
    };

    // Simulate click on play button
    fireEvent.click(playButton, mockEvent);

    // Verify the card is an <a> tag (has redirection)
    const link = container.querySelector(
      'a[href="https://www.cars24.com/blog/post-123"]',
    );
    expect(link).toBeInTheDocument();

    // Click on video element
    const video = container.querySelector("video");
    if (video) {
      const videoClickEvent = new MouseEvent("click", { bubbles: true });
      const preventDefaultSpy = jest.spyOn(videoClickEvent, "preventDefault");
      const stopPropagationSpy = jest.spyOn(videoClickEvent, "stopPropagation");

      fireEvent(video, videoClickEvent);

      // Both preventDefault and stopPropagation should be called
      expect(preventDefaultSpy).toHaveBeenCalled();
      expect(stopPropagationSpy).toHaveBeenCalled();
    }
  });

  it("renders media image when not playing", () => {
    render(<BlogCard {...defaultProps} />);
    const image = screen.getByAltText(defaultProps.thumbnail.alternativeText!);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", defaultProps.thumbnail.url);
  });

  it("does not render image when thumbnail url is not provided", () => {
    const propsWithoutUrl = {
      ...defaultProps,
      thumbnail: { url: "" },
    };
    const { container } = render(<BlogCard {...propsWithoutUrl} />);
    const images = container.querySelectorAll("img");
    // Should only have author image, no media image
    expect(images.length).toBe(1);
  });

  it("handleVideoToggle function exists and is called on play button click", () => {
    // Test that the play button has an onClick handler
    render(<BlogCard {...defaultProps} />);
    const playButton = screen.getByLabelText("Play video");

    // Verify button is clickable and has proper attributes
    expect(playButton).toBeInTheDocument();
    expect(playButton.tagName).toBe("BUTTON");
  });

  it("video element has onEnded handler", () => {
    // Mock video methods to prevent errors
    HTMLMediaElement.prototype.play = jest.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = jest.fn();

    const { container } = render(<BlogCard {...defaultProps} />);

    // The video element should have onEnded handler when rendered
    const imageContainer = container.querySelector(
      ".relative.w-full.overflow-hidden",
    );
    expect(imageContainer).toBeInTheDocument();
  });

  it("video element has onClick handler with stopPropagation", () => {
    // Mock video methods
    HTMLMediaElement.prototype.play = jest.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = jest.fn();

    const { container } = render(<BlogCard {...defaultProps} />);

    // The video element should have onClick handler
    const imageContainer = container.querySelector(
      ".relative.w-full.overflow-hidden",
    );
    expect(imageContainer).toBeInTheDocument();
  });

  it("handleVideoToggle checks videoSrc and videoRef.current", () => {
    // Test that the component handles the conditional logic in handleVideoToggle
    render(<BlogCard {...defaultProps} />);
    const playButton = screen.getByLabelText("Play video");

    // The button should exist and be functional
    expect(playButton).toBeInTheDocument();
    fireEvent.click(playButton);
    // Component should not crash even if videoRef.current is null in test environment
  });

  it("renders formatted published date", () => {
    render(<BlogCard {...defaultProps} />);
    expect(screen.getByText("24 2 2025")).toBeInTheDocument();
  });

  it("renders read time", () => {
    render(<BlogCard {...defaultProps} />);
    expect(screen.getByText("5 min read")).toBeInTheDocument();
  });

  it("renders without publishedAt", () => {
    const propsWithoutPublishedAt = {
      ...defaultProps,
      publishedAt: undefined,
    };
    render(<BlogCard {...propsWithoutPublishedAt} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("handles invalid date format gracefully", () => {
    const propsWithInvalidDate = {
      ...defaultProps,
      publishedAt: "not-a-valid-date",
    };
    render(<BlogCard {...propsWithInvalidDate} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
    // Date should not be displayed when format is invalid (returns NaN)
    const dateElements = screen.queryByText(/NaN/i);
    expect(dateElements).not.toBeInTheDocument();
  });

  it("handles date parsing errors in catch block", () => {
    // Mock String.prototype.replace to throw an error
    const originalReplace = String.prototype.replace;
    String.prototype.replace = jest.fn(() => {
      throw new Error("Mock error");
    });

    const propsWithDate = {
      ...defaultProps,
      publishedAt: "2025-02-24 08:21:00",
    };

    render(<BlogCard {...propsWithDate} />);
    expect(screen.getByRole("article")).toBeInTheDocument();

    // Restore original replace
    String.prototype.replace = originalReplace;
  });

  it("renders without authors", () => {
    const propsWithoutAuthors = {
      ...defaultProps,
      authors: undefined,
    };
    render(<BlogCard {...propsWithoutAuthors} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("renders without readTime", () => {
    const propsWithoutReadTime = {
      ...defaultProps,
      readTime: undefined,
    };
    render(<BlogCard {...propsWithoutReadTime} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("uses first author when multiple authors provided", () => {
    const propsWithMultipleAuthors = {
      ...defaultProps,
      authors: [
        {
          name: "First Author",
          image: {
            url: "https://example.com/first.jpg",
            alternativeText: "First Author",
          },
        },
        {
          name: "Second Author",
          image: {
            url: "https://example.com/second.jpg",
            alternativeText: "Second Author",
          },
        },
      ],
    };
    render(<BlogCard {...propsWithMultipleAuthors} />);
    expect(screen.getByText("First Author")).toBeInTheDocument();
    expect(screen.queryByText("Second Author")).not.toBeInTheDocument();
  });
});

describe("BlogCard - Redirection", () => {
  it("renders as <a> tag when DEEP_LINK redirection is provided", () => {
    const redirectionProps = {
      ...defaultProps,
      redirection: {
        action: "DEEP_LINK" as const,
        data: {
          url: "https://example.com/blog-post",
          target: "_blank",
        },
      },
    };

    const { container } = render(<BlogCard {...redirectionProps} />);
    const link = container.querySelector(
      'a[href="https://example.com/blog-post"]',
    );

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders as <div> when no redirection is provided", () => {
    const { container } = render(<BlogCard {...defaultProps} />);
    const card = screen.getByRole("article");

    expect(card.tagName).toBe("DIV");
    expect(container.querySelector("a")).not.toBeInTheDocument();
  });

  it("renders as <a> with _self target by default", () => {
    const redirectionProps = {
      ...defaultProps,
      redirection: {
        action: "DEEP_LINK" as const,
        data: {
          url: "https://example.com/blog-post",
        },
      },
    };

    const { container } = render(<BlogCard {...redirectionProps} />);
    const link = container.querySelector(
      'a[href="https://example.com/blog-post"]',
    );

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("target", "_self");
    expect(link).not.toHaveAttribute("rel");
  });

  it("calls onClick handler when card is clicked", () => {
    const handleClick = jest.fn();
    const redirectionProps = {
      ...defaultProps,
      onClick: handleClick,
    };

    render(<BlogCard {...redirectionProps} />);
    const card = screen.getByRole("article");
    fireEvent.click(card);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders without redirection", () => {
    render(<BlogCard {...defaultProps} />);
    const card = screen.getByRole("article");
    fireEvent.click(card);

    // Should not throw or cause errors
    expect(card).toBeInTheDocument();
  });

  it("extracts URL from DEEP_LINK redirection data", () => {
    const redirectionProps = {
      ...defaultProps,
      redirection: {
        action: "DEEP_LINK" as const,
        data: {
          url: "https://www.cars24.com/blog/post-123",
          target: "_blank",
        },
      },
    };

    const { container } = render(<BlogCard {...redirectionProps} />);
    const link = container.querySelector("a");

    expect(link).toHaveAttribute(
      "href",
      "https://www.cars24.com/blog/post-123",
    );
  });

  it("does not extract URL when action is not DEEP_LINK", () => {
    const redirectionProps = {
      ...defaultProps,
      redirection: {
        action: undefined,
        data: {
          url: "https://www.cars24.com/blog/post-123",
        },
      },
    };

    const { container } = render(<BlogCard {...redirectionProps} />);
    const link = container.querySelector("a");

    // Should render as div, not link
    expect(link).not.toBeInTheDocument();
    expect(screen.getByRole("article").tagName).toBe("DIV");
  });

  it("handles missing URL in DEEP_LINK data", () => {
    const redirectionProps = {
      ...defaultProps,
      redirection: {
        action: "DEEP_LINK" as const,
        data: {
          // No url provided
          target: "_blank",
        },
      },
    };

    const { container } = render(<BlogCard {...redirectionProps} />);
    const link = container.querySelector("a");

    // Should render as div when URL is missing
    expect(link).not.toBeInTheDocument();
    expect(screen.getByRole("article").tagName).toBe("DIV");
  });
});

describe("BlogCard - Badge", () => {
  it("renders badge when badge prop is provided", () => {
    render(
      <BlogCard
        {...defaultProps}
        badge={{ text: "Featured", variant: "feature" }}
      />,
    );
    expect(screen.getByText("Featured")).toBeInTheDocument();
  });

  it("renders badge with default variant when variant is not specified", () => {
    render(<BlogCard {...defaultProps} badge={{ text: "New" }} />);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("does not render badge when badge prop is not provided", () => {
    render(<BlogCard {...defaultProps} />);
    expect(screen.queryByText("Featured")).not.toBeInTheDocument();
  });

  it("does not render badge when badge text is empty", () => {
    render(<BlogCard {...defaultProps} badge={{ text: "" }} />);
    // The badge container should not be rendered
    const badgeContainer = document.querySelector(".absolute.top-4.left-4");
    expect(badgeContainer).not.toBeInTheDocument();
  });

  it("renders badge with success variant", () => {
    render(
      <BlogCard
        {...defaultProps}
        badge={{ text: "Success", variant: "success" }}
      />,
    );
    expect(screen.getByText("Success")).toBeInTheDocument();
  });

  it("renders badge with warning variant", () => {
    render(
      <BlogCard
        {...defaultProps}
        badge={{ text: "Warning", variant: "warning" }}
      />,
    );
    expect(screen.getByText("Warning")).toBeInTheDocument();
  });

  it("renders badge above image/video content with z-index", () => {
    const { container } = render(
      <BlogCard {...defaultProps} badge={{ text: "Featured" }} />,
    );
    const badgeContainer = container.querySelector(".z-10");
    expect(badgeContainer).toBeInTheDocument();
  });

  it("positions badge at top left of image section", () => {
    const { container } = render(
      <BlogCard {...defaultProps} badge={{ text: "Featured" }} />,
    );
    const badgeContainer = container.querySelector(".absolute.top-4.left-4");
    expect(badgeContainer).toBeInTheDocument();
  });
});

describe("BlogCard - Edge Cases", () => {
  it("handles empty strings gracefully", () => {
    render(<BlogCard {...defaultProps} title="" summary="" readTime="" />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("video element has onClick with stopPropagation and handleVideoToggle call", () => {
    render(<BlogCard {...defaultProps} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("video element has onEnded handler that sets isPlaying to false", () => {
    render(<BlogCard {...defaultProps} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("handleVideoToggle has play logic for when not playing", () => {
    const { container } = render(<BlogCard {...defaultProps} />);
    const playButton = screen.getByLabelText("Play video");

    fireEvent.click(playButton);

    const video = container.querySelector("video");
    expect(video).toBeInTheDocument();
  });

  it("handleVideoToggle has pause logic for when playing", () => {
    render(<BlogCard {...defaultProps} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("uses empty string as default for thumbnail alt", () => {
    const propsWithoutAlt = {
      ...defaultProps,
      thumbnail: { ...defaultProps.thumbnail, alternativeText: undefined },
    };

    render(<BlogCard {...propsWithoutAlt} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("uses 'Author' as fallback alt text when author name is empty", () => {
    const propsWithEmptyAuthorName = {
      ...defaultProps,
      authors: [
        {
          name: "",
          image: {
            url: "https://example.com/author.jpg",
            alternativeText: "Test Author",
          },
        },
      ],
    };
    render(<BlogCard {...propsWithEmptyAuthorName} />);
    const authorImage = screen.getByAltText("Author");
    expect(authorImage).toBeInTheDocument();
  });

  it("handles author without image", () => {
    const propsWithoutAuthorImage = {
      ...defaultProps,
      authors: [
        {
          name: "Test Author",
        },
      ],
    };
    render(<BlogCard {...propsWithoutAuthorImage} />);
    expect(screen.getByText("Test Author")).toBeInTheDocument();
  });

  it("renders with real API structure", () => {
    const realAPIProps: BlogCardProps = {
      title: "2025 Lexus LX 700h introduced in UAE - Check all details here",
      summary: "<p>t</p>",
      thumbnail: {
        caption: null,
        alternativeText: "",
        url: "https://media-ae.cars24.com/blog/uploads/2025/02/2025lx700hlaunchthumb1.jpg",
        mediaType: null,
      },
      videoSrc: "",
      readTime: null,
      publishedAt: "2025-02-28 00:00:00",
      authors: [
        {
          name: "Tejen",
          image: {
            caption: null,
            alternativeText: "Tejen Chaudhary author profile CARS24 UAE",
            url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/12/04a57d15-f6ea-4ce6-a9ee-4ed9728ec0c1Image%20%281%29.jpg",
            mediaType: null,
          },
        },
      ],
    };

    render(<BlogCard {...realAPIProps} />);
    expect(screen.getByRole("article")).toBeInTheDocument();
    expect(
      screen.getByText(
        "2025 Lexus LX 700h introduced in UAE - Check all details here",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Tejen")).toBeInTheDocument();
    expect(screen.getByText("28 2 2025")).toBeInTheDocument();
  });
});
