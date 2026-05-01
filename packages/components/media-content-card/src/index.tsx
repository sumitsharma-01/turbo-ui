import type React from "react";
import { cn } from "@/utils/cn";
import Loader from "@cspl/loader";
import LinkButton from "@cspl/link-button";
import { getIconClass, type IconName } from "@cspl/theme";
import {
  cardContainerClass,
  contentSectionClass,
  descriptionClass,
  linkButtonContainerClass,
  mediaTileCaptionClass,
  mediaTileCaptionEditClass,
  mediaTileCaptionUploadClass,
  mediaTileClass,
  mediaTileContentClass,
  mediaTileIconClass,
  overlayButtonClass,
  textContainerClass,
  titleClass,
  titleContainerClass,
  titleIconClass,
} from "./styles";

import type { MediaContentCardProps, MediaTileConfig } from "./types";
export type { MediaContentCardProps, MediaTileConfig } from "./types";

const LOADING_ICON_NAME: IconName = "placeholder-generate-outline";

const MediaContentCard: React.FC<MediaContentCardProps> = ({
  title,
  description,
  linkButton,
  mediaTile,
  onClick,
  className,
  "data-testid": dataTestId = "media-content-card",
}) => {
  const isLoadingMediaTile = mediaTile?.state === "loading";

  const handleCardClick = () => {
    onClick?.();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && mediaTile?.onFileUpload) {
      mediaTile.onFileUpload(file);
    }
  };

  const renderMediaTile = (tile: MediaTileConfig) => {
    const {
      state = "upload",
      icon,
      caption,
      imageUrl,
      videoUrl,
      alt,
      ImageLoader,
      onFileUpload,
      acceptedFileTypes = "image/*,video/*",
      loadingIndicator = "loader",
      loaderSize = "sm",
      loaderColor = "dark",
    } = tile;

    // Preview state: shows video/image with optional overlay button
    if (state === "preview") {
      const overlayAction = tile.overlayAction;

      return (
        <>
          {videoUrl ? (
            <video
              src={videoUrl}
              className="w-full h-full object-cover rounded-[14px]"
              aria-label={alt || "Media video"}
              muted
              autoPlay
              loop
              playsInline
              data-testid="media-tile-video"
            />
          ) : imageUrl ? (
            ImageLoader ? (
              <ImageLoader
                src={imageUrl}
                alt={alt || "Media"}
                className="w-full h-full object-cover rounded-[14px]"
              />
            ) : (
              <img
                src={imageUrl}
                alt={alt || "Media"}
                className="w-full h-full object-cover rounded-[14px]"
              />
            )
          ) : (
            caption && (
              <span
                className={cn(
                  mediaTileCaptionClass(),
                  mediaTileCaptionEditClass(),
                )}
                data-testid="media-tile-caption"
              >
                {caption}
              </span>
            )
          )}
          {overlayAction?.onClick && (
            <button
              type="button"
              className={overlayButtonClass()}
              onClick={overlayAction.onClick}
              data-testid="overlay-button"
            >
              {overlayAction.icon?.name && (
                <i
                  className={cn(
                    getIconClass(overlayAction.icon.name),
                    "w-[16px] h-[16px] text-white",
                  )}
                  style={
                    overlayAction.icon.color
                      ? { color: overlayAction.icon.color }
                      : undefined
                  }
                />
              )}
            </button>
          )}
        </>
      );
    }

    // Loaded state: shows video/image without overlay
    if (state === "loaded" && videoUrl) {
      return (
        <video
          src={videoUrl}
          className="w-full h-full object-cover rounded-[14px]"
          aria-label={alt || "Media video"}
          muted
          autoPlay
          loop
          playsInline
          data-testid="media-tile-video"
        />
      );
    }

    if (state === "loaded" && imageUrl) {
      const imgProps = {
        src: imageUrl,
        alt: alt || "Media",
        className: "w-full h-full object-cover rounded-[14px]",
      };

      if (ImageLoader) {
        return <ImageLoader {...imgProps} />;
      }
      return <img {...imgProps} />;
    }

    // Edit state: shows caption with optional overlay button (no media)
    if (state === "edit") {
      const overlayAction = tile.overlayAction;

      return (
        <>
          {caption && (
            <span
              className={cn(
                mediaTileCaptionClass(),
                mediaTileCaptionEditClass(),
              )}
              data-testid="media-tile-caption"
            >
              {caption}
            </span>
          )}
          {overlayAction?.onClick && (
            <button
              type="button"
              className={overlayButtonClass()}
              onClick={overlayAction.onClick}
              data-testid="overlay-button"
            >
              {overlayAction.icon?.name && (
                <i
                  className={cn(
                    getIconClass(overlayAction.icon.name),
                    "w-[16px] h-[16px] text-white",
                  )}
                  style={
                    overlayAction.icon.color
                      ? { color: overlayAction.icon.color }
                      : undefined
                  }
                />
              )}
            </button>
          )}
        </>
      );
    }

    const isLoading = state === "loading";
    const isLoaderIndicator = isLoading && loadingIndicator === "loader";
    const iconName =
      icon?.name ||
      (isLoading && loadingIndicator === "icon"
        ? LOADING_ICON_NAME
        : undefined);

    const tileContent = (
      <div className={mediaTileContentClass()}>
        {isLoaderIndicator ? (
          <span data-testid="media-tile-loader">
            <Loader size={loaderSize} color={loaderColor} />
          </span>
        ) : (
          iconName && (
            <i
              className={cn(
                getIconClass(iconName),
                mediaTileIconClass(),
                isLoading ? "animate-spin" : "",
              )}
              style={icon?.color ? { color: icon.color } : undefined}
              data-testid={
                isLoading ? "media-tile-loading-icon" : "media-tile-icon"
              }
            />
          )
        )}
        {caption && (
          <span
            className={cn(
              mediaTileCaptionClass(),
              mediaTileCaptionUploadClass(),
            )}
            data-testid="media-tile-caption"
          >
            {caption}
          </span>
        )}
      </div>
    );

    if (state === "upload" && onFileUpload) {
      return (
        <>
          <input
            type="file"
            accept={acceptedFileTypes}
            onChange={handleFileUpload}
            className="hidden"
            id="media-tile-upload"
            data-testid="media-tile-file-input"
          />
          <label
            htmlFor="media-tile-upload"
            className="cursor-pointer w-full h-full flex items-center justify-center"
          >
            {tileContent}
          </label>
        </>
      );
    }

    return tileContent;
  };

  return (
    <div
      className={cn(
        cardContainerClass({ interactive: Boolean(onClick) }),
        className,
      )}
      onClick={handleCardClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-testid={dataTestId}
    >
      <div className={contentSectionClass()} data-testid="content-section">
        <div className={textContainerClass()}>
          <div className={titleContainerClass()}>
            <h3
              className={titleClass()}
              style={title.color ? { color: title.color } : undefined}
              data-testid="card-title"
            >
              {title.text}
            </h3>
            {!isLoadingMediaTile && title.icon?.name && (
              <i
                className={cn(getIconClass(title.icon.name), titleIconClass())}
                style={
                  title.icon.color ? { color: title.icon.color } : undefined
                }
                data-testid="title-icon"
              />
            )}
          </div>

          <p
            className={descriptionClass()}
            style={{
              color: description.color,
              fontStyle: description.italics ? "italic" : "normal",
            }}
            data-testid="card-description"
          >
            {description.text}
          </p>
        </div>

        {linkButton && (
          <div className={linkButtonContainerClass()} data-testid="link-button">
            <LinkButton {...linkButton} />
          </div>
        )}
      </div>

      {mediaTile && (
        <div
          className={mediaTileClass({ state: mediaTile.state || "upload" })}
          data-testid="media-tile"
        >
          {renderMediaTile(mediaTile)}
        </div>
      )}
    </div>
  );
};

export default MediaContentCard;
