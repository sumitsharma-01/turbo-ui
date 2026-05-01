import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/utils/cn";
import Badge from "@cspl/badge";
import type { BlogCardProps } from "./types";

const BlogCard: React.FC<BlogCardProps> = ({
  thumbnail,
  summary,
  authors,
  publishedAt,
  readTime,
  video,
  redirection,
  size = "large",
  title,
  onClick,
  onVideoPlay,
  shouldPauseVideo = false,
  className,
  aspectRatio,
  badge,
  ImageLoader,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Extract DEEP_LINK URL like slider-grid
  const deepLinkUrl =
    redirection?.action === "DEEP_LINK"
      ? ((redirection?.data as unknown as { url?: string })?.url ?? undefined)
      : undefined;

  // Format date from "2025-02-24 08:21:00" to "30 6 2026"
  const formatDate = (dateString?: string) => {
    if (!dateString) return undefined;
    try {
      const date = new Date(dateString.replace(" ", "T"));
      const day = date.getDate();
      const month = date.getMonth() + 1; // getMonth() is 0-indexed
      const year = date.getFullYear();

      // Check for invalid date (NaN values)
      if (isNaN(day) || isNaN(month) || isNaN(year)) {
        return undefined;
      }

      return `${day} ${month} ${year}`;
    } catch {
      return undefined;
    }
  };

  // Extract data from API structure
  const displayAuthorImage = authors?.[0]?.image?.url;
  const displayAuthorName = authors?.[0]?.name;
  const displayPrimaryText = formatDate(publishedAt);
  const displaySecondaryText = readTime;

  const PlayIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className="w-5 h-5"
    >
      <path
        d="M4.67139 3.76562C4.76474 2.42537 6.27633 1.64567 7.43115 2.39258L16.8638 8.49609C17.9545 9.20213 17.9545 10.7978 16.8638 11.5039L7.43115 17.6074C6.23917 18.3785 4.66675 17.5231 4.6665 16.1035V3.89746L4.67139 3.76562Z"
        fill="#0F172B"
        stroke="#0F172B"
      />
    </svg>
  );

  const handleCardClick = (
    e: React.MouseEvent<HTMLDivElement | HTMLAnchorElement>,
  ) => {
    // Call onClick handler if provided
    onClick?.(e as React.MouseEvent<HTMLDivElement>);
  };

  const handleViewClick = (e: React.MouseEvent) => {
    // Video handling has priority - prevent default link navigation and stop propagation
    e.preventDefault();
    e.stopPropagation();
    handleVideoToggle();
  };

  const handleVideoToggle = () => {
    /* istanbul ignore next */
    if (video?.url && videoRef.current) {
      /* istanbul ignore next */
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
        onVideoPlay?.();
      }
    }
  };

  // Handle external pause control
  useEffect(() => {
    /* istanbul ignore next */
    if (shouldPauseVideo && isPlaying && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [shouldPauseVideo, isPlaying]);

  const imageProps = {
    src: thumbnail?.url || "",
    alt: thumbnail?.alternativeText || "",
    className: "w-full h-full object-cover",
  };

  // Use <a> tag if DEEP_LINK URL exists, otherwise <div>
  const Container: React.ElementType = deepLinkUrl ? "a" : "div";

  const containerProps = deepLinkUrl
    ? {
        href: deepLinkUrl,
        target: (redirection?.data as { target?: string })?.target || "_self",
        rel:
          (redirection?.data as { target?: string })?.target === "_blank"
            ? "noopener noreferrer"
            : undefined,
      }
    : {};

  return (
    <Container
      {...containerProps}
      className={cn(
        "relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white cursor-pointer",
        className,
      )}
      style={{ aspectRatio }}
      onClick={handleCardClick}
      role="article"
      aria-label={`Blog card: ${title}`}
    >
      {/* Image/Video Section */}
      <div
        className={cn(
          "relative w-full overflow-hidden bg-slate-100",
          size === "large" ? "h-50 md:h-56" : "h-1620 md:h-42",
        )}
      >
        {/* Badge - positioned at top left */}
        {badge?.text && (
          <div className="absolute top-4 left-4 z-30">
            <Badge
              text={badge.text}
              variant={badge.variant || "success"}
              size="2xs"
            />
          </div>
        )}

        {/* Image - always shown (default thumbnail when url missing for testing ImageLoader) */}
        {thumbnail?.url && (
          <div className={cn("absolute inset-0", video?.url && "z-0")}>
            {ImageLoader ? (
              <ImageLoader
                {...imageProps}
                src={thumbnail?.url}
                alt={thumbnail?.alternativeText || title || "Blog"}
                fill={false}
                width={400}
                height={300}
                loading="lazy"
              />
            ) : (
              <img {...imageProps} loading="lazy" />
            )}
          </div>
        )}

        {/* Video - only rendered if video prop exists */}
        {video?.url && (
          <video
            ref={videoRef}
            src={video.url}
            className="w-full h-full object-cover relative z-10"
            controls={false}
            playsInline
            autoPlay={false}
            muted={!isPlaying}
            poster={thumbnail?.url}
            onEnded={/* istanbul ignore next */ () => setIsPlaying(false)}
            onClick={handleViewClick}
          />
        )}

        {/* Play Button Overlay - Only show if video exists and not playing */}
        {video?.url && !isPlaying && (
          <button
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-brand-blue-25 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-20"
            onClick={handleViewClick}
            aria-label="Play video"
          >
            {PlayIcon()}
          </button>
        )}
      </div>

      {/* Content Section */}
      <div
        className={`flex flex-1 flex-col ${size === "large" ? "gap-2" : "gap-3"} p-3`}
      >
        {/* Title + Description block with fixed minimum height to keep cards uniform */}
        <div
          className={
            size === "large"
              ? "min-h-22 flex flex-col flex-1 gap-2"
              : "min-h-22 flex flex-col flex-1"
          }
        >
          <h3 className="text-base font-semibold text-slate-900 line-clamp-2 leading-snug md:text-fs-200">
            {title}
          </h3>

          {/* Description - Only visible in large variant */}
          {size === "large" && summary && (
            <div
              className="text-fs-130 font-normal text-slate-500 line-clamp-2 leading-relaxed md:text-base text-ellipsis"
              dangerouslySetInnerHTML={{ __html: summary }}
            />
          )}

          {/* Author and Action Section */}
          <div className="flex items-center justify-between mt-2">
            {/* Author Info */}
            <div className="flex items-center gap-2">
              {/* Author Image */}
              {displayAuthorImage && (
                <img
                  src={displayAuthorImage}
                  alt={displayAuthorName || "Author"}
                  className="w-8 h-8 md:w-400 md:h-400 rounded-full object-cover"
                />
              )}

              {/* Author Details */}
              <div className="flex flex-col">
                {displayAuthorName && (
                  <span className="text-xs font-medium text-slate-900 md:text-base">
                    {displayAuthorName}
                  </span>
                )}
                <div className="flex items-center gap-1  ">
                  {displayPrimaryText && (
                    <span className="text-slate-400 text-fs-110 md:text-xs">
                      {displayPrimaryText}
                    </span>
                  )}
                  {displaySecondaryText && (
                    <span className="text-slate-400 text-fs-110 md:text-xs">
                      {displaySecondaryText}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

// Default export for convenience (still tree-shakable)
export default BlogCard;

export type {
  BlogCardProps,
  Media,
  Video,
  Author,
  Category,
  Redirection,
  BadgeConfig,
  BadgeVariant,
} from "./types";
