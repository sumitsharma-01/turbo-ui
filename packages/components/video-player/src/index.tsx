import React, {
  useState,
  useRef,
  useMemo,
  useCallback,
  useEffect,
  Fragment,
  type ComponentProps,
} from "react";
import ReactPlayer from "react-player";
import { cn } from "@/utils/cn";

// Extract ReactPlayer props from the component itself
type ReactPlayerProps = ComponentProps<typeof ReactPlayer>;
import SliderGrid, {
  type SliderGridCTA,
  type SliderGridItem,
} from "@cspl/slider-grid";
import IconButton from "@cspl/icon-button";
import Button, { type ButtonCTA } from "@cspl/button";

/**
 * Props for the VideoPlayer component
 */
export interface VideoPlayerProps {
  /** Video source URL(s). Can be a single string or array of strings for story mode */
  src: string | string[];
  /** Optional title displayed in the top bar or bottom overlay */
  title?: string;
  /** Optional description displayed below the title */
  description?: string;
  /** Display variant - "fullscreen" shows full controls, "inline" shows minimal overlay (defaults to "fullscreen") */
  variant?: "inline" | "fullscreen";
  /** Player type - "video" for standard video with controls, "story" for story-like experience (defaults to "video") */
  type?: "video" | "story";
  /** Size variant (currently not implemented in styling) */
  size?: "sm" | "md" | "lg";
  /** Additional CSS classes to apply to the container */
  className?: string;
  /** ReactPlayer configuration props that override default behavior */
  videoPlayerProps?: ReactPlayerProps;
  /** Callback function when close button is clicked */
  onClose?: () => void;
  /** Callback function when share button is clicked */
  onShare?: () => void;
  /** Array of slider grid items to display below the video */
  sliderGridItems?: SliderGridItem[][];
  /** Call-to-action button configuration */
  cta?: SliderGridCTA | ButtonCTA;
  /** Initial story index to start with (defaults to 0) */
  initialStoryIndex?: number;
  /** Optional list of metadata items used to render title/description per story */
  items?: Array<{
    title?: { text?: string };
    description?: { text?: string };
    media?: {
      url?: string;
      fallbackUrl?: string;
      alt?: string;
      type?: string;
      videoUrl?: string;
      id: string;
      lazy?: boolean;
      thumbnailUrl?: string;
    };
  }>;
  /** Optional custom image loader component, like Next.js Image */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onPrev?: (e: React.SyntheticEvent, item: any, index: number) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onNext?: (e: React.SyntheticEvent, item: any, index: number) => void;
  /** Callback when user watches video at different percentages (0%, 20%, 40%, 60%, 80%, 100%) */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onWatch?: (item: any, lengthWatched: number) => void;
}

