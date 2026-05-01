import React from "react";
import { cn } from "@/utils/cn";
import Badge from "@cspl/badge";
import Text from "@cspl/text";
import Button from "@cspl/button";
import {
  cardVariants,
  contentRowVariants,
  textColumnVariants,
  textGroupVariants,
  highlightTextVariants,
  titleVariants,
  subTextVariants,
  imageColumnVariants,
  imageWrapperVariants,
  badgesRowVariants,
} from "./styles";
import type { ContextualCardV2Props } from "./types";

const IdentifierTag: React.FC<{ text: string }> = ({ text }) => (
  <div
    className="flex items-center justify-center gap-20 rounded-40 bg-lego-color-surface-light-rest"
    style={{
      padding: "1px 3px",
      boxShadow: "0 1px 0 0.5px var(--Slate-400, #90A1B9)",
    }}
    aria-hidden
  >
    <span
      className="font-medium text-lego-color-text-primary-rest"
      style={{
        fontSize: "var(--size-Caption-sm, 9px)",
        lineHeight: "var(--line-height-Caption-sm, 14px)",
        letterSpacing: "var(--letter-spacing-Caption-sm, 0)",
      }}
    >
      • {text} •
    </span>
  </div>
);

const ContextualCardV2: React.FC<ContextualCardV2Props> = ({
  highlightText,
  title,
  subText,
  badges,
  imageUrl,
  imageAlt,
  identifierTag,
  buttonText,
  buttonConfig,
  ImageLoader,
  isSingleCard = true,
  onCardClick,
  onCtaClick,
  showBorder = true,
  className,
}) => {
  return (
    <div
      className={cn(
        cardVariants({
          clickable: Boolean(onCardClick),
          showBorder,
          isSingleCard,
        }),
        className,
      )}
      onClick={onCardClick}
      data-testid="contextual-card-v2"
    >
      <div className={contentRowVariants()}>
        <div className={textColumnVariants()}>
          <div className={textGroupVariants()}>
            <Text
              text={highlightText}
              as="p"
              className={highlightTextVariants()}
              style={{ fontSize: "var(--size-caption-sm, 9px)" }}
            />
            <Text
              text={title}
              as="h6"
              className={titleVariants()}
              style={{ lineHeight: "18px" }}
            />
            <Text
              text={subText}
              as="p"
              className={subTextVariants()}
              style={{ lineHeight: "17px" }}
            />
          </div>
          {badges.length > 0 && (
            <div className={badgesRowVariants()}>
              {badges.map((label, i) => (
                <Badge
                  key={i}
                  text={label}
                  variant="neutral"
                  appearance="stroke"
                  size="2xs"
                />
              ))}
            </div>
          )}
        </div>
        <div className={imageColumnVariants()}>
          <div
            className={imageWrapperVariants()}
            style={{ width: "96px", height: "85px" }}
          >
            {imageUrl ? (
              ImageLoader ? (
                <ImageLoader
                  src={imageUrl}
                  alt={imageAlt ?? title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src={imageUrl}
                  alt={imageAlt ?? title}
                  className="w-full h-full object-contain"
                />
              )
            ) : (
              <svg
                className="h-400 w-400 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            )}
          </div>
          {identifierTag && (
            <div className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 whitespace-nowrap">
              <IdentifierTag text={identifierTag} />
            </div>
          )}
        </div>
      </div>
      <div className="mt-auto" onClick={onCtaClick}>
        <Button
          cta={{
            text: buttonText,
            variant: buttonConfig?.variant ?? "secondary",
            size: buttonConfig?.size ?? "small",
            trailingIcon: buttonConfig?.trailingIcon ?? "arrow-right-outline",
          }}
        />
      </div>
    </div>
  );
};

export default ContextualCardV2;
export type { ContextualCardV2Props, ButtonConfig } from "./types";
