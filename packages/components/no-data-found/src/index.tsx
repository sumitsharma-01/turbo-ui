/* istanbul ignore file */
import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import React from "react";

export interface NoDataFoundConfiguration {
  backgroundColor?: string;
}

export interface NoDataFoundItem {
  title?: {
    text: string;
    properties?: Record<string, unknown>;
  };
  subtitle?: {
    text: string;
    properties?: Record<string, unknown>;
  };
  cta?: {
    text: string;
    redirection?: {
      action: string;
      data: Record<string, unknown>;
    };
  };
  secondaryCta?: {
    text: string;
    redirection?: {
      action: string;
      data: Record<string, unknown>;
    };
  };
  media?: {
    url: string;
    alt?: string;
  };
}

export interface NoDataFoundProps {
  configuration?: NoDataFoundConfiguration;
  item: NoDataFoundItem;
  onPrimaryCtaClick?: (e: React.MouseEvent, item: NoDataFoundItem) => void;
  onSecondaryCtaClick?: (e: React.MouseEvent, item: NoDataFoundItem) => void;
  className?: string;
}

const NoDataFound: React.FC<NoDataFoundProps> = ({
  configuration,
  item,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
  className,
}) => {
  const handleButtonClick = (e: React.MouseEvent) => {
    if (onPrimaryCtaClick) {
      onPrimaryCtaClick(e, item as NoDataFoundItem);
    }
  };

  const handleSecButtonClick = (e: React.MouseEvent) => {
    if (onSecondaryCtaClick) {
      onSecondaryCtaClick(e, item as NoDataFoundItem);
    }
  };

  const containerStyle = configuration?.backgroundColor
    ? { backgroundColor: configuration.backgroundColor }
    : undefined;

  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={cn(
          "flex flex-col items-center justify-center text-center w-[260px] py-160",
          className,
        )}
        style={containerStyle}
      >
        {/* Image Area - Placeholder when no image */}
        <div className={item.media?.url ? "mb-6" : "mb-0"}>
          {item.media?.url ? (
            <img
              src={item.media.url}
              alt={item.media.alt || item.title?.text || "No data found"}
              className="object-contain rounded-lg"
              style={{ maxWidth: "260px", maxHeight: "166px" }}
            />
          ) : null}
        </div>

        {/* Title */}
        {item.title && (
          <h2 className="text-md font-semibold text-gray-900 w-full break-words">
            {item.title.text}
          </h2>
        )}

        {/* Subtitle */}
        {item.subtitle && (
          <p className="text-xs text-gray-600 leading-relaxed w-full break-words">
            {item.subtitle.text}
          </p>
        )}

        {/* CTA Button */}
        {item.cta && (
          <div className="w-full px-10 mt-240">
            <Button
              cta={{
                ...item.cta,
                variant: "primary",
                size: "medium",
              }}
              onClick={handleButtonClick}
            />
          </div>
        )}
        {item.secondaryCta && (
          <div className="w-full px-10 mt-240">
            <Button
              cta={{
                ...item.secondaryCta,
                variant: "secondary",
                size: "medium",
              }}
              onClick={handleSecButtonClick}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default NoDataFound;