const VideoPlayerComponent: React.FC<VideoPlayerProps> = ({
  src,
  // title,
  type = "video",
  variant = "fullscreen",
  // description,
  className,
  videoPlayerProps = {},
  onClose,
  onShare,
  sliderGridItems,
  cta,
  initialStoryIndex = 0,
  items,
  onPrev,
  onNext,
  onWatch,
  ImageLoader,
}) => {
  // Initialize muted state based on type and custom props
  const [isMuted, setIsMuted] = useState(
    type === "story"
      ? (videoPlayerProps.muted ?? false)
      : (videoPlayerProps.muted ?? true),
  );
  const [played, setPlayed] = useState(0);
  const [uiPlayed, setUiPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  // Use ref to track last reported threshold to prevent over-firing
  const lastReportedThresholdRef = useRef<number>(-1);
  // Track whether the current story sequence has ended (used only when not externally controlling playing)
  const [isStoryEnded, setIsStoryEnded] = useState(false);
  const playerRef = useRef<HTMLVideoElement | null>(null);
  const progressRafRef = useRef<number | null>(null);
  const currentItem =
    items?.[initialStoryIndex ? initialStoryIndex : storyIndex];
  const title = currentItem?.title?.text;
  const description = currentItem?.description?.text;
  const isImageStory =
    type === "story" &&
    currentItem?.media?.type === "image" &&
    !currentItem?.media?.videoUrl;

  const getTrackingObj = useCallback(() => {
    return {
      title: {
        text: title,
      },
      // index,
      // variant,
      // type,
      // title,
      // description,
      // storyIndex,
      // isImageStory,
      // isStoryPlaying,
      // played,
      // uiPlayed,
      // duration,
      // playedPercentage,
      // isArraySrc,
      // currentSrc,
      // player
    };
  }, [title]);

  // Memoized derived values to avoid recalculation on each render
  const playedPercentage = useMemo(() => (played / 0.999999) * 100, [played]);
  const isArraySrc = useMemo(() => Array.isArray(src), [src]);
  const currentSrc = useMemo(
    () => (isArraySrc ? (src as string[])[storyIndex] : (src as string)),
    [isArraySrc, src, storyIndex],
  );

  // Video progress tracking for specific thresholds using modulo 20
  useEffect(() => {
    if (!onWatch || !currentItem) return;

    // Skip initial render to prevent duplicate 0% calls
    // Only track actual playback progress
    if (played === 0 && lastReportedThresholdRef.current === -1) {
      lastReportedThresholdRef.current = 0;
      return;
    }

    // Round down the percentage to the nearest multiple of 20 (0, 20, 40, 60, 80, 100)
    const roundedPercentage = Math.floor(playedPercentage / 20) * 20;
    // Special case for 100% as Math.floor(99.x / 20) * 20 = 80
    const endedThreshold = (playerRef.current?.duration || 0) > 10 ? 95 : 90;
    const isEnded =
      playedPercentage >= endedThreshold || playerRef?.current?.ended;
    const thresholdToReport = isEnded ? 100 : roundedPercentage;

    // Only report if we've reached a new threshold
    if (thresholdToReport !== lastReportedThresholdRef.current) {
      lastReportedThresholdRef.current = thresholdToReport;
      onWatch(currentItem, thresholdToReport);
    }
  }, [playedPercentage, onWatch, currentItem, played]);
  const finalKey = useMemo(() => String(currentSrc), [currentSrc]);

  // Reset the threshold tracking when video source changes
  useEffect(() => {
    lastReportedThresholdRef.current = -1;
  }, [currentSrc]);

  // Compute playing state for story mode (used for image stories too)
  const isStoryPlaying = useMemo(() => {
    if (type !== "story") return false;
    return variant === "inline"
      ? (videoPlayerProps.playing ?? !isStoryEnded)
      : !isStoryEnded;
  }, [type, variant, videoPlayerProps.playing, isStoryEnded]);

  // Override playing state for story mode (memoized merged props to avoid mutation + re-renders)
  const mergedPlayerProps: ReactPlayerProps = useMemo(() => {
    if (type !== "story") return { ...videoPlayerProps };
    const computedPlaying =
      variant === "inline"
        ? (videoPlayerProps.playing ?? !isStoryEnded)
        : !isStoryEnded;
    return {
      ...videoPlayerProps,
      playing: computedPlaying,
      loop: false, // be explicit: do not loop stories
    };
  }, [type, variant, videoPlayerProps, isStoryEnded]);

  // Image story progress handling (fixed duration per image)
  const imageStartTimeRef = useRef<number | null>(null);
  const imageDurationMsRef = useRef<number>(5000);

  // Common image props and element for image stories with ImageLoader support
  const storyImageSource =
    currentItem?.media?.url || currentItem?.media?.fallbackUrl || "";
  const storyImageAlt = currentItem?.media?.alt || title || "story image";

  const storyImageCommonProps = useMemo(
    () => ({
      src: storyImageSource,
      alt: storyImageAlt,
      className: "w-full h-full object-cover select-none clickBlur",
      loading:
        currentItem?.media?.lazy === false
          ? ("eager" as const)
          : ("lazy" as const),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (currentItem?.media?.fallbackUrl) {
          e.currentTarget.src = currentItem.media.fallbackUrl;
        }
      },
      onLoad: () => {
        if (isStoryPlaying) {
          imageStartTimeRef.current = performance.now();
        }
      },
    }),
    [
      storyImageSource,
      storyImageAlt,
      currentItem?.media?.fallbackUrl,
      currentItem?.media?.lazy,
      isStoryPlaying,
    ],
  );

  const storyImageElement = useMemo(() => {
    return ImageLoader ? (
      <ImageLoader key={finalKey} {...storyImageCommonProps} />
    ) : (
      <img key={finalKey} {...storyImageCommonProps} />
    );
  }, [ImageLoader, finalKey, storyImageCommonProps]);

  /**
   * Toggles the muted state of the video
   */
  const handleMuteToggle = useCallback(() => {
    setIsMuted((prev: boolean) => !prev);
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const player = playerRef.current;
    /* istanbul ignore next */
    if (!player || !player.duration) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((player as any).ended) {
      setPlayed(1);
      setUiPlayed(1);
      return;
    }

    const fraction = player.currentTime / player.duration;
    setPlayed(fraction);
    setUiPlayed(fraction);

    // Ensure RAF is running for inline variant on mobile (fallback if onPlay didn't fire)
    // This helps with mobile devices where onPlay might not fire reliably
    if (
      variant === "inline" &&
      progressRafRef.current == null &&
      !player.paused &&
      !isStoryEnded
    ) {
      const tick = () => {
        const currentPlayer = playerRef.current;
        if (
          !isStoryEnded &&
          currentPlayer &&
          currentPlayer.duration &&
          !currentPlayer.paused
        ) {
          setUiPlayed(currentPlayer.currentTime / currentPlayer.duration);
          progressRafRef.current = requestAnimationFrame(tick);
        } else {
          progressRafRef.current = null;
        }
      };
      progressRafRef.current = requestAnimationFrame(tick);
    }
  }, [variant, isStoryEnded]);

  /* istanbul ignore next */
  const startUiProgressRaf = useCallback(() => {
    if (progressRafRef.current != null) return;
    const tick = () => {
      const player = playerRef.current;
      if (!isStoryEnded && player && player.duration && !player.paused) {
        setUiPlayed(player.currentTime / player.duration);
        progressRafRef.current = requestAnimationFrame(tick);
      } else {
        progressRafRef.current = null;
      }
    };
    progressRafRef.current = requestAnimationFrame(tick);
  }, [isStoryEnded]);

  /* istanbul ignore next */
  const stopUiProgressRaf = useCallback(() => {
    if (progressRafRef.current != null) {
      cancelAnimationFrame(progressRafRef.current);
      progressRafRef.current = null;
    }
  }, []);

  /**
   * Formats seconds into a readable time string (MM:SS or HH:MM:SS)
   * @param seconds - The time in seconds
   * @returns Formatted time string
   */
  const formatTime = useCallback((seconds: number) => {
    const pad = (string: string | number) => `0${string}`.slice(-2);

    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = pad(date.getUTCSeconds());
    if (hh) {
      return `${hh}:${pad(mm)}:${ss}`;
    }
    return `${mm}:${ss}`;
  }, []);

  useEffect(() => {
    // Don't stop RAF for story type - let it run for smooth progress animation
    // The RAF will be managed by the onPlay/onPause events from ReactPlayer

    // Cleanup on unmount to avoid RAF leaks
    return () => {
      /* istanbul ignore next */
      if (progressRafRef.current != null) {
        cancelAnimationFrame(progressRafRef.current);
        progressRafRef.current = null;
      }
    };
  }, [type, stopUiProgressRaf]);

  // Start/stop progress for image story based on play state
  useEffect(() => {
    if (!isImageStory) return;
    if (isStoryPlaying) {
      // reset starting point
      imageStartTimeRef.current = performance.now();
      progressRafRef.current = requestAnimationFrame(function tick() {
        const now = performance.now();
        const start = imageStartTimeRef.current ?? now;
        const elapsed = now - start;
        const fraction = Math.max(
          0,
          Math.min(1, elapsed / imageDurationMsRef.current),
        );
        setUiPlayed(fraction);
        if (fraction >= 1) {
          progressRafRef.current = null;
          imageStartTimeRef.current = null;
          // Advance to next story or end sequence (inline image story)
          if (type === "story") {
            const length = Array.isArray(src)
              ? (src as string[]).length - 1
              : 0;
            if (storyIndex === length) {
              setStoryIndex(0);
              // reset stats inline (avoid dependency on resetStats order)
              setPlayed(0);
              setDuration(0);
              setIsStoryEnded(false);
              setUiPlayed(0);
            } else if (storyIndex < length) {
              setStoryIndex((prev) => prev + 1);
              // reset stats inline (avoid dependency on resetStats order)
              setPlayed(0);
              setDuration(0);
              setIsStoryEnded(false);
              setUiPlayed(0);
            } else {
              stopUiProgressRaf();
              setUiPlayed(1);
              setPlayed(1);
              setIsStoryEnded(true);
            }
          }
          return;
        }
        progressRafRef.current = requestAnimationFrame(tick);
      });
    } else {
      if (progressRafRef.current != null) {
        cancelAnimationFrame(progressRafRef.current);
        progressRafRef.current = null;
      }
    }
    return () => {
      if (progressRafRef.current != null) {
        cancelAnimationFrame(progressRafRef.current);
        progressRafRef.current = null;
      }
    };
  }, [isImageStory, isStoryPlaying, type, src, storyIndex, stopUiProgressRaf]);

  // CHANGED: whenever story changes (or source changes), clear ended state to allow play
  useEffect(() => {
    if (type === "story") {
      setIsStoryEnded(false);
    }
  }, [type, storyIndex, currentSrc]);

  /**
   * Handles seeking when progress bar is clicked/dragged
   * @param e - The change event from the range input
   */
  /* istanbul ignore next */
  const handleSeek = useCallback(
    (e: React.SyntheticEvent<HTMLInputElement>) => {
      const inputTarget = e.target as HTMLInputElement;
      const next = Number.parseFloat(inputTarget.value);
      setPlayed(next);
      const player = playerRef.current;
      if (player && player.duration) {
        player.currentTime = next * player.duration;
      }
    },
    [],
  );

  /**
   * Updates duration when video metadata is loaded
   */
  const handleDurationChange = useCallback(() => {
    const player = playerRef.current;
    /* istanbul ignore next */
    if (!player) return;
    setDuration(player.duration);
  }, []);

  /* istanbul ignore next */
  const resetStats = useCallback(() => {
    setPlayed(0);
    setDuration(0);
    // CHANGED: set state instead of ref
    setIsStoryEnded(false);
    setUiPlayed(0);
  }, []);

  /* istanbul ignore next */
  const handleEnded = useCallback(() => {
    if (type === "story") {
      const length = Array.isArray(src) ? (src as string[]).length - 1 : 0;

      if (storyIndex === length) {
        setStoryIndex(0);
        resetStats();
        // playerRef.current?.pause();
      } else if (storyIndex < length) {
        setStoryIndex((prev) => prev + 1);
        resetStats();
      } else {
        playerRef.current?.pause();
        setUiPlayed(1);
        setPlayed(1);
        stopUiProgressRaf();
        setIsStoryEnded(true);
      }
    }
  }, [src, storyIndex, stopUiProgressRaf, resetStats, type]);

  /**
   * Advances to the next story in story mode
   */
  const handleStoryForward = useCallback(
    (e: React.SyntheticEvent) => {
      /* istanbul ignore next */
      if (
        storyIndex < (Array.isArray(src) ? (src as string[]).length - 1 : 0)
      ) {
        resetStats();
        setStoryIndex((prev) => prev + 1);
        const player = playerRef.current;
        if (player) {
          player.currentTime = 0;
        }
      } else if (
        storyIndex === (Array.isArray(src) ? (src as string[]).length - 1 : 0)
      ) {
        resetStats();
        setStoryIndex(0);
        const player = playerRef.current;
        if (player) {
          player.currentTime = 0;
        }
      }
      const item = getTrackingObj();
      onNext?.(e, item, storyIndex);
    },
    [storyIndex, src, getTrackingObj, onNext, resetStats],
  );

  /**
   * Goes back to the previous story in story mode
   */
  const handleStoryBackward = useCallback(
    (e: React.SyntheticEvent) => {
      if (storyIndex > 0) {
        resetStats();
        setStoryIndex((prev) => prev - 1);
      }
      const player = playerRef.current;
      if (player) {
        player.currentTime = 0;
      }
      const item = getTrackingObj();
      onPrev?.(e, item, storyIndex);
    },
    [storyIndex, getTrackingObj, onPrev, resetStats],
  );

  // Memoized inline styles to avoid re-creating objects on every render
  const topBarGradientStyle = useMemo(
    () => ({
      background:
        "linear-gradient(180deg, color(display-p3 0 0 0) 12%, color(display-p3 0 0 0 / 0.00) 100%)",
    }),
    [],
  );

  const inlineOverlayStyle = useMemo(
    () => ({
      background:
        "linear-gradient(180deg, color(display-p3 0 0 0 / 0.00) 2.88%, color(display-p3 0 0 0 / 0.64) 45.71%, color(display-p3 0 0 0) 98.02%)",
      backdropFilter: "blur(0.3020833432674408px)",
    }),
    [],
  );

  const rangeBgStyle = useMemo(
    () => ({
      backgroundImage: `linear-gradient(to right, rgb(255, 255, 255) 0%, rgb(255, 255, 255) ${playedPercentage}%, rgba(255, 255, 255, 0.6) ${playedPercentage}%, rgba(255, 255, 255, 0.6) 100%)`,
    }),
    [playedPercentage],
  );

  const isFinalIndex = useMemo(() => {
    if (!isArraySrc) return false;
    return storyIndex === (src as string[]).length - 1;
  }, [isArraySrc, src, storyIndex]);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-black",
        variant === "fullscreen" ? "h-screen w-screen" : "h-full",
        className,
      )}
      style={variant === "fullscreen" ? { zIndex: 9999 } : undefined}
    >
      {/* Top Bar */}
      <div
        className="absolute left-0 right-0 z-5 px-3"
        style={topBarGradientStyle}
      >
        {variant === "fullscreen" && (
          <div className="flex items-center justify-between py-1.5 gap-3 mb-1">
            <div>
              {title && (
                <h2 className="text-white-500 text-fs-170 font-semibold">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-white-500 text-fs-150 font-medium">
                  {description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {/* Share Button */}
              <IconButton
                ariaLabel="Share"
                icon="share-outline"
                theme="dark"
                type="button"
                onClick={onShare}
              />

              {/* Close Button */}
              <IconButton
                ariaLabel="Share"
                icon="cross-large-filled"
                theme="dark"
                type="button"
                onClick={onClose}
              />
            </div>
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          {/* Progress Bar for type video */}
          {type === "video" && (
            <>
              <time className="text-white-500 text-xs px-1">
                {formatTime(duration * played)}
              </time>
              <input
                type="range"
                min={0}
                max={0.999999}
                step="any"
                value={played}
                className="w-full flex-1 h-1 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:bg-white-500 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0 [&::-moz-range-track]:bg-white-500/60 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:h-1 [&::-moz-range-progress]:bg-white-500"
                style={rangeBgStyle}
                onChange={handleSeek}
              />
              <IconButton
                ariaLabel={isMuted ? "Unmute video" : "Mute video"}
                icon={isMuted ? "volume-off-filled" : "volume-half-filled"}
                theme="dark"
                type="button"
                onClick={handleMuteToggle}
              />
            </>
          )}
          {(type === "story" || variant === "inline") && (
            <div
              className={cn("flex items-center gap-2 w-full mb-4", {
                "py-4": variant === "inline",
              })}
            >
              {isArraySrc &&
                (src as string[]).map((url, index) => {
                  const isEnded = isStoryEnded && isFinalIndex;

                  // When ended on the last story:
                  // - the "current" bar should be treated as completed
                  const isCurrent = storyIndex === index && !isEnded;
                  const isCompleted =
                    storyIndex > index || (isEnded && storyIndex === index);

                  const clamped = Math.max(0, Math.min(uiPlayed, 1));

                  return (
                    <div
                      key={`${url}-${index}`}
                      className={cn("flex-1 h-1 rounded-full overflow-hidden", {
                        "bg-white-alpha-40": !isCompleted,
                        "bg-white-500": isCompleted,
                      })}
                    >
                      <div
                        className="h-full bg-white-500 rounded-full"
                        style={{
                          width: isCurrent
                            ? `${clamped * 100}%` // normal progress for current
                            : isCompleted
                              ? "100%" // fully filled when completed (incl. last-on-ended)
                              : "0%", // empty for upcoming
                          transition: "width 33ms linear",
                        }}
                      />
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      {isImageStory ? (
        storyImageElement
      ) : (
        <ReactPlayer
          key={finalKey}
          ref={playerRef}
          src={currentSrc}
          onTimeUpdate={handleTimeUpdate}
          onProgress={handleTimeUpdate}
          onDurationChange={handleDurationChange}
          onPlay={startUiProgressRaf}
          onPause={stopUiProgressRaf}
          onEnded={handleEnded}
          {...mergedPlayerProps}
          width="100%"
          height="100%"
          controls={false}
          muted={isMuted}
          loop={false} // explicit: do not loop
          playsInline={true}
        />
      )}

      {/* Middle tap area for mute toggle */}
      {type === "video" && (
        <div
          className="absolute cursor-pointer z-1 top-800 left-0 right-0 bottom-800 clickBlur"
          onClick={handleMuteToggle}
        />
      )}
      {type === "story" && (
        <Fragment>
          <div
            className="absolute cursor-pointer z-1 top-0 left-0 w-[30%] bottom-0 clickBlur"
            onClick={handleStoryBackward}
            data-testid="story-backward-button"
          />
          <div
            className="absolute cursor-pointer z-1 top-0 right-0 w-[70%] bottom-0 clickBlur"
            onClick={handleStoryForward}
            data-testid="story-forward-button"
          />
        </Fragment>
      )}
      {sliderGridItems && <SliderGrid items={sliderGridItems} cta={cta} />}
      {variant === "inline" && (
        <div
          className="absolute left-0 right-0 bottom-0 pt-7 px-3 pb-4 z-5"
          style={inlineOverlayStyle}
        >
          <h3 className="text-fs-170 text-white font-semibold">{title}</h3>
          <p className="text-fs-150 text-white font-regular">{description}</p>
          {cta && (
            <div className="mt-3">
              <Button cta={cta as ButtonCTA} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Default export for convenience (still tree-shakable)
const VideoPlayer = React.memo(VideoPlayerComponent);
export default VideoPlayer;
