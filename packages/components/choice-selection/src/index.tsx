import React, { useState, useCallback, useMemo } from "react";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import Chip from "@cspl/chip";
import Button from "@cspl/button";
import type { ChoiceSelectionProps } from "./types";
import {
  containerVariants,
  chipContainerVariants,
  helperTextVariants,
  contentWrapperVariants,
} from "./styles";
import FieldLabel from "../../field-label/src";

const truncate = (str: string, maxLength: number): string => {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength);
};

const ChoiceSelection: React.FC<ChoiceSelectionProps> = ({
  type,
  data,
  onCtaClick,
  onChipSelection,
  className,
}) => {
  const {
    widgetHeader,
    configuration,
    isMultiple = false,
    items = [],
    helperText,
    cta,
  } = data;

  const {
    theme = "light",
    backgroundColor,
    addExtraPadding = true,
    isRequired = false,
  } = configuration || {};

  const mode = useMemo(() => {
    const themeLower = theme?.toString().toLowerCase();
    return themeLower === Modes.Dark ? Modes.Dark : Modes.Light;
  }, [theme]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const processedItems = useMemo(() => {
    return items.slice(0, 10).map((item) => ({
      ...item,
      label: truncate(item.label, 23),
    }));
  }, [items]);

  const truncatedHelperText = useMemo(() => {
    return helperText ? truncate(helperText, 100) : undefined;
  }, [helperText]);

  const handleChipClick = useCallback(
    (id: string) => {
      setSelectedIds((prev) => {
        let newSelectedIds: string[];
        if (isMultiple) {
          if (prev.includes(id)) {
            newSelectedIds = prev.filter((item) => item !== id);
          } else {
            newSelectedIds = [...prev, id];
          }
        } else {
          newSelectedIds = [id];
        }

        // Find the selected choice item and call onChipSelection
        const selectedChoice = items.find((item) => item.id === id);
        if (selectedChoice && onChipSelection) {
          onChipSelection(selectedChoice, newSelectedIds);
        }

        return newSelectedIds;
      });
    },
    [isMultiple, items, onChipSelection],
  );

  const handleCtaClick = () => {
    onCtaClick?.(selectedIds);
  };

  if (type !== "CHOICE_SELECTION") {
    return null;
  }

  return (
    <div
      className={cn(containerVariants({ mode, addExtraPadding }), className)}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {widgetHeader?.title && (
        <FieldLabel
          label={widgetHeader.title}
          isRequired={isRequired}
          theme={mode}
        />
      )}

      <div className={contentWrapperVariants({ mode })}>
        <div className={chipContainerVariants({ isMultiple })}>
          {processedItems.map((item) => (
            <Chip
              key={item.id}
              id={item.id}
              label={item.label}
              active={selectedIds.includes(item.id)}
              onChipClick={handleChipClick}
              size="medium"
              className="px-40"
            />
          ))}
        </div>

        {truncatedHelperText && (
          <p className={helperTextVariants({ mode })}>{truncatedHelperText}</p>
        )}
      </div>

      {cta && cta.text && (
        <div className="w-84">
          <Button
            cta={{
              text: cta.text,
              variant: cta.type?.toLowerCase() as
                | "primary"
                | "secondary"
                | "tertiary"
                | "descriptive"
                | "black"
                | "translucent"
                | "white",
              size: "medium",
              leadingIcon: cta.leadingIcon,
              trailingIcon: cta.trailingIcon,
            }}
            onClick={handleCtaClick}
          />
        </div>
      )}
    </div>
  );
};

export { ChoiceSelection };
export default ChoiceSelection;
