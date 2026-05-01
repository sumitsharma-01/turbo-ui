import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import BottomSheetCore from "@cspl/bottom-sheet-core";
import React from "react";
import {
  buttonContainerVariants,
  closeButtonVariants,
  descriptionVariants,
  errorTextVariants,
  headerVariants,
  iconVariants,
  imageVariants,
  mediaVariants,
  titleVariants,
  contentSlotWrapperVariants,
  dragHandleVariants,
} from "./styles";
import type { SemiModalProps } from "./types";

const SemiModal: React.FC<SemiModalProps> = ({
  id = "semi-modal-portal",
  isOpen = false,
  onClose,
  media,
  title,
  description,
  contentSlot,
  ctaFooter,
  errorText,
  showDragHandle = false,
  contentSlotMaxHeight, // Deprecated prop - kept for backward compatibility, but ignored
}) => {
  // Warn developers in development mode if they're using the deprecated prop
  React.useEffect(() => {
    if (
      contentSlotMaxHeight !== undefined &&
      process.env.NODE_ENV !== "production"
    ) {
      console.warn(
        "[SemiModal] The 'contentSlotMaxHeight' prop is deprecated and will be ignored. " +
          "The modal now automatically handles height with a max of 90vh. " +
          "Please remove this prop from your code.",
      );
    }
  }, [contentSlotMaxHeight]);

  return (
    <BottomSheetCore
      id={id}
      isOpen={isOpen}
      onClose={onClose}
      className={cn("bg-white rounded-t-3xl flex flex-col max-h-[90vh]")}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className={cn(closeButtonVariants({ showDragHandle }))}
        aria-label="Close semi modal"
      >
        <i className={cn("cross-large-outline", iconVariants)} />
      </button>

      {/* Header */}
      {title && (
        <div className={headerVariants}>
          {showDragHandle && <div className={dragHandleVariants} />}
          <h3 className={cn(titleVariants)}>{title}</h3>
        </div>
      )}

      {/* Description */}
      {description && <p className={cn(descriptionVariants)}>{description}</p>}

      {/* Media */}
      {media?.url && (
        <div
          className={cn(
            mediaVariants({ hasTextAbove: !!(title || description) }),
          )}
        >
          <img
            className={imageVariants}
            src={media.url}
            alt={media.alt || "Semi modal media"}
          />
        </div>
      )}

      {errorText && <p className={cn(errorTextVariants)}>{errorText}</p>}

      {/* Custom content slot - Only this scrolls when content exceeds available space */}
      {contentSlot && (
        <div className={cn(contentSlotWrapperVariants)}>{contentSlot}</div>
      )}

      {/* Footer Buttons - Fixed outside scrollable area */}
      {ctaFooter?.buttons && ctaFooter.buttons.length > 0 && (
        <div
          className={cn(buttonContainerVariants({ align: ctaFooter.align }))}
        >
          {ctaFooter.buttons.map((button, index) => (
            <Button
              key={index}
              cta={{
                text: button.text,
                variant: button.type === "SECONDARY" ? "secondary" : "primary",
                size: "large",
              }}
              disabled={button.disabled}
              onClick={button.onClick}
            />
          ))}
        </div>
      )}
    </BottomSheetCore>
  );
};

export default SemiModal;
