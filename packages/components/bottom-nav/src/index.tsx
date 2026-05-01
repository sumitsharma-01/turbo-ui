"use client";

import React, { useState, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";
import useScrollDirection from "@/utils/use-scroll-direction";
import styles from "./index.module.css";

// Types and Interfaces
export interface NavItem {
  id: string;
  label: string;
  icon: string; // TTF icon class name (e.g., 'icon-home', 'fa-home', etc.)
  /** Icon class for selected/active state. Defaults to `icon` when not set. */
  selectedIcon?: string;
  /** Color for non-active state. When set, overrides theme default. */
  color?: string;
  /** Color for active/selected state. When set, overrides theme default. */
  selectedColor?: string;
  /** URL for the nav item. When provided, renders as an `<a>` tag for SEO crawlability. */
  href?: string;
}

export interface BottomNavProps extends VariantProps<typeof bottomNavVariants> {
  navItems?: NavItem[];
  activeTab?: string;
  onTabChange?: (tabId: string, e: React.MouseEvent) => void;
  theme?: "light" | "dark";
  hideOnScroll?: boolean;
  className?: string;
}

// CVA Variants for Bottom Navigation
const bottomNavVariants = cva(
  "fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ease-out will-change-transform",
  {
    variants: {
      theme: {
        light: "bg-white border-t border-gray-200",
        dark: "bg-slate-900 border-t border-slate-700",
      },
      isHidden: {
        true: "translate-y-full",
        false: "translate-y-0",
      },
    },
    defaultVariants: {
      theme: "light",
      isHidden: false,
    },
  },
);

const navContainerVariants = cva("flex justify-between items-center relative");

const navItemVariants = cva(
  "flex flex-col items-center justify-center gap-1 h-[61px] transition-colors duration-200 cursor-pointer border-none bg-transparent no-underline relative flex-1",
  {
    variants: {
      theme: {
        light: "",
        dark: "",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const activeIndicatorVariants = cva(
  "absolute -top-px left-1/2 -translate-x-1/2 w-full h-0.5 rounded-sm",
  {
    variants: {
      theme: {
        light:
          "bg-gradient-to-r from-slate-200 via-brand-blue-300 to-slate-200",
        dark: "bg-gradient-to-r from-slate-600 via-brand-blue-300 to-slate-600",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const navIconVariants = cva("w-6 h-6 mb-1 transition-colors duration-200", {
  variants: {
    theme: {
      light: "",
      dark: "",
    },
    active: {
      true: "",
      false: "",
    },
  },
  compoundVariants: [
    {
      theme: "light",
      active: true,
      className: "text-brand-blue-300",
    },
    {
      theme: "light",
      active: false,
      className: "text-gray-400",
    },
    {
      theme: "dark",
      active: true,
      className: "text-brand-blue-300",
    },
    {
      theme: "dark",
      active: false,
      className: "text-gray-400",
    },
  ],
  defaultVariants: {
    theme: "light",
    active: false,
  },
});

const navLabelVariants = cva(
  "text-xs font-semibold leading-[130%] transition-colors duration-200 text-center",
  {
    variants: {
      theme: {
        light: "",
        dark: "",
      },
      active: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        theme: "light",
        active: true,
        className: "text-brand-blue-300",
      },
      {
        theme: "light",
        active: false,
        className: "text-slate-400",
      },
      {
        theme: "dark",
        active: true,
        className: "text-brand-blue-300",
      },
      {
        theme: "dark",
        active: false,
        className: "text-slate-400",
      },
    ],
    defaultVariants: {
      theme: "light",
      active: false,
    },
  },
);

// Main BottomNav Component
const BottomNav: React.FC<BottomNavProps> = ({
  navItems = [],
  activeTab = "home",
  onTabChange,
  theme = "light",
  hideOnScroll = true,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const scrollDirection = useScrollDirection(10);

  useEffect(() => {
    if (hideOnScroll) {
      setIsVisible(scrollDirection);
    }
  }, [scrollDirection, hideOnScroll]);

  const shouldHide = hideOnScroll && !isVisible;

  return (
    <nav
      className={cn(
        bottomNavVariants({
          theme,
          isHidden: shouldHide,
        }),
        className,
      )}
    >
      <div className={navContainerVariants()}>
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const iconClass = isActive
            ? (item.selectedIcon ?? item.icon)
            : item.icon;
          const itemColor = isActive ? item.selectedColor : item.color;
          const useCustomColor = itemColor != null;

          const itemClassName = navItemVariants({ theme });

          const children = (
            <>
              {isActive && (
                <div
                  className={
                    item.selectedColor
                      ? cn(
                          styles.indicator,
                          theme === "dark"
                            ? styles.indicatorGradientDark
                            : styles.indicatorGradientLight,
                        )
                      : activeIndicatorVariants({ theme })
                  }
                  style={
                    item.selectedColor
                      ? { ["--indicator-via" as string]: item.selectedColor }
                      : undefined
                  }
                />
              )}
              <i
                className={cn(
                  iconClass,
                  navIconVariants({
                    theme,
                    active: isActive,
                  }),
                )}
                style={useCustomColor ? { color: itemColor } : undefined}
              />
              <span
                className={navLabelVariants({
                  theme,
                  active: isActive,
                })}
                style={useCustomColor ? { color: itemColor } : undefined}
              >
                {item.label}
              </span>
            </>
          );

          return item.href ? (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => onTabChange?.(item.id, e)}
              className={itemClassName}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {children}
            </a>
          ) : (
            <button
              key={item.id}
              onClick={(e) => onTabChange?.(item.id, e)}
              className={itemClassName}
              aria-label={item.label}
              aria-pressed={isActive}
            >
              {children}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
