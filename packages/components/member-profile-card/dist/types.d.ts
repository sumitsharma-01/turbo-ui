import type { AvatarImageLoader } from "@cspl/avatar";
import type React from "react";
export interface MemberProfileCardProps {
    /** Primary display name */
    name: string;
    /** Optional subtitle (phone number or CTA text) */
    subtitle?: string;
    /** If true, subtitle is rendered as an interactive element (link or button) */
    isLink?: boolean;
    /** Link href used when isLink is true */
    subtitleHref?: string;
    /** Anchor target when subtitleHref is provided */
    subtitleTarget?: "_self" | "_blank";
    /** Optional click handler for interactive subtitle */
    onSubtitleClick?: (event: React.MouseEvent<HTMLElement>) => void;
    /** Avatar fallback name (defaults to name) */
    avatarName?: string;
    /** Avatar image URL */
    avatarImageUrl?: string | null;
    /** Avatar size */
    avatarSize?: "small" | "medium";
    /** Toggle circular member ring around avatar */
    showMemberRing?: boolean;
    /** Text rendered around ring (ring hidden if empty/whitespace) */
    memberSinceText?: string;
    /** Toggle decorative halftone halo behind avatar */
    showHalo?: boolean;
    /** URL for the halo SVG asset */
    haloUrl?: string;
    /** Additional className for container */
    className?: string;
    /** Optional image loader passed to Avatar */
    ImageLoader?: AvatarImageLoader;
    /** Theme hook for future compatibility */
    theme?: "light" | "dark";
}
//# sourceMappingURL=types.d.ts.map