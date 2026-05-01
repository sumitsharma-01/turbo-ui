/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import Chip, { type ChipProps } from "./index";

const shimmerStyle: React.CSSProperties = {
  background: "linear-gradient(90deg, #e2e8f0 0%, #f1f5f9 50%, #e2e8f0 100%)",
  backgroundSize: "200% 100%",
  animation: "skeleton-shimmer 1.2s ease-in-out infinite",
};

const ChipSkeleton: React.FC<Partial<ChipProps> & { className?: string }> = ({
  size = "default",
  className,
  ...chipProps
}) => {
  const radiusClass = size === "large" ? "rounded-110" : "rounded-80";
  return (
    <div className={cn("relative inline-flex", className)}>
      <Chip {...chipProps} disabled size={size} />
      <div
        className={cn("absolute inset-0 pointer-events-none", radiusClass)}
        style={shimmerStyle}
      />
    </div>
  );
};

type ChipFallbackProps = Partial<ChipProps>;

const ChipFallback: React.FC<ChipFallbackProps> = ({
  size = "default",
  ...chipProps
}) => {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@keyframes skeleton-shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }",
        }}
      />
      <ChipSkeleton size={size} {...chipProps} />
    </>
  );
};

export default ChipFallback;
