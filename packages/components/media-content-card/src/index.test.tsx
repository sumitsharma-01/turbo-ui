import type React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MediaContentCard from "./index";

jest.mock("@cspl/link-button", () => ({
  __esModule: true,
  default: ({
    widgetHeader,
    onLinkClick,
  }: {
    widgetHeader?: {
      cta?: {
        text?: string;
        leadingIcon?: string;
        trailingIcon?: string;
        redirection?: { data?: { url?: string; target?: string } };
      };
    };
    onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  }) => (
    <a
      data-testid="mock-link-button-anchor"
      href={widgetHeader?.cta?.redirection?.data?.url}
      target={widgetHeader?.cta?.redirection?.data?.target}
      onClick={onLinkClick}
    >
      {widgetHeader?.cta?.leadingIcon && (
        <span data-testid="mock-leading-icon">
          {widgetHeader.cta.leadingIcon}
        </span>
      )}
      <span>{widgetHeader?.cta?.text}</span>
      {widgetHeader?.cta?.trailingIcon && (
        <span data-testid="mock-trailing-icon">
          {widgetHeader.cta.trailingIcon}
        </span>
      )}
    </a>
  ),
}));

jest.mock("@cspl/loader", () => ({
  __esModule: true,
  default: ({
    size = "md",
    color = "primary",
  }: {
    size?: "sm" | "md" | "lg" | "xl";
    color?: "primary" | "white" | "dark";
  }) => (
    <div
      data-testid="mock-loader"
      data-size={size}
      data-color={color}
      role="status"
      aria-label="Loading"
    />
  ),
}));

const baseProps = {
  title: { text: "Test Title", icon: { name: "star" } },
  description: { text: "Test description" },
};

