import React from "react";
import type { TransparentHeaderProps } from "./types";
import { transparentHeaderVariants } from "./styles";
import IconButton from "@cspl/icon-button";

const TransparentHeader: React.FC<TransparentHeaderProps> = ({
  leftIcon,
  rightIcon,
  onLeftIconClick,
  onRightIconClick,
  background,
}) => {
  return (
    <div className={transparentHeaderVariants} style={{ background }}>
      {/* Left Icon */}
      {leftIcon && (
        <IconButton
          icon={`${leftIcon} text-white-500`}
          iconSize="xl"
          onClick={onLeftIconClick}
          ariaLabel="Left action"
          showBorder={true}
          theme="light"
        />
      )}

      {/* Spacer for center alignment when only one icon is present */}
      <div className="flex-1" />

      {/* Right Icon */}
      {rightIcon && (
        <IconButton
          icon={`${rightIcon} text-white-500`}
          iconSize="xl"
          onClick={onRightIconClick}
          ariaLabel="Right action"
          showBorder={true}
          theme="light"
        />
      )}
    </div>
  );
};

// Export types for external use
export type { TransparentHeaderProps } from "./types";

// Default export for convenience (still tree-shakable)
export default TransparentHeader;
