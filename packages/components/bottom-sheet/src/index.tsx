import { cn } from "@/utils/cn";
import { usePreventScroll } from "@/utils/use-prevent-scroll";
import Button from "@cspl/button";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  backdropVariants,
  buttonContainerVariants,
  closeButtonVariants,
  contentVariants,
  descriptionVariants,
  errorTextVariants,
  headerVariants,
  iconVariants,
  imageVariants,
  mediaVariants,
  overlayVariants,
  subtitleVariants,
  titleVariants,
} from "./styles";
import type { BottomSheetProps } from "./types";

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

const BottomSheet: React.FC<BottomSheetProps> = ({
  id = "portal",
  isOpen = false,
  onClose,
  media,
  title,
  subTitle,
  description,
  errorText,
  ctaFooter,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  usePreventScroll(isOpen);
  // Mount immediately when opening
  useEffect(() => {
    if (isOpen) setShouldRender(true);
  }, [isOpen]);

  // After closing animation ends, unmount
  const handleAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (!isOpen && e.currentTarget === e.target) {
      setShouldRender(false);
    }
  };

  if (!shouldRender) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  const bottomSheetContent = (
    <div
      className={cn(overlayVariants({ isOpen }))}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={backdropVariants} onClick={handleOverlayClick} />
      <div className={cn(contentVariants({ isOpen }))}>
        {/* Close button */}
        <button
          onClick={onClose}
          className={closeButtonVariants}
          aria-label="Close bottom sheet"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={iconVariants}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Media */}
        {media?.url && (
          <div className={mediaVariants}>
            <img
              className={imageVariants}
              src={media.url}
              alt={media.alt || "Bottom sheet media"}
            />
          </div>
        )}

        {/* Header */}
        {(title || subTitle) && (
          <div className={headerVariants}>
            {title && (
              <h3 className={cn(titleVariants({ hasSubtitle: !!subTitle }))}>
                {title}
              </h3>
            )}
            {subTitle && <h4 className={cn(subtitleVariants)}>{subTitle}</h4>}
          </div>
        )}

        {/* Description */}
        {description && (
          <p className={cn(descriptionVariants)}>{description}</p>
        )}

        {errorText && <p className={cn(errorTextVariants)}>{errorText}</p>}

        {/* Footer Buttons */}
        {ctaFooter?.buttons && ctaFooter.buttons.length > 0 && (
          <div
            className={cn(buttonContainerVariants({ align: ctaFooter.align }))}
          >
            {ctaFooter.buttons.map((button, index) => (
              <Button
                key={index}
                cta={{
                  text: button.text,
                  variant:
                    button.type === "SECONDARY" ? "secondary" : "primary",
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

  return <BottomSheetPortal id={id}>{bottomSheetContent}</BottomSheetPortal>;
};

export default BottomSheet;
