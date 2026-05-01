/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import { type Mode } from "@/utils/mode";
import FieldLabel from "@cspl/field-label";
import Button from "@cspl/button";
import RadioButton from "@cspl/radio-button";
import Checkbox from "@cspl/checkbox";
import type { ChoiceListProps, ChoiceItem } from "./types";
import {
  containerVariants,
  itemsContainerVariants,
  itemVariants,
  itemLabelVariants,
  helperTextVariants,
} from "./styles";

const truncateText = (text: string, maxLength: number = 70): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}...`;
};

interface SelectionItemProps {
  item: ChoiceItem;
  type: "checkbox" | "radio";
  mode: Mode;
  onItemChange?: (itemId: string, checked: boolean) => void;
}

const SelectionItem: React.FC<SelectionItemProps> = ({
  item,
  type,
  mode,
  onItemChange,
}) => {
  const handleClick = () => {
    if (item.disabled) return;
    const newChecked = !item.checked;
    onItemChange?.(item.id, newChecked);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  const isChecked = item.checked ?? false;

  return (
    <div
      className={cn(
        itemVariants({
          mode,
          checked: isChecked,
        }),
      )}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-disabled={item.disabled}
      tabIndex={item.disabled ? -1 : 0}
    >
      <div className="relative shrink-0 w-160 h-160">
        {type === "checkbox" ? (
          <Checkbox
            checked={isChecked}
            disabled={item.disabled}
            size="sm"
            tabIndex={-1}
            className={
              mode === "dark" && !isChecked ? "bg-transparent" : undefined
            }
          />
        ) : (
          <RadioButton
            checked={isChecked}
            disabled={item.disabled}
            size="sm"
            tabIndex={-1}
          />
        )}
      </div>

      <p
        className={cn(
          itemLabelVariants({
            mode,
            disabled: item.disabled,
          }),
        )}
        title={item.label}
      >
        {truncateText(item.label)}
      </p>
    </div>
  );
};

const ChoiceList: React.FC<ChoiceListProps> = ({
  widgetHeader,
  configuration,
  items = [],
  helperText,
  cta,
  className,
  onItemChange,
  onPrimaryCtaClick,
}) => {
  const themeValue = configuration?.theme;
  const mode: Mode = themeValue?.toLowerCase() === "dark" ? "dark" : "light";

  const paddingVariant = configuration?.addExtraPadding ? "extra" : "default";

  const selectionType =
    configuration?.selectionType?.toLowerCase() === "radio"
      ? "radio"
      : "checkbox";

  const containerStyle: React.CSSProperties = {};
  if (configuration?.backgroundColor) {
    containerStyle.backgroundColor = configuration.backgroundColor;
  }

  const handleItemChange = React.useCallback(
    (itemId: string, checked: boolean) => {
      if (selectionType === "radio" && checked) {
        items.forEach((item) => {
          if (item.id !== itemId && item.checked) {
            onItemChange?.(item.id, false);
          }
        });
      }
      onItemChange?.(itemId, checked);
    },
    [selectionType, items, onItemChange],
  );

  const handleCtaClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPrimaryCtaClick?.(event);
  };

  return (
    <div
      className={cn(
        containerVariants({
          mode,
          padding: paddingVariant,
        }),
        className,
      )}
      style={containerStyle}
    >
      {widgetHeader?.title && (
        <FieldLabel
          label={widgetHeader.title}
          isRequired={configuration?.isRequired}
          theme={mode}
        />
      )}

      {items.length > 0 && (
        <div className={cn(itemsContainerVariants())}>
          {items.map((item) => (
            <SelectionItem
              key={item.id}
              item={item}
              type={selectionType}
              mode={mode}
              onItemChange={handleItemChange}
            />
          ))}
        </div>
      )}

      {helperText && (
        <p className={cn(helperTextVariants({ mode }))}>{helperText}</p>
      )}

      {cta?.text && (
        <div className="mt-120">
          <Button
            cta={{
              text: cta.text,
              variant:
                cta.type?.toLowerCase() === "primary" ? "primary" : "secondary",
            }}
            onClick={handleCtaClick}
          />
        </div>
      )}
    </div>
  );
};

export default ChoiceList;
export { ChoiceList };
export type {
  ChoiceListProps,
  ChoiceItem,
  WidgetHeader,
  ChoiceListConfiguration,
  ChoiceListCTA,
  SelectionType,
  Theme,
} from "./types";
