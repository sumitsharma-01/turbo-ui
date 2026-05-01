/* istanbul ignore file */
import ContextualCard, {
  type CardBadge,
  type ContextualCardProps as ContextualCardItemProps,
  type CTA,
  type LeftBadge,
  type Media,
} from "@cspl/contextual-card";
import Slider from "@cspl/slider";
import React from "react";

// Re-export types for convenience
export type { CardBadge, CTA, LeftBadge, Media };

// Individual card item interface (same as ContextualCardProps from the card component)
export type ContextualCardItem = ContextualCardItemProps;

// Configuration interface for slider settings
export interface SliderConfiguration {
  backgroundColor: string;
}

// Main component props interface
export interface ContextualCardSliderProps {
  configuration: SliderConfiguration;
  items: ContextualCardItem[];
  action: {
    onCtaClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: ContextualCardItem,
    ) => void;
    onIconButtonClick?: (
      e: React.MouseEvent<HTMLButtonElement>,
      item: ContextualCardItem,
    ) => void;
    onCardClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: ContextualCardItem,
    ) => void;
    onView?: (item: ContextualCardItem, index: number) => void;
  };
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  trim?: string;
}

const ContextualCardSlider: React.FC<ContextualCardSliderProps> = ({
  configuration,
  items,
  action,
  ImageLoader,
  trim,
}) => {
  const { onCtaClick, onIconButtonClick, onCardClick, onView } = action || {};

  // If only one item, render without slider and full width with 12px side padding
  if (items.length === 1) {
    const item = items[0];
    return (
      <div
        className="w-full py-6 px-120"
        style={{ backgroundColor: configuration.backgroundColor }}
      >
        <ContextualCard
          key={item.id}
          {...item}
          media={{ ...item.media, trim: trim }}
          onCtaClick={(e: React.MouseEvent<HTMLDivElement>) =>
            onCtaClick?.(e, item)
          }
          onIconButtonClick={(e: React.MouseEvent<HTMLButtonElement>) =>
            onIconButtonClick?.(e, item)
          }
          onCardClick={(e: React.MouseEvent<HTMLDivElement>) =>
            onCardClick?.(e, item)
          }
          isSingleCard={true}
          ImageLoader={ImageLoader}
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
        {items.map((item) => (
          <ContextualCard
            key={item.id}
            {...item}
            media={{ ...item.media, trim: trim }}
            onCtaClick={(e: React.MouseEvent<HTMLDivElement>) =>
              onCtaClick?.(e, item)
            }
            onIconButtonClick={(e: React.MouseEvent<HTMLButtonElement>) =>
              onIconButtonClick?.(e, item)
            }
            onCardClick={(e: React.MouseEvent<HTMLDivElement>) =>
              onCardClick?.(e, item)
            }
            ImageLoader={ImageLoader}
            isSingleCard={false}
          />
        ))}
      </Slider>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default ContextualCardSlider;
