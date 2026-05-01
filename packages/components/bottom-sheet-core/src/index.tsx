import { cn } from "@/utils/cn";
import { usePreventScroll } from "@/utils/use-prevent-scroll";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { overlayVariants, backdropVariants, contentVariants } from "./styles";
import type { BottomSheetCoreProps } from "./types";

type BottomSheetPortalProps = {
  id: string;
  children: React.ReactNode;
};

const BottomSheetPortal: React.FC<BottomSheetPortalProps> = ({
  id,
  children,
}) => {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let element = document.getElementById(id);
    if (!element) {
      element = document.createElement("div");
      element.setAttribute("id", id);
      document.body.appendChild(element);
    }
    setContainer(element);
  }, [id]);

  return container ? createPortal(children, container) : null;
};

const BottomSheetCore: React.FC<BottomSheetCoreProps> = ({
  id = "bottom-sheet-portal",
  isOpen = false,
  onClose,
  className,
  children,
  overlayClassName,
  closeOnOverlayClick = true,
  preventScroll = true,
  onAnimationEnd,
  backDropComponent,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);

  // Prevent scroll when open
  usePreventScroll(preventScroll && isOpen);

  // Mount immediately when opening
  useEffect(() => {
    if (isOpen) setShouldRender(true);
  }, [isOpen]);

  // After closing animation ends, unmount
  const handleAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (!isOpen && e.currentTarget === e.target) {
      setShouldRender(false);
      onAnimationEnd?.();
    }
  };

  // Don't render if should not be visible
  if (!shouldRender) return null;

  // Handle overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose?.();
    }
  };

  const bottomSheetContent = (
    <div
      className={cn(overlayVariants({ isOpen }), overlayClassName)}
      onAnimationEnd={handleAnimationEnd}
    >
      {backDropComponent ? (
        backDropComponent
      ) : (
        <div className={backdropVariants} onClick={handleOverlayClick} />
      )}
      <div className={cn(contentVariants({ isOpen }), className)}>
        {children}
      </div>
    </div>
  );

  return <BottomSheetPortal id={id}>{bottomSheetContent}</BottomSheetPortal>;
};

export default BottomSheetCore;
