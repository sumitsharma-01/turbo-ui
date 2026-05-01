import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import React from "react";
import VideoCard from "./index";

// Mock react-player to avoid ES module import issues in Jest
jest.mock("react-player", () => {
  return function MockReactPlayer({
    src,
    width,
    height,
    playing,
    loop,
    controls,
    muted,
    autoPlay,
  }: {
    src?: string;
    width?: string | number;
    height?: string | number;
    playing?: boolean;
    loop?: boolean;
    controls?: boolean;
    muted?: boolean;
    autoPlay?: boolean;
  }) {
    return (
      <video
        role="video"
        width={width}
        height={height}
        controls={controls}
        autoPlay={playing || autoPlay}
        loop={loop}
        muted={muted}
        data-testid="react-player"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    );
  };
});

describe("VideoCard", () => {
  const defaultVideoProps = {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    playing: false,
    loop: true,
  };

  it("renders with title and description", () => {
    render(
      <VideoCard
        title="Test Video"
        description="Test Description"
        videoProps={defaultVideoProps}
      />,
    );

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("renders with only title when no description provided", () => {
    render(<VideoCard title="Test Video" videoProps={defaultVideoProps} />);

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    expect(screen.queryByText("Test Description")).not.toBeInTheDocument();
  });

  it("renders with only value when no description provided", () => {
    render(
      <VideoCard
        title="Test Video"
        value="100"
        videoProps={defaultVideoProps}
      />,
    );

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });

  it("renders with both description and value", () => {
    render(
      <VideoCard
        title="Test Video"
        description="Test Description"
        value="200"
        videoProps={defaultVideoProps}
      />,
    );

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
    expect(screen.getByText("200")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <VideoCard
        title="Test Video"
        className="custom-class"
        videoProps={defaultVideoProps}
      />,
    );

    const container = screen.getByTestId("video-card");
    expect(container).toHaveClass("custom-class");
  });

  it("renders ReactPlayer with correct props", () => {
    const videoProps = {
      src: "https://example.com/video.mp4",
      playing: true,
      loop: false,
    };

    render(<VideoCard title="Test Video" videoProps={videoProps} />);

    const videoElement = screen.getByTestId("react-player");
    expect(videoElement).toBeInTheDocument();
    expect(videoElement).toHaveAttribute("width", "100%");
    expect(videoElement).toHaveAttribute("height", "100%");
  });

  it("applies base styling classes", () => {
    render(<VideoCard title="Test Video" videoProps={defaultVideoProps} />);

    const container = screen.getByTestId("video-card");
    expect(container).toHaveClass(
      "rounded-2xl",
      "bg-transparent",
      "relative",
      "overflow-hidden",
    );
  });

  it("renders with multiple props correctly", () => {
    render(
      <VideoCard
        title="Multi Props Video"
        description="Multi Props Description"
        className="test-class"
        videoProps={defaultVideoProps}
      />,
    );

    const container = screen.getByTestId("video-card");
    expect(container).toHaveClass("test-class");
    expect(screen.getByText("Multi Props Description")).toBeInTheDocument();
  });

  it("handles long title text overflow", () => {
    const longTitle =
      "This is a very long video title that should demonstrate text overflow behavior and ellipsis functionality";

    render(<VideoCard title={longTitle} videoProps={defaultVideoProps} />);

    const titleElement = screen.getByText(longTitle);
    expect(titleElement).toHaveClass("line-clamp-2");
  });

  it("handles long description text overflow", () => {
    const longDescription =
      "This is a very long description that should also demonstrate text overflow behavior and ellipsis functionality for multiple lines";

    render(
      <VideoCard
        title="Test Video"
        description={longDescription}
        videoProps={defaultVideoProps}
      />,
    );

    const descElement = screen.getByText(longDescription);
    expect(descElement).toHaveClass(
      "whitespace-nowrap",
      "overflow-hidden",
      "text-ellipsis",
    );
  });

  it("renders native img for thumbnail when ImageLoader is not provided", () => {
    render(
      <VideoCard
        title="Native img thumbnail"
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
      />,
    );
    const img = screen.getByAltText("Native img thumbnail");
    expect(img.tagName).toBe("IMG");
    expect(img).toHaveAttribute("src", "https://example.com/thumb.jpg");
    expect(img).not.toHaveAttribute("data-testid", "custom-image-loader");
  });

  it("uses ImageLoader when provided and thumbnail is present", () => {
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
      <VideoCard
        title="With ImageLoader"
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
        ImageLoader={MockImageLoader}
      />,
    );
    const customLoader = screen.getByTestId("custom-image-loader");
    expect(customLoader).toBeInTheDocument();
    expect(customLoader).toHaveAttribute(
      "src",
      "https://example.com/thumb.jpg",
    );
    expect(customLoader).toHaveAttribute("alt", "With ImageLoader");
  });

  it("uses ImageLoader with default alt when title is not provided", () => {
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
      <VideoCard
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
        ImageLoader={MockImageLoader}
      />,
    );
    const customLoader = screen.getByTestId("custom-image-loader");
    expect(customLoader).toHaveAttribute("alt", "video thumbnail");
  });

  it("renders thumbnailIcon centered when light thumbnail is provided", () => {
    render(
      <VideoCard
        title="With Thumbnail Icon"
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
        thumbnailIcon={<div data-testid="custom-icon">ICON</div>}
      />,
    );

    // The image should render from the `light` prop
    const thumbImg = screen.getByAltText("With Thumbnail Icon");
    expect(thumbImg).toBeInTheDocument();

    // Our overlay wrapper should be present
    const overlay = screen.getByTestId("video-thumbnail-icon");
    expect(overlay).toBeInTheDocument();

    // And the custom icon content should be inside
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("does not render thumbnailIcon overlay when no thumbnail is present", () => {
    render(
      <VideoCard
        title="No Thumbnail"
        videoProps={defaultVideoProps}
        thumbnailIcon={<div data-testid="custom-icon">ICON</div>}
      />,
    );

    expect(
      screen.queryByTestId("video-thumbnail-icon"),
    ).not.toBeInTheDocument();
  });

  it("handles undefined videoProps gracefully", () => {
    render(
      <VideoCard
        title="Test Video"
        // @ts-expect-error Testing undefined videoProps
        videoProps={undefined}
      />,
    );

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    expect(screen.getByTestId("video-card")).toBeInTheDocument();
  });

  it("handles null videoProps gracefully", () => {
    render(
      <VideoCard
        title="Test Video"
        // @ts-expect-error Testing null videoProps
        videoProps={null}
      />,
    );

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    expect(screen.getByTestId("video-card")).toBeInTheDocument();
  });

  it("handles light prop as boolean true", () => {
    render(
      <VideoCard
        title="Boolean Light"
        videoProps={{
          ...defaultVideoProps,
          light: true, // boolean instead of string
        }}
      />,
    );

    // Should render ReactPlayer since lightProp is not a string
    const videoElement = screen.getByTestId("react-player");
    expect(videoElement).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("calls onClick handler when clicked", () => {
    const handleClick = jest.fn();
    render(
      <VideoCard
        title="Clickable Video"
        videoProps={defaultVideoProps}
        onClick={handleClick}
      />,
    );

    const container = screen.getByTestId("video-card");
    container.click();

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
  });

  it("applies custom aspectRatio style", () => {
    render(
      <VideoCard
        title="Custom Aspect"
        videoProps={defaultVideoProps}
        aspectRatio="16/9"
      />,
    );

    const container = screen.getByTestId("video-card");
    expect(container).toHaveStyle({ aspectRatio: "16/9" });
  });

  it("uses default aspectRatio when not provided", () => {
    render(<VideoCard title="Default Aspect" videoProps={defaultVideoProps} />);

    const container = screen.getByTestId("video-card");
    expect(container).toHaveStyle({ aspectRatio: "3/4" });
  });

  it("uses fallback alt text when title is empty", () => {
    render(
      <VideoCard
        title=""
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
      />,
    );

    const thumbImg = screen.getByAltText("video thumbnail");
    expect(thumbImg).toBeInTheDocument();
  });

  it("uses fallback alt text when title is undefined", () => {
    render(
      <VideoCard
        title={undefined}
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
      />,
    );

    const thumbImg = screen.getByAltText("video thumbnail");
    expect(thumbImg).toBeInTheDocument();
  });

  it("renders thumbnail without thumbnailIcon when thumbnailIcon not provided", () => {
    render(
      <VideoCard
        title="Thumbnail No Icon"
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
        // No thumbnailIcon prop provided
      />,
    );

    // Should render thumbnail image
    const thumbImg = screen.getByAltText("Thumbnail No Icon");
    expect(thumbImg).toBeInTheDocument();

    // Should NOT render thumbnailIcon overlay
    expect(
      screen.queryByTestId("video-thumbnail-icon"),
    ).not.toBeInTheDocument();
  });

  it("renders thumbnail with undefined thumbnailIcon", () => {
    render(
      <VideoCard
        title="Thumbnail Undefined Icon"
        videoProps={{
          ...defaultVideoProps,
          light: "https://example.com/thumb.jpg",
        }}
        thumbnailIcon={undefined}
      />,
    );

    // Should render thumbnail image
    const thumbImg = screen.getByAltText("Thumbnail Undefined Icon");
    expect(thumbImg).toBeInTheDocument();

    // Should NOT render thumbnailIcon overlay when thumbnailIcon is undefined
    expect(
      screen.queryByTestId("video-thumbnail-icon"),
    ).not.toBeInTheDocument();
  });

  it("renders without description when description is undefined", () => {
    render(
      <VideoCard
        title="No Description"
        videoProps={defaultVideoProps}
        description={undefined}
      />,
    );

    expect(screen.getByText("No Description")).toBeInTheDocument();
    // The description div should still render but be empty
    const container = screen.getByTestId("video-card");
    expect(container).toBeInTheDocument();
  });

  it("renders subTitle when provided", () => {
    render(
      <VideoCard
        title="Test Video"
        subTitle="Test Subtitle"
        videoProps={defaultVideoProps}
      />,
    );

    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
  });

  it("does not render subTitle section when subTitle is not provided", () => {
    render(<VideoCard title="Test Video" videoProps={defaultVideoProps} />);

    expect(screen.queryByText("Test Subtitle")).not.toBeInTheDocument();
  });

  it("does not render subTitle section when subTitle is empty string", () => {
    render(
      <VideoCard
        title="Test Video"
        subTitle=""
        videoProps={defaultVideoProps}
      />,
    );

    // Empty string is falsy, so the subTitle wrapper should not render
    const container = screen.getByTestId("video-card");
    const allTextElements = container.querySelectorAll(
      ".text-fs-120.text-white",
    );
    // Should have no subTitle wrapper (only description wrapper if description exists)
    expect(allTextElements.length).toBe(0);
  });

  it("handles long subTitle text overflow", () => {
    const longSubTitle =
      "This is a very long subtitle text that should demonstrate text overflow behavior and ellipsis functionality for the subtitle section";

    render(
      <VideoCard
        title="Test Video"
        subTitle={longSubTitle}
        videoProps={defaultVideoProps}
      />,
    );

    const subTitleElement = screen.getByText(longSubTitle);
    expect(subTitleElement).toHaveClass(
      "overflow-hidden",
      "text-ellipsis",
      "whitespace-nowrap",
    );
  });

  it("renders subTitle alongside title, description and value", () => {
    render(
      <VideoCard
        title="Test Video"
        description="Test Description"
        value="100"
        subTitle="Test Subtitle"
        videoProps={defaultVideoProps}
      />,
    );

    expect(screen.getByText("Test Video")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
  });
});
