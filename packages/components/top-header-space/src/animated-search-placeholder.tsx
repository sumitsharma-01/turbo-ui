import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React from "react";

export interface AnimatedSearchPlaceholderProps {
  fixed: string;
  animated: string[];
  theme?: "light" | "dark" | "sticky";
  animationConfig?: {
    typingSpeed?: number;
    pauseDuration?: number;
    clearingSpeed?: number;
  };
  resetKey?: string | number; // Add key to trigger reset when changed
}

const animatedPlaceholderVariants = cva(
  "absolute inset-0 pointer-events-none flex items-center overflow-visible text-sm",
  {
    variants: {
      theme: {
        light: "text-slate-900",
        dark: "text-white-alpha-60 font-normal",
        sticky: "text-slate-900",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const AnimatedSearchPlaceholder: React.FC<AnimatedSearchPlaceholderProps> =
  React.memo(
    ({
      fixed,
      animated,
      theme = "light",
      animationConfig = {
        typingSpeed: 100,
        pauseDuration: 1000,
        clearingSpeed: 50,
      },
      resetKey,
    }) => {
      const {
        typingSpeed = 100,
        pauseDuration = 1000,
        clearingSpeed = 50,
      } = animationConfig;

      // Typewriter animation state
      const [currentWordIndex, setCurrentWordIndex] = React.useState(0);
      const [currentCharIndex, setCurrentCharIndex] = React.useState(0);
      const [isTyping, setIsTyping] = React.useState(true);
      const [isPaused, setIsPaused] = React.useState(false);
      const [displayText, setDisplayText] = React.useState("");

      // Memoize animation config to prevent unnecessary re-renders
      const memoizedAnimationConfig = React.useMemo(
        () => ({
          typingSpeed,
          pauseDuration,
          clearingSpeed,
        }),
        [typingSpeed, pauseDuration, clearingSpeed],
      );

      // Reset animation when resetKey changes
      React.useEffect(() => {
        if (resetKey !== undefined) {
          setCurrentWordIndex(0);
          setCurrentCharIndex(0);
          setIsTyping(true);
          setIsPaused(false);
          setDisplayText("");
        }
      }, [resetKey]);

      // Typewriter animation effect with optimized dependencies
      React.useEffect(() => {
        if (animated.length === 0) return;

        const currentWord = animated[currentWordIndex] || "";
        let timeoutId: NodeJS.Timeout;

        const handleTypingPhase = () => {
          // Typing phase
          if (currentCharIndex < currentWord.length) {
            timeoutId = setTimeout(() => {
              setDisplayText(currentWord.slice(0, currentCharIndex + 1));
              setCurrentCharIndex((prev) => prev + 1);
            }, memoizedAnimationConfig.typingSpeed);
          } else {
            // Word complete, start pause
            setIsTyping(false);
            setIsPaused(true);
          }
        };

        const handlePausePhase = () => {
          // Pause phase
          timeoutId = setTimeout(() => {
            setIsPaused(false);
          }, memoizedAnimationConfig.pauseDuration);
        };

        const handleClearingPhase = () => {
          if (currentCharIndex > 0) {
            timeoutId = setTimeout(() => {
              setCurrentCharIndex((prev) => prev - 1);
              setDisplayText(currentWord.slice(0, currentCharIndex - 1));
            }, memoizedAnimationConfig.clearingSpeed);
          } else {
            timeoutId = setTimeout(() => {
              setCurrentWordIndex((prev) => (prev + 1) % animated.length);
              setCurrentCharIndex(0);
              setDisplayText("");
              setIsTyping(true);
              setIsPaused(false);
            }, 50); // Small delay before starting next word
          }
        };

        if (isTyping) {
          handleTypingPhase();
        } else if (isPaused) {
          handlePausePhase();
        } else {
          handleClearingPhase();
        }

        return () => {
          if (timeoutId) clearTimeout(timeoutId);
        };
      }, [
        animated,
        currentWordIndex,
        currentCharIndex,
        isTyping,
        isPaused,
        memoizedAnimationConfig,
      ]);

      if (animated.length === 0) {
        return null;
      }

      return (
        <div className={cn(animatedPlaceholderVariants({ theme }))}>
          <span className="mr-1 whitespace-nowrap">{fixed}</span>
          <div className="relative h-5 flex items-center">
            <span className="whitespace-nowrap">{displayText}</span>
          </div>
        </div>
      );
    },
  );

export default AnimatedSearchPlaceholder;
