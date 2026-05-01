import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";

/**
 * Props for the StoryCard component
 */
export interface StoryCardProps {
  /** URL of the story image to display */
  imageUrl: string;
  /** Alternative text for the image */
  alt?: string;
  /** Title text displayed below the image */
  title: string;
  /** Additional CSS classes to apply to the container */
  className?: string;
  /** Whether the story has been viewed */
  isViewed?: boolean;
  /** Click handler for the entire story card */
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  /** Optional custom image loader for the story image */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

/**
 * CSS variants for the image container based on view state
 */
const imageContainerVariants = cva("rounded-full aspect-square box-content", {
  variants: {
    isViewed: {
      false: "border-2 border-brand-blue-300",
    },
  },
});

/**
 * StoryCard Component
 *
 * A circular story card component that displays an image with a title below it.
 * Commonly used in story feeds, social media interfaces, or content discovery sections.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <StoryCard
 *   imageUrl="/path/to/image.jpg"
 *   title="My Story"
 * />
 *
 * // With custom styling and click handler
 * <StoryCard
 *   imageUrl="/path/to/image.jpg"
 *   title="Interactive Story"
 *   isViewed={false}
 *   className="hover:scale-105 transition-transform"
 *   onClick={() => console.log('Story clicked!')}
 * />
 *
 * // With custom alt text
 * <StoryCard
 *   imageUrl="/path/to/image.jpg"
 *   alt="Custom alt text for accessibility"
 *   title="Accessible Story"
 * />
 * ```
 *
 * @param props - The component props
 * @returns A React component that renders a story card
 */
const StoryCard: React.FC<StoryCardProps> = ({
  imageUrl,
  alt,
  title,
  className,
  isViewed = false,
  onClick,
  ImageLoader,
}) => {
  return (
    <div
      className={cn("flex flex-col items-center", className)}
      onClick={onClick}
    >
      {ImageLoader ? (
        <ImageLoader
          src={imageUrl}
          alt={alt ?? ""}
          className={cn(imageContainerVariants({ isViewed }))}
        />
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          className={cn(imageContainerVariants({ isViewed }))}
        />
      )}
      <div className="mt-2 line-clamp-1 text-ellipsis text-center text-slate-900 text-xs font-medium">
        {title}
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default StoryCard;
