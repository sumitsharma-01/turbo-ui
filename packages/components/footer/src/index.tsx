import React from "react";
import type {
  FooterProps,
  FooterLink,
  FooterGridItem,
  FooterSubSection,
} from "./types";
import {
  footerVariants,
  footerContainerVariants,
  heroSectionVariants,
  heroContentVariants,
  heroTitleVariants,
  heroSubtitleVariants,
  linksContainerVariants,
  linkSectionVariants,
  sectionTitleVariants,
  dividerVariants,
  textVariants,
} from "./styles";
import LinkButton from "@cspl/link-button";
import { Actions } from "@/utils/action";

// Hero section with logo branding - supports both image and fallback text
const HeroSection: React.FC<{
  title?: string;
  subtitle?: string;
  logoUrl?: string;
  logoAlt?: string;
  theme?: "light" | "dark";
}> = ({ title, subtitle, logoUrl, logoAlt, theme }) => (
  <div className={heroSectionVariants({ theme })}>
    <div className={heroContentVariants}>
      {logoUrl && <img src={logoUrl} alt={logoAlt} className="h-240 w-auto" />}
      {title && (
        <div className="space-y-2">
          <h3 className={heroTitleVariants({ theme })}>{title}</h3>
        </div>
      )}
      <p className={heroSubtitleVariants({ theme })}>
        {subtitle || "Made with ❤️ in Gurugram"}
      </p>
    </div>
  </div>
);

// Simple Footer Section Component for menu sections
interface MenuSectionProps {
  section: FooterSubSection;
  theme: "light" | "dark";
}

const MenuSection: React.FC<MenuSectionProps> = ({ section, theme }) => (
  <div className={linkSectionVariants}>
    <h3 className={sectionTitleVariants({ theme })}>{section.title}</h3>
    <div className="flex flex-col gap-120">
      {(section.sectionData as FooterLink[]).map((link, index) => (
        <LinkButton
          key={index}
          size="sm"
          tone={theme === "light" ? "neutral" : "inverse"}
          widgetHeader={{
            cta: {
              text: link.name,
              redirection: {
                action: Actions.DEEP_LINK,
                data: {
                  url: link.relativeUrl,
                  target: link.ctaType === "REDIRECT" ? "_blank" : "_self",
                },
              },
            },
          }}
        />
      ))}
    </div>
  </div>
);

// Social Section Component
interface SocialSectionProps {
  section: FooterSubSection;
  theme: "light" | "dark";
}

const SocialSection: React.FC<SocialSectionProps> = ({ section, theme }) => (
  <div className={linkSectionVariants}>
    <h3 className={sectionTitleVariants({ theme })}>{section.title}</h3>
    <div className="flex flex-wrap items-center gap-4">
      {(section.sectionData as FooterGridItem[]).map((item, index) => (
        <a
          key={index}
          href={item.primaryCtaUrl}
          className="w-400 h-400 rounded-full flex items-center justify-center hover:opacity-80"
          target={item.primaryCtaType === "REDIRECT" ? "_blank" : "_self"}
          rel={
            item.primaryCtaType === "REDIRECT"
              ? "noopener noreferrer"
              : undefined
          }
          aria-label={item.title}
        >
          {item.image && (
            <img
              src={item.image.url}
              alt={item.image.alternativeText || item.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          )}
        </a>
      ))}
    </div>
  </div>
);

// Global Section Component
interface GlobalSectionProps {
  section: FooterSubSection;
  theme: "light" | "dark";
}

const GlobalSection: React.FC<GlobalSectionProps> = ({ section, theme }) => (
  <div>
    <h3 className={sectionTitleVariants({ theme })}>{section.title}</h3>
    <div className="flex items-center gap-6">
      {(section.sectionData as FooterGridItem[]).map((item, index) => (
        <a
          key={index}
          href={item.primaryCtaUrl}
          className="flex items-center gap-2"
          target={item.primaryCtaType === "REDIRECT" ? "_blank" : "_self"}
          rel={
            item.primaryCtaType === "REDIRECT"
              ? "noopener noreferrer"
              : undefined
          }
        >
          {item.image && (
            <img
              src={item.image.url}
              alt={item.image.alternativeText}
              loading="lazy"
              className="w-240 h-240"
            />
          )}
          <span className={textVariants({ theme })}>{item.title}</span>
        </a>
      ))}
    </div>
  </div>
);

// Main Footer Component
const Footer: React.FC<FooterProps> = ({ pageSections, theme = "light" }) => {
  if (pageSections?.length === 0) {
    return null;
  }

  const mainSection = pageSections[0]?.pageSection;
  if (!mainSection) return null;

  // Define menu section types that should be handled together
  const menuSectionTypes = [
    "COMPANY_FOOTER_MENU",
    "DISCOVER_FOOTER_MENU",
    "HELP_FOOTER_MENU",
  ];

  // Get sections in their original order and categorize them
  const menuSections = mainSection?.subSections?.filter(
    (s) => menuSectionTypes.includes(s.name) && s.sectionData,
  );

  const socialSection = mainSection?.subSections?.find(
    (s) => s.name === "SOCIAL_LINK_FOOTER_MENU",
  );
  const globalSection = mainSection?.subSections?.find(
    (s) => s.name === "WE_ARE_GLOBAL_FOOTER_MENU",
  );
  const appSection = mainSection?.subSections?.find(
    (s) => s.name === "APP_LINK_FOOTER_MENU",
  );

  return (
    <div className={footerVariants({ theme })}>
      {/* Hero Section */}
      <HeroSection
        title={mainSection.title}
        subtitle={mainSection.subtitle}
        logoUrl={mainSection.image?.url}
        logoAlt={mainSection.image?.alternativeText}
        theme={theme}
      />

      {/* Footer Content */}
      <footer className={footerContainerVariants}>
        {/* Main Links Grid - Dynamic based on section order */}
        <div className={linksContainerVariants}>
          {menuSections?.map((section) => (
            <MenuSection key={section.name} section={section} theme={theme} />
          ))}
        </div>

        {/* Social Media Section */}
        {socialSection && socialSection.sectionData && (
          <SocialSection section={socialSection} theme={theme} />
        )}

        {/* App Download Section */}
        {appSection && appSection.sectionData && (
          <div className="flex items-center gap-4">
            {(appSection.sectionData as FooterGridItem[]).map((item, index) => (
              <a
                key={index}
                href={item.primaryCtaUrl}
                className="hover:opacity-80"
                target={item.primaryCtaType === "REDIRECT" ? "_blank" : "_self"}
                rel={
                  item.primaryCtaType === "REDIRECT"
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={`Download ${item.title}`}
              >
                {item.image && (
                  <img
                    src={item.image.url}
                    alt={item.image.alternativeText}
                    loading="lazy"
                    className="h-400 w-auto"
                  />
                )}
              </a>
            ))}
          </div>
        )}

        {/* Global Section with Divider */}
        <div className="w-full flex flex-col gap-6">
          <div className={dividerVariants({ theme })} />
          {globalSection && globalSection.sectionData && (
            <GlobalSection section={globalSection} theme={theme} />
          )}
          {mainSection.description && (
            <p
              className={textVariants({
                theme,
                variant: "caption",
              })}
            >
              {mainSection.description}
            </p>
          )}
        </div>
      </footer>
    </div>
  );
};

export default Footer;
export { Footer, type FooterProps };
