import { cn } from "@/utils/cn";
import { usePreventScroll } from "@/utils/use-prevent-scroll";
import Button from "@cspl/button";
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
  closeButtonVariants,
  iconVariants,
  ctaFooterVariants,
  ctaInnerVariants,
} from "./styles";
import type { PopupSheetProps } from "./types";

type PopupSheetPortalProps = {
  id: string;
  children: React.ReactNode;
};

const PopupSheetPortal: React.FC<PopupSheetPortalProps> = ({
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

const PopupSheet: React.FC<PopupSheetProps> = ({
  id = "popup-sheet-portal",
  isOpen = false,
  onClose,
  configuration,
  widgetHeader,
  media,
  iframeUrl,
  primaryCta,
  secondaryCta,
  primaryCtaClick,
  secondaryCtaClick,
  className,
}) => {
  const {
    orientation = "Vertical",
    size = "XL",
    showImage = true,
    showContent = true,
    showScrollBar = false,
    bottomCta = true,
  } = configuration || {};
  const [shouldRender, setShouldRender] = useState(isOpen);
  usePreventScroll(isOpen);

  useEffect(() => {
    if (isOpen) setShouldRender(true);
  }, [isOpen]);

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

  const isImageOutside = orientation === "Image outside";

  const renderCloseButton = () => (
    <button
      onClick={onClose}
      className={closeButtonVariants}
      aria-label="Close popup sheet"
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
  );

  const renderHeader = () => {
    if (!widgetHeader || !Object.keys(widgetHeader).length) return null;
    const TitleTag = (widgetHeader.typography ||
      "h2") as keyof JSX.IntrinsicElements;
    return (
      <div className={headerVariants}>
        <div className="flex flex-col gap-[4px] flex-1 min-w-0">
          {widgetHeader.title && (
            <TitleTag className={titleVariants}>{widgetHeader.title}</TitleTag>
          )}
          {widgetHeader.subTitle && (
            <p className={subTitleVariants}>{widgetHeader.subTitle}</p>
          )}
        </div>
      </div>
    );
  };

  const renderImageSlot = () => {
    if (!showImage || !media?.url) return null;

    const mediaProps: React.ImgHTMLAttributes<HTMLImageElement> = {
      src: media.url,
      alt: media.alt || "Popup sheet media",
      className: "h-full w-full object-cover",
      loading: media.lazy ? "lazy" : undefined,
    };

    return (
      <div className={cn(imageContainerVariants({ orientation }))}>
        <img {...mediaProps} />
      </div>
    );
  };

  const renderContent = () => {
    if (!showContent || !iframeUrl) return null;
    return (
      <div className={cn(scrollContentVariants({ showScrollBar }), "h-full")}>
        <iframe
          src={iframeUrl}
          title={widgetHeader?.title || "Popup sheet content"}
          className="h-full min-h-[960px] w-full border-0"
          loading="lazy"
          allowFullScreen
        />
      </div>
    );
  };

  const renderCtaFooter = (position: "absolute" | "flow") => {
    if (!bottomCta || (!primaryCta?.text && !secondaryCta?.text)) return null;
    return (
      <div className={cn(ctaFooterVariants({ position }))}>
        <div className={cn(ctaInnerVariants({ align: "horizontal" }))}>
          {primaryCta?.text && (
            <Button
              cta={{
                ...primaryCta,
                variant: primaryCta.variant || "primary",
                size: primaryCta.size || "large",
              }}
              onClick={primaryCtaClick}
              {...primaryCta}
            />
          )}
          {secondaryCta?.text && (
            <Button
              cta={{
                ...secondaryCta,
                variant: secondaryCta.variant || "secondary",
                size: secondaryCta.size || "large",
              }}
              onClick={secondaryCtaClick}
              {...secondaryCta}
            />
          )}
        </div>
      </div>
    );
  };

  const renderVerticalLayout = () => (
    <>
      {renderHeader()}
      <div className={cn(containerVariants({ orientation: "Vertical" }))}>
        {renderImageSlot()}
        <div className={cn(contentAreaVariants({ orientation: "Vertical" }))}>
          {renderContent()}
        </div>
      </div>
      {renderCloseButton()}
      {renderCtaFooter("absolute")}
    </>
  );

  const renderHorizontalLayout = () => (
    <>
      {renderHeader()}
      <div className={cn(containerVariants({ orientation: "Horizontal" }))}>
        {renderImageSlot()}
        <div className={cn(contentAreaVariants({ orientation: "Horizontal" }))}>
          {renderContent()}
        </div>
      </div>
      {renderCloseButton()}
      {renderCtaFooter("absolute")}
    </>
  );

  const renderImageOutsideLayout = () => (
    <>
      {renderImageSlot()}
      <div className="flex flex-col flex-1 min-w-0 h-full">
        {renderHeader()}
        <div
          className={cn(
            contentAreaVariants({ orientation: "Image outside" }),
            "flex-1 min-h-0",
          )}
        >
          {renderContent()}
        </div>
        {renderCtaFooter("flow")}
      </div>
      {renderCloseButton()}
    </>
  );

  const renderLayout = () => {
    if (isImageOutside) return renderImageOutsideLayout();
    if (orientation === "Horizontal") return renderHorizontalLayout();
    return renderVerticalLayout();
  };

  const popupContent = (
    <div
      className={cn(overlayVariants({ isOpen }))}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={backdropVariants} onClick={handleOverlayClick} />
      <div
        className={cn(cardVariants({ isOpen, orientation, size }), className)}
      >
        {renderLayout()}
      </div>
    </div>
  );

  return <PopupSheetPortal id={id}>{popupContent}</PopupSheetPortal>;
};

export default PopupSheet;
export type { PopupSheetProps, PopupSheetConfiguration } from "./types";
export type { ButtonCTA } from "@cspl/button";
export type { MediaConfig } from "@/utils/content-types";
export type { WidgetHeader } from "@/utils/widget-header";
