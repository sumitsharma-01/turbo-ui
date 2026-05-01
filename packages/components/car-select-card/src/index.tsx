import React from "react";
import Checkbox from "@cspl/checkbox";
import RadioButton from "@cspl/radio-button";
import IconButton from "@cspl/icon-button";
import LinkButton from "@cspl/link-button";
import { cn } from "@/utils/cn";
import type { CarListCardProps, CarSelectCardProps } from "./types";
import {
  containerClass,
  imageClass,
  imageContainerClass,
  contentClass,
  titleClass,
  subtitleClass,
  priceWrapperClass,
  discountedPriceClass,
  originalPriceClass,
  cardContainerClass,
  cardContentClass,
  actionContainerClass,
  contentWrapperClass,
  headerClass,
  headerLabelClass,
} from "./styles";

const CarListCard: React.FC<CarListCardProps> = ({
  data = [],
  ImageLoader,
  rightAction = { type: "checkbox" },
  headerConfig,
}) => {
  const generatedGroupName = React.useMemo(
    () => `car-select-radio-${Math.random()}`,
    [],
  );
  const resolvedRightAction = React.useMemo(() => {
    if (rightAction.type === "radio") {
      return {
        ...rightAction,
        groupName: rightAction.groupName ?? generatedGroupName,
      };
    }
    return rightAction;
  }, [rightAction, generatedGroupName]);

  if (!data || data.length === 0) return null;

  const selectedCount = data.filter((car) => car.isChecked).length;
  const allSelected = selectedCount === data.length;

  const handleSelectionChange = (checked: boolean, index: number) => {
    const updatedData =
      resolvedRightAction.type === "radio" && checked
        ? data.map((car, i) => ({
            ...car,
            isChecked: i === index,
          }))
        : data.map((car, i) =>
            i === index ? { ...car, isChecked: checked } : car,
          );
    const selected = updatedData.filter((car) => car.isChecked);
    /* istanbul ignore else: handleSelectionChange only called for checkbox/radio types */
    if (
      resolvedRightAction.type === "checkbox" ||
      resolvedRightAction.type === "radio"
    ) {
      resolvedRightAction.onSelectionChange?.(selected, updatedData);
    }
  };

  const handleSelectAll = () => {
    const updatedData = data.map((car) => ({
      ...car,
      isChecked: !allSelected,
    }));
    const selected = updatedData.filter((car) => car.isChecked);

    /* istanbul ignore else: handleSelectAll only reachable in checkbox mode */
    if (resolvedRightAction.type === "checkbox") {
      resolvedRightAction.onSelectionChange?.(selected, updatedData);
    }
  };
  const showHeader =
    headerConfig != null && resolvedRightAction.type === "checkbox";

  return (
    <div className={cn(cardContainerClass())}>
      {showHeader && (
        <div className={cn(headerClass())} data-testid="car-list-header">
          <span className={cn(headerLabelClass())}>
            {headerConfig.selectionLabel
              ? headerConfig.selectionLabel(selectedCount)
              : selectedCount === 0
                ? "No cars selected"
                : `${selectedCount} car${selectedCount !== 1 ? "s" : ""} selected`}
          </span>
          <LinkButton
            size="sm"
            tone="brand"
            widgetHeader={{
              cta: {
                text: allSelected ? "Deselect all" : "Select all",
              },
            }}
            onLinkClick={handleSelectAll}
          />
        </div>
      )}
      <div className={cn(cardContentClass())}>
        {data.map((item, index) => (
          <CarSelectCard
            key={item?.orderId ?? item?.id ?? `car-${index}`}
            data={item}
            index={index}
            ImageLoader={ImageLoader}
            onSelectionChange={handleSelectionChange}
            rightAction={resolvedRightAction}
          />
        ))}
      </div>
    </div>
  );
};

const CarSelectCard: React.FC<CarSelectCardProps> = ({
  data,
  index,
  onSelectionChange,
  ImageLoader,
  rightAction = { type: "checkbox" },
}) => {
  const { media, title, subTitle, price, isChecked } = data;

  const renderImage = () => {
    if (!media?.url) return null;

    const commonProps = {
      src: media.url,
      alt: media.alt || "Car Image",
      className: imageClass(),
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img
        src={commonProps.src}
        alt={commonProps.alt}
        className={imageClass()}
        data-testid="car-image"
      />
    );
  };

  const renderRightAction = () => {
    switch (rightAction.type) {
      case "radio":
        return (
          <RadioButton
            checked={isChecked || false}
            onChange={(checked) => onSelectionChange(checked, index)}
            name={rightAction.groupName ?? ""}
            value={
              [data.orderId, data.id].find((v) => v != null && v !== "") ??
              `car-${index}`
            }
          />
        );

      case "icon":
        return (
          <IconButton
            onClick={() => rightAction.onClick(data, index)}
            ariaLabel="Action button"
            theme="tertiary"
            showBorder={false}
            size="sm"
          >
            {rightAction.icon ?? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 6L15 12L9 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </IconButton>
        );

      case "checkbox":
      default:
        return (
          <Checkbox
            checked={isChecked || false}
            onChange={(checked) => onSelectionChange(checked, index)}
          />
        );
    }
  };

  const renderPrice = () => {
    if (!price?.discounted && !price?.original) return null;

    return (
      <div className={cn(priceWrapperClass())}>
        {price.discounted && (
          <span className={cn(discountedPriceClass())}>{price.discounted}</span>
        )}
        {price.original && (
          <span className={cn(originalPriceClass())}>{price.original}</span>
        )}
      </div>
    );
  };

  return (
    <div className={cn(containerClass())}>
      <div className={cn(imageContainerClass())}>{renderImage()}</div>
      <div className={cn(contentWrapperClass())}>
        <div className={cn(contentClass())}>
          <span className={cn(titleClass())}>{title}</span>
          <span className={cn(subtitleClass())}>{subTitle}</span>
          {renderPrice()}
        </div>
        <div className={cn(actionContainerClass())}>{renderRightAction()}</div>
      </div>
    </div>
  );
};

export default CarListCard;
export { CarSelectCard };
export type {
  CarSelectCardProps,
  CarListCardProps,
  ImageLoaderProps,
  RightAction,
  CaDetailsProps,
  HeaderConfig,
} from "./types";
