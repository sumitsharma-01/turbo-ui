import React, { useState, useRef, useEffect } from "react";
import type { HotLinkBarProps } from "./types";
import { MegaMenu } from "./mega-menu";
import {
  hotLinkBarContainerVariants,
  hotLinkBarVariants,
  hotLinkTextVariants,
} from "./hot-link-bar.styles";
import { Modes } from "@/utils/mode";
import { cn } from "@/utils/cn";

export const HotLinkBar: React.FC<
  HotLinkBarProps & { theme: typeof Modes.Dark | typeof Modes.Light }
> = ({
  links,
  theme,
  isScrolled = false,
  showHomeTabOnScroll = false,
  activeIndex,
  isActivityPanelOpen = false,
}) => {
  const [activeMegaMenuIndex, setActiveMegaMenuIndex] = useState<number | null>(
    null,
  );
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 });
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const handleLinkMouseEnter = (idx: number, hasMegaMenu: boolean) => {
    // Don't open mega menu if activity panel is open
    if (isActivityPanelOpen) {
      return;
    }

    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }

    if (hasMegaMenu) {
      setActiveMegaMenuIndex(idx);
    } else {
      setActiveMegaMenuIndex(null);
    }
  };

  const handleLinkMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActiveMegaMenuIndex(null);
    }, 200);
    setHoverTimeout(timeout);
  };

  const handleMegaMenuMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
  };

  const handleMegaMenuMouseLeave = () => {
    setActiveMegaMenuIndex(null);
  };

  const displayedLinks = (links || []).filter((l) => {
    if (l?.showAfterScroll) {
      return showHomeTabOnScroll ? !!isScrolled : true;
    }
    return true;
  });

  // Update indicator position when activeIndex or displayedLinks change
  useEffect(() => {
    if (isScrolled && activeIndex !== undefined && activeIndex >= 0) {
      // Use requestAnimationFrame to ensure DOM has updated
      requestAnimationFrame(() => {
        const activeLink = linkRefs.current[activeIndex];
        if (activeLink) {
          const { offsetWidth, offsetLeft } = activeLink;
          setIndicatorStyle({ width: offsetWidth, left: offsetLeft });
        }
      });
    }
  }, [activeIndex, isScrolled, displayedLinks]);

  return (
    <div
      className={cn(
        `relative ${hotLinkBarContainerVariants({ theme, isScrolled })}`,
        !isScrolled && "border-b border-[#FFFFFF66]",
      )}
      data-testid="hot-link-bar-container"
    >
      <div
        className={`${hotLinkBarVariants({ theme, isScrolled })} relative`}
        data-testid="hot-link-bar"
      >
        {displayedLinks?.map((link, idx) => (
          <a
            key={idx}
            ref={(el) => (linkRefs.current[idx] = el)}
            href={link?.url || "#"}
            className={`${hotLinkTextVariants({ theme, isScrolled })} relative z-10`}
            onMouseEnter={() =>
              handleLinkMouseEnter(
                idx,
                !!(link?.megaMenu && link.megaMenu.length > 0),
              )
            }
            onMouseLeave={handleLinkMouseLeave}
            data-testid={`hot-link-${idx}`}
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1">
                {link?.label}
                {link?.megaMenu && link.megaMenu.length > 0 && (
                  <i
                    className={`chevron-right-outline ${
                      idx === activeMegaMenuIndex ? "-rotate-90" : "rotate-90"
                    }`}
                  ></i>
                )}
              </div>
            </div>
          </a>
        ))}

        {/* Sliding Indicator */}
        {isScrolled && activeIndex !== undefined && activeIndex >= 0 && (
          <div
            className="absolute bottom-0 h-1 bg-brand-blue-300 rounded-t transition-all duration-100 ease-out"
            style={{
              width: `${indicatorStyle.width}px`,
              left: `${indicatorStyle.left}px`,
            }}
          />
        )}
      </div>

      {/* Gradient Divider - shown when scrolled */}
      {isScrolled && (
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(255, 255, 255, 0.20) 0%, rgba(144, 161, 185, 0.20) 49.52%, rgba(255, 255, 255, 0.20) 100%)",
          }}
          data-testid="hot-link-divider"
        />
      )}

      {/* Render active mega menu */}
      {activeMegaMenuIndex !== null &&
        activeMegaMenuIndex >= 0 &&
        displayedLinks[activeMegaMenuIndex] &&
        displayedLinks[activeMegaMenuIndex]?.megaMenu &&
        displayedLinks[activeMegaMenuIndex].megaMenu!.length > 0 && (
          <MegaMenu
            sections={displayedLinks[activeMegaMenuIndex].megaMenu!}
            isOpen={true}
            onMouseEnter={handleMegaMenuMouseEnter}
            onMouseLeave={handleMegaMenuMouseLeave}
          />
        )}
    </div>
  );
};
