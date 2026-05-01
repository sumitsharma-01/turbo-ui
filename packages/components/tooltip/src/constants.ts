import { TooltipDirection } from "./types";

export const VIEWPORT_PADDING = 8;

export const FALLBACK_DIRECTIONS: Record<TooltipDirection, TooltipDirection> = {
  [TooltipDirection.Top]: TooltipDirection.Bottom,
  [TooltipDirection.Bottom]: TooltipDirection.Top,
  [TooltipDirection.Left]: TooltipDirection.Right,
  [TooltipDirection.Right]: TooltipDirection.Left,
};
