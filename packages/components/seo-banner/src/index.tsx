import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import { widgetContainerClass } from "@/utils/widget-common-styles";

export interface Media {
  url: string;
  type?: string;
  alt?: string;
  fallbackUrl?: string;
}

export interface TitleProperties {
  characterLimit?: number | null;
  lineLimit?: number;
}

export interface Title {
  text: string;
  description?: string;
  properties?: TitleProperties;
}

export interface Configuration {
  theme?: Mode;
  backgroundColor?: string;
  backgroundImage?: Media;
}

export interface Redirection {
  action?: string;
  data?: Record<string, unknown>;
  ga?: Record<string, unknown>;
}

export interface DownloadLink {
  media: Media;
  redirection?: Redirection;
}

export interface SeoBannerActions {
  /** Callback when a download link is clicked */
  onDownloadLinkClick?: (link: DownloadLink, index: number) => void;
}

export interface SeoBannerProps {
  media: Media;
  configuration?: Configuration;
  title: Title;
  downloadLinks?: DownloadLink[];
  actions?: SeoBannerActions;
  className?: string;
  typography?: string;
  /** Optional custom image loader for banner, download link, and background images (e.g. Next/Image with fill/width/height) */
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

const containerVariants = cva(
  "relative flex flex-col md:flex-row items-center md:justify-between w-full min-h-[16rem] h-auto md:h-96 lg:h-[30rem] gap-4 md:gap-6 lg:gap-11",
  {
    variants: {
      theme: {
        light: "text-neutral-900",
        dark: "text-white",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
    },
  },
);

const SeoBanner: React.FC<SeoBannerProps> = ({
  media,
  configuration,
  title,
  downloadLinks,
  actions,
  className,
  typography = "p",
  ImageLoader,
}) => {
  const theme = configuration?.theme ?? Modes.Light;
  const backgroundColor = configuration?.backgroundColor ?? "#FFFFFF";
  const backgroundImage = configuration?.backgroundImage;

  const TitleTag = typography as keyof JSX.IntrinsicElements;

  const containerStyle: React.CSSProperties = {
    backgroundColor,
  };

  const titleStyle: React.CSSProperties = title.properties?.lineLimit
    ? {
        display: "-webkit-box",
        WebkitLineClamp: title.properties.lineLimit,
        WebkitBoxOrient: "vertical" as const,
        overflow: "hidden",
      }
    : {};

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: theme as "light" | "dark",
          padding: "custom",
        }),
        className,
      )}
    >
      <div
        className={cn(
          containerVariants({ theme }),
          "rounded-3xl overflow-hidden",
        )}
        style={containerStyle}
      >
        {/* Background Image - fill so it covers container; container has min-height for mobile */}
        {backgroundImage?.url &&
          (ImageLoader ? (
            <ImageLoader
              src={backgroundImage.url}
              alt={backgroundImage.alt || ""}
              aria-hidden
              fill
              className="absolute inset-0 w-full h-full object-cover object-center z-0"
              draggable={false}
              onError={(e) => {
                if (backgroundImage.fallbackUrl) {
                  (e.target as HTMLImageElement).src =
                    backgroundImage.fallbackUrl;
                }
              }}
            />
          ) : (
            <img
              src={backgroundImage.url}
              alt={backgroundImage.alt || ""}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center z-0"
              draggable={false}
              onError={(e) => {
                if (backgroundImage.fallbackUrl) {
                  (e.target as HTMLImageElement).src =
                    backgroundImage.fallbackUrl;
                }
              }}
            />
          ))}

        {/* Left Content Section */}
        <div className="relative z-10 flex flex-col justify-center items-center md:items-start text-center md:text-left pt-8 pb-6 px-5 md:py-400 md:pl-400 md:pr-0 w-full md:w-1/2 min-w-0">
          <TitleTag
            className={cn(
              "text-2xl md:text-4xl lg:text-6xl font-bold leading-tight mb-3 md:mb-160",
              theme === Modes.Dark ? "text-white" : "text-slate-900",
            )}
            style={titleStyle}
          >
            {title.text}
          </TitleTag>

          {title.description && (
            <p
              className={cn(
                "text-sm md:text-fs-200 font-normal leading-relaxed",
                theme === Modes.Dark ? "text-white/80" : "text-slate-700",
              )}
            >
              {title.description}
            </p>
          )}

          {/* Download Links */}
          {downloadLinks && downloadLinks.length > 0 && (
            <div className="flex justify-center md:justify-start gap-3 md:gap-200 mt-5 md:mt-200">
              {downloadLinks.map(
                (link, index) =>
                  link.media.url && (
                    <a
                      key={index}
                      href={(link.redirection?.data?.url as string) || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        actions?.onDownloadLinkClick?.(link, index)
                      }
                    >
                      {ImageLoader ? (
                        <ImageLoader
                          src={link.media.url}
                          alt={link.media.alt || "Download link"}
                          fill={false}
                          width={88}
                          height={44}
                          className="h-11 md:h-400 w-auto object-contain"
                          draggable={false}
                        />
                      ) : (
                        <img
                          src={link.media.url}
                          alt={link.media.alt || "Download link"}
                          className="h-11 md:h-400 w-auto object-contain"
                          draggable={false}
                        />
                      )}
                    </a>
                  ),
              )}
            </div>
          )}
        </div>

        {/* Right Image Section */}
        {!!media?.url && (
          <div className="relative z-10 flex items-end justify-center md:justify-end w-full md:w-1/2 md:h-full">
            {ImageLoader ? (
              <ImageLoader
                src={media.url}
                alt={media.alt || "Banner image"}
                fill={false}
                width={480}
                height={384}
                className="max-h-72 md:max-h-96 lg:max-h-[30rem] w-auto object-contain object-bottom"
                draggable={false}
                onError={(e) => {
                  if (media.fallbackUrl) {
                    (e.target as HTMLImageElement).src = media.fallbackUrl;
                  }
                }}
              />
            ) : (
              <img
                src={media.url}
                alt={media.alt || "Banner image"}
                className="max-h-72 md:max-h-96 lg:max-h-[30rem] w-auto object-contain object-bottom"
                draggable={false}
                onError={(e) => {
                  if (media.fallbackUrl) {
                    (e.target as HTMLImageElement).src = media.fallbackUrl;
                  }
                }}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default SeoBanner;