describe("MediaContentCard", () => {
  it("renders title and mandatory description", () => {
    render(<MediaContentCard {...baseProps} />);

    expect(screen.getByTestId("card-title")).toHaveTextContent("Test Title");
    expect(screen.getByTestId("card-description")).toHaveTextContent(
      "Test description",
    );
  });

  it("applies description styles", () => {
    render(
      <MediaContentCard
        {...baseProps}
        description={{ text: "Styled", color: "#00ff00", italics: true }}
      />,
    );

    const description = screen.getByTestId("card-description");
    expect(description).toHaveStyle({ color: "rgb(0, 255, 0)" });
    expect(description).toHaveStyle({ fontStyle: "italic" });
  });

  it("hides title icon and shows loader by default in loading state", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{ state: "loading", caption: "Loading" }}
      />,
    );

    expect(screen.queryByTestId("title-icon")).not.toBeInTheDocument();
    expect(screen.getByTestId("media-tile-loader")).toBeInTheDocument();
    expect(screen.getByTestId("mock-loader")).toHaveAttribute(
      "data-size",
      "sm",
    );
    expect(screen.getByTestId("mock-loader")).toHaveAttribute(
      "data-color",
      "dark",
    );
    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Loading",
    );
  });

  it("uses custom loader size and color in loading state", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loading",
          loadingIndicator: "loader",
          loaderSize: "lg",
          loaderColor: "white",
        }}
      />,
    );

    expect(screen.getByTestId("mock-loader")).toHaveAttribute(
      "data-size",
      "lg",
    );
    expect(screen.getByTestId("mock-loader")).toHaveAttribute(
      "data-color",
      "white",
    );
  });

  it("renders rotating loading icon when loadingIndicator is icon", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{ state: "loading", loadingIndicator: "icon" }}
      />,
    );

    const loadingIcon = screen.getByTestId("media-tile-loading-icon");
    expect(loadingIcon).toHaveClass("animate-spin");
    expect(screen.queryByTestId("media-tile-loader")).not.toBeInTheDocument();
  });

  it("renders upload state icon/caption with state defaulting to upload", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          icon: { name: "placeholder-generate-outline" },
          caption: "Upload",
        }}
      />,
    );

    expect(screen.getByTestId("media-tile")).toBeInTheDocument();
    expect(screen.getByTestId("media-tile-icon")).toBeInTheDocument();
    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Upload",
    );
    expect(screen.getByTestId("title-icon")).toBeInTheDocument();
  });

  it("handles file upload in upload state with custom accepted types", () => {
    const onFileUpload = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "upload",
          icon: { name: "placeholder-generate-outline", color: "#0000ff" },
          caption: "Upload",
          onFileUpload,
          acceptedFileTypes: "video/*",
        }}
      />,
    );

    const icon = screen.getByTestId("media-tile-icon");
    expect(icon).toHaveStyle({ color: "rgb(0, 0, 255)" });

    const file = new File(["video"], "clip.mp4", { type: "video/mp4" });
    const input = screen.getByTestId(
      "media-tile-file-input",
    ) as HTMLInputElement;
    expect(input).toHaveAttribute("accept", "video/*");

    Object.defineProperty(input, "files", {
      value: [file],
      configurable: true,
    });

    fireEvent.change(input);
    expect(onFileUpload).toHaveBeenCalledWith(file);
  });

  it("does not call upload handler when no file is selected", () => {
    const onFileUpload = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{ state: "upload", onFileUpload, caption: "Upload" }}
      />,
    );

    const input = screen.getByTestId(
      "media-tile-file-input",
    ) as HTMLInputElement;
    expect(input).toHaveAttribute("accept", "image/*,video/*");

    Object.defineProperty(input, "files", {
      value: [],
      configurable: true,
    });

    fireEvent.change(input);
    expect(onFileUpload).not.toHaveBeenCalled();
  });

  it("does not render file input when upload handler is missing", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "upload",
          icon: { name: "placeholder-generate-outline" },
        }}
      />,
    );

    expect(
      screen.queryByTestId("media-tile-file-input"),
    ).not.toBeInTheDocument();
  });

  it("renders loaded image with default alt and without custom loader", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loaded",
          imageUrl: "https://example.com/image.jpg",
        }}
      />,
    );

    const image = screen.getByRole("img") as HTMLImageElement;
    expect(image.src).toContain("https://example.com/image.jpg");
    expect(image.alt).toBe("Media");
  });

  it("uses custom ImageLoader when provided", () => {
    const CustomLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <div data-testid="custom-image-loader" className={className}>
        {src}-{alt}
      </div>
    );

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loaded",
          imageUrl: "https://example.com/custom.jpg",
          alt: "Custom",
          ImageLoader: CustomLoader,
        }}
      />,
    );

    expect(screen.getByTestId("custom-image-loader")).toHaveTextContent(
      "https://example.com/custom.jpg-Custom",
    );
  });

  it("renders loaded video variant when videoUrl is provided", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loaded",
          videoUrl: "https://example.com/video.mp4",
          alt: "Preview video",
        }}
      />,
    );

    const video = screen.getByTestId("media-tile-video") as HTMLVideoElement;
    expect(video).toHaveAttribute("src", "https://example.com/video.mp4");
    expect(video).toHaveAttribute("aria-label", "Preview video");
  });

  it("uses default video aria label when alt is not provided", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loaded",
          videoUrl: "https://example.com/video.mp4",
        }}
      />,
    );

    expect(screen.getByTestId("media-tile-video")).toHaveAttribute(
      "aria-label",
      "Media video",
    );
  });

  it("falls back to icon content when loaded state has no media urls", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loaded",
          icon: { name: "placeholder-generate-outline" },
          caption: "No media",
        }}
      />,
    );

    expect(screen.getByTestId("media-tile-icon")).toBeInTheDocument();
    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "No media",
    );
  });

  it("renders preview state with video and overlay button", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          videoUrl: "https://example.com/preview.mp4",
          alt: "Preview video",
          overlayAction: {
            icon: { name: "video-camera-movie-play-outline", color: "#ff00ff" },
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    const video = screen.getByTestId("media-tile-video");
    expect(video).toHaveAttribute("src", "https://example.com/preview.mp4");
    expect(video).toHaveAttribute("aria-label", "Preview video");

    fireEvent.click(screen.getByTestId("overlay-button"));
    expect(onOverlayClick).toHaveBeenCalledTimes(1);

    const overlayIcon = screen.getByTestId("overlay-button").querySelector("i");
    expect(overlayIcon).toHaveStyle({ color: "rgb(255, 0, 255)" });
  });

  it("renders preview overlay icon without custom color", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          caption: "Preview",
          overlayAction: {
            icon: { name: "video-camera-movie-play-outline" },
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    fireEvent.click(screen.getByTestId("overlay-button"));
    expect(onOverlayClick).toHaveBeenCalledTimes(1);
  });

  it("renders edit state without overlay when handler is missing", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{ state: "edit", caption: "Editable" }}
      />,
    );

    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Editable",
    );
    expect(screen.queryByTestId("overlay-button")).not.toBeInTheDocument();
  });

  it("renders shared LinkButton, supports icon mapping, and handles click", () => {
    const onLinkClick = jest.fn((e: React.MouseEvent<HTMLAnchorElement>) =>
      e.preventDefault(),
    );

    render(
      <MediaContentCard
        {...baseProps}
        linkButton={{
          onLinkClick,
          widgetHeader: {
            cta: {
              text: "Learn More",
              leadingIcon: "arrow-left-outline",
              trailingIcon: "chevron-right-outline",
              redirection: {
                data: {
                  url: "https://example.com",
                  target: "_blank",
                },
              },
            },
          },
        }}
      />,
    );

    const wrapper = screen.getByTestId("link-button");
    expect(wrapper).toBeInTheDocument();

    const link = screen.getByTestId("mock-link-button-anchor");
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.getByTestId("mock-leading-icon")).toHaveTextContent(
      "arrow-left-outline",
    );
    expect(screen.getByTestId("mock-trailing-icon")).toHaveTextContent(
      "chevron-right-outline",
    );

    fireEvent.click(link);
    expect(onLinkClick).toHaveBeenCalledTimes(1);
  });

  it("uses fallback href when link button url is not provided", () => {
    render(
      <MediaContentCard
        {...baseProps}
        linkButton={{
          widgetHeader: { cta: { text: "Fallback Link" } },
        }}
      />,
    );

    const link = screen.getByTestId("mock-link-button-anchor");
    expect(link).not.toHaveAttribute("href");
    expect(() => fireEvent.click(link)).not.toThrow();
  });

  it("handles interactive and non-interactive card behavior", () => {
    const onCardClick = jest.fn();
    const { rerender } = render(
      <MediaContentCard
        {...baseProps}
        onClick={onCardClick}
        className="custom"
      />,
    );

    const interactiveCard = screen.getByTestId("media-content-card");
    expect(interactiveCard).toHaveAttribute("role", "button");
    expect(interactiveCard).toHaveAttribute("tabIndex", "0");
    expect(interactiveCard).toHaveClass("custom");

    fireEvent.click(interactiveCard);
    expect(onCardClick).toHaveBeenCalledTimes(1);

    rerender(<MediaContentCard {...baseProps} />);
    const nonInteractiveCard = screen.getByTestId("media-content-card");
    expect(nonInteractiveCard).not.toHaveAttribute("role");
    expect(nonInteractiveCard).not.toHaveAttribute("tabIndex");
    fireEvent.click(nonInteractiveCard);
  });

  it("supports custom card test id and no optional media/link sections", () => {
    render(
      <MediaContentCard
        {...baseProps}
        title={{ text: "No Optional Sections", color: "#ff0000" }}
        data-testid="custom-media-card"
      />,
    );

    expect(screen.getByTestId("custom-media-card")).toBeInTheDocument();
    expect(screen.getByTestId("card-title")).toHaveStyle({
      color: "rgb(255, 0, 0)",
    });
    expect(screen.queryByTestId("media-tile")).not.toBeInTheDocument();
    expect(screen.queryByTestId("link-button")).not.toBeInTheDocument();
  });

  it("applies custom color to title icon", () => {
    render(
      <MediaContentCard
        title={{
          text: "Colored Icon",
          icon: { name: "star", color: "#ff0000" },
        }}
        description={{ text: "Description" }}
      />,
    );

    expect(screen.getByTestId("title-icon")).toHaveStyle({
      color: "rgb(255, 0, 0)",
    });
  });

  it("renders loading state with custom icon instead of default", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loading",
          loadingIndicator: "icon",
          icon: { name: "car-filled", color: "#00ff00" },
        }}
      />,
    );

    const loadingIcon = screen.getByTestId("media-tile-loading-icon");
    expect(loadingIcon).toHaveClass("animate-spin");
    expect(loadingIcon).toHaveStyle({ color: "rgb(0, 255, 0)" });
  });

  it("renders preview state with image and overlay button", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          imageUrl: "https://example.com/preview.jpg",
          alt: "Preview image",
          overlayAction: {
            icon: { name: "edit-outline" },
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/preview.jpg");
    expect(image).toHaveAttribute("alt", "Preview image");

    expect(screen.getByTestId("overlay-button")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("overlay-button"));
    expect(onOverlayClick).toHaveBeenCalledTimes(1);
  });

  it("renders preview state with custom ImageLoader", () => {
    const CustomLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <div data-testid="custom-preview-loader" className={className}>
        {src}-{alt}
      </div>
    );

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          imageUrl: "https://example.com/custom.jpg",
          alt: "Custom preview",
          ImageLoader: CustomLoader,
          overlayAction: {
            icon: { name: "play-outline" },
            onClick: jest.fn(),
          },
        }}
      />,
    );

    expect(screen.getByTestId("custom-preview-loader")).toHaveTextContent(
      "https://example.com/custom.jpg-Custom preview",
    );
    expect(screen.getByTestId("overlay-button")).toBeInTheDocument();
  });

  it("renders preview state with caption when no media urls provided", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          caption: "Preview caption",
          overlayAction: {
            icon: { name: "video-camera-movie-play-outline" },
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Preview caption",
    );
    expect(screen.getByTestId("overlay-button")).toBeInTheDocument();
  });

  it("renders preview state without overlay when handler is missing", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          videoUrl: "https://example.com/video.mp4",
        }}
      />,
    );

    expect(screen.getByTestId("media-tile-video")).toBeInTheDocument();
    expect(screen.queryByTestId("overlay-button")).not.toBeInTheDocument();
  });

  it("renders edit state with caption but no overlay action", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "edit",
          caption: "Edit caption",
        }}
      />,
    );

    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Edit caption",
    );
    expect(screen.queryByTestId("overlay-button")).not.toBeInTheDocument();
  });

  it("renders loading state with caption", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "loading",
          loadingIndicator: "icon",
          caption: "Processing...",
        }}
      />,
    );

    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Processing...",
    );
    expect(screen.getByTestId("media-tile-loading-icon")).toBeInTheDocument();
  });

  it("renders upload state without icon but with caption", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "upload",
          caption: "Upload file",
        }}
      />,
    );

    expect(screen.queryByTestId("media-tile-icon")).not.toBeInTheDocument();
    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Upload file",
    );
  });

  it("renders without mediaTile prop", () => {
    render(<MediaContentCard {...baseProps} />);

    expect(screen.queryByTestId("media-tile")).not.toBeInTheDocument();
    expect(screen.getByTestId("card-title")).toBeInTheDocument();
    expect(screen.getByTestId("card-description")).toBeInTheDocument();
  });

  it("renders link button with all optional props", () => {
    const onLinkClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        linkButton={{
          onLinkClick,
          size: "lg",
          tone: "brand",
          disabled: false,
          underline: false,
          widgetHeader: {
            cta: {
              text: "Full Link",
              leadingIcon: "arrow-left-outline",
              trailingIcon: "chevron-right-outline",
              redirection: {
                data: {
                  url: "https://example.com",
                  target: "_self",
                },
              },
            },
          },
        }}
      />,
    );

    expect(screen.getByTestId("link-button")).toBeInTheDocument();
  });

  it("renders overlay action without icon", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          overlayAction: {
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    const button = screen.getByTestId("overlay-button");
    expect(button.querySelector("i")).not.toBeInTheDocument();
    fireEvent.click(button);
    expect(onOverlayClick).toHaveBeenCalledTimes(1);
  });

  it("renders preview state with image without custom ImageLoader", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          imageUrl: "https://example.com/image.jpg",
          alt: "Preview image",
          overlayAction: {
            icon: { name: "edit-outline" },
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
    expect(image).toHaveAttribute("alt", "Preview image");
    expect(screen.getByTestId("overlay-button")).toBeInTheDocument();
  });

  it("renders edit state with overlay action and icon", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "edit",
          caption: "Edit with overlay",
          overlayAction: {
            icon: { name: "edit-outline", color: "#ff0000" },
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    expect(screen.getByTestId("media-tile-caption")).toHaveTextContent(
      "Edit with overlay",
    );
    const button = screen.getByTestId("overlay-button");
    expect(button).toBeInTheDocument();

    const icon = button.querySelector("i");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveStyle({ color: "rgb(255, 0, 0)" });

    fireEvent.click(button);
    expect(onOverlayClick).toHaveBeenCalledTimes(1);
  });

  it("renders preview state with ImageLoader without alt text", () => {
    const CustomLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <div data-testid="custom-loader-no-alt" className={className}>
        {src}-{alt}
      </div>
    );

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          imageUrl: "https://example.com/image.jpg",
          ImageLoader: CustomLoader,
          overlayAction: {
            icon: { name: "play-outline" },
            onClick: jest.fn(),
          },
        }}
      />,
    );

    expect(screen.getByTestId("custom-loader-no-alt")).toHaveTextContent(
      "https://example.com/image.jpg-Media",
    );
  });

  it("renders edit state with overlay icon without color", () => {
    const onOverlayClick = jest.fn();

    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "edit",
          caption: "Edit no color",
          overlayAction: {
            icon: { name: "edit-outline" },
            onClick: onOverlayClick,
          },
        }}
      />,
    );

    const button = screen.getByTestId("overlay-button");
    const icon = button.querySelector("i");
    expect(icon).toBeInTheDocument();
    expect(icon).not.toHaveAttribute("style");
  });

  it("renders preview state with image without alt text and no ImageLoader", () => {
    render(
      <MediaContentCard
        {...baseProps}
        mediaTile={{
          state: "preview",
          imageUrl: "https://example.com/image.jpg",
          overlayAction: {
            icon: { name: "play-outline" },
            onClick: jest.fn(),
          },
        }}
      />,
    );

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
    expect(image).toHaveAttribute("alt", "Media");
  });
});
