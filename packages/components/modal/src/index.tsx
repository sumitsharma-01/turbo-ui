import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils/cn";
import type { ModalProps } from "./types";
import { backdropVariants, contentVariants, overlayVariants } from "./styles";

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  width = "880",
  contentHeight,
  contentMaxHeight = "494",
  className,
  id = "modal-portal",
  childrenClassName,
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

  if (!isOpen || !container) return null;

  const handleOverlayClick = () => {
    onClose?.();
  };

  const modalContent = (
    <div
      className={cn(overlayVariants({ isOpen }))}
      role="dialog"
      aria-modal="true"
      data-testid="modal-overlay"
    >
      <div
        className={backdropVariants}
        onClick={handleOverlayClick}
        data-testid="modal-backdrop"
      />
      <div
        className={cn(contentVariants({ isOpen }), className)}
        style={{ width }}
        data-testid="modal-wrapper"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between gap-2 px-6 py-4 border-b rounded-t-2xl bg-white-500 border-slate-200">
            {title && (
              <h5 className="text-fs-200 font-semibold text-slate-900">
                {title}
              </h5>
            )}
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="text-slate-900 cursor-pointer"
              data-testid="modal-close"
            >
              <i className="cross-large-outline text-slate-900" />
            </button>
          </div>
        )}
        <div
          className={cn(
            "py-4 px-6 bg-slate-50 w-full overflow-auto rounded-b-2xl",
            childrenClassName,
          )}
          style={{ height: contentHeight, maxHeight: contentMaxHeight }}
          data-testid="modal-body"
        >
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, container);
};

export default Modal;
export type { ModalProps };
