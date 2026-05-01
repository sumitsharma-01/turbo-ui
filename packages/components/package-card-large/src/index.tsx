import React from "react";
import { cn } from "@/utils/cn";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import { getIconClass, type IconName } from "@cspl/theme";
import RadioButton from "@cspl/radio-button";
import Checkbox from "@cspl/checkbox";
import Button from "@cspl/button";
import Text from "@cspl/text";
import LinkButton from "@cspl/link-button";
import {
  cardContainerVariants,
  headerBannerClass,
  headerContentClass,
  headerTextContainerClass,
  headerTextWrapperClass,
  headerTitleClass,
  headerSubtitleClass,
  headerImageContainerClass,
  headerImageClass,
  pointersContainerClass,
  offeringRowClass,
  offeringIconClass,
  offeringTextClass,
  linkButtonRowClass,
  priceCtaSectionClass,
  priceContainerClass,
  priceRowClass,
  currentPriceClass,
  slashedPriceClass,
  discountTagClass,
  discountTagTextClass,
  ctaContainerClass,
  selectionContainerClass,
} from "./styles";

export interface HeaderConfig {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface OfferingItem {
  text: string;
  icon?: IconName;
}

export interface PriceConfig {
  currentPrice: number;
  slashedPrice?: number;
  discountTag?: string;
}

export interface LinkButtonConfig {
  text: string;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  onClick?: () => void;
}

export interface CtaConfig {
  text: string;
  variant?: "primary" | "secondary" | "tertiary";
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  onClick?: () => void;
}

export type ImageLoaderProps = {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  width?: number;
  height?: number;
  onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
};

export interface PackageCardLargeConfiguration {
  /** Theme for the widget container */
  theme?: "light" | "dark";
  /** Whether to add extra vertical padding */
  addExtraPadding?: boolean;
  /** Custom background color */
  backgroundColor?: string;
}

export interface PackageCardLargeProps {
  header?: HeaderConfig;
  offerings?: OfferingItem[];
  linkButton?: LinkButtonConfig;
  price: PriceConfig;
  cta: CtaConfig;
  selectionType?: "radio" | "checkbox";
  selected?: boolean;
  showSelection?: boolean;
  onSelectionChange?: (selected: boolean) => void;
  /** Configuration for the widget container */
  configuration?: PackageCardLargeConfiguration;
  className?: string;
  ImageLoader?: React.ComponentType<ImageLoaderProps>;
}

const PackageCardLarge: React.FC<PackageCardLargeProps> = ({
  header,
  offerings = [],
  linkButton,
  price,
  cta,
  selectionType = "radio",
  selected = false,
  showSelection = false,
  onSelectionChange,
  configuration,
  className,
  ImageLoader,
}) => {
  const handleSelectionChange = (checked: boolean) => {
    onSelectionChange?.(checked);
  };

  const formatPrice = (value: number) => {
    return `₹${value.toLocaleString("en-IN")}`;
  };

  const renderSelection = () => {
    if (!showSelection) return null;

    return (
      <div className={selectionContainerClass()}>
        {selectionType === "radio" ? (
          <RadioButton
            checked={selected}
            onChange={handleSelectionChange}
            size="md"
          />
        ) : (
          <Checkbox
            checked={selected}
            onChange={handleSelectionChange}
            size="md"
          />
        )}
      </div>
    );
  };

  const headerImageProps = React.useMemo(
    () => ({
      src: header?.imageUrl || "",
      alt: header?.imageAlt || header?.title || "",
      className: headerImageClass(),
      loading: "lazy" as const,
    }),
    [header?.imageUrl, header?.imageAlt, header?.title],
  );

  const headerImageElement = React.useMemo(() => {
    if (!header?.imageUrl) return null;
    return ImageLoader ? (
      <ImageLoader {...headerImageProps} />
    ) : (
      <img {...headerImageProps} />
    );
  }, [ImageLoader, headerImageProps, header?.imageUrl]);

  const renderHeader = () => {
    if (!header) return null;

    return (
      <div className={headerBannerClass()}>
        <div className={headerContentClass()}>
          <div className={headerTextContainerClass()}>
            <div className={headerTextWrapperClass()}>
              <Text text={header?.title || ""} className={headerTitleClass()} />
              {header?.subtitle && (
                <Text
                  text={header.subtitle}
                  className={headerSubtitleClass()}
                />
              )}
            </div>
          </div>
        </div>
        {header?.imageUrl && (
          <div className={headerImageContainerClass()}>
            {headerImageElement}
          </div>
        )}
        {renderSelection()}
      </div>
    );
  };

  const renderOfferings = () => {
    if (offerings.length === 0 && !linkButton) return null;

    return (
      <div className={pointersContainerClass()}>
        {offerings.map((offering, index) => (
          <div key={index} className={offeringRowClass()}>
            <i
              className={cn(
                getIconClass("circle-check-filled"),
                offeringIconClass(),
              )}
            />
            <Text text={offering.text} className={offeringTextClass()} />
          </div>
        ))}
        {linkButton && (
          <div className={linkButtonRowClass()}>
            <i
              className={cn(
                getIconClass("circle-check-filled"),
                offeringIconClass(),
              )}
            />
            <LinkButton
              size="xs"
              tone="brand"
              underline
              widgetHeader={{
                cta: {
                  text: linkButton.text,
                  leadingIcon: linkButton.leadingIcon,
                  trailingIcon: linkButton.trailingIcon,
                },
              }}
              onLinkClick={linkButton.onClick}
            />
          </div>
        )}
      </div>
    );
  };

  const renderPriceAndCta = () => {
    return (
      <div className={priceCtaSectionClass()}>
        <div className={priceContainerClass()}>
          <div className={priceRowClass()}>
            <Text
              text={formatPrice(price.currentPrice)}
              className={currentPriceClass()}
            />
            {price.slashedPrice && (
              <Text
                text={formatPrice(price.slashedPrice)}
                className={slashedPriceClass()}
              />
            )}
          </div>
          {price.discountTag && (
            <div className={discountTagClass()}>
              <Text
                text={price.discountTag}
                className={discountTagTextClass()}
              />
            </div>
          )}
        </div>
        <div className={ctaContainerClass()}>
          <Button
            cta={{
              text: cta.text,
              variant: cta.variant ?? "primary",
              size: "medium",
              leadingIcon: cta.leadingIcon,
              trailingIcon: cta.trailingIcon,
            }}
            onClick={cta.onClick}
          />
        </div>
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
      <div className={cardContainerVariants({ selected })}>
        {renderHeader()}
        {renderOfferings()}
        {renderPriceAndCta()}
      </div>
    </section>
  );
};

export default PackageCardLarge;
