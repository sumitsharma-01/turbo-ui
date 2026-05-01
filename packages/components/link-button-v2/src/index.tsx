/* istanbul ignore file - added for now */

import { Actions } from "@/utils/action";
import { cn } from "@/utils/cn";
import React from "react";
import { iconClass, linkButtonVariants } from "./styles";
import type { LinkButtonProps } from "./types";

const ArrowInboxIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={cn("shrink-0", className)}
  >
    <path
      d="M13.5 9.83333V12.1667C13.5 12.903 12.903 13.5 12.1667 13.5H3.83333C3.09695 13.5 2.5 12.903 2.5 12.1667V9.83333M5.66667 7.66667L7.99999 10L10.3333 7.66667M8 9.66667V2.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LinkButton: React.FC<LinkButtonProps> = ({
  size = "md",
  tone = "brand",
  type = "default",
  disabled = false,
  widgetHeader,
  onLinkClick,
  trailingIconClass = "",
  textWrapAllowed = false,
  underline = false,
  className,
}) => {
  const label = widgetHeader?.cta?.text ?? "";
  const leadingIcon = widgetHeader?.cta?.leadingIcon;
  const trailingIcon = widgetHeader?.cta?.trailingIcon;
  const redirection = widgetHeader?.cta?.redirection as {
    action?: string;
    data?: { url?: string; target?: string };
  };
  const action = redirection?.action;
  const url = redirection?.data?.url;
  const target = redirection?.data?.target;

  const linkProps = action === Actions.DEEP_LINK ? { href: url, target } : {};
  return (
    <a
      {...linkProps}
      onClick={(e) => onLinkClick?.(e)}
      className={cn(
        linkButtonVariants({
          size,
          tone,
          disabled: disabled,
          textWrapAllowed,
          underline,
          linkType: type,
        }),
        className,
      )}
    >
      {leadingIcon &&
        (leadingIcon === "arrow-inbox" ? (
          <ArrowInboxIcon className={cn(iconClass({ size }))} />
        ) : (
          <span
            className={cn(
              "icon",
              `icon-${leadingIcon}`,
              `${leadingIcon}`,
              iconClass({ size }),
            )}
          />
        ))}
      <span className="truncate">{label}</span>
      {trailingIcon && (
        <span
          className={cn(
            "icon",
            `icon-${trailingIcon}`,
            `${trailingIcon}`,
            iconClass({ size }),
            trailingIconClass,
          )}
        />
      )}
    </a>
  );
};

export default LinkButton;
export type { LinkButtonProps, LinkButtonType } from "./types";
