import type React from "react";
import type LinkButton from "@cspl/link-button";
import type { IconName } from "@cspl/theme";
import type { TextConfig } from "@/utils/content-types";
export type MediaContentCardIconConfig = {
    name?: IconName;
    color?: string;
};
export interface MediaTileOverlayAction {
    icon?: MediaContentCardIconConfig;
    onClick?: () => void;
}
export interface MediaTileBaseConfig {
    /** Icon to show in upload/loading state */
    icon?: MediaContentCardIconConfig;
    /** Caption text below icon (e.g., "Description") */
    caption?: string;
    /** Image URL for loaded state */
    imageUrl?: string;
    /** Video URL for loaded-video state */
    videoUrl?: string;
    /** Alt text for image/video */
    alt?: string;
    /** Custom image loader component */
    ImageLoader?: React.ComponentType<{
        src: string;
        alt: string;
        className?: string;
    }>;
    /** File upload handler - accepts images and videos */
    onFileUpload?: (file: File) => void;
    /** Accepted file types (default: images and videos) */
    acceptedFileTypes?: string;
    /** Loading indicator type */
    loadingIndicator?: "icon" | "loader";
    /** Loader size for loadingIndicator=loader */
    loaderSize?: "sm" | "md" | "lg" | "xl";
    /** Loader color for loadingIndicator=loader */
    loaderColor?: "primary" | "white" | "dark";
    /** Overlay action icon button for preview/edit states */
    overlayAction?: MediaTileOverlayAction;
}
type MediaTileUploadOrLoading = MediaTileBaseConfig & {
    state?: "upload" | "loading";
};
type MediaTileEdit = MediaTileBaseConfig & {
    state: "edit";
};
type MediaTilePreview = MediaTileBaseConfig & {
    state: "preview";
    overlayAction?: {
        icon?: MediaContentCardIconConfig;
        onClick: () => void;
    };
};
type MediaTileLoaded = MediaTileBaseConfig & {
    state: "loaded";
};
export type MediaTileConfig = MediaTileUploadOrLoading | MediaTileEdit | MediaTilePreview | MediaTileLoaded;
export interface MediaContentCardProps {
    /** Title configuration */
    title: TextConfig & {
        /** Optional icon to show before title */
        icon?: MediaContentCardIconConfig;
    };
    /** Description text (up to 2 lines) */
    description: TextConfig;
    /** Link button configuration (pass-through to @cspl/link-button) */
    linkButton?: React.ComponentPropsWithRef<typeof LinkButton>;
    /** Media tile configuration */
    mediaTile?: MediaTileConfig;
    /** Click handler for the entire card */
    onClick?: () => void;
    /** Additional CSS classes */
    className?: string;
    /** Test ID for testing */
    "data-testid"?: string;
}
export {};
//# sourceMappingURL=types.d.ts.map