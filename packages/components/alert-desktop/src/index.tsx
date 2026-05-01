import React, { useEffect } from "react";
import { cn } from "@/utils/cn";
import { getIconClass, type IconName } from "@cspl/theme";
import type { AlertStatus, AlertBackground, AlertPosition } from "./styles";
import {
  getAlertContainerClasses,
  getAlertIconClasses,
  getAlertTitleClasses,
  getAlertLinkClasses,
  getAlertOverlayStyles,
  alertTitleContainerStyles,
  alertDescriptionContainerStyles,
  alertIconWrapperStyles,
  alertTitleIconSize,
  alertDescriptionIconSize,
  alertContentStyles,
  alertTextBlockStyles,
  alertDescriptionStyles,
  alertActionsStyles,
  alertLinkButtonStyles,
  alertCloseButtonStyles,
  alertTitleActionsStyles,
  alertPointerEventsStyles,
} from "./styles";

const STATUS_ICONS: Record<AlertStatus, IconName> = {
  info: "info-filled",
  error: "close-filled",
  warning: "info-filled",
  success: "circle-check-filled",
};

export interface AlertAction {
  text: string;
  onClick?: () => void;
}

export interface AlertDesktopProps {
  title: string;
  description?: string;
  status?: AlertStatus;
  background?: AlertBackground;
  position?: AlertPosition;
  showActions?: boolean;
  linkButton1?: AlertAction;
  linkButton2?: AlertAction;
  onClose?: () => void;
  className?: string;
  isOpen?: boolean;
  autoDismiss?: boolean;
}

const AlertDesktop: React.FC<AlertDesktopProps> = ({
  title,
  description,
  status = "info",
  background = "component",
  position = "center",
  showActions = true,
  linkButton1,
  linkButton2,
  onClose,
  className,
  isOpen = true,
  autoDismiss = false,
}) => {
  const dismissDelay = 4000;
  const maxWidth = "90vw";
  useEffect(() => {
    if (!isOpen || !autoDismiss) return;

    const timer = setTimeout(() => {
      onClose?.();
    }, dismissDelay);

    return () => clearTimeout(timer);
  }, [isOpen, autoDismiss, onClose]);

  if (!isOpen) return null;

  const hasDescription = !!description;
  const iconName = STATUS_ICONS[status];
  const iconColorClass = getAlertIconClasses(status);
  const containerClasses = getAlertContainerClasses(
    status,
    background,
    hasDescription,
  );
  const linkClasses = getAlertLinkClasses(status, background);
  const titleClass = getAlertTitleClasses(status, background, hasDescription);

  let alertContent: React.ReactNode;

  if (!hasDescription) {
    alertContent = (
      <div
        role="alert"
        aria-live="polite"
        data-testid="alert-desktop"
        className={cn(
          alertTitleContainerStyles,
          alertPointerEventsStyles,
          containerClasses,
        )}
        style={{ maxWidth }}
      >
        <div className={cn(alertIconWrapperStyles, alertTitleIconSize)}>
          <i
            className={cn(getIconClass(iconName), iconColorClass)}
            aria-hidden="true"
          />
        </div>

        <p
          data-testid="alert-desktop-title"
          className={cn(titleClass, "truncate flex-1")}
        >
          {title}
        </p>

        {showActions && (linkButton1 || linkButton2) && (
          <div className={alertTitleActionsStyles}>
            {linkButton1 && (
              <button
                type="button"
                data-testid="alert-desktop-link1"
                className={cn(alertLinkButtonStyles, linkClasses)}
                onClick={linkButton1.onClick}
              >
                {linkButton1.text}
              </button>
            )}
            {linkButton2 && (
              <button
                type="button"
                data-testid="alert-desktop-link2"
                className={cn(alertLinkButtonStyles, linkClasses)}
                onClick={linkButton2.onClick}
              >
                {linkButton2.text}
              </button>
            )}
          </div>
        )}

        {onClose && (
          <button
            type="button"
            data-testid="alert-desktop-close"
            className={alertCloseButtonStyles}
            onClick={onClose}
            aria-label="Close alert"
          >
            <i
              className={getIconClass("cross-large-outline")}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    );
  } else {
    alertContent = (
      <div
        role="alert"
        aria-live="polite"
        data-testid="alert-desktop"
        className={cn(
          alertDescriptionContainerStyles,
          alertPointerEventsStyles,
          containerClasses,
        )}
        style={{ maxWidth }}
      >
        <div className={cn(alertIconWrapperStyles, alertDescriptionIconSize)}>
          <i
            className={cn(getIconClass(iconName), iconColorClass)}
            aria-hidden="true"
          />
        </div>

        <div className={alertContentStyles}>
          <div className={alertTextBlockStyles}>
            <p data-testid="alert-desktop-title" className={titleClass}>
              {title}
            </p>

            <p
              data-testid="alert-desktop-description"
              className={alertDescriptionStyles}
            >
              {description}
            </p>
          </div>

          {showActions && (linkButton1 || linkButton2) && (
            <div className={alertActionsStyles}>
              {linkButton1 && (
                <button
                  type="button"
                  data-testid="alert-desktop-link1"
                  className={cn(alertLinkButtonStyles, linkClasses)}
                  onClick={linkButton1.onClick}
                >
                  {linkButton1.text}
                </button>
              )}
              {linkButton2 && (
                <button
                  type="button"
                  data-testid="alert-desktop-link2"
                  className={cn(alertLinkButtonStyles, linkClasses)}
                  onClick={linkButton2.onClick}
                >
                  {linkButton2.text}
                </button>
              )}
            </div>
          )}
        </div>

        {onClose && (
          <button
            type="button"
            data-testid="alert-desktop-close"
            className={alertCloseButtonStyles}
            onClick={onClose}
            aria-label="Close alert"
          >
            <i
              className={getIconClass("cross-large-outline")}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      data-testid="alert-desktop-overlay"
      className={cn(getAlertOverlayStyles(position), className)}
    >
      {alertContent}
    </div>
  );
};

export type { AlertStatus, AlertBackground, AlertPosition };
export default AlertDesktop;
