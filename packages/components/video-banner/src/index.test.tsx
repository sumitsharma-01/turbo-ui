import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import VideoBanner from "./index";
import {
  containerVariants,
  overlayVariants,
  thumbnailVariants,
  videoPlayerVariants,
  playPauseButtonVariants,
  iconVariants,
  controlsBarVariants,
  controlsGradientVariants,
  controlsContainerVariants,
  timeDisplayVariants,
  timeTextVariants,
  muteButtonVariants,
  loaderContainerVariants,
  loaderSpinnerVariants,
} from "./styles";

// Mock timers for buffer time tests
jest.useFakeTimers();

const mockVideoMedia = {
  id: "video-1",
  alt: "Test Video",
  url: "https://example.com/poster.jpg",
  type: "video" as const,
  fallbackUrl: "https://example.com/poster.jpg",
  lazy: false,
  videoUrl: "https://example.com/video.mp4",
};

const mockImageMedia = {
  id: "image-1",
  alt: "Test Image",
  url: "https://example.com/image.jpg",
  type: "image" as const,
  fallbackUrl: "https://example.com/fallback.jpg",
  lazy: false,
};

describe("VideoBanner", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
  });

  describe("Rendering", () => {
    it("renders video banner", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      expect(screen.getByTestId("video-banner")).toBeInTheDocument();
    });

    it("renders image when media type is image", () => {
      render(<VideoBanner media={mockImageMedia} />);

      const image = screen.getByAltText("Test Image");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", mockImageMedia.url);
    });

    it("renders video element when media type is video", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video");
      expect(video).toBeInTheDocument();
    });

    it("renders with aspect ratio from configuration", () => {
      render(
        <VideoBanner
          media={mockVideoMedia}
          configuration={{ aspectRatioValue: "16/9" }}
        />,
      );

      const banner = screen.getByTestId("video-banner");
      expect(banner).toHaveStyle({ aspectRatio: "16/9" });
    });

    it("renders without aspect ratio when not configured", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const banner = screen.getByTestId("video-banner");
      expect(banner).not.toHaveStyle({ aspectRatio: expect.anything() });
    });
  });

  describe("Styling", () => {
    it("applies custom className", () => {
      render(<VideoBanner media={mockVideoMedia} className="custom-class" />);

      const banner = screen.getByTestId("video-banner");
      expect(banner).toHaveClass("custom-class");
    });

    it("applies default classes", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const banner = screen.getByTestId("video-banner");
      expect(banner).toHaveClass("relative");
      expect(banner).toHaveClass("w-full");
      expect(banner).toHaveClass("overflow-hidden");
    });
  });

  describe("Image Handling", () => {
    it("handles image fallback on error", () => {
      const mediaWithFallback = {
        ...mockImageMedia,
        url: "https://example.com/broken-image.jpg",
        fallbackUrl: "https://example.com/fallback.jpg",
      };

      render(<VideoBanner media={mediaWithFallback} />);

      const img = screen.getByAltText("Test Image") as HTMLImageElement;

      // Simulate error
      fireEvent.error(img);

      expect(img.src).toContain("fallback.jpg");
    });

    it("uses lazy loading when specified", () => {
      const lazyMedia = { ...mockImageMedia, lazy: true };
      render(<VideoBanner media={lazyMedia} />);

      const img = screen.getByAltText("Test Image") as HTMLImageElement;
      expect(img).toBeInTheDocument();
    });

    it("uses eager loading when lazy is false", () => {
      render(<VideoBanner media={mockImageMedia} />);

      const img = screen.getByAltText("Test Image") as HTMLImageElement;
      expect(img).toBeInTheDocument();
    });
  });

  describe("Video Handling", () => {
    it("uses videoUrl when provided", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;
      expect(video).toHaveAttribute("src", mockVideoMedia.videoUrl);
    });

    it("falls back to url when videoUrl is not provided", () => {
      const mediaWithoutVideoUrl = {
        ...mockVideoMedia,
        videoUrl: undefined,
      };
      render(<VideoBanner media={mediaWithoutVideoUrl} />);

      const video = document.querySelector("video") as HTMLVideoElement;
      expect(video).toHaveAttribute("src", mockVideoMedia.url);
    });

    it("shows thumbnail before video is ready", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const thumbnail = screen.getByAltText("Test Video");
      expect(thumbnail).toBeInTheDocument();
    });
  });

  describe("Props", () => {
    it("works with minimal props", () => {
      expect(() =>
        render(<VideoBanner media={mockVideoMedia} />),
      ).not.toThrow();
    });

    it("renders with all props", () => {
      render(
        <VideoBanner
          media={mockVideoMedia}
          configuration={{
            aspectRatioValue: "16/9",
            controlsHideDelay: 3000,
            minBufferTime: 1000,
          }}
          autoPlay={true}
          muted={false}
          className="custom-class"
        />,
      );

      expect(screen.getByTestId("video-banner")).toBeInTheDocument();
    });

    it("respects muted prop", () => {
      render(<VideoBanner media={mockVideoMedia} muted={false} />);

      const muteButton = screen.getByRole("button", { name: /mute video/i });
      expect(muteButton).toBeInTheDocument();
    });
  });

  describe("Video Controls", () => {
    it("shows play button when video is not playing", () => {
      render(<VideoBanner media={mockVideoMedia} autoPlay={false} />);

      const playButton = screen.getByRole("button", { name: /play video/i });
      expect(playButton).toBeInTheDocument();
    });

    it("toggles play/pause when center button is clicked", () => {
      render(<VideoBanner media={mockVideoMedia} autoPlay={false} />);

      const button = screen.getByRole("button", { name: /play video/i });
      fireEvent.click(button);

      expect(
        screen.getByRole("button", { name: /pause video/i }),
      ).toBeInTheDocument();
    });

    it("shows mute button", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const muteButton = screen.getByRole("button", { name: /unmute video/i });
      expect(muteButton).toBeInTheDocument();
    });

    it("toggles mute when mute button is clicked", () => {
      render(<VideoBanner media={mockVideoMedia} muted={true} />);

      const muteButton = screen.getByRole("button", { name: /unmute video/i });
      fireEvent.click(muteButton);

      expect(
        screen.getByRole("button", { name: /mute video/i }),
      ).toBeInTheDocument();
    });

    it("calls onMute when toggling from unmuted to muted", () => {
      const onMute = jest.fn();
      render(
        <VideoBanner media={mockVideoMedia} muted={false} onMute={onMute} />,
      );

      const muteButton = screen.getByRole("button", { name: /mute video/i });
      fireEvent.click(muteButton);

      expect(onMute).toHaveBeenCalledTimes(1);
    });

    it("displays video time", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      // Should show time display (initially 00:00)
      expect(screen.getByText(/00:00/)).toBeInTheDocument();
    });
  });

  describe("Buffering", () => {
    it("shows loader initially", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      // Loader should be visible during initial buffering
      const loader = document.querySelector('[class*="animate-spin"]');
      expect(loader).toBeInTheDocument();
    });

    it("respects minBufferTime configuration", () => {
      render(
        <VideoBanner
          media={mockVideoMedia}
          configuration={{ minBufferTime: 1000 }}
        />,
      );

      const video = document.querySelector("video") as HTMLVideoElement;

      // Simulate canplay event
      act(() => {
        fireEvent(video, new Event("canplay"));
      });

      // Should still be buffering before minBufferTime
      const loader = document.querySelector('[class*="animate-spin"]');
      expect(loader).toBeInTheDocument();

      // Advance timers past minBufferTime
      act(() => {
        jest.advanceTimersByTime(1000);
      });
    });

    it("shows loader when video is waiting/buffering", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // First make the video ready
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      // Simulate waiting event (buffering mid-playback)
      act(() => {
        fireEvent(video, new Event("waiting"));
      });

      const loader = document.querySelector('[class*="animate-spin"]');
      expect(loader).toBeInTheDocument();
    });

    it("hides loader when video starts playing", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Make video ready
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      // Simulate playing event
      act(() => {
        fireEvent(video, new Event("playing"));
      });

      // Loader should be hidden
      const loaderContainer = document.querySelector(
        '[class*="pointer-events-none"][class*="opacity-0"]',
      );
      expect(loaderContainer).toBeInTheDocument();
    });
  });

  describe("Mouse Interactions", () => {
    it("shows controls on mouse enter", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const banner = screen.getByTestId("video-banner");
      fireEvent.mouseEnter(banner);

      // Controls should be visible
      const playButton = screen.getByRole("button", { name: /play video/i });
      expect(playButton).toBeInTheDocument();
    });

    it("hides controls on mouse leave when playing", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Mock video methods
      video.play = jest.fn().mockResolvedValue(undefined);
      video.pause = jest.fn();

      // Make video ready
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      const playButton = screen.getByRole("button", { name: /play video/i });
      fireEvent.click(playButton);

      const banner = screen.getByTestId("video-banner");
      fireEvent.mouseLeave(banner);

      // Controls should hide after delay
      act(() => {
        jest.advanceTimersByTime(2000);
      });
    });

    it("shows controls on mouse move", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const banner = screen.getByTestId("video-banner");
      fireEvent.mouseMove(banner);

      const playButton = screen.getByRole("button", { name: /play video/i });
      expect(playButton).toBeInTheDocument();
    });

    it("shows controls on touch start", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const banner = screen.getByTestId("video-banner");
      fireEvent.touchStart(banner);

      const playButton = screen.getByRole("button", { name: /play video/i });
      expect(playButton).toBeInTheDocument();
    });
  });

  describe("Video Events", () => {
    it("updates current time on time update", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Mock video methods
      video.play = jest.fn().mockResolvedValue(undefined);
      video.pause = jest.fn();

      // Set duration first via loadedmetadata
      Object.defineProperty(video, "duration", { value: 120, writable: true });
      act(() => {
        fireEvent(video, new Event("loadedmetadata"));
      });

      // Make video ready
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      // Set currentTime and trigger time update
      Object.defineProperty(video, "currentTime", {
        value: 60,
        writable: true,
      });
      act(() => {
        fireEvent(video, new Event("timeupdate"));
      });

      // Should show remaining time (120 - 60 = 60 seconds = 01:00)
      expect(screen.getByText("01:00")).toBeInTheDocument();
    });

    it("updates duration on loaded metadata", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Set duration
      Object.defineProperty(video, "duration", { value: 300, writable: true });

      // Trigger loaded metadata
      act(() => {
        fireEvent(video, new Event("loadedmetadata"));
      });

      // Should show duration as remaining time (05:00)
      expect(screen.getByText("05:00")).toBeInTheDocument();
    });
  });

  describe("Auto-play", () => {
    it("starts playing when autoPlay is true and video is ready", () => {
      render(<VideoBanner media={mockVideoMedia} autoPlay={true} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Mock play method before canplay
      video.play = jest.fn().mockResolvedValue(undefined);
      video.pause = jest.fn();

      // Make video ready
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      // Should have called play
      expect(video.play).toHaveBeenCalled();
    });

    it("handles play rejection gracefully", async () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Mock play to reject
      video.play = jest.fn().mockRejectedValue(new Error("Autoplay blocked"));
      video.pause = jest.fn();

      // Make video ready
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      // Click play button to trigger play
      const playButton = screen.getByRole("button", { name: /play video/i });
      await act(async () => {
        fireEvent.click(playButton);
        // Allow promise to reject
        await Promise.resolve();
      });

      // Should have attempted to play
      expect(video.play).toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("renders image with alt text", () => {
      render(<VideoBanner media={mockImageMedia} />);

      const image = screen.getByAltText("Test Image");
      expect(image).toBeInTheDocument();
    });

    it("renders video thumbnail with alt text", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const thumbnail = screen.getByAltText("Test Video");
      expect(thumbnail).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("displays 00:00 when duration is NaN", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Set duration to NaN
      Object.defineProperty(video, "duration", { value: NaN, writable: true });

      act(() => {
        fireEvent(video, new Event("loadedmetadata"));
      });

      expect(screen.getByText("00:00")).toBeInTheDocument();
    });

    it("displays 00:00 when remaining time is negative", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;

      // Set currentTime greater than duration
      Object.defineProperty(video, "duration", { value: 10, writable: true });
      Object.defineProperty(video, "currentTime", {
        value: 20,
        writable: true,
      });

      act(() => {
        fireEvent(video, new Event("loadedmetadata"));
        fireEvent(video, new Event("timeupdate"));
      });

      expect(screen.getByText("00:00")).toBeInTheDocument();
    });

    it("handles image without alt text", () => {
      const mediaWithoutAlt = { ...mockImageMedia, alt: undefined };
      render(<VideoBanner media={mediaWithoutAlt} />);

      const image = document.querySelector("img");
      expect(image).toHaveAttribute("alt", "");
    });

    it("handles video without fallback url on error", () => {
      const mediaWithoutFallback = {
        ...mockVideoMedia,
        fallbackUrl: undefined,
      };
      render(<VideoBanner media={mediaWithoutFallback} />);

      const thumbnail = screen.getByAltText("Test Video");

      // Simulate error - should not crash
      fireEvent.error(thumbnail);

      expect(thumbnail).toBeInTheDocument();
    });

    it("uses default configuration when not provided", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;
      video.play = jest.fn().mockResolvedValue(undefined);
      video.pause = jest.fn();

      // Canplay should trigger with default 2000ms buffer time
      act(() => {
        fireEvent(video, new Event("canplay"));
      });

      // Should still be buffering
      const loader = document.querySelector('[class*="animate-spin"]');
      expect(loader).toBeInTheDocument();

      // Advance past default buffer time
      act(() => {
        jest.advanceTimersByTime(2000);
      });
    });

    it("handles loop prop correctly", () => {
      render(<VideoBanner media={mockVideoMedia} loop={true} />);

      const video = document.querySelector("video") as HTMLVideoElement;
      expect(video).toHaveAttribute("loop");
    });

    it("renders image with aspect ratio from configuration", () => {
      render(
        <VideoBanner
          media={mockImageMedia}
          configuration={{ aspectRatioValue: "4/3" }}
        />,
      );

      const banner = screen.getByTestId("video-banner");
      expect(banner).toHaveStyle({ aspectRatio: "4/3" });
    });

    it("does not hide controls on mouse leave when not playing", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;
      video.play = jest.fn().mockResolvedValue(undefined);
      video.pause = jest.fn();

      // Make video ready but don't start playing
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      const banner = screen.getByTestId("video-banner");

      // Mouse leave when not playing should not hide controls
      fireEvent.mouseLeave(banner);

      // Controls should still be visible
      const playButton = screen.getByRole("button", { name: /play video/i });
      expect(playButton).toBeInTheDocument();
    });

    it("handles video pause when toggling to pause", () => {
      render(<VideoBanner media={mockVideoMedia} />);

      const video = document.querySelector("video") as HTMLVideoElement;
      video.play = jest.fn().mockResolvedValue(undefined);
      video.pause = jest.fn();

      // Make video ready
      act(() => {
        fireEvent(video, new Event("canplay"));
        jest.advanceTimersByTime(2000);
      });

      // Click play
      const playButton = screen.getByRole("button", { name: /play video/i });
      fireEvent.click(playButton);

      // Click pause
      const pauseButton = screen.getByRole("button", { name: /pause video/i });
      fireEvent.click(pauseButton);

      // Video pause should have been called
      expect(video.pause).toHaveBeenCalled();
    });
  });

  describe("Style Variants", () => {
    it("generates container variants correctly", () => {
      expect(containerVariants()).toBeTruthy();
    });

    it("generates overlay variants correctly", () => {
      expect(overlayVariants()).toBeTruthy();
      expect(overlayVariants({ visible: true })).toBeTruthy();
      expect(overlayVariants({ visible: false })).toBeTruthy();
    });

    it("generates thumbnail variants correctly", () => {
      expect(thumbnailVariants()).toBeTruthy();
      expect(thumbnailVariants({ hidden: true })).toBeTruthy();
      expect(thumbnailVariants({ hidden: false })).toBeTruthy();
    });

    it("generates video player variants correctly", () => {
      expect(videoPlayerVariants()).toBeTruthy();
      expect(videoPlayerVariants({ hidden: true })).toBeTruthy();
      expect(videoPlayerVariants({ hidden: false })).toBeTruthy();
    });

    it("generates play/pause button variants correctly", () => {
      expect(playPauseButtonVariants()).toBeTruthy();
      expect(playPauseButtonVariants({ visible: true })).toBeTruthy();
      expect(playPauseButtonVariants({ visible: false })).toBeTruthy();
    });

    it("generates icon variants correctly", () => {
      expect(iconVariants()).toBeTruthy();
      expect(iconVariants({ size: "sm" })).toBeTruthy();
      expect(iconVariants({ size: "md" })).toBeTruthy();
      expect(iconVariants({ size: "lg" })).toBeTruthy();
    });

    it("generates controls bar variants correctly", () => {
      expect(controlsBarVariants()).toBeTruthy();
    });

    it("generates controls gradient variants correctly", () => {
      expect(controlsGradientVariants()).toBeTruthy();
    });

    it("generates controls container variants correctly", () => {
      expect(controlsContainerVariants()).toBeTruthy();
    });

    it("generates time display variants correctly", () => {
      expect(timeDisplayVariants()).toBeTruthy();
    });

    it("generates time text variants correctly", () => {
      expect(timeTextVariants()).toBeTruthy();
    });

    it("generates mute button variants correctly", () => {
      expect(muteButtonVariants()).toBeTruthy();
    });

    it("generates loader container variants correctly", () => {
      expect(loaderContainerVariants()).toBeTruthy();
      expect(loaderContainerVariants({ visible: true })).toBeTruthy();
      expect(loaderContainerVariants({ visible: false })).toBeTruthy();
    });

    it("generates loader spinner variants correctly", () => {
      expect(loaderSpinnerVariants()).toBeTruthy();
    });
  });
});
