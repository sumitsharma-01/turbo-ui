import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MediaSlider from "./index";

// Mock ReactPlayer
jest.mock("react-player", () => {
  return React.forwardRef<
    HTMLVideoElement,
    React.VideoHTMLAttributes<HTMLVideoElement> & {
      playing?: boolean;
    }
  >((props, ref) => {
    const { src, onTimeUpdate, playing, ...rest } = props;
    const videoRef = React.useRef<HTMLVideoElement>(null);

    React.useEffect(() => {
      if (ref && videoRef.current) {
        if (typeof ref === "function") {
          ref(videoRef.current);
        } else {
          ref.current = videoRef.current;
        }
      }
    }, [ref]);

    return (
      <video
        ref={videoRef}
        src={src}
        onTimeUpdate={onTimeUpdate}
        data-playing={playing}
        {...rest}
      />
    );
  });
});

// Mock Slider
jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    onView,
  }: {
    children?: React.ReactNode;
    onView?: (index: number) => void;
  }) {
    React.useEffect(() => {
      if (onView) {
        onView(0);
      }
    }, [onView]);
    return <div data-testid="slider">{children}</div>;
  };
});

const mockItems = [
  {
    id: "img-1",
    media: {
      id: "image-1",
      alt: "Test Image",
      url: "https://example.com/image.jpg",
      type: "image" as const,
      fallbackUrl: "https://example.com/fallback.jpg",
      lazy: true,
    },
  },
  {
    id: "video-1",
    media: {
      id: "video-1",
      alt: "Test Video",
      url: "https://example.com/video.mp4",
      videoUrl: "https://example.com/video.mp4",
      type: "video" as const,
      fallbackUrl: "https://example.com/fallback.jpg",
      lazy: true,
    },
  },
];

