import { cn } from "@/utils/cn";
import React from "react";
import type { DynamicBannerProps, Pointer } from "./types";
import { Modes } from "@/utils/mode";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import { Button } from "@cspl/button";

const DynamicBanner: React.FC<DynamicBannerProps> = ({
  media,
  configuration,
  title,
  pointers = [],
  cta,
  widgetSlot,
  widgetUrl,
  ImageLoader,
  onBannerClick,
  onCtaClick,
  typography,
}) => {
  const theme = configuration?.theme || Modes.Light;
  const TitleTag = (typography || "p") as keyof JSX.IntrinsicElements;
  const handleCtaClick = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (onCtaClick && cta) {
        onCtaClick(cta);
      }
    },
    [onCtaClick, cta],
  );

  return (
    <div
      className={cn(
        widgetContainerClass({
          padding: "default",
          theme: theme === Modes.Dark ? "dark" : "light",
        }),
        "w-full h-full rounded-4xl cursor-pointer bg-white-500",
        theme === Modes.Dark ? "text-white-500" : "text-slate-900",
      )}
      onClick={onBannerClick}
    >
      <div className="w-full h-135 rounded-4xl overflow-hidden relative">
        {ImageLoader ? (
          <ImageLoader
            src={media.url || media.fallbackUrl || ""}
            alt={media.alt}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              if (media.fallbackUrl) {
                e.currentTarget.src = media.fallbackUrl;
              }
            }}
          />
        ) : (
          <img
            src={media.url || media.fallbackUrl || ""}
            alt={media.alt}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              if (media.fallbackUrl) {
                e.currentTarget.src = media.fallbackUrl;
              }
            }}
          />
        )}
        <div className="flex h-full max-w-211 relative z-10">
          <div className="flex-1 p-400 flex flex-col gap-12">
            {/* Title Section */}
            <div className="flex flex-col gap-2">
              <TitleTag className="text-fs-400 font-semibold overflow-hidden line-clamp-2">
                {title.text}
              </TitleTag>
              {title.subTitle && (
                <h3 className="text-fs-400 font-semibold overflow-hidden line-clamp-2">
                  {title.subTitle}
                </h3>
              )}
              {title.description && (
                <p className="text-base font-normal">{title.description}</p>
              )}
            </div>

            {/* Pointers Section */}
            {pointers && pointers.length > 0 && (
              <div className="flex gap-6">
                {pointers.map((pointer: Pointer, index: number) => (
                  <React.Fragment key={pointer.id || index}>
                    <div className="flex flex-col gap-0.5 max-w-22.5">
                      {pointer?.icon && (
                        <i className={cn(pointer?.icon, "text-base")} />
                      )}
                      {pointer?.text && (
                        <h6 className="text-base font-semibold md:font-bold">
                          {pointer?.text}
                        </h6>
                      )}
                      {pointer?.description && (
                        <p className="text-xs font-normal md:text-sm md:font-semibold">
                          {pointer?.description}
                        </p>
                      )}
                    </div>

                    {/* Divider between pointers */}
                    {index < pointers.length - 1 && (
                      <div
                        className={cn(
                          "w-px",
                          theme === Modes.Light
                            ? "bg-slate-900"
                            : "bg-white-500",
                        )}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            {/* CTA Section */}
            {cta && cta.text && (
              <div className="w-fit">
                <Button
                  cta={{
                    text: cta.text,
                    variant:
                      cta.variant || (theme === Modes.Dark ? "white" : "black"),
                    size: cta.size || "medium",
                    leadingIcon: cta.leftIcon,
                    trailingIcon: cta.rightIcon,
                  }}
                  onClick={handleCtaClick}
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Widget - positioned absolutely on the right */}
        {(widgetUrl || widgetSlot) && (
          <div
            className="absolute right-400 top-1/2 -translate-y-1/2 shrink-0 w-90 h-115 z-20"
            data-testid="dynamic-banner-widget"
          >
            <div className="w-full h-full bg-white-500 rounded-2xl overflow-hidden">
              {widgetUrl ? (
                <iframe
                  src={widgetUrl}
                  className="w-full h-full border-0"
                  title="Widget"
                  data-testid="dynamic-banner-widget-iframe"
                />
              ) : (
                widgetSlot
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Export types for external use
export type {
  DynamicBannerProps,
  Configuration,
  Media,
  Title,
  Pointer,
  BannerCTA,
  Redirection,
} from "./types";

// Default export
export default DynamicBanner;
