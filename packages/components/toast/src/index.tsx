import React, { useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  toastOverlayVariants,
  toastVariants,
  toastTextVariants,
  toastIconButtonVariants,
  toastLeftIconVariants,
  toastIconVariants,
} from "./styles";
import type { ToastProps, ToastPortalProps } from "./types";

const ToastPortal: React.FC<ToastPortalProps> = ({ id, children }) => {
  // Create or get container immediately
  const containerRef = useRef<HTMLElement | null>(
    (() => {
      /* istanbul ignore next */
      if (typeof document === "undefined") return null; // SSR safety

      let element = document.getElementById(id);
      if (!element) {
        element = document.createElement("div");
        element.setAttribute("id", id);
        document.body.appendChild(element);
      }
      return element;
    })(),
  );

  // If container isn't ready (SSR), render nothing
  /* istanbul ignore next */
  if (!containerRef.current) return null;

  return createPortal(children, containerRef.current);
};

const Toast: React.FC<ToastProps> = ({
  text,
  leftIcon,
  rightIcon,
  leftIconClick,
  rightIconClick,
  autoDismiss = true,
  dismissDelay = 4000,
  isOpen = false,
  onClose,
  id = "toast-portal",
  maxWidth = "90vw",
  lineClamp = 1,
}) => {
  // Handle auto-dismiss timer
  useEffect(() => {
    if (!isOpen || !autoDismiss) return;

    const timer = setTimeout(() => {
      onClose?.();
    }, dismissDelay);

    return () => clearTimeout(timer);
  }, [isOpen, autoDismiss, dismissDelay, onClose]);

  // Handle left icon click
  const handleLeftIconClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    leftIconClick?.();
  };

  // Handle right icon click
  const handleRightIconClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    rightIconClick?.();
  };

  if (!isOpen) return null;

  const toastContent = (
    <div className={toastOverlayVariants}>
      <div
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className={toastVariants}
        style={{ maxWidth }}
      >
        {/* Left Icon */}
        {leftIcon && (
          <div
            className={toastLeftIconVariants}
            onClick={leftIconClick ? handleLeftIconClick : undefined}
            role={leftIconClick ? "button" : undefined}
            aria-label={leftIconClick ? "Left action" : undefined}
          >
            <span className={`${toastIconVariants} ${leftIcon}`} />
          </div>
        )}

        {/* Text Content */}
        <div className={`${toastTextVariants} line-clamp-${lineClamp}`}>
          {text}
        </div>

        {/* Right Icon */}
        {rightIcon && (
          <button
            type="button"
            className={toastIconButtonVariants}
            onClick={rightIconClick ? handleRightIconClick : undefined}
            disabled={!rightIconClick}
            aria-label={rightIconClick ? "Right action" : "Action"}
          >
            <span className={`${toastIconVariants} ${rightIcon}`} />
          </button>
        )}
      </div>
    </div>
  );

  return <ToastPortal id={id}>{toastContent}</ToastPortal>;
};

// Default export for convenience (still tree-shakable)
export default Toast;
export type { ToastProps } from "./types";
