/* istanbul ignore file */
import { cva } from "class-variance-authority";
import { getIconClass } from "@/packages/theme/src";
import type { IconName } from "@/packages/theme/src";
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import Button from "@cspl/button";
import React from "react";

export interface Media {
  url: string;
  type: "image";
  alt: string;
  fallbackUrl: string;
  id: string;
}

interface WidgetHeaderMedia {
  url?: string;
}

export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

export interface Configuration {
  aspectRatio: number;
  aspectRatioValue: string | number | "auto";
  backgroundColor?: string;
  useBackgroundImage?: boolean;
  theme?: Mode;
}

export interface WidgetHeader {
  media?: WidgetHeaderMedia;
}

export interface BannerProps {
  title?: string;
  description?: string;
  typography?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  descriptionTypography?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
  titleColor?: string;
  descriptionColor?: string;
  cta?: CTA;
}

export interface CTA {
  text?: string;
  label?: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  backgroundColor?: string;
  color?: string;
  redirection?: Redirection;
}

export interface ViewGa {
  eventAction: string;
  eventCategory: string;
  eventLabel: string;
}

export interface BannerContract {
  key: string;
  type: "STATIC_FULL_BLEED";
  data: {
    media: Media;
    redirection: Redirection;
    configuration: Configuration;
    bannerProps?: BannerProps;
    widgetHeader?: WidgetHeader;
  };
  viewGa: ViewGa;
}

export interface FullBleedBannerProps {
  media: Media;
  redirection: Redirection;
  configuration: Configuration;
  bannerProps?: BannerProps;
  widgetHeader?: WidgetHeader;
  isPreload?: boolean;
  onItemClick?: (event: React.MouseEvent, media: Media) => void;
  onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>, cta: CTA) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const fullBleedBannerVariants = cva(
  "w-full relative min-h-[120px] sm:min-h-1620 md:min-h-[200px] lg:min-h-2400 xl:min-h-2880",
);

const mediaVariants = cva("w-full h-full object-cover block");
const contentContainerVariants = cva(
  "w-full h-full flex items-stretch overflow-hidden",
);

const textContentVariants = cva(
  "basis-3/5 h-full flex flex-col justify-center gap-80",
);

const imageContentVariants = cva("basis-2/5 h-full");
const backgroundImageLayerVariants = cva("absolute inset-0");
const backgroundOverlayVariants = cva(
  "absolute inset-0 pointer-events-none bg-gradient-to-r from-white/90 via-white/70 to-transparent",
);
const backgroundTextContentVariants = cva("relative z-10");

const ctaWrapperVariants = cva("w-fit");

const copyThemeClasses: Record<Mode, string> = {
  [Modes.Light]: "text-slate-900",
  [Modes.Dark]: "text-white-500",
};

