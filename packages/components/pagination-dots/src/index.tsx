import React, { useMemo } from "react";
import { cn } from "@/utils/cn";
import { Modes, type Mode } from "@/utils/mode";

export interface PaginationDotsProps {
  total: number;
  current: number;
  onDotClick: (index: number) => void;
  theme?: Mode;
  maxVisibleDots?: number;
  className?: string;
}

const PaginationDots: React.FC<PaginationDotsProps> = ({
  total,
  current,
  onDotClick,
  theme = Modes.Light,
  maxVisibleDots = 7,
  className,
}) => {
  const isDark = theme === Modes.Dark;

  // Calculate visible dots with sliding window
  const visibleDots = useMemo(() => {
    if (total <= maxVisibleDots) {
      return {
        start: 0,
        list: Array.from({ length: total }, (_, i) => i),
        end: total,
      };
    }

    const halfWindow = Math.floor(maxVisibleDots / 2);
    let start = Math.max(0, current - halfWindow);
    const end = Math.min(total, start + maxVisibleDots);

    // Adjust start if we're near the end
    if (end === total) {
      start = Math.max(0, total - maxVisibleDots);
    }

    return {
      start,
      list: Array.from({ length: end - start }, (_, i) => start + i),
      end,
    };
  }, [total, current, maxVisibleDots]);

  if (total <= 1) return null;

  return (
    <nav
      className={cn(
        "flex justify-center items-center gap-80 py-120 pointer-events-none",
        className,
      )}
      role="navigation"
      aria-label="Carousel pagination"
    >
      {/* Show truncation indicator at start */}
      {visibleDots.start > 0 && (
        <span
          className={cn(
            "w-60 h-60 rounded-full transition-all duration-200",
            isDark ? "bg-white-alpha-30" : "bg-neutral-300",
          )}
          aria-hidden="true"
        />
      )}

      {visibleDots.list.map((dotIndex) => {
        const isActive = dotIndex === current;
        return (
          <button
            key={dotIndex}
            type="button"
            onClick={() => onDotClick(dotIndex)}
            className={cn(
              "rounded-full transition-all duration-300 pointer-events-auto focus:outline-none focus:ring-2 focus:ring-offset-1",
              isActive
                ? cn(
                    "w-200 h-60",
                    isDark
                      ? "bg-white-500 focus:ring-white-500"
                      : "bg-neutral-900 focus:ring-neutral-900",
                  )
                : cn(
                    "w-60 h-60 hover:opacity-70 cursor-pointer",
                    isDark ? "bg-white-alpha-50" : "bg-neutral-300",
                  ),
            )}
            aria-label={`Go to slide ${dotIndex + 1}`}
            aria-current={isActive ? "page" : undefined}
          />
        );
      })}

      {/* Show truncation indicator at end */}
      {visibleDots.end < total && (
        <span
          className={cn(
            "w-60 h-60 rounded-full transition-all duration-200",
            isDark ? "bg-white-alpha-30" : "bg-neutral-300",
          )}
          aria-hidden="true"
        />
      )}
    </nav>
  );
};

PaginationDots.displayName = "PaginationDots";

export default PaginationDots;
