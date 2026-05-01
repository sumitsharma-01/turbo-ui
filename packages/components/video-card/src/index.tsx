import ReactPlayer from "react-player";
import type { ReactNode, ComponentProps } from "react";
import { cn } from "@/utils/cn";

// Extract ReactPlayer props from the component itself
type ReactPlayerProps = ComponentProps<typeof ReactPlayer>;

/**
 * Props for the VideoCard component
 */
export interface VideoCardProps {
  /** Title text displayed over the video */
  title?: string;
  /** Optional description text displayed below the title */
  description?: string;
  /** Optional value text displayed below the title */
  value?: string;
  /** CSS aspect ratio value (e.g., "16/9", "1/1") for the video container */
  aspectRatio?: string;
  /** ReactPlayer configuration props for video playback */
  videoProps: ReactPlayerProps;
  /** Additional CSS classes to apply to the container */
  className?: string;
  /** Optional click handler for the video card */
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  /** Optional icon to render centered over the thumbnail image (shown only when a thumbnail is present) */
  thumbnailIcon?: ReactNode;
  /** Optional subtitle text displayed below the title */
  subTitle?: string;
  /** Optional custom image loader for the thumbnail image */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const VideoCard = ({
  title,
  description,
  value,
  aspectRatio = "3/4",
  className,
  videoProps,
  onClick,
  thumbnailIcon,
  subTitle,
  ImageLoader,
}: VideoCardProps) => {
  // Extract a potential thumbnail from ReactPlayer's `light` prop,
  // and avoid forwarding it to the player since we render our own preview.
  const { light: lightProp, ...restVideoProps } = videoProps || {};
  const thumbnailUrl = typeof lightProp === "string" ? lightProp : undefined;

  return (
    <div
      className={cn(
        "rounded-2xl bg-transparent relative overflow-hidden",
        className,
      )}
      style={{ aspectRatio }}
      onClick={onClick}
      data-testid="video-card"
    >
      {thumbnailUrl ? (
        <>
          {ImageLoader ? (
            <ImageLoader
              src={thumbnailUrl}
              alt={title || "video thumbnail"}
              className="w-full h-full object-cover clickBlur"
            />
          ) : (
            <img
              src={thumbnailUrl}
              alt={title || "video thumbnail"}
              className="w-full h-full object-cover clickBlur"
            />
          )}
          {thumbnailIcon ? (
            <div
              className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
              data-testid="video-thumbnail-icon"
            >
              {thumbnailIcon}
            </div>
          ) : null}
        </>
      ) : (
        <ReactPlayer
          width="100%"
          height="100%"
          {...restVideoProps}
          controls={false}
          muted={true}
          playsInline
        />
      )}
      <div
        className="absolute bottom-0 left-0 right-0 flex flex-col gap-1 justify-end px-3 pb-4 pt-5 rounded-b-2xl w-full backdrop-blur-[0.3px]"
        style={{
          background:
            "linear-gradient(181deg, rgba(0,0,0,0) 2.88%, rgba(0,0,0,0.5) 37.13%, rgba(0,0,0,0.9) 98.02%)",
        }}
      >
        <div className="text-base text-white font-semibold leading-200 line-clamp-2">
          {title}
        </div>
        {(description || value) && (
          <div className="text-xs text-white leading-180 flex gap-1 items-start w-full">
            {description && (
              <div className="overflow-hidden text-ellipsis whitespace-nowrap flex-1 min-w-0">
                {description}
              </div>
            )}
            {value && (
              <div className="overflow-hidden text-ellipsis whitespace-nowrap flex-1 min-w-0 text-right font-medium">
                {value}
              </div>
            )}
          </div>
        )}
        {subTitle && (
          <div className="text-xs text-white leading-180 flex gap-1 items-start w-full">
            <div className="overflow-hidden text-ellipsis whitespace-nowrap flex-1 min-w-0">
              {subTitle}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default VideoCard;
