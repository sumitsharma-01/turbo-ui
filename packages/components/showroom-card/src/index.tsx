/* istanbul ignore file - added for now */

import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import React from "react";
import LinkButton from "@cspl/link-button";
import type {
  CTAWithIcons,
  RedirectionAction,
  ShowroomCardProps,
} from "./types";

const CurvedBackground: React.FC<{ theme?: "light" | "dark" }> = ({
  theme = "light",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="336"
      height="25"
      viewBox="0 0 336 25"
      fill="none"
    >
      <path
        d="M85.0307 7.75324L94.1268 17.6036C98.4807 22.3186 104.607 25 111.024 25H0V1H69.6025C75.4622 1 81.0554 3.44826 85.0307 7.75324Z"
        fill={theme === "dark" ? "#262626" : "white"}
        stroke={theme === "dark" ? "#262626" : "white"}
      />
    </svg>
  );
};

const ShowroomCard: React.FC<ShowroomCardProps> = ({
  location,
  media,
  numberOfCars,
  primaryCta,
  secondaryCta,
  showroomStatus,
  title,
  subTitle,
  className,
  theme = "light",
  onItemClick,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
  onTertiaryCtaClick,
  ImageLoader,
  aspectRatio,
}) => {
  const widgetHeader = {
    cta: {
      text: location?.rightText,
      trailingIcon: (location?.rightIcon || "") + " text-lg",
    },
  };

  const handleLocationClick = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (onTertiaryCtaClick) {
      onTertiaryCtaClick(e as React.MouseEvent);
    }
  };

  const handleOnCardClick = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (onItemClick) {
      onItemClick(e as React.MouseEvent);
    }
  };

  const handlePrimaryCta = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (onPrimaryCtaClick) {
      onPrimaryCtaClick(e as React.MouseEvent);
    }
  };

  const handleSecondaryCta = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (onSecondaryCtaClick) {
      onSecondaryCtaClick(e as React.MouseEvent);
    }
  };

  const imageSource = media?.url || media?.fallbackUrl || "";
  const imageAlt = media?.alt || "";
  const commonProps = React.useMemo(
    () => ({
      src: imageSource,
      alt: imageAlt,
      className: "w-full h-full object-cover",
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (media?.fallbackUrl) {
          e.currentTarget.src = media.fallbackUrl;
        }
      },
    }),
    [imageSource, imageAlt, media?.fallbackUrl],
  );

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  return (
    <article
      className={cn(
        "h-75 md:h-96 rounded-2xl shadow-card overflow-hidden flex flex-col border md:border-2 border-solid",
        theme === "dark"
          ? "bg-neutral-800 border-white-alpha-30"
          : "bg-white-500 border-slate-200",
        className,
      )}
      style={{ aspectRatio }}
      onClick={handleOnCardClick}
    >
      <header
        className={cn(
          "w-full h-36 md:h-49 relative flex items-center justify-center mb-3",
          theme === "dark" ? "bg-neutral-800" : "bg-white",
        )}
      >
        {media?.url || media?.fallbackUrl ? (
          imageElement
        ) : (
          <div
            className={cn(
              "w-full h-full flex items-center justify-center",
              theme === "dark" ? "bg-neutral-700" : "bg-gray-200",
            )}
          >
            <span
              className={cn(
                "text-sm",
                theme === "dark" ? "text-neutral-300" : "text-gray-500",
              )}
            >
              No Image
            </span>
          </div>
        )}
        <div
          className={`absolute  ${ImageLoader ? "bottom-2.9" : "bottom-5.2 md:bottom-0"} left-0 h-1`}
        >
          <CurvedBackground theme={theme} />
          <p
            className={cn(
              "absolute top-0 left-3 py-1 font-semibold text-xs md:text-sm md:font-normal",
              theme === "dark" ? "text-neutral-300" : "text-slate-700",
            )}
          >
            {numberOfCars}
          </p>
        </div>
      </header>

      <main className="px-3 h-[92px] md:h-auto md:flex-1">
        <div className="flex items-center justify-between mb-1 gap-1">
          <p
            className={cn(
              "font-semibold text-base leading-5 truncate md:text-fs-200",
              theme === "dark" ? "text-white" : "text-slate-900",
            )}
          >
            {title}
          </p>
        </div>
        <p
          className={cn(
            "text-xs my-1 md:text-base",
            theme === "dark" ? "text-neutral-300" : "text-grey-500",
          )}
        >
          {subTitle}
        </p>
        <div className="flex items-center gap-1 text-left mb-2">
          <p
            className={cn(
              "text-xs font-medium line-clamp-1 break-all md:text-base md:font-normal",
              theme === "dark" ? "text-neutral-300" : "text-brand-blue-300",
            )}
          >
            {location?.leftText || ""}
          </p>
          <div
            className={cn(
              theme === "dark" ? "text-neutral-500" : "text-slate-400",
            )}
          >
            |
          </div>
          <LinkButton
            tone={theme === "dark" ? "inverse" : "brand"}
            size="sm"
            widgetHeader={widgetHeader}
            onLinkClick={handleLocationClick}
          />
        </div>
        <div className="flex items-center gap-1">
          <p
            className="text-xs md:text-base"
            style={{
              color:
                theme === "dark"
                  ? showroomStatus?.statusColourForDarkTheme ||
                    showroomStatus?.statusColor
                  : showroomStatus?.statusColor,
            }}
          >
            {showroomStatus?.leftText}
          </p>
          <div
            className={cn(
              "w-0.5 h-0.5",
              theme === "dark" ? "bg-neutral-400" : "bg-neutral-500",
            )}
          ></div>
          <p
            className={cn(
              "text-xs md:text-base",
              theme === "dark" ? "text-neutral-300" : "text-neutral-700",
            )}
          >
            {showroomStatus?.rightText}
          </p>
        </div>
      </main>
      <footer className="mt-3 px-2 pb-2 flex items-center gap-2 md:pb-3 md:mt-2">
        <Button
          cta={{
            text: secondaryCta?.text,
            size: "small",
            variant: theme === "dark" ? "translucent" : "secondary",
            leadingIcon: "call-outline text-lg",
          }}
          onClick={handleSecondaryCta}
        />
        <Button
          cta={{
            text: primaryCta?.text,
            size: "small",
            variant: theme === "dark" ? "white" : "primary",
          }}
          onClick={handlePrimaryCta}
        />
      </footer>
    </article>
  );
};

export type { PrimaryCta, SecondaryCta, ShowroomStatus } from "./types";
export type { CTAWithIcons, RedirectionAction, ShowroomCardProps };

export default ShowroomCard;
