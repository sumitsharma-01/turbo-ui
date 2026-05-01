import React from "react";
import { cva } from "class-variance-authority";
import HeaderLayout from "@cspl/header-layout";
import type { MediaConfig } from "@/utils/content-types";

export interface MobileHeaderProps {
  headerWidget: {
    leftAction: React.ReactNode;
    rightActions: React.ReactNode[];
    theme: "light" | "dark";
    sticky?: boolean;
    logo?: MediaConfig;
    onLogoClick?: () => void;
  };
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const headerVariants = cva(
  "flex items-center justify-between w-full py-3 min-h-340 !box-content",
  {
    variants: {
      theme: {
        light: "bg-transparent",
        dark: "bg-transparent",
      },
      sticky: {
        true: "sticky top-0 z-50 transition-all duration-300 ease-in-out bg-white shadow-md",
        false: "",
      },
    },
    defaultVariants: {
      theme: "light",
      sticky: false,
    },
  },
);

const MobileHeader: React.FC<MobileHeaderProps> = ({
  headerWidget,
  ImageLoader,
}) => {
  const { leftAction, rightActions, theme, sticky, logo, onLogoClick } =
    headerWidget;

  // If logo is present, render two-layer layout (matching Figma structure)
  if (logo) {
    const logoImageProps = {
      src: logo.url,
      alt: logo.alt || "Logo",
      loading: (logo.lazy === false ? "eager" : "lazy") as "lazy" | "eager",
      className: "h-320 object-contain",
    };

    return (
      <div className="flex flex-col w-full">
        {/* Top layer: Logo and right actions (h-12 / 48px) */}
        <div className="flex items-center justify-between w-full h-12 pt-3">
          <div
            className="flex flex-1 flex-col items-start min-h-px min-w-px"
            onClick={onLogoClick}
          >
            {ImageLoader ? (
              <div className="h-320 w-1500 object-contain relative">
                <ImageLoader {...logoImageProps} />
              </div>
            ) : (
              <img {...logoImageProps} />
            )}
          </div>
          <div className="flex gap-1.5 items-center justify-end">
            {rightActions.map((action, index) => (
              <div key={index}>{action}</div>
            ))}
          </div>
        </div>
        {/* Location layer: Location selector with bottom padding */}
        <div className="flex items-center pb-2 w-full">{leftAction}</div>
      </div>
    );
  }

  // Single-row layout (original behavior)
  return (
    <HeaderLayout
      leftAction={leftAction}
      rightActions={rightActions}
      className={headerVariants({ theme, sticky })}
    />
  );
};

// Default export for convenience (still tree-shakable)
export default MobileHeader;
