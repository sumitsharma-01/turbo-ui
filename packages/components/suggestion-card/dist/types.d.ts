/**
 * Media props for displaying an image
 */
export interface MediaProps {
    /**
     * URL of the image
     */
    url: string;
    /**
     * Alternative text for the image
     */
    alt: string;
    /**
     * Whether to lazy load the image
     */
    lazy?: boolean;
    /**
     * Custom class name for the image element
     */
    className?: string;
}
export interface SuggestionCardProps {
    /**
     * Title text (e.g., "Reg number")
     */
    title: string;
    /**
     * Supporting text (e.g., "2019-2022")
     */
    supportingText?: string;
    /**
     * Badge text (e.g., "Top model")
     */
    badgeText?: string;
    /**
     * Leading icon class name string with optional color class (e.g., "car-outline icon-2xl text-green-500").
     * When provided, renders an icon element. Takes precedence over media.
     */
    leadingIcon?: React.ReactNode;
    /**
     * Media object for displaying an image.
     *
     * @example
     * media={{ url: "https://...", alt: "Car" }}
     */
    media?: MediaProps;
    /**
     * Optional image loader component for optimized images.
     */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    /**
     * Custom trailing icon class name. Defaults to chevron-right-outline if not provided
     */
    trailingIcon?: string;
    /**
     * Custom color for the trailing icon (any valid CSS color string, e.g. "#FF5733").
     * Applied as an inline style to override CSS class specificity.
     */
    trailingIconColor?: string;
    /**
     * Callback fired when the trailing icon is clicked. Automatically stops event propagation.
     */
    trailingIconOnClick?: (event: React.MouseEvent<HTMLElement>) => void;
    /**
     * Optional href for SEO — renders card as <a> tag when provided
     */
    href?: string;
    /**
     * Anchor target (e.g., "_blank"). Only used when href is provided.
     */
    target?: string;
    /**
     * Anchor rel attribute (e.g., "noopener noreferrer"). Only used when href is provided.
     */
    rel?: string;
    /**
     * Click handler for the card
     */
    onClick?: () => void;
    /**
     * Whether the card appears selected
     */
    isSelected?: boolean;
    /**
     * Whether the title supports multiple lines (max 2 lines).
     * When false (default), title is truncated to 1 line.
     * When true, title can wrap to 2 lines before truncating.
     */
    multiLine?: boolean;
    /**
     * Whether to show the bottom border.
     * Defaults to true.
     */
    showBorder?: boolean;
    /**
     * Custom border color override (any valid CSS color string, e.g. "#ffffff").
     * When not provided, falls back to the default Tailwind slate-200 border color.
     */
    borderColor?: string;
    /**
     * Custom background color override (any valid CSS color string, e.g. "#F5F5F5").
     * When not provided, falls back to the default white/blue-selected backgrounds.
     */
    backgroundColor?: string;
}
//# sourceMappingURL=types.d.ts.map