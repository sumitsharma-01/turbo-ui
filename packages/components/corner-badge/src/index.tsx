import React from "react";
import type {
  CornerBadgeProps,
  CornerBadgeVariant,
  CornerBadgeSize,
} from "./types";
import {
  cornerBadgeClass,
  cornerBadgeIconClass,
  cornerBadgeTailClass,
} from "./styles";

const BadgeTail: React.FC<{
  variant: CornerBadgeVariant;
  size: CornerBadgeSize;
}> = ({ variant, size }) => {
  const height = size === "small" ? 18 : 20;
  return (
    <svg
      viewBox={`0 0 24 ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cornerBadgeTailClass({ variant, size })}
      preserveAspectRatio="none"
    >
      <path
        d="M0 20L0.384775 20C6.41268 20 11.6528 15.8632 13.0521 10C14.4514 4.13675 19.6916 2.37097e-05 25.7195 2.53021e-05L26.6667 2.52193e-05L-1.74846e-06 2.11928e-06L0 20Z"
        fill="currentColor"
      />
    </svg>
  );
};

const CornerBadge: React.FC<CornerBadgeProps> = ({
  title,
  leftIcon,
  variant = "primary",
  size = "large",
}) => {
  return (
    <div className="flex items-center">
      <div className={cornerBadgeClass({ variant, size })}>
        {leftIcon && (
          <i className={`${leftIcon} ${cornerBadgeIconClass({ size })}`} />
        )}
        {title}
      </div>
      <BadgeTail variant={variant} size={size} />
    </div>
  );
};

export default CornerBadge;
export type {
  CornerBadgeProps,
  CornerBadgeVariant,
  CornerBadgeSize,
} from "./types";
