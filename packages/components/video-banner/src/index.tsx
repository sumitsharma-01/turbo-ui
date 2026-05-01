"use client";

import React, { useRef, useCallback, useState, useEffect } from "react";
import { cn } from "@/utils/cn";
import type { VideoBannerProps } from "./types";
import {
  containerVariants,
  thumbnailVariants,
  videoPlayerVariants,
  overlayVariants,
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

// ============================================================================
// Default Configuration Values
// ============================================================================

const DEFAULT_CONTROLS_HIDE_DELAY = 1000;
const DEFAULT_MIN_BUFFER_TIME = 2000;

// ============================================================================
// Utility Functions
// ============================================================================

const formatTime = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

// ============================================================================
// Main Component
// ============================================================================

const VideoBanner: React.FC<VideoBannerProps> = ({
  media,
  configuration,
  autoPlay = false,
  muted: initialMuted = true,
  loop = false,
  className,
  onPlay,
  onPause,
  onMute,
  onUnmute,
}) => {
  // Configuration with defaults
  const {
    aspectRatioValue,
    controlsHideDelay = DEFAULT_CONTROLS_HIDE_DELAY,
    minBufferTime = DEFAULT_MIN_BUFFER_TIME,
  } = configuration ?? {};

  // Refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bufferStartTimeRef = useRef<number>(0);

  // State
  const [isBuffering, setIsBuffering] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  // Derived state
  const remainingTime = Math.max(0, duration - currentTime);
  const showPlayButton = showControls || !isPlaying;

  // ============================================================================
  // Handlers
  // ============================================================================

  const clearHideTimeout = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  const hideControlsWithDelay = useCallback(() => {
    clearHideTimeout();
    if (isPlaying) {
      hideTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, controlsHideDelay);
    }
  }, [isPlaying, clearHideTimeout, controlsHideDelay]);

  const handleInteraction = useCallback(() => {
    setShowControls(true);
    hideControlsWithDelay();
  }, [hideControlsWithDelay]);

  const handleMouseEnter = useCallback(() => {
    setShowControls(true);
    clearHideTimeout();
  }, [clearHideTimeout]);

  const handleMouseLeave = useCallback(() => {
    if (isPlaying) hideControlsWithDelay();
  }, [isPlaying, hideControlsWithDelay]);

  const togglePlayPause = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setIsPlaying((prev) => {
        const newState = !prev;
        if (newState) {
          onPlay?.();
        } else {
          onPause?.();
        }
        return newState;
      });
    },
    [onPlay, onPause],
  );

  const toggleMute = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setIsMuted((prev) => {
        const newState = !prev;
        if (newState) {
          onMute?.();
        } else {
          onUnmute?.();
        }
        return newState;
      });
    },
    [onMute, onUnmute],
  );

  // Video event handlers
  const handleCanPlay = useCallback(() => {
    const elapsed = Date.now() - bufferStartTimeRef.current;
    const remainingBuffer = Math.max(0, minBufferTime - elapsed);

    setTimeout(() => {
      setIsBuffering(false);
      setIsReady(true);
    }, remainingBuffer);
  }, [minBufferTime]);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    /* istanbul ignore else -- defensive check for video ref */
    if (video) setCurrentTime(video.currentTime);
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    /* istanbul ignore else -- defensive check for video ref */
    if (video) setDuration(video.duration);
  }, []);

  const handleWaiting = useCallback(() => {
    setIsBuffering(true);
    bufferStartTimeRef.current = Date.now();
  }, []);

  const handlePlaying = useCallback(() => {
    setIsBuffering(false);
  }, []);

  // ============================================================================
  // Effects
  // ============================================================================

  // Initialize buffer timer
  useEffect(() => {
    bufferStartTimeRef.current = Date.now();
  }, []);

  // Control video playback
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isReady) return;

    if (isPlaying) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  }, [isPlaying, isReady]);

  // Auto-play when ready
  useEffect(() => {
    if (autoPlay && isReady && !isBuffering) {
      setIsPlaying(true);
      setShowControls(false);
    }
  }, [autoPlay, isReady, isBuffering]);

  // Show controls when paused
  useEffect(() => {
    if (!isPlaying) {
      setShowControls(true);
      clearHideTimeout();
    } else {
      hideControlsWithDelay();
    }
  }, [isPlaying, hideControlsWithDelay, clearHideTimeout]);

  // Cleanup
  useEffect(() => {
    return () => clearHideTimeout();
  }, [clearHideTimeout]);

  // ============================================================================
  // Image Props
  // ============================================================================

  const imageProps = {
    src: media.url,
    alt: media.alt || "",
    loading: (media.lazy ? "lazy" : "eager") as "lazy" | "eager",
    className: "w-full h-full object-cover",
    onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (media.fallbackUrl) e.currentTarget.src = media.fallbackUrl;
    },
  };

  // ============================================================================
  // Render: Image Only
  // ============================================================================

  if (media.type !== "video") {
    return (
      <div
        className={cn(containerVariants(), className)}
        data-testid="video-banner"
        style={aspectRatioValue ? { aspectRatio: aspectRatioValue } : undefined}
      >
        <img {...imageProps} />
      </div>
    );
  }

  // ============================================================================
  // Render: Video Player
  // ============================================================================

  return (
    <div
      className={cn(containerVariants(), className)}
      data-testid="video-banner"
      style={aspectRatioValue ? { aspectRatio: aspectRatioValue } : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleInteraction}
      onTouchStart={handleInteraction}
    >
      {/* Thumbnail - only shown before video is initially ready */}
      <div className={thumbnailVariants({ hidden: isReady })}>
        <img {...imageProps} />
      </div>

      {/* Video Element - stays visible once ready, even during buffering */}
      <video
        ref={videoRef}
        src={media.videoUrl || media.url}
        loop={loop}
        muted={isMuted}
        playsInline
        preload="auto"
        className={cn(
          videoPlayerVariants({ hidden: !isReady }),
          "w-full h-full",
        )}
        onCanPlay={handleCanPlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onWaiting={handleWaiting}
        onPlaying={handlePlaying}
      />

      {/* Buffering Loader */}
      <div className={loaderContainerVariants({ visible: isBuffering })}>
        <div className={loaderSpinnerVariants()} />
      </div>

      {/* Overlay */}
      <div className={overlayVariants({ visible: showPlayButton })} />

      {/* Play/Pause Button */}
      <button
        type="button"
        onClick={togglePlayPause}
        className={playPauseButtonVariants({ visible: showPlayButton })}
        aria-label={isPlaying ? "Pause video" : "Play video"}
      >
        <i
          className={cn(
            iconVariants({ size: "lg" }),
            isPlaying ? "pause-filled" : "play-filled",
          )}
        />
      </button>

      {/* Bottom Controls Bar */}
      <div className={controlsBarVariants()}>
        <div className={controlsGradientVariants()}>
          <div className={controlsContainerVariants()}>
            {/* Time Display - shows remaining time */}
            <div className={timeDisplayVariants()}>
              <span className={timeTextVariants()}>
                {formatTime(remainingTime)}
              </span>
            </div>

            {/* Mute Button */}
            <button
              type="button"
              onClick={toggleMute}
              className={muteButtonVariants()}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              <i
                className={cn(
                  iconVariants({ size: "lg" }),
                  isMuted ? "volume-off-filled" : "volume-half-filled",
                  "text-white-500",
                )}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoBanner;
export { VideoBanner };
export type { VideoBannerProps } from "./types";
