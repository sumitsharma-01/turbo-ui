/* istanbul ignore file */
import { Modes } from "@/utils/mode";
import Button from "@cspl/button";
import LineTitle from "@cspl/line-title";
import Loader from "@cspl/loader";
import React from "react";
import MultipleFacetView from "./multiple-facet-view";
import SingleFacetView from "./single-facet-view";
import { buttonContainerVariants, containerVariants } from "./styles";
import type { InlineSliderFilterProps } from "./types";

const InlineSliderFilter: React.FC<InlineSliderFilterProps> = ({
  filterRows,
  widgetHeader,
  button,
  onFilterClick,
  onButtonClick,
  mode = Modes.Light,
  isOptionSelected,
  backgroundColor,
  onView,
  facetType = "multiple",
  sliderConfiguration,
  disabledButton = false,
  isLoading = false,
  ImageLoader,
}) => {
  const inverse = mode === Modes.Dark;

  return (
    <div
      className={containerVariants({ inverse })}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {/* Loading Overlay */}
      {isLoading && (
        <Loader
          size="lg"
          color="white"
          overlay={true}
          overlayPosition="absolute"
          overlayBg="rgba(0, 0, 0, 0.3)"
        />
      )}

      {/* Header Section using LineTitle */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <LineTitle widgetHeader={widgetHeader} mode={mode} />
      )}

      {/* Filter Content - conditional rendering based on facetType */}
      {facetType === "single" ? (
        <SingleFacetView
          filterRows={filterRows}
          inverse={inverse}
          isOptionSelected={isOptionSelected}
          onFilterClick={onFilterClick}
          sliderConfiguration={sliderConfiguration}
          ImageLoader={ImageLoader}
        />
      ) : (
        <MultipleFacetView
          filterRows={filterRows}
          inverse={inverse}
          isOptionSelected={isOptionSelected}
          onFilterClick={onFilterClick}
          mode={mode}
          onView={onView ?? (() => {})}
          ImageLoader={ImageLoader}
        />
      )}

      {/* Button */}
      {button && (
        <div className={buttonContainerVariants()}>
          <Button
            cta={{
              text: button.text,
              variant: inverse ? "white" : "primary",
              size: button.size || "medium",
              leadingIcon: button.leadingIcon,
              trailingIcon: button.trailingIcon,
            }}
            onClick={onButtonClick}
            disabled={disabledButton}
          />
        </div>
      )}
    </div>
  );
};

export default InlineSliderFilter;
export type {
  ButtonConfig,
  FilterItem,
  FilterRow,
  InlineSliderFilterProps,
  SliderConfiguration,
} from "./types";
