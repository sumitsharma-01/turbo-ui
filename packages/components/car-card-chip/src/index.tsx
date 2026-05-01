/* istanbul ignore file */
import type { CSSProperties, FC } from "react";
import { cn } from "@/utils/cn";
import {
  carCardChipVariants,
  chipTextVariants,
  chipIconVariants,
} from "./styles";
import type { CarCardChipProps } from "./types";

const CarCardChip: FC<CarCardChipProps> = ({
  bgColor,
  borderColor,
  content,
  size = "large",
  icon,
  showBorder = true,
  onClick,
}) => {
  const background = bgColor?.length
    ? `linear-gradient(to bottom, ${bgColor.join(", ")})`
    : undefined;
  const borderGradient =
    showBorder && borderColor?.length
      ? `linear-gradient(to right, ${borderColor.join(", ")})`
      : undefined;

  const style: CSSProperties = borderGradient
    ? {
        // Use layered backgrounds instead of `border-image` so border respects `border-radius`.
        border: "0.5px solid transparent",
        backgroundImage: `${background ?? "linear-gradient(transparent, transparent)"}, ${borderGradient}`,
        backgroundOrigin: "border-box",
        backgroundClip: "padding-box, border-box",
      }
    : {
        background: background ?? "transparent",
        border: "none",
      };

  return (
    <div
      data-testid="car-card-chip"
      className={cn(carCardChipVariants({ size }))}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        onClick?.();
      }}
    >
      {icon && (
        <img
          src={icon}
          alt={content.text}
          className={chipIconVariants({ size })}
        />
      )}
      <span
        className={chipTextVariants({ size })}
        style={{ color: content?.color }}
      >
        {content.text}
      </span>
    </div>
  );
};

export default CarCardChip;
