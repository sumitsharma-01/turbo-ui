import React, { useCallback } from "react";
import { cn } from "@/utils/cn";
import type { ExpertCardProps, MediaProps } from "./types";
import {
  containerClass,
  headerClass,
  leftImageClass,
  rightImageClass,
  rightBadgeClass,
  titleClass,
  subtitleClass,
  detailWrapperClass,
  detailItemClass,
  detailItemTitleClass,
  detailItemSubtitleClass,
  detailDividerClass,
  detailItemLeftIconClass,
  ctaWrapperClass,
  contentClass,
} from "./styles";
import Button from "@cspl/button";
import Badge from "@cspl/badge";
import LineTitle from "../../line-title/src";

const ExpertCard: React.FC<ExpertCardProps> = ({
  title,
  subtitle,
  leftImage,
  rightImage,
  badge,
  details,
  cta,
  ImageLoader,
  onCTAClick = () => {},
  borderColor,
  widgetHeader,
}) => {
  const imageElement = useCallback(
    (media: MediaProps, className?: string) => {
      /* istanbul ignore next */
      if (!media?.url) return null;

      const commonProps = {
        src: media?.url,
        alt: media.alt || "Image",
        //   className: mediaBaseImageClass(),
        className: className,
        "data-testid": "card-media",
      };

      return ImageLoader ? (
        <ImageLoader {...commonProps} />
      ) : (
        <img {...commonProps} />
      );
    },
    [ImageLoader],
  );

  return (
    <>
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="mb-160">
          <LineTitle widgetHeader={widgetHeader} />
        </div>
      )}
      <div
        className={containerClass()}
        style={{ borderColor: borderColor || "var(--color-slate-200)" }}
      >
        <div className={headerClass()}>
          {leftImage?.url && (
            <div className={leftImageClass()}>
              {imageElement(leftImage, "object-cover h-full w-full")}
            </div>
          )}
          <div className={contentClass()}>
            {title?.text && <p className={titleClass()}>{title?.text}</p>}
            {subtitle?.text && (
              <p className={subtitleClass()}>{subtitle?.text}</p>
            )}
          </div>
          {rightImage?.url && (
            <div className={rightImageClass()}>
              {imageElement(rightImage, "h-full w-full object-contain")}
            </div>
          )}
          {badge && badge?.text && !rightImage?.url && (
            <div className={rightBadgeClass()}>
              <Badge {...badge} />
            </div>
          )}
        </div>
        <div className="mx-120 h-px border-b border-dashed border-slate-200" />
        {details && !!details.length ? (
          <div className="p-120">
            <div className={detailWrapperClass()}>
              {details?.map((detail, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <div className={detailDividerClass()} />}
                  <div className={detailItemClass()}>
                    <div
                      className={detailItemLeftIconClass()}
                      style={{
                        color: detail?.leftIcon?.color,
                        backgroundColor: detail?.leftIcon?.background,
                      }}
                    >
                      {detail?.leftIcon?.icon && (
                        <span
                          className={cn(detail?.leftIcon?.icon, "text-fs-150")}
                        />
                      )}
                    </div>
                    <div className={contentClass()}>
                      {detail?.title?.text && (
                        <p
                          className={detailItemTitleClass()}
                          style={{ color: detail?.title?.color }}
                        >
                          {detail?.title?.text}
                        </p>
                      )}
                      {detail?.subtitle?.text && (
                        <p
                          className={detailItemSubtitleClass()}
                          style={{ color: detail?.subtitle?.color }}
                        >
                          {detail?.subtitle?.text}
                        </p>
                      )}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        ) : null}
        {cta && !!cta.length && (
          <div className={ctaWrapperClass()}>
            {cta?.map((ctaItem, index) => (
              <div key={index} className="flex-1">
                <Button
                  cta={{ ...ctaItem, size: "large" }}
                  onClick={(e) => onCTAClick?.(e, ctaItem)}
                  disabled={ctaItem?.disabled || false}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ExpertCard;