describe("MediaSlider", () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
  });

  it("renders without crashing", () => {
    render(<MediaSlider items={mockItems} />);
    expect(screen.getByAltText("Test Image")).toBeInTheDocument();
  });

  it("renders images with correct attributes", () => {
    render(<MediaSlider items={mockItems} />);
    const image = screen.getByAltText("Test Image");
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
    expect(image).toHaveAttribute("loading", "eager"); // First item gets eager loading
    expect(image).toHaveClass("w-full h-full object-cover");
  });

  it("renders first item with eager loading and subsequent items with lazy loading", () => {
    const multipleItems = [
      ...mockItems,
      {
        id: "img-2",
        media: {
          id: "image-2",
          alt: "Second Image",
          url: "https://example.com/image2.jpg",
          type: "image" as const,
          fallbackUrl: "https://example.com/fallback2.jpg",
          lazy: true,
        },
      },
    ];

    render(<MediaSlider items={multipleItems} />);

    const firstImage = screen.getByAltText("Test Image");
    const secondImage = screen.getByAltText("Second Image");

    expect(firstImage).toHaveAttribute("loading", "eager");
    expect(secondImage).toHaveAttribute("loading", "lazy");
  });

  it("renders videos with correct attributes", () => {
    render(<MediaSlider items={mockItems} />);
    const video = document.querySelector("video");
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute("src", "https://example.com/video.mp4");
    expect(video).toHaveClass("!object-cover");
  });

  it("handles image load error by using fallback URL", () => {
    render(<MediaSlider items={mockItems} />);
    const image = screen.getByAltText("Test Image");
    fireEvent.error(image);
    expect(image).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("applies custom aspect ratio", () => {
    const { container } = render(
      <MediaSlider
        items={mockItems}
        configuration={{ aspectRatioValue: "16/9" }}
      />,
    );
    // Check the first media card div which has the aspect ratio style
    const mediaCard = container.querySelector(".overflow-hidden");
    expect(mediaCard).toHaveStyle({ aspectRatio: "16/9" });
  });

  it("calls onView callback when slide changes", () => {
    const onView = jest.fn();
    render(<MediaSlider items={mockItems} onView={onView} />);
    expect(onView).toHaveBeenCalledWith(mockItems[0], 0);
  });

  it("tracks video progress and calls onWatch", () => {
    const onWatch = jest.fn();
    const { container } = render(
      <MediaSlider items={mockItems} onWatch={onWatch} />,
    );

    // Mock video properties and trigger timeupdate
    const video = container.querySelector("video");
    if (video) {
      Object.defineProperty(video, "currentTime", {
        value: 10,
        writable: true,
        configurable: true,
      });
      Object.defineProperty(video, "duration", {
        value: 50,
        writable: true,
        configurable: true,
      });

      fireEvent.timeUpdate(video);
      expect(onWatch).toHaveBeenCalledWith(mockItems[1], 20);
    }
  });

  it("handles video progress at different thresholds", () => {
    const onWatch = jest.fn();
    const { container } = render(
      <MediaSlider items={mockItems} onWatch={onWatch} />,
    );

    const video = container.querySelector("video");
    if (video) {
      const thresholds = [0, 20, 40, 60, 80, 95];

      // Define properties once with writable and configurable
      Object.defineProperty(video, "currentTime", {
        value: 0,
        writable: true,
        configurable: true,
      });
      Object.defineProperty(video, "duration", {
        value: 50,
        writable: true,
        configurable: true,
      });

      thresholds.forEach((threshold) => {
        video.currentTime = (threshold / 100) * 50;
        fireEvent.timeUpdate(video);
      });

      expect(onWatch).toHaveBeenCalledTimes(6);
      expect(onWatch).toHaveBeenLastCalledWith(mockItems[1], 100);
    }
  });

  it("does not call onWatch for same threshold multiple times", () => {
    const onWatch = jest.fn();
    const { container } = render(
      <MediaSlider items={mockItems} onWatch={onWatch} />,
    );

    const video = container.querySelector("video");
    if (video) {
      Object.defineProperty(video, "currentTime", {
        value: 10,
        writable: true,
        configurable: true,
      });
      Object.defineProperty(video, "duration", {
        value: 50,
        writable: true,
        configurable: true,
      });

      // Fire multiple timeupdate events at same threshold
      fireEvent.timeUpdate(video);
      fireEvent.timeUpdate(video);
      fireEvent.timeUpdate(video);

      expect(onWatch).toHaveBeenCalledTimes(1);
      expect(onWatch).toHaveBeenCalledWith(mockItems[1], 20);
    }
  });

  it("handles missing onWatch prop", () => {
    const { container } = render(<MediaSlider items={mockItems} />);
    const video = container.querySelector("video");

    if (video) {
      Object.defineProperty(video, "currentTime", {
        value: 10,
        writable: true,
        configurable: true,
      });
      Object.defineProperty(video, "duration", {
        value: 50,
        writable: true,
        configurable: true,
      });

      // Should not throw error
      expect(() => fireEvent.timeUpdate(video)).not.toThrow();
    }
  });

  it("handles missing video duration", () => {
    const onWatch = jest.fn();
    const { container } = render(
      <MediaSlider items={mockItems} onWatch={onWatch} />,
    );

    const video = container.querySelector("video");
    if (video) {
      Object.defineProperty(video, "currentTime", {
        value: 10,
        writable: true,
        configurable: true,
      });
      Object.defineProperty(video, "duration", {
        value: 0,
        writable: true,
        configurable: true,
      });

      fireEvent.timeUpdate(video);
      expect(onWatch).not.toHaveBeenCalled();
    }
  });

  it("renders with default aspect ratio when configuration is not provided", () => {
    const { container } = render(<MediaSlider items={mockItems} />);
    // Check the first media card div which has the aspect ratio style
    const mediaCard = container.querySelector(".overflow-hidden");
    expect(mediaCard).toHaveStyle({ aspectRatio: "3/4" });
  });

  describe("ImageLoader functionality", () => {
    const MockImageLoader = jest.fn(
      ({ src, alt, className, loading, onError, ...props }) => (
        <img
          {...props}
          src={src}
          alt={alt}
          className={`${className} custom-loader`}
          loading={loading}
          onError={onError}
          data-testid="custom-image-loader"
        />
      ),
    );

    beforeEach(() => {
      MockImageLoader.mockClear();
    });

    it("uses ImageLoader for regular images when provided", () => {
      render(<MediaSlider items={mockItems} ImageLoader={MockImageLoader} />);

      const customImage = screen.getByTestId("custom-image-loader");
      expect(customImage).toBeInTheDocument();
      expect(customImage).toHaveClass("custom-loader");
      expect(MockImageLoader).toHaveBeenCalledWith(
        expect.objectContaining({
          src: "https://example.com/image.jpg",
          alt: "Test Image",
          loading: "eager", // First item gets eager loading
          className: "w-full h-full object-cover",
        }),
        expect.any(Object),
      );
    });

    it("uses ImageLoader for video thumbnails when provided", () => {
      const videoItems = [mockItems[1]]; // Only video item
      render(<MediaSlider items={videoItems} ImageLoader={MockImageLoader} />);

      const customImage = screen.getByTestId("custom-image-loader");
      expect(customImage).toBeInTheDocument();
      expect(customImage).toHaveClass("custom-loader");
      expect(MockImageLoader).toHaveBeenCalledWith(
        expect.objectContaining({
          src: "https://example.com/video.mp4",
          alt: "Test Video",
          loading: "eager", // Video thumbnails always get eager loading
          className: "w-full h-full object-cover",
        }),
        expect.any(Object),
      );
    });

    it("falls back to regular img tag when ImageLoader is not provided", () => {
      render(<MediaSlider items={mockItems} />);

      const regularImage = screen.getByAltText("Test Image");
      expect(regularImage.tagName).toBe("IMG");
      expect(regularImage).not.toHaveClass("custom-loader");
    });

    it("passes correct loading attribute to ImageLoader based on item index", () => {
      const multipleItems = [
        mockItems[0], // First item - should be eager
        {
          id: "img-2",
          media: {
            id: "image-2",
            alt: "Second Image",
            url: "https://example.com/image2.jpg",
            type: "image" as const,
            fallbackUrl: "https://example.com/fallback2.jpg",
            lazy: true,
          },
        }, // Second item - should be lazy
      ];

      render(
        <MediaSlider items={multipleItems} ImageLoader={MockImageLoader} />,
      );

      // Check that ImageLoader was called with correct loading attributes
      expect(MockImageLoader).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({
          loading: "eager", // First item
        }),
        expect.any(Object),
      );

      expect(MockImageLoader).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({
          loading: "lazy", // Second item
        }),
        expect.any(Object),
      );
    });

    it("handles error callback through ImageLoader", () => {
      const onErrorSpy = jest.fn();
      const ImageLoaderWithError = ({ onError, ...props }) => (
        <img
          {...props}
          data-testid="custom-image-loader"
          onError={(e) => {
            onError?.(e);
            onErrorSpy();
          }}
        />
      );

      render(
        <MediaSlider items={mockItems} ImageLoader={ImageLoaderWithError} />,
      );

      const customImage = screen.getByTestId("custom-image-loader");
      fireEvent.error(customImage);

      expect(onErrorSpy).toHaveBeenCalled();
      expect(customImage).toHaveAttribute(
        "src",
        "https://example.com/fallback.jpg",
      );
    });

    it("wraps video thumbnails in a container div", () => {
      const videoItems = [mockItems[1]]; // Only video item
      const { container } = render(
        <MediaSlider items={videoItems} ImageLoader={MockImageLoader} />,
      );

      // Check that the thumbnail is wrapped in a div with the correct classes
      const thumbnailWrapper = container.querySelector(
        ".w-full.h-full.object-cover",
      );
      expect(thumbnailWrapper).toBeInTheDocument();
      expect(thumbnailWrapper?.tagName).toBe("DIV");

      // Check that the ImageLoader is inside the wrapper
      const customImage = screen.getByTestId("custom-image-loader");
      expect(thumbnailWrapper).toContainElement(customImage);
    });
  });
});
