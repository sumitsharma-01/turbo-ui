import ContextualCardV2, {
  type ContextualCardV2Props,
} from "@cspl/contextual-card-v2";
import Slider from "@cspl/slider";
import React from "react";

export type { ContextualCardV2Props };

export interface ContextualCardV2Item {
  id: string;
  title: string;
  subTitle: string;
  buName: string;
  buColor?: string;
  cta: {
    text: string;
    /** Visual variant of the button */
    variant?:
      | "primary"
      | "secondary"
      | "tertiary"
      | "descriptive"
      | "black"
      | "translucent"
      | "white";
    /** Button size */
    size?: "large" | "medium" | "small" | "xsmall";
    /** Trailing icon identifier */
    trailingIcon?: string;
    redirection?: {
      action?: string;
      buTag?: string;
      data?: {
        url?: string;
        appRedirection?: string;
      };
    };
  };
  badges: Array<{ id: number; title: string }>;
  leftBadge?: {
    text?: string;
    icon?: string;
    iconBackgroundColor?: string;
  };
  media?: {
    url?: string;
    alt?: string;
  };
  state?: string;
  subState?: string;
}

// Configuration interface for slider settings
export interface SliderConfiguration {
  backgroundColor?: string;
}

// Main component props interface
export interface ContextualCardV2SliderProps {
  configuration: SliderConfiguration;
  items: ContextualCardV2Item[];
  action: {
    onCtaClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: ContextualCardV2Item,
    ) => void;
    onCardClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: ContextualCardV2Item,
    ) => void;
    onView?: (item: ContextualCardV2Item, index: number) => void;
  };
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const ContextualCardV2Slider: React.FC<ContextualCardV2SliderProps> = ({
  configuration,
  items,
  action,
  ImageLoader,
}) => {
  const { onCtaClick, onCardClick, onView } = action || {};

  if (items.length === 1) {
    const item = items[0];
    const badges = Array.isArray(item.badges) ? item.badges : [];
    return (
      <div
        className="w-full py-6 px-120"
        style={{ backgroundColor: configuration.backgroundColor }}
      >
        <ContextualCardV2
          key={item.id}
          highlightText={item.buName}
          title={item.title}
          subText={item.subTitle}
          badges={badges.map((b) => b.title)}
          imageUrl={item.media?.url}
          imageAlt={item.media?.alt}
          identifierTag={item.leftBadge?.text}
          buttonText={item.cta.text}
          buttonConfig={{
            variant: item.cta?.variant,
            size: item.cta?.size,
            trailingIcon: item.cta?.trailingIcon,
          }}
          isSingleCard={true}
          ImageLoader={ImageLoader}
          onCardClick={(e: React.MouseEvent<HTMLDivElement>) =>
            onCardClick?.(e, item)
          }
          onCtaClick={(e: React.MouseEvent<HTMLDivElement>) =>
            onCtaClick?.(e, item)
          }
        />
      </div>
    );
  }

  // Multiple items - use slider
  return (
    <div
      className="w-full pt-5 px-3 pb-3.5"
      style={{ backgroundColor: configuration.backgroundColor }}
    >
      <Slider
        cardsPerView={1.15}
        showDots
        edgeGap="0.75rem"
        shouldCenterSingleCard
        onView={(i) => onView?.(items[i], i)}
      >
        {items.map((item) => {
          const badges = Array.isArray(item.badges) ? item.badges : [];
          return (
            <ContextualCardV2
              key={item.id}
              highlightText={item.buName}
              title={item.title}
              subText={item.subTitle}
              badges={badges.map((b) => b.title)}
              imageUrl={item.media?.url}
              imageAlt={item.media?.alt}
              identifierTag={item.leftBadge?.text}
              buttonText={item.cta.text}
              buttonConfig={{
                variant: item.cta?.variant,
                size: item.cta?.size,
                trailingIcon: item.cta?.trailingIcon,
              }}
              isSingleCard={false}
              ImageLoader={ImageLoader}
              className="h-full"
              onCardClick={(e: React.MouseEvent<HTMLDivElement>) =>
                onCardClick?.(e, item)
              }
              onCtaClick={(e: React.MouseEvent<HTMLDivElement>) =>
                onCtaClick?.(e, item)
              }
            />
          );
        })}
      </Slider>
    </div>
  );
};

export default ContextualCardV2Slider;
