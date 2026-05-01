import { cn } from "@/utils/cn";
import { usePreventScroll } from "@/utils/use-prevent-scroll";
import Button from "@cspl/button";
import IconButton from "@cspl/icon-button";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  overlayVariants,
  backdropVariants,
  cardVariants,
  containerVariants,
  imageContainerVariants,
  contentAreaVariants,
  scrollContentVariants,
  headerVariants,
  titleVariants,
  subTitleVariants,
  closeButtonWrapperVariants,
  ctaFooterVariants,
  ctaInnerVariants,
} from "./styles";
import type { PopupProps } from "./types";

type PopupPortalProps = {
  id: string;
  children: React.ReactNode;
};

const PopupPortal: React.FC<PopupPortalProps> = ({ id, children }) => {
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

const Popup: React.FC<PopupProps> = ({
  id = "popup-portal",
  isOpen = false,
  onClose,
  orientation = "vertical",
  size = "xl",
  header = true,
  showScrollBar = false,
  title,
  subTitle,
  image,
  content,
  ctaFooter,
  className,
}) => {
  usePreventScroll(isOpen);
  if (!isOpen) return null;

  const isImageOutside = orientation === "image-outside";

  const imageSlot = image ? (
    <div className={imageContainerVariants({ orientation })}>{image}</div>
  ) : null;

  const contentSlot = content ? (
    <div className={scrollContentVariants({ showScrollBar, orientation })}>
      {content}
    </div>
  ) : null;

  const headerSlot = header ? (
    <div className={headerVariants}>
      <div className="flex flex-col gap-40 flex-1 min-w-0">
        {title && <h2 className={titleVariants}>{title}</h2>}
        {subTitle && <p className={subTitleVariants}>{subTitle}</p>}
      </div>
    </div>
  ) : null;

  const hasButtons = ctaFooter?.buttons && ctaFooter.buttons.length > 0;
  const footerSlot = hasButtons ? (
    <div className={ctaFooterVariants}>
      <div className={ctaInnerVariants({ align: ctaFooter.align })}>
        {ctaFooter.buttons!.map((button, index) => (
          <Button
            key={index}
            cta={{
              text: button.text,
              variant: button.variant || "primary",
              size: "large",
            }}
            disabled={button.disabled}
            onClick={button.onClick}
          />
        ))}
      </div>
    </div>
  ) : null;

  const closeButton = (
    <div className={closeButtonWrapperVariants}>
      <IconButton
        icon="cross-large-filled"
        theme="gray-secondary"
        size="xl"
        ariaLabel="Close popup"
        onClick={onClose}
      />
    </div>
  );

  const layout = isImageOutside ? (
    <>
      {imageSlot}
      <div className="flex flex-col flex-1 h-full min-h-0">
        {headerSlot}
        <div className={contentAreaVariants({ orientation })}>
          {contentSlot}
        </div>
        {footerSlot}
      </div>
      {closeButton}
    </>
  ) : (
    <>
      {headerSlot}
      <div className={containerVariants({ orientation })}>
        {imageSlot}
        <div className={contentAreaVariants({ orientation })}>
          {contentSlot}
        </div>
        {footerSlot}
      </div>
      {closeButton}
    </>
  );

  return (
    <PopupPortal id={id}>
      <div className={overlayVariants()}>
        <div className={backdropVariants} onClick={() => onClose?.()} />
        <div className={cn(cardVariants({ orientation, size }), className)}>
          {layout}
        </div>
      </div>
    </PopupPortal>
  );
};

export default Popup;
export type { PopupProps, CtaFooterConfig, CtaButtonConfig } from "./types";
