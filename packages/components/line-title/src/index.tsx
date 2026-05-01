import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import LinkButton from "@cspl/link-button";
import Tag from "@cspl/tag";
import React from "react";
import {
  headerDescriptionClass,
  headerSubTitleClass,
  headerTitleClass,
  iconClass,
} from "./styles";
import type { LineTitleProps } from "./types";

const DividerLine: React.FC<{
  gradientId: string;
  direction: "left" | "right";
  mode: string;
}> = ({ gradientId, direction, mode }) => {
  const strokeColor = mode === Modes.Dark ? "#ffffff" : "#94a3b8";
  return (
    <svg
      className="flex-1 h-[2px]"
      preserveAspectRatio="none"
      viewBox="0 0 200 2"
      fill="none"
      aria-hidden="true"
      data-testid={`line-title-divider-${direction}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop
            offset="0%"
            stopColor={strokeColor}
            stopOpacity={direction === "left" ? "0" : "0.4"}
          />
          <stop
            offset="100%"
            stopColor={strokeColor}
            stopOpacity={direction === "left" ? "0.4" : "0"}
          />
        </linearGradient>
      </defs>
      <rect width="200" height="2" rx="1" fill={`url(#${gradientId})`} />
    </svg>
  );
};

const LineTitle: React.FC<LineTitleProps> = ({
  widgetHeader,
  mode = Modes.Light,
}) => {
  const gradientId = React.useId();

  if (!(widgetHeader && Object.keys(widgetHeader)?.length)) {
    return null;
  }
  const TitleTag = (
    widgetHeader?.typography ? widgetHeader?.typography : "p"
  ) as keyof JSX.IntrinsicElements;

  const isCenterDivider =
    widgetHeader?.titleAlignment === "center" && widgetHeader?.showDivider;

  if (isCenterDivider) {
    return (
      <div className={cn("w-full", mode)}>
        <div className="flex items-center gap-3 md:gap-5">
          <DividerLine
            gradientId={`${gradientId}-left`}
            direction="left"
            mode={mode}
          />
          {widgetHeader?.title && (
            <TitleTag
              className={cn(
                headerTitleClass({
                  mode,
                  variant: widgetHeader.variant || "large",
                }),
                "whitespace-nowrap",
              )}
              style={
                widgetHeader.titleColor
                  ? { color: widgetHeader.titleColor }
                  : undefined
              }
              data-testid="line-title-title"
            >
              {widgetHeader.title}
            </TitleTag>
          )}
          <DividerLine
            gradientId={`${gradientId}-right`}
            direction="right"
            mode={mode}
          />
        </div>

        {(widgetHeader?.subTitle || widgetHeader?.description) && (
          <div className="text-center mt-1">
            {widgetHeader?.subTitle && (
              <p
                className={headerSubTitleClass({
                  mode,
                  variant: widgetHeader.variant || "large",
                })}
              >
                {widgetHeader.subTitle}
              </p>
            )}
            {widgetHeader?.description && (
              <p
                className={headerDescriptionClass({
                  mode,
                  variant: widgetHeader.variant || "large",
                })}
                style={
                  widgetHeader.subTitleColor
                    ? { color: widgetHeader.subTitleColor }
                    : undefined
                }
              >
                {widgetHeader.description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("w-full", mode)}>
      <div className="flex items-center gap-120">
        <div className="flex-1 min-w-0">
          <div className="flex gap-2 md:gap-3 items-center">
            {widgetHeader?.titleIcon && (
              <i
                className={cn(widgetHeader.titleIcon, iconClass({ mode }))}
                data-testid="line-title-icon"
                aria-hidden="true"
              />
            )}
            {widgetHeader?.title && (
              <TitleTag
                className={headerTitleClass({
                  mode,
                  variant: widgetHeader.variant || "large",
                })}
                style={
                  widgetHeader.titleColor
                    ? { color: widgetHeader.titleColor }
                    : undefined
                }
                data-testid="line-title-title"
              >
                {widgetHeader.title}
              </TitleTag>
            )}
            {widgetHeader?.tag && (
              <div className="self-start md:self-center">
                <Tag mode={mode}>{widgetHeader.tag}</Tag>
              </div>
            )}
          </div>
          <div className="flex gap-2 md:gap-3 items-center">
            {widgetHeader?.subTitleIcon && (
              <i
                className={cn(widgetHeader.subTitleIcon, iconClass({ mode }))}
                data-testid="line-title-subtitle-icon"
                aria-hidden="true"
              />
            )}
            {widgetHeader?.subTitle && (
              <p
                className={headerSubTitleClass({
                  mode,
                  variant: widgetHeader.variant || "large",
                })}
              >
                {widgetHeader.subTitle}
              </p>
            )}
          </div>

          {widgetHeader?.description && (
            <p
              className={headerDescriptionClass({
                mode,
                variant: widgetHeader.variant || "large",
              })}
              style={
                widgetHeader.subTitleColor
                  ? { color: widgetHeader.subTitleColor }
                  : undefined
              }
            >
              {widgetHeader.description}
            </p>
          )}
        </div>

        {widgetHeader?.cta && widgetHeader.cta.text && (
          <LinkButton
            widgetHeader={widgetHeader}
            tone={mode === Modes.Light ? "brand" : "inverse"}
            size={widgetHeader.variant === "small" ? "sm" : "md"}
            underline={widgetHeader.underline}
            onLinkClick={(e) => widgetHeader?.onLinkClick?.(e, widgetHeader)}
          />
        )}
      </div>
    </div>
  );
};

export default LineTitle;
export { LineTitle };
