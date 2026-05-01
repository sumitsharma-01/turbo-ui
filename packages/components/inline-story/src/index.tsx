/* istanbul ignore file */
import type { Mode } from "@/utils/mode";
import { Modes } from "@/utils/mode";
import type { WidgetHeader } from "@/utils/widget-header";
import type { ButtonCTA } from "@cspl/button";
import VideoPlayer from "@cspl/video-player";
import React, { useMemo } from "react";
import {
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import LineTitle from "@cspl/line-title";
import { cn } from "@/utils/cn";
import InlineStoryDesktop, {
  type StoryItem,
  type InlineStoryDesktopProps,
} from "./InlineStoryDesktop";

export interface InlineStoryProps {
  widgetHeader: WidgetHeader;
  items: {
    id: string;
    media: {
      url?: string;
      fallbackUrl?: string;
      alt?: string;
      type?: "image" | "video";
      videoUrl?: string;
      id: string;
      lazy?: boolean;
      thumbnailUrl?: string;
    };
    /** Optional video URLs for story mode - can be a single video or array for multiple stories */
    videoUrls?: string | string[];
    redirection?: {
      action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
      data?: Record<string, unknown>;
      ga?: Record<string, unknown>;
    } & Record<string, unknown>;
    title?: {
      text: string;
      properties?: {
        characterLimit?: number;
        lineLimit?: number;
      };
    };
    subTitle?: {
      text: string;
      properties?: {
        characterLimit?: number;
        lineLimit?: number;
      };
    };
    description?: {
      text: string;
      properties?: {
        characterLimit?: number;
        lineLimit?: number;
      };
    };
    tag?: {
      text: string;
      properties?: {
        characterLimit?: number;
        lineLimit?: number;
      };
    };
  }[];
  className?: string;
  configuration?: {
    aspectRatioValue?: string;
    aspectRatio?: number;
    gap?: number;
    addExtraPadding?: boolean;
    widthRatio?: number;
    cardsPerView?: number;
    theme?: Mode;
  };
  cta?: ButtonCTA;
  playing?: boolean;
  actions?: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onPrev?: (e: React.SyntheticEvent, item: any, index: number) => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onNext?: (e: React.SyntheticEvent, item: any, index: number) => void;
    onItemClick?: (
      item: InlineStoryProps["items"][number],
      index: number,
    ) => void;

    onIndexChange?: (index: number) => void;
  };
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const InlineStory: React.FC<InlineStoryProps> = ({
  widgetHeader,
  items,
  // mirror StorySlider signature
  configuration,
  className,
  cta,
  playing,
  actions,
  ImageLoader,
}) => {
  const storySources = useMemo(() => {
    return items
      .map((it) => it.media?.videoUrl || it.media?.url)
      .filter((src): src is string => Boolean(src));
  }, [items]);

  // onItemClick and onIndexChange are used in the desktop view only
  const { onPrev, onNext, onItemClick, onIndexChange } = actions || {};

  const aspectRatioStyle = useMemo(() => {
    const value = configuration?.aspectRatioValue;
    if (!value) return undefined;
    return {
      aspectRatio: value,
    } as React.CSSProperties;
  }, [configuration?.aspectRatioValue]);

  const theme = configuration?.theme || Modes.Light;

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: theme,
          addExtraPadding: !!configuration?.addExtraPadding,
          padding: "custom",
        }),
        "py-120 overflow-x-hidden",
      )}
    >
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div
          className={lineTitleWrapperClass({
            spacing: "normal",
            withPadding: true,
          })}
        >
          <LineTitle widgetHeader={widgetHeader} mode={theme} />
        </div>
      )}

      {/* Mobile View - Instagram story like implementation */}
      <div className={cn(className, "md:hidden")} style={aspectRatioStyle}>
        <VideoPlayer
          src={storySources}
          items={items}
          variant="inline"
          type="story"
          cta={cta}
          className="h-full w-full"
          videoPlayerProps={{
            playing: !!playing,
            controls: false,
            muted: true,
          }}
          onPrev={onPrev}
          onNext={onNext}
          ImageLoader={ImageLoader}
        />
      </div>

      {/* Desktop View - New rotating carousel implementation */}
      {/* Uses 3-view layout for ≤4 items, 5-view layout for >4 items */}
      <div className="hidden md:block">
        <InlineStoryDesktop
          items={items}
          cta={cta}
          theme={theme}
          cardSize={404}
          onItemClick={onItemClick}
          onIndexChange={onIndexChange}
          ImageLoader={ImageLoader}
          autoPlay={playing !== false}
        />
      </div>
    </section>
  );
};

export default InlineStory;

// Export desktop component and types for direct usage
export { InlineStoryDesktop };
export type { StoryItem, InlineStoryDesktopProps };
