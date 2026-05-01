/* istanbul ignore file */
import FullBleedBanner, {
  type Configuration,
  type Media,
  type Redirection,
  type WidgetHeader,
} from "@cspl/full-bleed-banner";
import React from "react";

// Re-export types for convenience
export type {
  Configuration,
  Media,
  Redirection,
} from "@cspl/full-bleed-banner";

export interface SingleBannerProps {
  media: Media;
  redirection: Redirection;
  configuration: Configuration & {
    addExtraPadding?: boolean;
  };
  widgetHeader?: WidgetHeader;
  onItemClick?: (event: React.MouseEvent, media: Media) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const SingleBanner: React.FC<SingleBannerProps> = ({
  media,
  redirection,
  configuration,
  widgetHeader,
  onItemClick,
  ImageLoader,
}) => {
  return (
    <div className="flex flex-col">
      {/* Banner Section */}
      <FullBleedBanner
        media={media}
        redirection={redirection}
        configuration={configuration}
        onItemClick={onItemClick}
        ImageLoader={ImageLoader}
        widgetHeader={widgetHeader}
        hasSingleBanner={true}
      />
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default SingleBanner;
