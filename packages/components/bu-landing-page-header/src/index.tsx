import React from "react";
import { cn } from "@/utils/cn";
import type { ButtonCTA } from "@cspl/button";
import Button from "@cspl/button";
import { Modes, type Mode } from "@/utils/mode";
import {
  containerClass,
  imageWrapperClass,
  imageClass,
  overlayContainerClass,
  titleWrapperClass,
  titleClass,
  pointerClass,
  pointerIconClass,
  pointerTextClass,
  trustRowClass,
  trustIconClass,
  trustTextClass,
} from "./styles";

export interface Media {
  url: string;
  type: "image";
  alt: string;
  fallbackUrl: string;
  id: string;
}

export interface Redirection {
  action: string;
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

export interface Configuration {
  aspectRatio: number;
  theme?: Mode;
  aspectRatioValue: string | number | "auto";
  textAlignment?: "left" | "center";
}

export interface Pointer {
  text: string;
  properties?: {
    leftIcon?: string;
    color?: string;
  };
}

export interface BuLandingPageHeaderProps {
  media: Media;
  title?: { text?: string };
  pointers?: Pointer[];
  trustMarker?: {
    text?: string;
    properties: { leftIcon?: string; color?: string };
  };
  cta?: ButtonCTA;
  redirection: Redirection;
  configuration: Configuration;
  isPreload?: boolean;
  onClick?: (event: React.MouseEvent, media: Media) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const BuLandingPageHeader: React.FC<BuLandingPageHeaderProps> = ({
  media,
  title,
  pointers,
  trustMarker,
  cta,
  // redirection,
  configuration,
  isPreload = true,
  onClick = () => {},
  ImageLoader,
}) => {
  const {
    aspectRatioValue,
    theme = Modes.Light,
    textAlignment = "left",
  } = configuration;
  const hasPointers = Boolean(pointers && pointers.length > 0);

  const handleClick = React.useCallback(
    (e: React.MouseEvent) => {
      onClick?.(e, media);
    },
    [onClick, media],
  );

  const commonProps = React.useMemo(
    () => ({
      src: media.url,
      alt: media.alt,
      className: imageClass(),
      loading: isPreload ? ("eager" as const) : ("lazy" as const),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (media.fallbackUrl) {
          e.currentTarget.src = media.fallbackUrl;
        }
      },
    }),
    [media.url, media.alt, media.fallbackUrl, isPreload],
  );

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  return (
    <div className={containerClass()} style={{ aspectRatio: aspectRatioValue }}>
      <div className={overlayContainerClass({ textAlignment })}>
        {title?.text && (
          <div className={titleWrapperClass({ hasPointers, textAlignment })}>
            <h1
              className={titleClass({
                theme: theme === Modes.Dark ? "dark" : "light",
                hasPointers,
                textAlignment,
              })}
            >
              {title?.text}
            </h1>
          </div>
        )}
        {pointers && pointers.length > 0 && (
          <div
            className={cn(
              "flex flex-col",
              textAlignment === "center" ? "gap-80 items-center" : "gap-60",
            )}
          >
            {pointers.map((item, index) => {
              const iconClass =
                item.properties?.leftIcon || "circle-check-filled";
              const iconColor = item.properties?.color || "#FFFFFF";

              return (
                <div
                  key={index}
                  className={pointerClass({ textAlignment })}
                  style={{ color: iconColor }}
                >
                  <span className={cn(iconClass, pointerIconClass())} />
                  <span className={pointerTextClass()}>{item.text}</span>
                </div>
              );
            })}
          </div>
        )}
        {trustMarker?.text && (
          <div
            className={trustRowClass()}
            style={{ color: trustMarker?.properties?.color }}
          >
            {trustMarker?.properties?.leftIcon && (
              <span
                className={cn(
                  trustMarker?.properties?.leftIcon,
                  trustIconClass(),
                )}
              />
            )}
            <h2 className={trustTextClass()}>{trustMarker?.text}</h2>
          </div>
        )}
        {cta?.text && (
          <div className={cn("w-fit", textAlignment === "center" && "mx-auto")}>
            <Button
              onClick={handleClick}
              cta={{
                size: "xsmall",
                variant: "translucent",
                ...cta,
              }}
            />
          </div>
        )}
      </div>
      <div className={imageWrapperClass()}>{imageElement}</div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default BuLandingPageHeader;
