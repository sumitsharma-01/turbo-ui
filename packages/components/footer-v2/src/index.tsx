import React from "react";
import type {
  FooterV2Props,
  FooterV2Data,
  FooterV2MenuItem,
  FooterV2MenuLink,
  FooterV2SocialLink,
  FooterV2DownloadLink,
  FooterV2GeoItem,
  FooterV2Certification,
  FooterV2Media,
  FooterV2Logo,
  FooterV2Address,
} from "./types";
import {
  footerWrapperVariants,
  footerVariants,
  footerContainerVariants,
  socialAppVariants,
  globalSectionVariants,
  heroSectionVariants,
  heroContentVariants,
  heroTitleVariants,
  linkSectionVariants,
  sectionTitleVariants,
  dividerVariants,
  textVariants,
  globalLinkVariants,
  globalTitleVariants,
  leftColumnVariants,
  heroDescriptionVariants,
} from "./styles";
import LinkButton from "@cspl/link-button";
import { Actions } from "@/utils/action";
import { Modes, type Mode } from "@/utils/mode";

// Hero section with logo branding
const HeroSection: React.FC<{
  title?: string;
  subTitle?: string;
  description?: string;
  textColor?: string;
  logoMedia?: FooterV2Media;
  logo?: FooterV2Logo;
  theme?: Mode;
  onLogoClick?: (logo: FooterV2Logo) => void;
  typography?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}> = ({
  title,
  subTitle,
  description,
  textColor,
  logoMedia,
  logo,
  theme,
  onLogoClick,
  typography,
  ImageLoader,
}) => {
  const TitleTag = (typography || "p") as keyof JSX.IntrinsicElements;
  const handleLogoClick = (e: React.MouseEvent) => {
    if (onLogoClick && logo) {
      e.preventDefault();
      onLogoClick(logo);
    }
  };

  return (
    <div className={heroSectionVariants({ theme })}>
      <div
        className={`${heroContentVariants} ${onLogoClick ? "cursor-pointer" : ""}`}
        onClick={onLogoClick ? handleLogoClick : undefined}
        role={onLogoClick ? "button" : undefined}
        tabIndex={onLogoClick ? 0 : undefined}
      >
        {logoMedia?.url &&
          (ImageLoader ? (
            <ImageLoader
              src={logoMedia.url}
              alt={logoMedia.alt || "Logo"}
              fill={false}
              width={240}
              height={60}
              className="h-240 w-auto"
            />
          ) : (
            <img
              src={logoMedia.url}
              alt={logoMedia.alt || "Logo"}
              className="h-240 w-auto"
            />
          ))}
        <div>
          {title && (
            <TitleTag
              className={heroTitleVariants({ theme })}
              style={textColor ? { color: textColor } : undefined}
            >
              {title}
            </TitleTag>
          )}
          {subTitle && (
            <h3
              className={heroTitleVariants({ theme })}
              style={textColor ? { color: textColor } : undefined}
            >
              {subTitle}
            </h3>
          )}
          {description && (
            <p className={heroDescriptionVariants({ theme })}>{description}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Address Section Component
const AddressSection: React.FC<{
  title?: string;
  text?: string;
  theme: "light" | "dark";
  address?: FooterV2Address;
  onAddressClick?: (address: FooterV2Address) => void;
}> = ({ title, text, theme, address, onAddressClick }) => {
  const handleClick = () => {
    if (onAddressClick && address) {
      onAddressClick(address);
    }
  };

  return (
    <div
      className={`${linkSectionVariants} px-3 ${onAddressClick ? "cursor-pointer" : ""}`}
      onClick={onAddressClick ? handleClick : undefined}
      role={onAddressClick ? "button" : undefined}
      tabIndex={onAddressClick ? 0 : undefined}
    >
      {title && <h3 className={sectionTitleVariants({ theme })}>{title}</h3>}
      {text && (
        <p
          className={`text-sm ${theme === "light" ? "text-slate-900" : "text-white-500"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
};

// Menu Section Component for link groups
const MenuSection: React.FC<{
  section: FooterV2MenuItem;
  theme: "light" | "dark";
  textWrapAllowed?: boolean;
  className?: string;
  onMenuLinkClick?: (link: FooterV2MenuLink, section: FooterV2MenuItem) => void;
}> = ({
  section,
  theme,
  textWrapAllowed = false,
  className,
  onMenuLinkClick,
}) => (
  <div className={`${linkSectionVariants} ${className || ""}`}>
    {section.title && (
      <h3 className={sectionTitleVariants({ theme })}>{section.title}</h3>
    )}
    <div className="space-y-2">
      {section.links?.map((link, index) => (
        <div
          key={link.id || `${section.title}-${index}`}
          className="block w-full"
          onClick={() => onMenuLinkClick?.(link, section)}
        >
          <LinkButton
            textWrapAllowed={textWrapAllowed}
            size="xs"
            tone={
              theme === Modes.Light
                ? link.isHighlighted
                  ? "brand"
                  : "neutral"
                : "inverse"
            } // note : we dont have any color for highlight in dark theme as of now.
            widgetHeader={{
              cta: {
                text: link.label,
                redirection: {
                  action: link.redirection?.action || Actions.DEEP_LINK,
                  data: {
                    url: link.redirection?.data?.url || "",
                    target: link.redirection?.data?.target || "_self",
                  },
                },
              },
            }}
          />
        </div>
      ))}
    </div>
  </div>
);

// Social Section Component
const SocialSection: React.FC<{
  socialLinks?: FooterV2SocialLink[];
  onSocialLinkClick?: (link: FooterV2SocialLink, index: number) => void;
}> = ({ socialLinks, onSocialLinkClick }) => (
  <div className={linkSectionVariants} aria-label="Social Links">
    <div className="flex flex-wrap items-center gap-3">
      {socialLinks?.map((item, index) => (
        <a
          key={index}
          href={(item.redirection?.data?.url as string) || "#"}
          className="w-400 h-400 bg-slate-900 rounded-full flex items-center justify-center hover:opacity-80"
          target={item.redirection?.data?.target || "_self"}
          rel={
            item.redirection?.data?.target === "_blank"
              ? "noopener noreferrer"
              : undefined
          }
          aria-label={item.key || `Social link ${index + 1}`}
          onClick={() => onSocialLinkClick?.(item, index)}
        >
          {item.icon && (
            <i
              className={`${item.icon} icon-2xl md:icon-3xl text-white`}
              aria-hidden="true"
            />
          )}
        </a>
      ))}
    </div>
  </div>
);

// Global Section Component (We are global)
const GlobalSection: React.FC<{
  label?: string;
  items?: FooterV2GeoItem[];
  theme: "light" | "dark";
  onGeoItemClick?: (item: FooterV2GeoItem, index: number) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}> = ({ label, items, theme, onGeoItemClick, ImageLoader }) => (
  <div className="flex gap-3 items-center">
    {label && <h3 className={globalTitleVariants({ theme })}>{label}</h3>}
    <div className="flex gap-3 items-center">
      {items?.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <span className="w-1 h-1 rounded-full aspect-square bg-slate-400" />
          )}
          <a
            href={(item.redirection?.data?.url as string) || "#"}
            className={globalLinkVariants({ theme })}
            target={item.redirection?.data?.target || "_self"}
            rel={
              item.redirection?.data?.target === "_blank"
                ? "noopener noreferrer"
                : undefined
            }
            aria-label={item.label || `Geo link ${index + 1}`}
            onClick={() => onGeoItemClick?.(item, index)}
          >
            {item.media?.url &&
              (ImageLoader ? (
                <ImageLoader
                  src={item.media.url}
                  alt={item.media.alt || item.label || "Country"}
                  fill={false}
                  width={20}
                  height={20}
                  loading="lazy"
                  className="w-5 h-5 rounded-20 overflow-hidden object-cover"
                />
              ) : (
                <img
                  src={item.media.url}
                  alt={item.media.alt || item.label || "Country"}
                  loading="lazy"
                  className="w-5 h-5 rounded-20 overflow-hidden object-cover"
                />
              ))}
            <span className={globalLinkVariants({ theme })}>{item.label}</span>
          </a>
        </React.Fragment>
      ))}
    </div>
  </div>
);

// Certification Section Component
const CertificationSection: React.FC<{
  certification?: FooterV2Certification;
  theme: "light" | "dark";
  className?: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}> = ({ certification, theme, className = "", ImageLoader }) => {
  if (!certification) return null;

  return (
    <div className={`flex flex-col mt-4 md:mt-0 ${className}`}>
      <div className="flex items-center gap-2">
        {certification.image &&
          (ImageLoader ? (
            <ImageLoader
              src={certification.image.url}
              alt={
                certification.image.alternativeText ||
                certification.title ||
                "Certification"
              }
              fill={false}
              width={96}
              height={24}
              loading="lazy"
              className="h-6 w-auto"
            />
          ) : (
            <img
              src={certification.image.url}
              alt={
                certification.image.alternativeText ||
                certification.title ||
                "Certification"
              }
              loading="lazy"
              className="h-6 w-auto"
            />
          ))}
        {certification.title && (
          <span
            className={`text-xs md:text-sm font-medium ${
              theme === "light" ? "text-slate-700" : "text-white-500"
            }`}
          >
            {certification.title}
          </span>
        )}
      </div>
    </div>
  );
};

// App Download Section Component
const AppDownloadSection: React.FC<{
  downloadLinks?: FooterV2DownloadLink[];
  onDownloadLinkClick?: (link: FooterV2DownloadLink, index: number) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}> = ({ downloadLinks, onDownloadLinkClick, ImageLoader }) => (
  <div className="flex items-center gap-4">
    {downloadLinks?.map((item, index) => (
      <a
        key={index}
        href={item.redirection?.data?.url || "#"}
        className="hover:opacity-80"
        target={item.redirection?.data?.target || "_self"}
        rel={
          item.redirection?.data?.target === "_blank"
            ? "noopener noreferrer"
            : undefined
        }
        aria-label={
          item.media?.alt
            ? `Download from ${item.media.alt}`
            : `Download link ${index + 1}`
        }
        onClick={() => onDownloadLinkClick?.(item, index)}
      >
        {item.media?.url &&
          (ImageLoader ? (
            <ImageLoader
              src={item.media.url}
              alt={item.media.alt || "App store"}
              fill={false}
              width={120}
              height={40}
              loading="lazy"
              className="h-400 w-auto"
            />
          ) : (
            <img
              src={item.media.url}
              alt={item.media.alt || "App store"}
              loading="lazy"
              className="h-400 w-auto"
            />
          ))}
      </a>
    ))}
  </div>
);

// Combined Social & App Section Component
const SocialAppSection: React.FC<{
  socialLinks?: FooterV2SocialLink[];
  downloadLinks?: FooterV2DownloadLink[];
  theme: "light" | "dark";
  className?: string;
  onSocialLinkClick?: (link: FooterV2SocialLink, index: number) => void;
  onDownloadLinkClick?: (link: FooterV2DownloadLink, index: number) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}> = ({
  socialLinks,
  downloadLinks,
  className = "",
  onSocialLinkClick,
  onDownloadLinkClick,
  ImageLoader,
}) => (
  <div className={`${socialAppVariants} ${className}`}>
    {socialLinks && socialLinks.length > 0 && (
      <SocialSection
        socialLinks={socialLinks}
        onSocialLinkClick={onSocialLinkClick}
      />
    )}
    {downloadLinks && downloadLinks.length > 0 && (
      <AppDownloadSection
        downloadLinks={downloadLinks}
        onDownloadLinkClick={onDownloadLinkClick}
        ImageLoader={ImageLoader}
      />
    )}
  </div>
);

// Main FooterV2 Component
const FooterV2: React.FC<FooterV2Props> = ({
  data,
  onMenuLinkClick,
  onSocialLinkClick,
  onDownloadLinkClick,
  onGeoItemClick,
  onLogoClick,
  onAddressClick,
  ImageLoader,
}) => {
  if (!data) {
    return null;
  }

  const { header, geo, footerData, configuration } = data;

  const theme = configuration?.theme ?? "light";
  const menuItems = footerData?.items;

  return (
    <div className={footerWrapperVariants({ theme })}>
      <div className={footerVariants({ theme })}>
        {/* Left Column - Hero + Address + Certification + Social */}
        <div className={leftColumnVariants({ theme })}>
          {/* Hero Section */}
          <HeroSection
            title={header?.logo?.title}
            subTitle={header?.logo?.subTitle}
            description={header?.logo?.description}
            textColor={header?.logo?.textColor}
            logoMedia={header?.logo?.media}
            logo={header?.logo}
            theme={theme}
            onLogoClick={onLogoClick}
            ImageLoader={ImageLoader}
          />

          {/* Address Section */}
          {header?.address && (
            <AddressSection
              title={header.address.title}
              text={header.address.text}
              theme={theme}
              address={header.address}
              onAddressClick={onAddressClick}
            />
          )}

          {/* Certification Section */}
          {header?.certification && (
            <CertificationSection
              certification={header.certification}
              theme={theme}
              className="px-3"
              ImageLoader={ImageLoader}
            />
          )}

          {/* Social & App Section - Desktop only in left column */}
          <SocialAppSection
            socialLinks={header?.socialLinks}
            downloadLinks={header?.downloadLinks}
            theme={theme}
            className="hidden md:flex"
            onSocialLinkClick={onSocialLinkClick}
            onDownloadLinkClick={onDownloadLinkClick}
            ImageLoader={ImageLoader}
          />
        </div>

        {/* FooterV2 Links Content - 2D array of menu sections */}
        <footer className={footerContainerVariants}>
          {menuItems?.map((column, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-8">
              {column.map((section, sectionIndex) => (
                <MenuSection
                  key={section.id || `${colIndex}-${sectionIndex}`}
                  section={section}
                  theme={theme}
                  onMenuLinkClick={onMenuLinkClick}
                />
              ))}
            </div>
          ))}
        </footer>

        {/* Social & App Section - Mobile only */}
        <SocialAppSection
          socialLinks={header?.socialLinks}
          downloadLinks={header?.downloadLinks}
          theme={theme}
          className="md:hidden"
          onSocialLinkClick={onSocialLinkClick}
          onDownloadLinkClick={onDownloadLinkClick}
          ImageLoader={ImageLoader}
        />

        {/* Global Section with Divider */}
        <div className={globalSectionVariants}>
          <div className={dividerVariants({ theme })} />
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between md:items-center md:gap-0">
            {geo?.copyrightNotice && (
              <p
                className={`${textVariants({
                  theme,
                  variant: "caption",
                })} text-center md:text-left`}
              >
                {geo.copyrightNotice}
              </p>
            )}

            {geo?.items && geo.items.length > 0 && (
              <GlobalSection
                label={geo.label}
                items={geo.items}
                theme={theme}
                onGeoItemClick={onGeoItemClick}
                ImageLoader={ImageLoader}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterV2;
export {
  FooterV2,
  type FooterV2Props,
  type FooterV2Data,
  // Exported for targeted unit coverage
  SocialAppSection,
  CertificationSection,
  AddressSection,
};

// Re-export types for click handlers
export type {
  FooterV2ClickHandlers,
  FooterV2MenuLink,
  FooterV2MenuItem,
  FooterV2SocialLink,
  FooterV2DownloadLink,
  FooterV2GeoItem,
  FooterV2Logo,
  FooterV2Certification,
  FooterV2Address,
} from "./types";
