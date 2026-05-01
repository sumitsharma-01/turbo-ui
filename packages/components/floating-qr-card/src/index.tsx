import React from "react";
import type { Mode } from "@/utils/mode";

export interface Media {
  /** Image URL */
  url: string;
  /** Media type (e.g., "image") */
  type: string;
  /** Alt text for the image */
  alt?: string;
  /** Fallback URL if primary URL fails */
  fallbackUrl?: string;
  /** Unique identifier */
  id?: string;
}

export interface Configuration {
  /** Theme variant */
  theme?: Mode;
}

export interface FloatingQrCardProps {
  /** Media configuration */
  media: Media;
  /** Component configuration */
  configuration?: Configuration;
  /** Callback function called when the close button is clicked */
  onClose?: () => void;
  /** Optional custom image loader for the QR image */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

const floatingQrCardClassName = "relative rounded-lg overflow-hidden";

const FloatingQrCard: React.FC<FloatingQrCardProps> = ({
  media,
  onClose,
  ImageLoader,
}) => {
  if (!media?.url) {
    return null;
  }

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (media.fallbackUrl && e.currentTarget.src !== media.fallbackUrl) {
      e.currentTarget.src = media.fallbackUrl;
    }
  };

  const handleClose = () => {
    onClose?.();
  };

  const imageProps = {
    src: media.url,
    alt: media.alt || "QR code",
    className: "w-59 h-29.5 object-cover",
    onError: handleImageError,
  };

  return (
    <div className="fixed bottom-[90px] right-[90px] z-50">
      {/* Close button positioned above and to the right */}
      <button
        onClick={handleClose}
        className="absolute -top-2 -right-11 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
        aria-label="Close floating QR card"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-slate-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
      {/* Main card - explicit size when using ImageLoader so Next Image works */}
      <div className={floatingQrCardClassName}>
        {ImageLoader ? (
          <ImageLoader {...imageProps} fill={false} width={236} height={118} />
        ) : (
          <img {...imageProps} />
        )}
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default FloatingQrCard;
