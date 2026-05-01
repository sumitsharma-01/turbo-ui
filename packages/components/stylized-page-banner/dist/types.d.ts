export interface StylizedPageBannerProps {
    heading?: string;
    subHeading?: string;
    theme?: "light" | "dark";
    imageSrc?: string;
    buttonText?: string;
    onButtonClick?: () => void;
    className?: string;
    backgroundColor?: string;
    /** Callback fired when the banner comes into view */
    onView?: () => void;
}
//# sourceMappingURL=types.d.ts.map