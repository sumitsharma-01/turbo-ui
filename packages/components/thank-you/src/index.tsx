/* istanbul ignore file */
import React, { useMemo } from "react";
import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import Modal from "@cspl/modal";
import type { ThankYouDialogProps } from "./types";
import {
  contentContainerVariants,
  mediaContainerVariants,
  textContainerVariants,
  titleVariants,
  descriptionVariants,
  bottomTrayVariants,
  closeButtonVariants,
} from "./styles";

const ThankYouDialog: React.FC<ThankYouDialogProps> = ({
  contract,
  data,
  variant = "positive",
  isOpen: controlledIsOpen,
  onClose,
  onCtaClick,
  id = "thank-you-dialog-portal",
  ImageLoader,
}) => {
  const widgetData = contract?.data || data;

  const variantData = widgetData?.[variant];

  const {
    media: variantMedia,
    title,
    description,
    cta: variantCta,
  } = variantData || {};

  const buttonText = variantCta?.text;

  const mediaElement = useMemo(() => {
    if (!variantMedia?.url) return null;

    const commonProps = {
      src: variantMedia.url,
      alt: variantMedia.alt || title || "Thank you",
      className: "w-full h-[60px] object-contain",
      loading: (variantMedia.lazy ? "lazy" : "eager") as "lazy" | "eager",
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        // Handle image error if needed
        e.currentTarget.style.display = "none";
      },
      "data-testid": "thank-you-media",
    };

    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, variantMedia, title]);

  const isOpen = controlledIsOpen ?? true;

  const handleCtaClick = () => {
    onCtaClick?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      width="312px"
      childrenClassName="p-0 bg-transparent rounded-none"
      id={id}
    >
      <div
        className={cn(contentContainerVariants())}
        data-testid="thank-you-dialog-container"
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className={cn(closeButtonVariants())}
          data-testid="thank-you-dialog-close"
        >
          <i className="icon cross-large-outline text-slate-900" />
        </button>

        <div className={cn(mediaContainerVariants())}>
          {mediaElement && (
            <div className="flex items-center justify-center flex-1">
              {mediaElement}
            </div>
          )}
          <div className={cn(textContainerVariants())}>
            {title && <p className={cn(titleVariants())}>{title}</p>}
            {description && (
              <p className={cn(descriptionVariants())}>{description}</p>
            )}
          </div>
        </div>

        {buttonText && (
          <div className={cn(bottomTrayVariants())}>
            <Button
              cta={{
                text: buttonText,
                variant: "primary",
                size: "large",
              }}
              onClick={handleCtaClick}
            />
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ThankYouDialog;
export type { ThankYouDialogProps };
