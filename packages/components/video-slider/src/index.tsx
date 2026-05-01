/* istanbul ignore file */
import { cn } from "@/utils/cn";
import type { Mode } from "@/utils/mode";
import { Modes } from "@/utils/mode";
import {
  widgetContainerClass,
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import type { WidgetHeader } from "@/utils/widget-header";
import Button, { type ButtonCTA } from "@cspl/button";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import VideoCard from "@cspl/video-card";
import VideoPlayer from "@cspl/video-player";
import React, { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

// Default play icon SVG - 40x40 on mobile, 48x48 on desktop
const PlayIcon = () => (
  <svg
    className="w-400 h-400 md:w-12 md:h-12"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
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
);

const DefaultThumbnailIcon = <PlayIcon />;

export interface VideoSliderItem {
  id: string;
  media: {
    url: string;
    type: string;
    alt: string;
    fallbackUrl?: string;
    id: string;
    lazy?: boolean;
    videoUrl: string;
    thumbnailUrl?: string;
  };
  redirection?: {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
  };
  title?: {
    text: string;
    properties: {
      characterLimit: number;
      lineLimit?: number;
    };
  };
  subTitle?: {
    text: string;
    properties: {
      characterLimit: number;
      lineLimit?: number;
    };
  };
  description?: {
    text: string;
    properties: {
      characterLimit: number;
      lineLimit?: number;
    };
  };
  tag?: {
    text: string;
    properties: {
      characterLimit: number;
      lineLimit?: number;
    };
  };
}

export interface VideoSliderProps {
  widgetHeader: WidgetHeader;
  items: VideoSliderItem[];
  className?: string;
  configuration?: {
    aspectRatioValue?: string;
    aspectRatio?: number;
    gap?: number;
    theme?: Mode;
    backgroundColor?: string;
    addExtraPadding?: boolean;
    widthRatio?: number;
    cardsPerView?: number;
  };
  cta?: ButtonCTA;
  thumbnailIcon?: ReactNode;
  onView?: (item: VideoSliderProps["items"][0], index: number) => void;
  onItemClick?: (
    e: React.MouseEvent<HTMLDivElement>,
    item: VideoSliderProps["items"][0],
    index: number,
  ) => void;
  /** Callback when user views a video in fullscreen */
  onFullScreenView?: (item: VideoSliderProps["items"][0]) => void;
  /** Callback when user watches video at different percentages (0%, 20%, 40%, 60%, 80%, 100%) */
  onWatch?: (item: VideoSliderProps["items"][0], lengthWatched: number) => void;
  /** Optional custom image loader for video thumbnails */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

// Video slider now uses standard px-120 py-120 like other widgets
// Removed custom CVA and using widgetContainerClass instead

const VideoSlider: React.FC<VideoSliderProps> = ({
  widgetHeader,
  items,
  configuration,
  className,
  cta,
  thumbnailIcon = DefaultThumbnailIcon,
  onView,
  onItemClick,
  onFullScreenView,
  onWatch,
  ImageLoader,
}) => {
  const {
    theme = Modes.Light,
    addExtraPadding,
    backgroundColor,
    gap = 12,
    cardsPerView = 1.2,
  } = configuration ?? {};

  const [selectedVideo, setSelectedVideo] = useState<{
    src: string;
    title: string;
    description: string;
    index?: number;
  } | null>(null);
  return (
    <div
      className={cn(
        widgetContainerClass({
          theme: theme as "light" | "dark",
          addExtraPadding,
        }),
        className,
      )}
      style={{ backgroundColor: backgroundColor }}
    >
      <div className={lineTitleWrapperClass({ spacing: "normal" })}>
        <LineTitle widgetHeader={widgetHeader} mode={theme} />
      </div>
      <div>
        <Slider
          cardsPerView={cardsPerView}
          gap={`${gap}px`}
          showDots={false}
          edgeGap="0.75rem"
          onView={(index) => onView?.(items[index], index)}
        >
          {items.map((item, index) => (
            <VideoCard
              key={item.id}
              title={item.title?.text || ""}
              description={item.description?.text || ""}
              value={item.subTitle?.text || ""}
              videoProps={{
                src: item.media.videoUrl,
                light:
                  item.media.thumbnailUrl ||
                  item.media.fallbackUrl ||
                  item.media.url,
                autoPlay: false,
              }}
              aspectRatio={configuration?.aspectRatioValue}
              thumbnailIcon={thumbnailIcon}
              ImageLoader={ImageLoader}
              onClick={(e) => {
                onItemClick?.(e, item, index);
                if (!item?.redirection) {
                  setSelectedVideo({
                    index: index,
                    src: item.media.videoUrl,
                    title: item.title?.text || "",
                    description: item.description?.text || "",
                  });
                  // Call onFullScreenView when opening the video in fullscreen
                  onFullScreenView?.(item);
                }
              }}
            />
          ))}
        </Slider>
      </div>
      {cta && (
        <div className={buttonWrapperClass({ spacing: "top" })}>
          <Button
            cta={{
              size: "medium",
              ...cta,
              variant:
                cta.variant || (theme === Modes.Dark ? "white" : "primary"),
            }}
          />
        </div>
      )}

      {/* Fullscreen Video Player - Rendered in Portal */}
      {selectedVideo &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 bg-black h-screen w-screen"
            style={{
              zIndex: 9999,
              height: "100dvh", // dvh is better for mobile browsers
              minHeight: "-webkit-fill-available", // iOS Safari fallback
            }}
          >
            <VideoPlayer
              src={selectedVideo.src}
              // title={selectedVideo.title}
              initialStoryIndex={selectedVideo.index}
              items={items}
              description={selectedVideo.description}
              variant="fullscreen"
              type="video"
              onClose={() => setSelectedVideo(null)}
              onWatch={onWatch}
              videoPlayerProps={{
                playing: true,
                controls: false,
                muted: false,
              }}
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default VideoSlider;
