import React from "react";
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import IconButton from "@cspl/icon-button";
import { navigationGradients } from "./constants";

export interface NavigationArrowProps {
  direction: "left" | "right";
  onClick: () => void;
  theme?: Mode;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
  showShadow?: boolean;
  showGradient?: boolean;
}

const NavigationArrow: React.FC<NavigationArrowProps> = ({
  direction,
  onClick,
  theme = Modes.Light,
  className,
  disabled = false,
  ariaLabel,
  showShadow = false,
  showGradient = true,
}) => {
  const isLeft = direction === "left";
  const isDark = theme === Modes.Dark;

  const themeGradients = isDark
    ? navigationGradients.dark
    : navigationGradients.light;
  const gradient = isLeft ? themeGradients.left : themeGradients.right;

  const defaultAriaLabel = isLeft ? "Previous slide" : "Next slide";

  return (
    <div
      className={cn(
        "flex items-center w-[80px] h-full",
        isLeft ? "justify-start" : "justify-end",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      style={showGradient ? { background: gradient } : undefined}
      onClick={disabled ? undefined : onClick}
      role="button"
      aria-label={ariaLabel || defaultAriaLabel}
      aria-disabled={disabled}
    >
      <div
        className={cn(
          "rounded-full",
          "md:h-480 md:w-480 md:flex md:items-center md:justify-center",
          isDark ? "bg-neutral-900" : "bg-white",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
          showShadow &&
            "md:bg-white-alpha-90 md:shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25),0px_2px_4px_0px_rgba(0,0,0,0.1)]",
        )}
      >
        <div>
          <IconButton
            theme={isDark ? Modes.Dark : Modes.Light}
            showBorder={false}
            disabled={disabled}
          >
            <i
              className={cn(
                "chevron-right-outline icon-2xl md:hidden",
                isLeft && "rotate-180",
              )}
            />
            <i
              className={cn(
                "chevron-large-left-outline icon-2xl hidden md:inline-block md:text-slate-500",
                !isLeft && "rotate-180",
              )}
            />
          </IconButton>
        </div>
      </div>
    </div>
  );
};

NavigationArrow.displayName = "NavigationArrow";

export default NavigationArrow;
