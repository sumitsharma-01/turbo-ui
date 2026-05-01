"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/utils/cn";
import { getIconClass } from "@cspl/theme";
import useScrollDirection from "@/utils/use-scroll-direction";
import type { BottomTabBarProps } from "./types";
import {
  containerVariants,
  tabBarVariants,
  navItemVariants,
  navIconVariants,
  navLabelVariants,
  homeIndicatorContainerVariants,
  homeIndicatorVariants,
} from "./styles";

export type { NavItem, BottomTabBarProps } from "./types";

const BottomTabBar: React.FC<BottomTabBarProps> = ({
  navItems = [],
  activeTab,
  onTabChange,
  hideOnScroll = true,
  showHomeIndicator = false,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const scrollDirection = useScrollDirection(10);

  useEffect(() => {
    if (hideOnScroll) {
      setIsVisible(scrollDirection);
    }
  }, [scrollDirection, hideOnScroll]);

  return (
    <div
      className={cn(
        containerVariants({ visible: !hideOnScroll || isVisible }),
        className,
      )}
      data-testid="bottom-tab-bar"
    >
      <nav className={tabBarVariants()}>
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const iconName =
            isActive && item.activeIcon ? item.activeIcon : item.icon;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange?.(item.id)}
              className={cn(navItemVariants({ active: isActive }))}
              aria-label={item.label}
              aria-pressed={isActive}
              type="button"
            >
              <i
                className={cn(
                  getIconClass(iconName, "2xl"),
                  navIconVariants({ active: isActive }),
                )}
              />
              <span className={navLabelVariants({ active: isActive })}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
      {showHomeIndicator && (
        <div className={homeIndicatorContainerVariants()}>
          <div className={homeIndicatorVariants()} />
        </div>
      )}
    </div>
  );
};

export { BottomTabBar };
export default BottomTabBar;
