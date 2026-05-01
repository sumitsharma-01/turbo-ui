/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";
import React from "react";
import { starClass, starRatingClass } from "../styles";

interface StarIconProps {
  filled?: boolean;
  mode?: Mode;
  onClick?: () => void;
}

const StarIcon: React.FC<StarIconProps> = ({
  filled = false,
  mode = Modes.Light,
  onClick,
}) => {
  const iconClass = filled
    ? "star-filled text-amber-400"
    : mode === Modes.Dark
      ? "star-outline text-slate-400"
      : "star-outline text-slate-300";

  return (
    <i
      className={cn(
        starClass({ mode, filled }),
        "icon",
        iconClass,
        "text-[2.75rem] leading-none",
      )}
      onClick={onClick}
      aria-hidden="true"
    />
  );
};

interface StarRatingProps {
  value?: number;
  onChange?: (value: number) => void;
  mode?: Mode;
  scale: number;
}

export const StarRating: React.FC<StarRatingProps> = ({
  value = 0,
  onChange,
  mode = Modes.Light,
  scale,
}) => {
  const handleStarClick = (index: number) => {
    onChange?.(index + 1);
  };

  return (
    <div className={cn(starRatingClass({ mode }))}>
      {Array.from({ length: scale }).map((_, index) => {
        const starNumber = index + 1;
        return (
          <StarIcon
            key={index}
            filled={starNumber <= (value || 0)}
            mode={mode}
            onClick={() => handleStarClick(index)}
          />
        );
      })}
    </div>
  );
};
