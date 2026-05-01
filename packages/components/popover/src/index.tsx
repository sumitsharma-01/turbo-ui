import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import {
  popoverWrapperVariants,
  popoverContainerVariants,
  popoverAnchorVariants,
  popoverContentVariants,
} from "./styles";
import { PopoverHeader } from "./popover-header";
import { PopoverFooter } from "./popover-footer";
import type { PopoverProps, PopoverTriggerProps } from "./types";

export const Popover: React.FC<PopoverProps> = ({
  isOpen,
  children,
  header,
  footer,
  anchorPosition = "center",
  showAnchor = true,
  anchorClassName,
  position = "right",
  widthClass = "w-90",
  minHeightClass = "min-h-70",
  onClose,
  excludeFromClickOutside,
  className,
  contentClassName,
  testId = "popover",
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  // Handle click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (panelRef.current?.contains(target)) {
        return;
      }

      if (excludeFromClickOutside?.current?.contains(target)) {
        return;
      }

      onClose?.();
    };

    // Delay adding listener to prevent immediate close on open click
    const timeoutId = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose, excludeFromClickOutside]);

  // Handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => document.removeEventListener("keydown", handleEscKey);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={panelRef}
      className={cn(
        popoverWrapperVariants({ position }),
        widthClass,
        className,
      )}
      data-testid={testId}
    >
      {/* Arrow anchor */}
      {showAnchor && (
        <div
          className={cn(
            popoverAnchorVariants({ position: anchorPosition }),
            anchorClassName,
          )}
          data-testid={`${testId}-anchor`}
        />
      )}

      {/* Main panel */}
      <div
        className={cn(popoverContainerVariants({ visible: isOpen }), "w-full")}
      >
        {/* Header - conditional */}
        {header && (
          <PopoverHeader
            title={header.title}
            subtitle={header.subtitle}
            actionType={header.actionType}
            onActionClick={header.onActionClick || onClose}
            linkText={header.linkText}
            className={header.className}
          />
        )}

        {/* Content area - minHeightClass (default: min-h-70 = 280px), max-h-108 (~434px) with scroll */}
        <div
          className={cn(
            popoverContentVariants(),
            minHeightClass,
            contentClassName,
          )}
          data-testid={`${testId}-content`}
        >
          {children}
        </div>

        {/* Footer - conditional */}
        {footer && (footer.primaryButton || footer.secondaryButton) && (
          <PopoverFooter
            primaryButton={footer.primaryButton}
            secondaryButton={footer.secondaryButton}
            buttonStack={footer.buttonStack}
            className={footer.className}
          />
        )}
      </div>
    </div>
  );
};

export const PopoverTrigger: React.FC<PopoverTriggerProps> = ({
  trigger,
  isOpen: controlledIsOpen,
  defaultOpen = false,
  onOpenChange,
  popoverProps = {},
  children,
  triggerClassName,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);
  const triggerRef = useRef<HTMLDivElement>(null);

  // Use controlled or uncontrolled state
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const handleToggle = () => {
    const newIsOpen = !isOpen;
    if (!isControlled) {
      setInternalIsOpen(newIsOpen);
    }
    onOpenChange?.(newIsOpen);
  };

  const handleClose = () => {
    if (!isControlled) {
      setInternalIsOpen(false);
    }
    onOpenChange?.(false);
  };

  return (
    <div ref={triggerRef} className={cn("relative", triggerClassName)}>
      {/* Trigger element */}
      <div onClick={handleToggle} className="cursor-pointer">
        {trigger}
      </div>

      {/* Popover */}
      <Popover
        isOpen={isOpen}
        onClose={handleClose}
        excludeFromClickOutside={triggerRef}
        {...popoverProps}
      >
        {children}
      </Popover>
    </div>
  );
};

export default Popover;

// Re-export sub-components for standalone use
export { PopoverHeader } from "./popover-header";
export { PopoverFooter } from "./popover-footer";

// Re-export types
export type {
  PopoverProps,
  PopoverTriggerProps,
  PopoverHeaderProps,
  PopoverFooterProps,
  PopoverButton,
  PopoverAnchorPosition,
  PopoverPosition,
  PopoverButtonStack,
  PopoverHeaderAction,
} from "./types";
