import React from "react";
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
import { buttonWrapperClass } from "@/utils/widget-common-styles";
import Tag from "@cspl/tag";
import LinkButton from "@cspl/link-button";
import Button, { type ButtonCTA } from "@cspl/button";
import {
  bannerWidgetContainerStyles,
  bannerWidgetContentStyles,
  headerTitleStyles,
  headerSubTitleStyles,
  headerDescriptionStyles,
} from "./styles";

export interface BannerWidgetProps {
  children: React.ReactNode;
  theme?: Mode;
  showHeader?: boolean;
  showCta?: boolean;
  widgetHeader?: WidgetHeader;
  cta?: ButtonCTA;
  onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onHeaderCtaClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    widgetHeader?: WidgetHeader,
  ) => void;
  className?: string;
}

const BannerWidget: React.FC<BannerWidgetProps> = ({
  children,
  theme = Modes.Light,
  showHeader = true,
  showCta = true,
  widgetHeader,
  cta,
  onCtaClick,
  onHeaderCtaClick,
  className,
}) => {
  const mode = theme === Modes.Dark ? Modes.Dark : Modes.Light;

  const hasWidgetHeader = Boolean(
    showHeader &&
      widgetHeader &&
      Object.keys(widgetHeader).length &&
      (widgetHeader.title ||
        widgetHeader.subTitle ||
        widgetHeader.description ||
        widgetHeader.cta?.text),
  );

  const handleLinkClick = React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      onHeaderCtaClick?.(e, widgetHeader);
    },
    [onHeaderCtaClick, widgetHeader],
  );

  return (
    <section
      className={cn(bannerWidgetContainerStyles({ theme: mode }), className)}
      data-testid="banner-widget"
    >
      <div className={bannerWidgetContentStyles({ theme: mode })}>
        {hasWidgetHeader && (
          <div
            className="flex w-full items-center gap-120"
            data-testid="banner-widget-header"
          >
            <div className="flex flex-1 min-w-0 flex-col">
              <div className="flex items-center gap-80">
                {widgetHeader?.title && (
                  <p
                    className={cn(
                      headerTitleStyles({ theme: mode }),
                      "shrink-0 whitespace-nowrap",
                    )}
                    data-testid="banner-widget-title"
                  >
                    {widgetHeader.title}
                  </p>
                )}
                {widgetHeader?.tag && (
                  <Tag size="large" type="character" mode={mode}>
                    {widgetHeader.tag}
                  </Tag>
                )}
              </div>

              {widgetHeader?.subTitle && (
                <div className="flex items-center gap-80">
                  <p
                    className={headerSubTitleStyles({ theme: mode })}
                    data-testid="banner-widget-subtitle"
                  >
                    {widgetHeader.subTitle}
                  </p>
                </div>
              )}

              {widgetHeader?.description && (
                <p
                  className={headerDescriptionStyles({ theme: mode })}
                  data-testid="banner-widget-description"
                >
                  {widgetHeader.description}
                </p>
              )}
            </div>

            {widgetHeader?.cta && widgetHeader.cta.text && (
              <LinkButton
                widgetHeader={widgetHeader}
                tone={mode === Modes.Light ? "brand" : "inverse"}
                size="md"
                onLinkClick={handleLinkClick}
              />
            )}
          </div>
        )}

        <div className="w-full" data-testid="banner-widget-content">
          {children}
        </div>

        {showCta && cta && (
          <div
            className={buttonWrapperClass({
              spacing: "none",
              fullWidth: true,
              withPadding: false,
            })}
            data-testid="banner-widget-cta"
          >
            <Button cta={cta} onClick={onCtaClick} />
          </div>
        )}
      </div>
    </section>
  );
};

export default BannerWidget;
