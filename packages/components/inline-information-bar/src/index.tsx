import React from "react";
import { cn } from "@/utils/cn";
import { containerVariants, labelVariants } from "./styles";

export interface InlineInformationBarProps {
  /** Information text to display */
  text?: string;
  /** Leading icon name (optional) */
  leadingIcon?: string;
  /** Leading icon size (optional, defaults to 'base'). Values: 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl' */
  leadingIconSize?:
    | "xs"
    | "sm"
    | "base"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl";
  /** Trailing icon name (optional) */
  trailingIcon?: string;
  /** Trailing icon size (optional, defaults to 'base'). Values: 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl' */
  trailingIconSize?:
    | "xs"
    | "sm"
    | "base"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl";
  /** Background color (hex, rgb, rgba, or CSS color name) */
  backgroundColor?: string;
  /** Linear gradient string (e.g., 'linear-gradient(180deg, #ff0000, #0000ff)') */
  backgroundGradient?: string;
  /** Background image URL */
  backgroundImage?: string;
  /** Additional CSS classes */
  className?: string;
}

const InlineInformationBar: React.FC<InlineInformationBarProps> = ({
  text = "Text information here 11px",
  leadingIcon,
  leadingIconSize = "base",
  trailingIcon,
  trailingIconSize = "base",
  backgroundColor,
  backgroundGradient,
  backgroundImage,
  className,
}) => {
  const getBackgroundStyle = (): React.CSSProperties => {
    const style: React.CSSProperties = {};

    if (backgroundImage) {
      style.backgroundImage = `url(${backgroundImage})`;
      style.backgroundSize = "cover";
      style.backgroundPosition = "center";
      style.backgroundRepeat = "no-repeat";
    } else if (backgroundGradient) {
      style.background = backgroundGradient;
    } else if (backgroundColor) {
      style.backgroundColor = backgroundColor;
    }

    return style;
  };

  return (
    <div
      className={cn(containerVariants(), className)}
      style={getBackgroundStyle()}
      data-name="Inline Information Bar"
    >
      {leadingIcon && leadingIcon.trim().length > 0 && (
        <div
          className="shrink-0 size-160 flex items-center justify-center"
          data-name="placeholder, generate"
        >
          <i
            className={cn(leadingIcon, `icon-${leadingIconSize}`, "text-white")}
          />
        </div>
      )}
      <p className={cn(labelVariants())}>{text}</p>
      {trailingIcon && trailingIcon.trim().length > 0 && (
        <div
          className="shrink-0 size-160 flex items-center justify-center"
          data-name="placeholder, generate"
        >
          <i
            className={cn(
              trailingIcon,
              `icon-${trailingIconSize}`,
              "text-white",
            )}
          />
        </div>
      )}
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default InlineInformationBar;
