import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/utils/cn";
import Tooltip from "@cspl/tooltip";
import type { RangeInputProps } from "./types";
import { DollarOutlineIcon, DirhamOutlineIcon } from "./icons";

const RangeInput: React.FC<RangeInputProps> = ({
  label,
  value,
  min,
  max,
  step,
  prefix = "",
  suffix = "",
  icon,
  showTooltip = false,
  tooltipText,
  onChange,
  className,
  hideInput = false,
}) => {
  const [inputValue, setInputValue] = useState(value.toString());
  const inputRef = useRef<HTMLInputElement>(null);

  // Helper function to render the appropriate icon
  const renderIcon = () => {
    /* istanbul ignore if */
    if (!icon) return null;

    switch (icon) {
      case "currency-dollar-money-filled":
        return (
          <div className="size-240">
            <DollarOutlineIcon className="w-full h-full" />
          </div>
        );
      case "currency-dirham-money-filled":
        return (
          <div className="size-240">
            <DirhamOutlineIcon className="w-full h-full" />
          </div>
        );
      default:
        // Use existing icon font for rupees and other icons
        return <i className={cn(icon, "text-slate-900 text-fs-240")} />;
    }
  };

  // Sync internal state with prop changes
  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    onChange(newValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, "");
    setInputValue(rawValue);
  };

  const handleInputBlur = () => {
    let numValue = parseFloat(inputValue);
    if (isNaN(numValue)) {
      numValue = min;
    } else {
      numValue = Math.max(min, Math.min(max, numValue));
    }
    onChange(numValue);
    setInputValue(numValue.toString());
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      inputRef.current?.blur();
    }
  };

  // Calculate percentage for slider fill
  const percentage = ((value - min) / (max - min)) * 100;

  // Format display value
  const formatValue = (val: number): string => {
    const formatted = val.toLocaleString("en-US");
    return `${prefix}${formatted}${suffix}`;
  };

  // Generate range markers (6 points)
  const generateMarkers = () => {
    const markers = [];
    for (let i = 0; i < 6; i++) {
      markers.push(
        <div
          key={i}
          className="flex h-80 items-center justify-center relative shrink-0 w-0"
        >
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-80">
              <div className="absolute inset-[-0.5px_0]">
                <svg
                  width="8"
                  height="1"
                  viewBox="0 0 8 1"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0"
                    y1="0.5"
                    x2="8"
                    y2="0.5"
                    className="stroke-slate-200"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>,
      );
    }
    return markers;
  };

  return (
    <div className={cn("flex flex-col gap-100 items-start w-full", className)}>
      {/* Label and Input Row */}
      <div className="flex gap-80 items-center w-full">
        <div className="flex flex-1 gap-40 h-240 items-center min-h-px min-w-px">
          <p className="font-medium text-fs-150 text-slate-900 md:text-base">
            {label}
          </p>
          {showTooltip && tooltipText && (
            <Tooltip content={tooltipText}>
              <i className="info-outline text-slate-400 text-fs-240" />
            </Tooltip>
          )}
        </div>
        {!hideInput && (
          <div className="flex flex-col gap-60 items-start justify-center w-1260 shrink-0">
            <div className="bg-white border border-slate-300 border-solid flex gap-0 h-400 items-center p-80 relative rounded-120 shadow-input w-full">
              {icon && (
                <div className="flex gap-0 items-start pl-40 pr-0 py-0 relative shrink-0">
                  <div className="overflow-clip relative size-240">
                    {renderIcon()}
                  </div>
                </div>
              )}
              <div className="flex flex-1 gap-0 items-center justify-end min-h-px min-w-px px-80 py-20 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  onKeyDown={handleInputKeyDown}
                  className="font-normal leading-140 text-fs-140 text-slate-900 text-right bg-transparent border-none outline-none w-full md:text-sm"
                  aria-label={label}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Slider Widget */}
      <div className="flex flex-col gap-60 items-start w-full">
        {/* Slider Track */}
        <div className="flex items-start relative w-full">
          <div className="bg-slate-200 flex-1 h-80 min-h-px min-w-px relative rounded-full">
            <div
              className="absolute bg-brand-blue-300 inset-0 rounded-full"
              style={{
                right: `${100 - percentage}%`,
              }}
            >
              {/* Slider Handle */}
              <div className="absolute right-[-13px] top-1/2 translate-y-[-50%]">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g filter="url(#filter0_dd_slider_handle)">
                    <circle cx="13" cy="12" r="10" className="fill-white-500" />
                    <circle
                      cx="13"
                      cy="12"
                      r="9.5"
                      className="stroke-slate-300"
                    />
                  </g>
                  <path
                    d="M10 9L10 15"
                    className="stroke-slate-200"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13 8L13 16"
                    className="stroke-slate-200"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 9L16 15"
                    className="stroke-slate-200"
                    strokeLinecap="round"
                  />
                  <defs>
                    <filter
                      id="filter0_dd_slider_handle"
                      x="0"
                      y="0"
                      width="26"
                      height="26"
                      filterUnits="userSpaceOnUse"
                      colorInterpolationFilters="sRGB"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy="1" />
                      <feGaussianBlur stdDeviation="1" />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.0705882 0 0 0 0 0.0705882 0 0 0 0 0.0901961 0 0 0 0.06 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow"
                      />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy="1" />
                      <feGaussianBlur stdDeviation="1.5" />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.0705882 0 0 0 0 0.0705882 0 0 0 0 0.0901961 0 0 0 0.1 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="effect1_dropShadow"
                        result="effect2_dropShadow"
                      />
                      <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect2_dropShadow"
                        result="shape"
                      />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              aria-label={label}
            />
          </div>
        </div>

        {/* Range Markers */}
        <div className="flex items-center justify-between w-full">
          {generateMarkers()}
        </div>

        {/* Min/Max Labels */}
        <div className="flex font-medium items-center justify-between leading-none text-fs-110 text-slate-400 text-center w-full whitespace-nowrap">
          <div className="flex flex-col justify-center">
            <p className="leading-170">{formatValue(min)}</p>
          </div>
          <div className="flex flex-col justify-center">
            <p className="leading-170">{formatValue(max)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RangeInput;
