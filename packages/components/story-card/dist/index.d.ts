import React from "react";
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
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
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
declare const StoryCard: React.FC<StoryCardProps>;
export default StoryCard;
//# sourceMappingURL=index.d.ts.map