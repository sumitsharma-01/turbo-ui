import React from "react";
import {
  avatarImageClass,
  avatarImageWrapClass,
  avatarInitialClass,
  avatarRingClass,
  avatarWrapClass,
  containerClass,
  decorativeImageClass,
  decorativeImageWrapClass,
  nameClass,
  personalDetailsClass,
  profileContentClass,
  profileSectionClass,
  subtitleClass,
  thumbnailWrapClass,
} from "./styles";

export interface ProfileHeroSectionProps {
  name?: string;
  subtitle?: string;
  imageUrl?: string;
  decorativeImageUrl?: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const ProfileHeroSection: React.FC<ProfileHeroSectionProps> = ({
  name,
  subtitle,
  imageUrl,
  decorativeImageUrl,
  ImageLoader,
}) => {
  const Img = ImageLoader ?? "img";

  const initial = (() => {
    const trimmed = name?.trim();
    return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
  })();

  const avatarAlt = name?.trim() || "Profile avatar";

  return (
    <div className={containerClass()} data-testid="profile-hero-section">
      <div className={profileSectionClass()}>
        <div className={profileContentClass()}>
          {decorativeImageUrl ? (
            <div
              className={decorativeImageWrapClass()}
              data-testid="profile-hero-decorative"
            >
              <Img
                src={decorativeImageUrl}
                alt="hero_image"
                className={decorativeImageClass()}
              />
            </div>
          ) : null}

          <div className={avatarWrapClass()}>
            <div className={thumbnailWrapClass()}>
              <div className={avatarRingClass()}>
                {imageUrl ? (
                  <div className={avatarImageWrapClass()}>
                    <Img
                      src={imageUrl}
                      alt={avatarAlt}
                      className={avatarImageClass()}
                      data-testid="profile-hero-avatar-image"
                    />
                  </div>
                ) : (
                  <span
                    className={avatarInitialClass()}
                    data-testid="profile-hero-avatar-initial"
                  >
                    {initial}
                  </span>
                )}
              </div>
            </div>

            <div className={personalDetailsClass()}>
              {name ? (
                <p className={nameClass()} data-testid="profile-hero-name">
                  {name}
                </p>
              ) : null}
              {subtitle ? (
                <p
                  className={subtitleClass()}
                  data-testid="profile-hero-subtitle"
                >
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeroSection;
