export type AlertStatus = "info" | "error" | "warning" | "success";

export type AlertBackground = "component" | "base";

export type AlertPosition = "left" | "center" | "right";

const statusColors: Record<
  AlertStatus,
  {
    icon: string;
    titleText: string;
  }
> = {
  info: {
    icon: "text-slate-900",
    titleText: "text-slate-900",
  },
  error: {
    icon: "text-red-700",
    titleText: "text-red-700",
  },
  warning: {
    icon: "text-amber-700",
    titleText: "text-amber-700",
  },
  success: {
    icon: "text-slate-900",
    titleText: "text-slate-900",
  },
};

const statusContainerColors: Record<
  AlertStatus,
  { surface: string; border: string; ringShadow: string }
> = {
  info: {
    surface: "bg-brand-blue-50",
    border: "border-brand-blue-250",
    ringShadow:
      "shadow-[0px_0px_0px_1px_rgba(64,49,229,0.16),0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]",
  },
  error: {
    surface: "bg-red-50",
    border: "border-race-flame-700",
    ringShadow:
      "shadow-[0px_0px_0px_1px_rgba(159,7,18,0.16),0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]",
  },
  warning: {
    surface: "bg-amber-50",
    border: "border-amber-600",
    ringShadow:
      "shadow-[0px_0px_0px_1px_rgba(187,77,0,0.16),0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]",
  },
  success: {
    surface: "bg-mint-green-50",
    border: "border-mint-green-800",
    ringShadow:
      "shadow-[0px_0px_0px_1px_rgba(42,107,74,0.16),0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]",
  },
};

export const getAlertContainerClasses = (
  status: AlertStatus,
  background: AlertBackground,
  hasDescription: boolean,
): string => {
  const colors = statusContainerColors[status];

  if (!hasDescription) {
    if (background === "base") {
      return `${colors.surface} ${colors.ringShadow}`;
    }
    return "bg-slate-50 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.08),0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]";
  }

  if (background === "base") {
    return `${colors.surface} border border-solid ${colors.border}`;
  }
  return "bg-slate-50 border border-solid border-slate-200";
};

export const getAlertIconClasses = (status: AlertStatus): string => {
  return statusColors[status].icon;
};

export const getAlertTitleClasses = (
  status: AlertStatus,
  background: AlertBackground,
  hasDescription: boolean,
): string => {
  if (!hasDescription && background === "base") {
    return `text-fs-150 font-medium ${statusColors[status].titleText}`;
  }
  return "text-fs-150 font-medium text-slate-900";
};

export const getAlertLinkClasses = (
  status: AlertStatus,
  background: AlertBackground,
): string => {
  if (background === "base" && status === "error") {
    return "text-red-700";
  }
  return "text-slate-900";
};

export const alertTitleContainerStyles =
  "flex gap-80 overflow-clip relative items-center px-80 py-60 rounded-100 h-400";

export const alertDescriptionContainerStyles =
  "flex gap-80 overflow-clip relative items-start p-120 rounded-120 shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.04)]";

export const alertIconWrapperStyles =
  "relative shrink-0 flex items-center justify-center";

export const alertTitleIconSize = "w-160 h-160";

export const alertDescriptionIconSize = "w-200 h-200";

export const alertContentStyles = "flex flex-1 flex-col gap-80 min-w-0";

export const alertTextBlockStyles = "flex flex-col gap-20 w-full";

export const alertTitleStyles = "text-fs-150 font-medium text-slate-900";

export const alertDescriptionStyles =
  "text-fs-130 font-normal leading-[1.38] text-slate-700 line-clamp-2";

export const alertActionsStyles = "flex items-center gap-120";

export const alertLinkButtonStyles =
  "text-fs-150 font-semibold cursor-pointer bg-transparent border-0 p-0";

export const alertCloseButtonStyles =
  "shrink-0 flex items-center justify-center w-280 h-280 p-40 rounded-80 cursor-pointer bg-transparent border-0 text-slate-900";

export const alertTitleActionsStyles =
  "flex items-center gap-120 ml-auto shrink-0";

const alertPositionStyles: Record<AlertPosition, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

export const getAlertOverlayStyles = (position: AlertPosition): string =>
  `absolute bottom-[156px] left-0 right-0 flex z-9999 pointer-events-none ${alertPositionStyles[position]}`;

export const alertPointerEventsStyles = "pointer-events-auto";