const HomepageTopBanner: React.FC<FullBleedBannerProps> = ({
  media,
  redirection,
  configuration,
  bannerProps,
  widgetHeader,
  isPreload,
  onItemClick = () => {},
  onCtaClick,
  ImageLoader,
}) => {
  const {
    aspectRatioValue,
    backgroundColor,
    theme = Modes.Light,
  } = configuration;

  const deepLinkUrl = React.useMemo(() => {
    if (redirection?.action !== "DEEP_LINK") return undefined;
    return (redirection?.data as { url?: string })?.url ?? undefined;
  }, [redirection]);

  const hasSeoContent = React.useMemo(() => {
    return Boolean(bannerProps?.title || bannerProps?.description);
  }, [bannerProps?.title, bannerProps?.description]);

  const useBackgroundImage = Boolean(configuration?.useBackgroundImage);
  const bannerCta = bannerProps?.cta;
  const ctaText = bannerCta?.text || bannerCta?.label;

  const resolvedPrimaryMedia = React.useMemo<Media>(() => {
    return {
      ...media,
      url: hasSeoContent
        ? widgetHeader?.media?.url || media.url || ""
        : media.url || "",
    };
  }, [hasSeoContent, media, widgetHeader]);

  const renderedMedia = resolvedPrimaryMedia;

  const handleClick = React.useCallback(
    (e: React.MouseEvent) => {
      onItemClick?.(e, resolvedPrimaryMedia);
    },
    [onItemClick, resolvedPrimaryMedia],
  );

  const handleCtaButtonClick = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      if (bannerCta) {
        onCtaClick?.(event, bannerCta);
      }
    },
    [bannerCta, onCtaClick],
  );

  const commonProps = React.useMemo(
    () => ({
      src: renderedMedia.url,
      alt: renderedMedia.alt,
      className: mediaVariants(),
      // Force a normal in-flow image so consumer-side ImageLoader defaults
      // like `fill=true` do not absolutely position the banner media.
      style: {
        position: "static",
      } as React.CSSProperties,
      loading: isPreload ? ("eager" as const) : ("lazy" as const),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (renderedMedia.fallbackUrl) {
          e.currentTarget.src = renderedMedia.fallbackUrl;
        }
      },
    }),
    [
      renderedMedia.url,
      renderedMedia.alt,
      renderedMedia.fallbackUrl,
      isPreload,
    ],
  );

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  const imageContent = deepLinkUrl ? (
    <a
      href={deepLinkUrl}
      className="block w-full h-full"
      aria-label={renderedMedia.alt || bannerProps?.title || ctaText}
    >
      {imageElement}
    </a>
  ) : (
    imageElement
  );

  const ctaElement = ctaText ? (
    <div className={ctaWrapperVariants()}>
      <Button
        cta={{
          text: ctaText,
          size: "small",
          variant: theme === Modes.Light ? "primary" : "white",
          leadingIcon: bannerCta?.leftIcon
            ? cn("icon", getIconClass(bannerCta.leftIcon), "text-fs-150")
            : undefined,
          trailingIcon: bannerCta?.rightIcon
            ? cn("icon", getIconClass(bannerCta.rightIcon), "text-fs-150")
            : undefined,
        }}
        onClick={handleCtaButtonClick}
      />
    </div>
  ) : null;

  const TitleTag = (
    bannerProps?.typography ? bannerProps?.typography : "h1"
  ) as keyof JSX.IntrinsicElements;
  const DescriptionTag = (
    bannerProps?.descriptionTypography
      ? bannerProps?.descriptionTypography
      : "p"
  ) as keyof JSX.IntrinsicElements;

  const textBlockStyle: React.CSSProperties = {
    padding: "0.5625rem 1rem",
  };

  const resolvedCopyTheme = theme === Modes.Dark ? Modes.Dark : Modes.Light;
  const defaultCopyColorClass = copyThemeClasses[resolvedCopyTheme];

  const titleTextStyle: React.CSSProperties = {
    lineHeight: "1.125rem",
    letterSpacing: 0,
    ...(bannerProps?.titleColor ? { color: bannerProps.titleColor } : {}),
  };

  const descriptionTextStyle: React.CSSProperties = {
    lineHeight: "0.875rem",
    letterSpacing: 0,
    ...(bannerProps?.descriptionColor
      ? { color: bannerProps.descriptionColor }
      : {}),
  };

  return (
    <div
      className={fullBleedBannerVariants()}
      style={{
        aspectRatio: aspectRatioValue,
        backgroundColor,
      }}
      onClick={handleClick}
    >
      {hasSeoContent ? (
        useBackgroundImage ? (
          <div className="relative w-full h-full overflow-hidden">
            <div className={backgroundImageLayerVariants()}>{imageContent}</div>
            <div className={backgroundOverlayVariants()} />
            <div className={contentContainerVariants()}>
              <div
                className={cn(
                  backgroundTextContentVariants(),
                  textContentVariants(),
                )}
                style={textBlockStyle}
                data-testid="homepage-top-banner-text-content"
              >
                {bannerProps?.title ? (
                  <TitleTag
                    className={cn(
                      "text-fs-150 font-semibold",
                      defaultCopyColorClass,
                    )}
                    style={titleTextStyle}
                  >
                    {bannerProps.title}
                  </TitleTag>
                ) : null}
                {bannerProps?.description ? (
                  <DescriptionTag
                    className={cn(
                      "text-3xs font-normal",
                      defaultCopyColorClass,
                    )}
                    style={descriptionTextStyle}
                  >
                    {bannerProps.description}
                  </DescriptionTag>
                ) : null}
                {ctaElement}
              </div>
            </div>
          </div>
        ) : (
          <div className={contentContainerVariants()}>
            <div
              className={textContentVariants()}
              style={textBlockStyle}
              data-testid="homepage-top-banner-text-content"
            >
              {bannerProps?.title ? (
                <TitleTag
                  className={cn(
                    "text-fs-150 font-semibold",
                    defaultCopyColorClass,
                  )}
                  style={titleTextStyle}
                >
                  {bannerProps.title}
                </TitleTag>
              ) : null}
              {bannerProps?.description ? (
                <DescriptionTag
                  className={cn("text-3xs font-normal", defaultCopyColorClass)}
                  style={descriptionTextStyle}
                >
                  {bannerProps.description}
                </DescriptionTag>
              ) : null}
              {ctaElement}
            </div>
            <div className={imageContentVariants()}>{imageContent}</div>
          </div>
        )
      ) : (
        imageContent
      )}
    </div>
  );
};

export default HomepageTopBanner;
