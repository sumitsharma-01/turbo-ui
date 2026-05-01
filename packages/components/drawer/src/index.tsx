import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import type { DrawerProps } from "./types";
import {
  backdropVariants,
  buttonContainerVariants,
  contentBodyVariants,
  contentVariants,
  headerVariants,
  overlayVariants,
  subtitleVariants,
  titleVariants,
} from "./styles";
import IconButton from "@cspl/icon-button";

const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  subTitle,
  children,
  buttons,
  id = "drawer-portal",
  position = "right",
  width = "512px",
}) => {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [shouldRender, setShouldRender] = useState(isOpen);

  useEffect(() => {
    let element = document.getElementById(id);
    if (!element) {
      element = document.createElement("div");
      element.setAttribute("id", id);
      document.body.appendChild(element);
    }
    setContainer(element);
  }, [id]);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!shouldRender || !container) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  const drawerContent = (
    <div
      className={cn(overlayVariants({ isOpen, position }))}
      role="dialog"
      aria-modal="true"
      data-testid="drawer-overlay"
    >
      <div
        className={backdropVariants}
        onClick={handleOverlayClick}
        data-testid="drawer-backdrop"
      />
      <div
        className={cn(contentVariants({ isOpen, position }))}
        style={{ width }}
        data-testid="drawer-wrapper"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(title || subTitle) && (
          <div className={headerVariants}>
            <div>
              {title && (
                <h2 className={cn(titleVariants({ hasSubtitle: !!subTitle }))}>
                  {title}
                </h2>
              )}
              {subTitle && <p className={cn(subtitleVariants)}>{subTitle}</p>}
            </div>
            <IconButton
              icon={`cross-large-outline text-lg text-slate-900`}
              showBorder={true}
              theme={"gray-secondary"}
              style={"rounded"}
              onClick={onClose}
            />
          </div>
        )}

        {/* Content */}
        <div className={cn(contentBodyVariants)} data-testid="drawer-body">
          {children}
        </div>

        {/* Footer Buttons */}
        {buttons && buttons.length > 0 && (
          <div
            className={cn(
              buttonContainerVariants({ buttonCount: buttons.length as 1 | 2 }),
            )}
            data-testid="drawer-buttons"
          >
            {buttons.map((button, index) => (
              <Button
                key={index}
                cta={{
                  text: button.text,
                  variant:
                    button.type === "secondary" ? "secondary" : "primary",
                  size: "large",
                }}
                disabled={button.disabled}
                onClick={button.onClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(drawerContent, container);
};

export default Drawer;
export type { DrawerProps };
