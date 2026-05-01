/* istanbul ignore file */
import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";

export interface Media {
  url?: string;
  fallbackUrl?: string;
  alt: string;
  id?: string;
  type?: string;
}

export interface BrandCardProps {
  /** Brand display name */
  name?: string;
  /** Brand media (image) */
  media?: Media;
  /** Click handler */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** Custom className */
  className?: string;
  /** Custom ImageLoader component */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const brandCardVariants = cva(
  "relative flex items-center gap-1 pl-60 pr-120 h-400 w-fit rounded-120 border border-solid cursor-pointer transition-none clickBlur bg-white border-slate-200 active:bg-brand-blue-25",
);

const BrandCard: React.FC<BrandCardProps> = ({
  name,
  media,
  onClick,
  className,
  ImageLoader,
}) => {
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(event);
  };

  return (
    <div
      className={cn(brandCardVariants(), className)}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`${name || "brand"} brand`}
    >
      <div className="flex items-center justify-center w-240 h-240 rounded-60 flex-shrink-0 overflow-hidden">
        {media?.url || media?.fallbackUrl ? (
          ImageLoader ? (
            <ImageLoader
              src={media?.url || media?.fallbackUrl || ""}
              alt={media?.alt || name || "brand"}
              className="w-full h-full object-contain"
              onError={(e) => {
                if (media?.fallbackUrl) {
                  (e.currentTarget as HTMLImageElement).src = media.fallbackUrl;
                }
              }}
            />
          ) : (
            <img
              src={media?.url || media?.fallbackUrl || ""}
              alt={media?.alt || name || "brand"}
              className="w-full h-full object-contain"
              onError={(e) => {
                if (media?.fallbackUrl) {
                  (e.currentTarget as HTMLImageElement).src = media.fallbackUrl;
                }
              }}
            />
          )
        ) : null}
      </div>
      {name ? (
        <div className="font-medium text-fs-130 text-slate-900 whitespace-nowrap">
          {name}
        </div>
      ) : null}
    </div>
  );
};

export default BrandCard;
export type { BrandCardProps as BrandItem, Media as BrandMedia };
