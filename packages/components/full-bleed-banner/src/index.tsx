/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import {
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import LineTitle from "@cspl/line-title";
import Observer from "@cspl/observer";
import { cva } from "class-variance-authority";
import React from "react";

// Core interfaces matching the contract structure
export interface Media {
  url: string;
  type: "image" | "video";
  alt: string;
  fallbackUrl: string;
  id: string;
  videoUrl?: string;
  thumbnailUrl?: string;
}

export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

export interface Configuration {
  aspectRatio: number;
  aspectRatioValue: string | number | "auto";
  theme?: Mode;
  backgroundColor?: string; // hex value like "#1f2937"
  autoplay?: boolean; // auto-play video when it comes into viewport
}

export interface WidgetHeader {
  title?: string;
  subTitle?: string;
  description?: string;
  cta?: {
    text?: string;
    redirection?: Redirection;
  };
}

export interface ViewGa {
  eventAction: string;
  eventCategory: string;
  eventLabel: string;
}

export interface BannerContract {
  key: string;
  type: "STATIC_FULL_BLEED";
  data: {
    media: Media;
    redirection: Redirection;
    configuration: Configuration;
  };
  viewGa: ViewGa;
}

export interface FullBleedBannerProps {
  media: Media;
  redirection: Redirection;
  configuration: Configuration;
  widgetHeader?: WidgetHeader;
  isPreload?: boolean;
  /** When true, adds horizontal padding (px-120 sm:px-400 lg:px-880) to the image container */
  hasSingleBanner?: boolean;
  onItemClick?: (event: React.MouseEvent, media: Media) => void;
  onVideoClick?: (
    event: React.MouseEvent,
    media: Media,
    isPlaying: boolean,
  ) => void;
  onHeaderCtaClick?: () => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

// CLS Prevention: Responsive min-heights to prevent layout shift during image loading
// Uses design tokens: 120px → 162px (1620) → 200px → 240px (2400) → 288px (2880)
const fullBleedBannerVariants = cva(
  "w-full relative min-h-[60px] sm:min-h-1620 clickBlur",
  {
    variants: {
      hasHeader: {
        true: "",
        false: "mt-120 mb-120",
      },
    },
    defaultVariants: {
      hasHeader: false,
    },
  },
);

const mediaVariants = cva("w-full h-full object-cover md:object-contain block");
const videoVariants = cva("w-full h-full object-cover block");

const FullBleedBanner: React.FC<FullBleedBannerProps> = ({
  media,
  redirection,
  configuration,
  widgetHeader,
  isPreload,
  hasSingleBanner = false,
  onItemClick = () => {},
  onVideoClick,
  onHeaderCtaClick,
  ImageLoader,
}) => {
  const {
    aspectRatioValue,
    theme = Modes.Light,
    backgroundColor,
    autoplay,
  } = configuration;

  // Handle media click
  const handleClick = React.useCallback(
    (e: React.MouseEvent) => {
      onItemClick?.(e, media);
    },
    [onItemClick, media],
  );

  const deepLinkUrl = React.useMemo(() => {
    if (redirection?.action !== "DEEP_LINK") return undefined;
    return (redirection?.data as { url?: string })?.url ?? undefined;
  }, [redirection]);

  const hasWidgetHeader = React.useMemo(() => {
    return (
      Boolean(widgetHeader && Object.keys(widgetHeader)?.length) &&
      (widgetHeader?.title ||
        widgetHeader?.subTitle ||
        widgetHeader?.description ||
        widgetHeader?.cta?.text)
    );
  }, [widgetHeader]);

  const commonProps = React.useMemo(
    () => ({
      src: media.url,
      alt: media.alt,
      className: mediaVariants(),
      loading: isPreload ? ("eager" as const) : ("lazy" as const),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (media.fallbackUrl) {
          e.currentTarget.src = media.fallbackUrl;
        }
      },
    }),
    [media.url, media.alt, media.fallbackUrl, isPreload],
  );

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img
        {...commonProps}
        className={cn(commonProps.className, "object-cover md:object-contain")}
      />
    );
  }, [ImageLoader, commonProps]);

  const [isVideoPlaying, setIsVideoPlaying] = React.useState(false);
  const [hasVideoStarted, setHasVideoStarted] = React.useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Callback for Observer component to handle autoplay
  const handleVisibilityChange = React.useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && videoRef.current?.paused) {
          void videoRef.current
            .play()
            .then(() => {
              setIsVideoPlaying(true);
              setHasVideoStarted(true);
            })
            .catch(() => setIsVideoPlaying(false));
        } else if (!entry.isIntersecting && videoRef.current) {
          videoRef.current.pause();
          setIsVideoPlaying(false);
        }
      });
    },
    [],
  );

  const handleVideoClick = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (videoRef.current) {
        if (videoRef.current.paused) {
          void videoRef.current
            .play()
            .then(() => {
              setIsVideoPlaying(true);
              setHasVideoStarted(true);
              onVideoClick?.(e, media, true);
            })
            .catch(() => setIsVideoPlaying(false));
        } else {
          videoRef.current.pause();
          setIsVideoPlaying(false);
          onVideoClick?.(e, media, false);
        }
      }
    },
    [onVideoClick, media],
  );

  const handleVideoPlay = React.useCallback(() => {
    setIsVideoPlaying(true);
    setHasVideoStarted(true);
  }, []);

  const handleVideoPause = React.useCallback(() => {
    setIsVideoPlaying(false);
  }, []);

  const videoContent = React.useMemo(() => {
    if (media.type !== "video") return null;
    // Show thumbnail only if video has never been played and thumbnailUrl exists
    const showThumbnail = !hasVideoStarted && media.thumbnailUrl;
    return (
      <div
        className="relative w-full h-full md:rounded-3xl overflow-hidden"
        onClick={handleVideoClick}
      >
        <video
          ref={videoRef}
          className={cn(videoVariants(), "md:rounded-3xl")}
          src={media.videoUrl || media.url}
          playsInline
          preload="metadata"
          aria-label={media.alt}
          poster={media.thumbnailUrl || media.fallbackUrl || media.url}
          onPlay={handleVideoPlay}
          onPause={handleVideoPause}
          onError={(e) => {
            e.currentTarget.poster =
              media.thumbnailUrl || media.fallbackUrl || media.url;
          }}
        >
          <track kind="captions" />
          Your browser does not support the video tag.
        </video>
        {/* Thumbnail overlay - shown only before video has ever played */}
        {showThumbnail && (
          <img
            src={media.thumbnailUrl}
            alt={media.alt}
            className="absolute inset-0 w-full h-full object-cover z-10 md:rounded-3xl"
          />
        )}
        {/* Play icon - shown when video is not playing */}
        {!isVideoPlaying && (
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10"
          >
            <path
              d="M0 24C0 10.7452 10.7452 0 24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24Z"
              fill="#0F172B"
            />
            <path
              d="M21.2439 14.3676C19.4142 13.1836 17 14.497 17 16.6764V31.3238C17 33.5032 19.4142 34.8166 21.2439 33.6326L32.5624 26.3089C34.2371 25.2253 34.2372 22.775 32.5624 21.6913L21.2439 14.3676Z"
              fill="white"
            />
          </svg>
        )}
      </div>
    );
  }, [
    media.type,
    media.url,
    media.videoUrl,
    media.thumbnailUrl,
    media.fallbackUrl,
    media.alt,
    isVideoPlaying,
    hasVideoStarted,
    handleVideoClick,
    handleVideoPlay,
    handleVideoPause,
  ]);

  // Wrap video content with Observer when autoplay is enabled
  const videoElement = React.useMemo(() => {
    if (!videoContent) return null;

    if (autoplay) {
      return (
        <Observer
          callback={handleVisibilityChange}
          options={{
            threshold: 0.5,
            enabled: true,
            className: "w-full h-full",
          }}
        >
          {videoContent}
        </Observer>
      );
    }

    return videoContent;
  }, [videoContent, autoplay, handleVisibilityChange]);

  const mediaElement = media.type === "video" ? videoElement : imageElement;

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: configuration?.theme as "light" | "dark",
          padding: "no",
          addExtraPadding: false,
        }),
        hasWidgetHeader
          ? "py-120 md:mt-240 md:mb-240"
          : "py-0 md:mt-240 md:mb-240",
        hasSingleBanner && "px-120 sm:px-400 lg:px-880",
      )}
      style={{ backgroundColor }}
    >
      {/* Header Section using LineTitle component */}
      {hasWidgetHeader ? (
        <div
          className={cn(
            lineTitleWrapperClass({
              spacing: "normal",
              withPadding: false,
            }),
            !hasSingleBanner && "px-120 sm:px-400 lg:px-880",
          )}
        >
          <LineTitle
            widgetHeader={widgetHeader}
            mode={theme as "light" | "dark"}
            onClick={onHeaderCtaClick}
          />
        </div>
      ) : null}

      {/* Banner Section */}
      <div
        className={cn(
          fullBleedBannerVariants({ hasHeader: Boolean(hasWidgetHeader) }),
        )}
        style={{ aspectRatio: aspectRatioValue }}
        onClick={handleClick}
      >
        {deepLinkUrl && media.type !== "video" ? (
          <a
            href={deepLinkUrl}
            className="block w-full h-full"
            aria-label={media.alt}
          >
            {mediaElement}
          </a>
        ) : (
          mediaElement
        )}
      </div>
    </section>
  );
};

// Default export for convenience (still tree-shakable)
export default FullBleedBanner;
