import React from "react";
import type {
  AppRatingBannerProps,
  MediaImageConfig,
  RatingConfig,
} from "./types";
import {
  bannerContainerStyles,
  bannerHeroSectionStyles,
  bannerBottomStyles,
  bannerTextGroupStyles,
  bannerTitleStyles,
  bannerDescriptionStyles,
  bannerInfoRowStyles,
  bannerFooterTextStyles,
  bannerImageStyles,
  ratingWidgetStyles,
  ratingCardStyles,
  ratingScoreStyles,
  ratingStarsContainerStyles,
  ratingStarStyles,
  ratingTotalStyles,
} from "./styles";

const StarRating: React.FC<{ score: number; maxStars: number }> = ({
  score,
  maxStars,
}) => {
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    let starIcon: string;

    if (score >= i) {
      starIcon = "empty-full-rating text-amber-400";
    } else if (score >= i - 0.5) {
      starIcon = "haft-rating text-amber-400";
    } else {
      starIcon = "empty-full-rating text-slate-300";
    }

    stars.push(
      <i
        key={i}
        className={`${ratingStarStyles} ${starIcon}`}
        data-testid={`app-rating-banner-star-${i - 1}`}
        aria-hidden="true"
      />,
    );
  }

  return (
    <div
      data-testid="app-rating-banner-stars"
      className={ratingStarsContainerStyles}
    >
      {stars}
    </div>
  );
};

const RatingWidget: React.FC<{ rating: RatingConfig }> = ({ rating }) => {
  const maxStars = rating.maxStars ?? 5;

  return (
    <div data-testid="app-rating-banner-rating" className={ratingWidgetStyles}>
      <div
        data-testid="app-rating-banner-rating-card"
        className={ratingCardStyles}
      >
        <span
          data-testid="app-rating-banner-rating-score"
          className={ratingScoreStyles}
        >
          {rating.score}
        </span>
        <StarRating score={rating.score} maxStars={maxStars} />
      </div>
      <span
        data-testid="app-rating-banner-rating-total"
        className={ratingTotalStyles}
      >
        {rating.totalRatingsText}
      </span>
    </div>
  );
};

const MediaImage: React.FC<{
  media: MediaImageConfig;
  testId: string;
  ImageLoader?: AppRatingBannerProps["ImageLoader"];
}> = ({ media, testId, ImageLoader }) => {
  const imageProps = {
    src: media.imageUrl,
    alt: media.alt || "Media image",
  };

  const image = ImageLoader ? (
    <ImageLoader {...imageProps} width={24} height={24} />
  ) : (
    <img {...imageProps} />
  );

  return (
    <button
      type="button"
      data-testid={testId}
      onClick={media.onClick}
      className="cursor-pointer bg-transparent"
    >
      {image}
    </button>
  );
};

const AppRatingBanner: React.FC<AppRatingBannerProps> = ({
  heroBackgroundUrl,
  bannerImage,
  rating,
  title,
  description,
  footerText,
  mediaImages = [],
  ImageLoader,
}) => {
  const hasTextGroup = title || description;
  const hasMediaImages = mediaImages.length > 0;
  const hasInfoRow = footerText || hasMediaImages;
  const hasBottom = hasTextGroup || hasInfoRow;

  const heroStyle = heroBackgroundUrl
    ? { backgroundImage: `url(${heroBackgroundUrl})` }
    : undefined;

  const bannerImageProps = bannerImage
    ? {
        src: bannerImage.url,
        alt: bannerImage.alt || "App banner",
        className: bannerImageStyles,
      }
    : null;

  return (
    <div data-testid="app-rating-banner" className={bannerContainerStyles}>
      <div
        data-testid="app-rating-banner-hero"
        className={bannerHeroSectionStyles}
        style={heroStyle}
      >
        {bannerImageProps &&
          (ImageLoader ? (
            <ImageLoader {...bannerImageProps} />
          ) : (
            <img {...bannerImageProps} />
          ))}
        {rating && <RatingWidget rating={rating} />}
      </div>

      {hasBottom && (
        <div
          data-testid="app-rating-banner-bottom"
          className={bannerBottomStyles}
        >
          {hasTextGroup && (
            <div className={bannerTextGroupStyles}>
              {title && (
                <span
                  data-testid="app-rating-banner-title"
                  className={bannerTitleStyles}
                >
                  {title}
                </span>
              )}
              {description && (
                <p
                  data-testid="app-rating-banner-description"
                  className={bannerDescriptionStyles}
                >
                  {description}
                </p>
              )}
            </div>
          )}

          {hasInfoRow && (
            <div
              data-testid="app-rating-banner-info-row"
              className={bannerInfoRowStyles}
            >
              {footerText && (
                <p
                  data-testid="app-rating-banner-footer-text"
                  className={bannerFooterTextStyles}
                >
                  {footerText}
                </p>
              )}

              {hasMediaImages && (
                <>
                  {mediaImages.map((media, index) => (
                    <MediaImage
                      key={index}
                      media={media}
                      testId={`app-rating-banner-media-image-${index}`}
                      ImageLoader={ImageLoader}
                    />
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AppRatingBanner;

export type {
  AppRatingBannerProps,
  MediaImageConfig,
  BannerImageConfig,
  RatingConfig,
} from "./types";
