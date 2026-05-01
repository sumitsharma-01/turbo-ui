/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import Button from "@cspl/button";
import FieldLabel from "@cspl/field-label";
import React, { useState } from "react";
import {
  helperTextClass,
  ratingWrapperClass,
  requiredAsteriskClass,
  titleClass,
  widgetContainerClass,
  widgetContentClass,
} from "./styles";
import { ChipRating } from "./components/chip-rating";
import { NPSRating } from "./components/nps-rating";
import { StarRating } from "./components/star-rating";
import type {
  RatingInputType,
  RatingOption,
  RatingsWidgetProps,
} from "./types";

const RatingsWidget: React.FC<RatingsWidgetProps> = ({
  widgetHeader,
  configuration = {},
  ratingInput,
  cta,
  onRatingChange,
  onSubmit,
  className,
  ...props
}) => {
  const [selectedRating, setSelectedRating] = useState<
    number | string | undefined
  >();

  if (!ratingInput) {
    return null;
  }

  const {
    theme = Modes.Light,
    backgroundColor,
    addExtraPadding = false,
    isRequired = false,
  } = configuration;

  const mode: Mode =
    theme?.toLowerCase() === Modes.Dark ? Modes.Dark : Modes.Light;

  const handleRatingChange = (
    value: number | string,
    ratingType: RatingInputType,
    option?: RatingOption,
  ) => {
    setSelectedRating(value);
    onRatingChange?.(value, ratingType, option);
  };

  const handleSubmit = () => {
    onSubmit?.(selectedRating);
  };

  const renderRatingInput = () => {
    const {
      inputType,
      options,
      scale,
      // New format: start/end numbers
      positiveStart,
      positiveEnd,
      negativeStart,
      negativeEnd,
      neutralStart,
      neutralEnd,
      // Legacy format: arrays (for backward compatibility)
      positive,
      negative,
      neutral,
    } = ratingInput;

    switch (inputType) {
      case "5Rating":
        return (
          <StarRating
            value={
              typeof selectedRating === "number" ? selectedRating : undefined
            }
            onChange={(value) => handleRatingChange(value, inputType)}
            mode={mode}
            scale={scale || 5}
          />
        );
      case "2Rating":
      case "3Rating":
        return (
          <ChipRating
            options={options || []}
            value={selectedRating}
            onChange={(value, option) =>
              handleRatingChange(value, inputType, option)
            }
            mode={mode}
            columns={inputType === "2Rating" ? 2 : 3}
          />
        );
      case "10Rating":
        return (
          <NPSRating
            value={
              typeof selectedRating === "number" ? selectedRating : undefined
            }
            onChange={(value) => handleRatingChange(value, inputType)}
            mode={mode}
            scale={scale || 10}
            positiveStart={positiveStart}
            positiveEnd={positiveEnd}
            negativeStart={negativeStart}
            negativeEnd={negativeEnd}
            neutralStart={neutralStart}
            neutralEnd={neutralEnd}
            positive={positive}
            negative={negative}
            neutral={neutral}
          />
        );
      default:
        return null;
    }
  };

  const containerStyle: React.CSSProperties = {
    ...(backgroundColor && { backgroundColor }),
  };

  return (
    <div
      className={cn(
        widgetContainerClass({
          mode,
          addExtraPadding,
        }),
        className,
      )}
      style={containerStyle}
      {...props}
    >
      <div className={cn(widgetContentClass({ mode }))}>
        {widgetHeader?.title && (
          <FieldLabel
            label={widgetHeader.title}
            isRequired={isRequired}
            theme={mode}
          />
        )}

        {!widgetHeader && ratingInput.title && (
          <div className="flex items-center gap-0.5">
            <h3 className={cn(titleClass({ mode }))}>{ratingInput.title}</h3>
            {isRequired && (
              <span
                className={cn(requiredAsteriskClass({ mode }))}
                aria-label="required"
              >
                *
              </span>
            )}
          </div>
        )}

        <div className={cn(ratingWrapperClass({ mode }))}>
          {renderRatingInput()}

          {ratingInput.helperText && (
            <p className={cn(helperTextClass({ mode }))}>
              {ratingInput.helperText}
            </p>
          )}
        </div>

        {cta && (
          <div className="flex h-10 items-start w-full">
            <Button
              cta={{
                text: cta.text,
                variant:
                  mode === Modes.Dark
                    ? "white"
                    : cta.type === "PRIMARY"
                      ? "primary"
                      : "primary",
                size: "medium",
              }}
              onClick={handleSubmit}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default RatingsWidget;
export { RatingsWidget };
export { StarRating } from "./components/star-rating";
