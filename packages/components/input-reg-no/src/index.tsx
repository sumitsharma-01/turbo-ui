/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import {
  containerVariants,
  labelVariants,
  subContainerVariants,
  helperTextVariants,
  inputWrapperVariants,
  inputVariants,
  leftSlotVariants,
  rightSlotVariants,
} from "./styles";

const ScrewIcon: React.FC<{
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  screwIcon: string;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}> = ({ position, screwIcon, ImageLoader }) => {
  const positionClasses = {
    "top-left": "top-1 left-1",
    "top-right": "top-1 right-1",
    "bottom-left": "bottom-1 left-1",
    "bottom-right": "bottom-1 right-1",
  };

  return (
    <div
      className={cn(
        "absolute",
        positionClasses[position],
        "w-2 h-2 pointer-events-none flex items-center justify-center",
      )}
    >
      {ImageLoader ? (
        <div className="w-1.5 h-1.5 shrink-0 overflow-hidden flex items-center justify-center">
          <ImageLoader
            src={screwIcon}
            alt="screw"
            fill={false}
            width={6}
            height={6}
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <img src={screwIcon} alt="screw" className="w-1.5 h-1.5" />
      )}
    </div>
  );
};
export interface InputRegNoProps {
  inputRef?: React.RefObject<HTMLInputElement>;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  leftIcon?: string;
  leftImage?: string;
  leftBgColor?: string;
  rightIcon?: string;
  isDisabled?: boolean;
  error?: boolean;
  value?: string;
  leftIconClick?: () => void;
  rightIconClick?: () => void;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  className?: string;
  screwIcon?: string;
  /** Optional custom image loader for screw icon image */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

const InputRegNo: React.FC<InputRegNoProps> = ({
  inputRef,
  label,
  placeholder,
  helperText,
  errorMessage,
  leftIcon,
  leftImage,
  rightIcon,
  leftBgColor,
  isDisabled = false,
  error = false,
  value = "",
  leftIconClick,
  rightIconClick,
  onChange,
  onFocus,
  onBlur,
  className,
  screwIcon,
  ImageLoader,
}) => {
  const leftBgColorClass = leftBgColor
    ? `bg-${leftBgColor}`
    : "bg-lego-color-surface-brand-primary-rest";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value.replace(/[^A-Za-z0-9]/g, "");
    onChange?.({ ...e, target: { ...e.target, value: newValue } });
  };

  return (
    <div className={cn(containerVariants())}>
      {label && <label className={cn(labelVariants())}>{label}</label>}

      <div className={cn(subContainerVariants())}>
        <div
          className={cn(
            inputWrapperVariants({ disabled: isDisabled, error }),
            screwIcon && "relative",
          )}
        >
          {screwIcon && (
            <>
              <ScrewIcon
                position="top-left"
                screwIcon={screwIcon}
                ImageLoader={ImageLoader}
              />
              <ScrewIcon
                position="top-right"
                screwIcon={screwIcon}
                ImageLoader={ImageLoader}
              />
              <ScrewIcon
                position="bottom-left"
                screwIcon={screwIcon}
                ImageLoader={ImageLoader}
              />
              <ScrewIcon
                position="bottom-right"
                screwIcon={screwIcon}
                ImageLoader={ImageLoader}
              />
            </>
          )}
          {leftIcon ? (
            <div
              className={cn(leftSlotVariants(), leftBgColorClass)}
              onClick={leftIconClick}
              role={leftIconClick ? "button" : undefined}
            >
              <i className={cn(leftIcon, "text-2xs")} />
              {!!leftImage && (
                <img src={leftImage} alt="Ind image" className="h-110" />
              )}
            </div>
          ) : null}

          <input
            ref={inputRef}
            className={cn(
              inputVariants({
                disabled: isDisabled,
              }),
              className,
            )}
            placeholder={placeholder}
            disabled={isDisabled}
            value={value}
            type="text"
            pattern="[A-Za-z0-9]*"
            onChange={handleChange}
            onFocus={onFocus}
            onBlur={onBlur}
          />

          {rightIcon ? (
            <div
              className={cn(rightSlotVariants())}
              onClick={rightIconClick}
              role={rightIconClick ? "button" : undefined}
            >
              <i className={cn(rightIcon, "text-xl")} />
            </div>
          ) : null}
        </div>

        {(error && errorMessage) || helperText ? (
          <div className={helperTextVariants({ error })}>
            {(error && errorMessage) || helperText}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default InputRegNo;
