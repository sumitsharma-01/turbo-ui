import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
import IconButton from "@cspl/icon-button";

export interface BuLandingHeaderProps {
  title?: string;
  leftIcon?: string;
  rightIcon?: string;
  onLeftIconClick?: () => void;
  onRightIconClick?: () => void;
  titleAlignment?: "left" | "center";
  backgroundColor?: string;
  className?: string;
  theme?: "dark" | "light";
  showBorder?: boolean;
}

const buLandingHeaderVariants = cva(
  "inline-flex items-center w-full px-120 py-80",
  {
    variants: {},
    defaultVariants: {},
  },
);

const BuLandingHeader: React.FC<BuLandingHeaderProps> = ({
  title,
  leftIcon,
  rightIcon,
  onLeftIconClick,
  onRightIconClick,
  titleAlignment = "center",
  backgroundColor,
  className,
  theme,
  showBorder = true,
}) => {
  const combinedStyle: React.CSSProperties = {
    ...(backgroundColor && { backgroundColor }),
  };

  return (
    <header
      className={cn(buLandingHeaderVariants(), className)}
      style={combinedStyle}
      role="banner"
    >
      {leftIcon ? (
        <div className="flex items-center shrink-0 mr-2">
          <IconButton
            theme={theme}
            onClick={onLeftIconClick}
            showBorder={showBorder}
          >
            <span className={cn(leftIcon, "w-5 h-5 text-fs-200")} />
          </IconButton>
        </div>
      ) : null}

      {title ? (
        <div
          className={cn(
            "flex items-center min-w-0 overflow-hidden flex-1",
            titleAlignment === "center" ? "justify-center" : "justify-start",
          )}
        >
          <span
            className={cn(
              "text-fs-150 font-semibold truncate",
              theme === "dark" ? "text-white" : "text-slate-950",
            )}
          >
            {title}
          </span>
        </div>
      ) : leftIcon || rightIcon ? (
        <div className="flex-1" />
      ) : null}

      {rightIcon ? (
        <div className="flex items-center shrink-0 ml-auto">
          <IconButton
            theme={theme}
            onClick={onRightIconClick}
            showBorder={showBorder}
          >
            <span className={cn(rightIcon, "w-5 h-5 text-fs-200")} />
          </IconButton>
        </div>
      ) : leftIcon && titleAlignment === "center" ? (
        <div
          className="flex items-center shrink-0 ml-auto invisible"
          data-testid="right-placeholder"
        >
          <IconButton>
            <span className="w-5 h-5 text-fs-200" />
          </IconButton>
        </div>
      ) : null}
    </header>
  );
};

// Default export for convenience (still tree-shakable)
export default BuLandingHeader;
