import ReactPlayer from "react-player";
import type { ReactNode, ComponentProps } from "react";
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
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const VideoCard: ({ title, description, value, aspectRatio, className, videoProps, onClick, thumbnailIcon, subTitle, ImageLoader, }: VideoCardProps) => import("react/jsx-runtime").JSX.Element;
export default VideoCard;
//# sourceMappingURL=index.d.ts.map