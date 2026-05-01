/* istanbul ignore file */
import React, { useMemo } from "react";
import IconButton from "@cspl/icon-button";
import AppBar from "@cspl/app-bar";
import LinkButton from "@cspl/link-button";
import { Actions } from "@/utils/action";
import { Modes } from "@/utils/mode";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
import type { TitleHeaderProps } from "./types";

const containerVariants = cva("w-full sticky top-0 z-10", {
  variants: {
    showShadow: {
      true: "shadow-header",
      false: "",
    },
    variant: {
      header: "",
      rooftop: "border-b border-lego-color-border-tertiary-rest",
    },
    theme: {
      light: "",
      dark: "shadow-none border-0",
    },
  },
  defaultVariants: {
    showShadow: true,
    variant: "header",
    theme: "light",
  },
});

const titleTextVariants = cva("text-fs-150 font-semibold", {
  variants: {
    theme: {
      [Modes.Light]: "text-lego-color-text-primary-rest",
      [Modes.Dark]: "text-white-500",
    },
  },
  defaultVariants: {
    theme: Modes.Light,
  },
});

const subtitleTextVariants = cva("text-fs-110", {
  variants: {
    theme: {
      [Modes.Light]: "text-lego-color-text-secondary-rest",
      [Modes.Dark]: "text-white-alpha-60",
    },
  },
  defaultVariants: {
    theme: Modes.Light,
  },
});

const titleIconVariants = cva("text-fs-150", {
  variants: {
    theme: {
      [Modes.Light]: "text-lego-color-text-primary-rest",
      [Modes.Dark]: "text-white-500",
    },
    isClickable: {
      true: "cursor-pointer",
      false: "",
    },
  },
  defaultVariants: {
    theme: Modes.Light,
    isClickable: false,
  },
});

const TitleHeader: React.FC<TitleHeaderProps> = ({
  title,
  titleIcon,
  titleIconClick,
  subTitle,
  media,
  showHeaderShadow = true,
  showImageBorder = true,
  rightIcons,
  cta,
  tabs = [],
  activeTabIndex = 0,
  disableAnimation,
  leftIcon = "arrow-left-filled",
  leftIconClick,
  onTabClick,
  ImageLoader,
  alignment = "left",
  variant = "header",
  bgColor = "#ffffff",
  tabsVariant = "small",
  theme = Modes.Light,
}) => {
  const isDark = theme === "dark";

  const imageElement = useMemo(() => {
    if (!media) return null;

    const commonProps = {
      src: media.url,
      alt: media.alt,
      className: "w-full h-full object-cover",
      loading: (media.lazy !== false ? "lazy" : "eager") as "lazy" | "eager",
      "data-testid": "title-header-media",
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, media]);

  return (
    <div
      className={cn(
        containerVariants({
          variant,
          theme,
          showShadow: showHeaderShadow && tabs.length === 0,
        }),
      )}
      style={{ backgroundColor: bgColor }}
      data-testid="title-header-container"
    >
      {/* Header Section with Back Button, Title, and Media */}
      <div className="flex items-center justify-between px-120 py-100">
        <div
          className={cn(
            "flex items-center gap-40",
            alignment === "center" ? "w-full" : "",
          )}
        >
          {leftIcon && (
            <IconButton
              icon={`${leftIcon}`}
              iconSize="xl"
              onClick={leftIconClick}
              ariaLabel="Left action"
              showBorder={false}
              theme={theme}
            />
          )}

          <div
            className={cn(
              "flex flex-col",
              alignment === "center" ? "mx-auto" : "",
            )}
          >
            {title && (
              <div className="flex items-center gap-1">
                <h2
                  className={titleTextVariants({ theme })}
                  data-testid="title-header-title"
                >
                  {title}
                </h2>
                {titleIcon && (
                  <span
                    className={cn(
                      titleIcon,
                      titleIconVariants({
                        theme,
                        isClickable: !!titleIconClick,
                      }),
                    )}
                    data-testid="title-header-title-icon"
                    onClick={titleIconClick}
                    role={titleIconClick ? "button" : undefined}
                    tabIndex={titleIconClick ? 0 : undefined}
                    onKeyDown={
                      titleIconClick
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              titleIconClick();
                            }
                          }
                        : undefined
                    }
                  />
                )}
              </div>
            )}
            {subTitle && (
              <p
                className={subtitleTextVariants({ theme })}
                data-testid="title-header-subtitle"
              >
                {subTitle}
              </p>
            )}
          </div>
        </div>

        {/* Right side: Media or Right Icons */}
        <div className="flex items-center gap-60">
          {media && (
            <div
              className={cn(
                "shrink-0 w-14 h-8 relative rounded-lg overflow-hidden",
                showImageBorder &&
                  (isDark
                    ? "border border-white/20"
                    : "border border-lego-color-border-tertiary-rest"),
              )}
            >
              {imageElement}
            </div>
          )}

          {rightIcons && rightIcons.length > 0 && (
            <div className="flex items-center gap-60">
              {rightIcons.map((iconConfig, index) => (
                <IconButton
                  key={iconConfig.id || index}
                  icon={iconConfig.icon}
                  iconSize={iconConfig.iconSize || "xl"}
                  onClick={iconConfig.onClick}
                  ariaLabel={iconConfig.ariaLabel}
                  showBorder={iconConfig.showBorder}
                  theme={iconConfig.theme || (isDark ? "gray" : "light")}
                >
                  {iconConfig.children}
                </IconButton>
              ))}
            </div>
          )}
          {cta && Object.keys(cta).length > 0 && (
            <LinkButton
              size={cta.size}
              tone={isDark ? "inverse" : cta.tone}
              type={cta.type}
              disabled={cta.disabled}
              underline={cta.underline}
              onLinkClick={cta.onClick}
              widgetHeader={{
                cta: {
                  text: cta.text,
                  leadingIcon: cta.leadingIcon,
                  trailingIcon: cta.trailingIcon,
                  redirection: cta.url
                    ? {
                        action: Actions.DEEP_LINK,
                        data: { url: cta.url, target: cta.target },
                      }
                    : undefined,
                },
              }}
            />
          )}
        </div>
      </div>

      {/* Tab Navigation using AppBar */}
      {tabs.length > 0 && (
        <AppBar
          tabs={tabs}
          activeTab={activeTabIndex}
          onTabChange={(e, tab, index) => {
            onTabClick?.(e, tab, index);
          }}
          theme={theme}
          config={{
            disableAnimation,
            variant,
            tabsVariant,
          }}
        />
      )}
    </div>
  );
};

export default TitleHeader;
