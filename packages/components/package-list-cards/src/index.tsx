import React from "react";
import { cn } from "@/utils/cn";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import { getIconClass, type IconName } from "@cspl/theme";
import Button from "@cspl/button";
import Text from "@cspl/text";
import IconButton from "@cspl/icon-button";
import {
  contentContainerClass,
  sectionHeaderClass,
  headerRowClass,
  contentWrapperClass,
  titleWrapperClass,
  titleRowClass,
  title1Class,
  title2Class,
  descriptionClass,
  tagClass,
  tagTextClass,
  viewAllButtonClass,
  viewAllTextClass,
  cardsContainerClass,
  cardClass,
  cardImageSlotClass,
  cardMainContainerClass,
  cardTitleStatusContainerClass,
  cardContentWrapperClass,
  cardBadgeClass,
  cardBadgeTextClass,
  cardContentTextWrapperClass,
  cardTitleClass,
  cardDescriptionClass,
  cardBottomBarClass,
  cardLinkButtonClass,
  cardLinkTextClass,
  cardArrowIconClass,
  buttonClusterClass,
} from "./styles";

export interface PackageCardItem {
  id: string;
  imageUrl?: string;
  badge?: string;
  title: string;
  description: string;
  linkText?: string;
  onClick?: () => void;
}

export interface SectionHeaderConfig {
  title1: string;
  title2?: string;
  tag?: string;
  description?: string;
  showViewAll?: boolean;
  onViewAllClick?: () => void;
}

export interface CtaConfig {
  text: string;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  onClick?: () => void;
}

export interface ImageLoaderProps {
  src: string;
  alt: string;
  className?: string;
}

export interface PackageListCardsConfiguration {
  /** Theme for the widget container */
  theme?: "light" | "dark";
  /** Whether to add extra vertical padding */
  addExtraPadding?: boolean;
  /** Custom background color */
  backgroundColor?: string;
}

export interface PackageListCardsProps {
  header: SectionHeaderConfig;
  cards: PackageCardItem[];
  cta?: CtaConfig;
  /** Configuration for the widget container */
  configuration?: PackageListCardsConfiguration;
  className?: string;
  ImageLoader?: React.ComponentType<ImageLoaderProps>;
}

const PackageListCards: React.FC<PackageListCardsProps> = ({
  header,
  cards,
  cta,
  configuration,
  className,
  ImageLoader,
}) => {
  const renderHeader = () => {
    return (
      <div className={sectionHeaderClass()}>
        <div className={headerRowClass()}>
          <div className={contentWrapperClass()}>
            <div className={titleWrapperClass()}>
              <div className={titleRowClass()}>
                <Text text={header.title1} className={title1Class()} />
                {header.tag && (
                  <div className={tagClass()}>
                    <Text text={header.tag} className={tagTextClass()} />
                  </div>
                )}
              </div>
              {header.title2 && (
                <div className={titleRowClass()}>
                  <Text text={header.title2} className={title2Class()} />
                </div>
              )}
            </div>
            {header.description && (
              <Text text={header.description} className={descriptionClass()} />
            )}
          </div>
          {header.showViewAll && (
            <div className={viewAllButtonClass()}>
              <button onClick={header.onViewAllClick}>
                <Text text="View all" className={viewAllTextClass()} />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderCardImage = (card: PackageCardItem) => {
    if (!card.imageUrl) {
      return (
        <i
          className={cn(
            getIconClass("image-filled"),
            "w-240 h-240 text-slate-400",
          )}
        />
      );
    }
    const imageProps = {
      src: card.imageUrl,
      alt: card.title,
      className: "w-full h-full object-cover",
    };
    if (ImageLoader) {
      return <ImageLoader {...imageProps} />;
    }
    return <img {...imageProps} />;
  };

  const renderCard = (card: PackageCardItem) => {
    return (
      <div key={card.id} className={cardClass()}>
        <div className={cardImageSlotClass()}>{renderCardImage(card)}</div>
        <div className={cardMainContainerClass()}>
          <div className={cardTitleStatusContainerClass()}>
            <div className={cardContentWrapperClass()}>
              {card.badge && (
                <div className={cardBadgeClass()}>
                  <Text text={card.badge} className={cardBadgeTextClass()} />
                </div>
              )}
              <div className={cardContentTextWrapperClass()}>
                <Text text={card.title} className={cardTitleClass()} />
                <Text
                  text={card.description}
                  className={cardDescriptionClass()}
                />
              </div>
            </div>
          </div>
          <div className={cardBottomBarClass()}>
            <button className={cardLinkButtonClass()} onClick={card.onClick}>
              <Text
                text={card.linkText || ""}
                className={cardLinkTextClass()}
              />
            </button>
            <IconButton
              theme="brand"
              size="sm"
              onClick={card.onClick}
              ariaLabel={`Go to ${card.title}`}
            >
              <i
                className={cn(
                  getIconClass("arrow-right-outline", "xs"),
                  cardArrowIconClass(),
                )}
              />
            </IconButton>
          </div>
        </div>
      </div>
    );
  };

  const renderCards = () => {
    return (
      <div className={cardsContainerClass()}>
        {cards.map((card) => renderCard(card))}
      </div>
    );
  };

  const renderCta = () => {
    if (!cta) return null;

    return (
      <div className={buttonClusterClass()}>
        <Button
          cta={{
            text: cta.text,
            variant: "primary",
            size: "medium",
            leadingIcon: cta.leadingIcon,
            trailingIcon: cta.trailingIcon,
          }}
          onClick={cta.onClick}
        />
      </div>
    );
  };

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: configuration?.theme,
          addExtraPadding: configuration?.addExtraPadding,
        }),
        className,
      )}
      style={
        configuration?.backgroundColor
          ? { backgroundColor: configuration.backgroundColor }
          : {}
      }
    >
      <div className={contentContainerClass()}>
        {renderHeader()}
        {renderCards()}
        {renderCta()}
      </div>
    </section>
  );
};

export default PackageListCards;
