import type { Mode } from "@/utils/mode";
import { Modes } from "@/utils/mode";

export const getInitialsFromName = (name = ""): string => {
  if (!name || typeof name !== "string") return "";

  const parts = name.split(" ").filter(Boolean).slice(0, 2);

  if (!parts.length) return "";
  return parts
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
};

export const resolveMode = (theme?: string | Mode): Mode => {
  const themeStr = theme?.toString().toLowerCase();
  return themeStr === "dark" || themeStr === Modes.Dark
    ? Modes.Dark
    : Modes.Light;
};

export const getBackgroundStyle = (
  backgroundColor?: string,
): React.CSSProperties => {
  return backgroundColor ? { backgroundColor } : {};
};

export const getUserInitials = (userTitle?: string): string => {
  return userTitle ? getInitialsFromName(userTitle) : "";
};

/**
 * Rating type based on value ranges:
 * - Good (Green): 3.5 - 5.0 → Recommended, safe to proceed
 * - Average (Orange): 2.5 - 3.4 → Okay, but review carefully
 * - Bad (Red): 0.0 - 2.4 → Risky, not recommended
 */
export type RatingType = "good" | "average" | "bad";

export const getRatingType = (rating: number): RatingType => {
  if (rating >= 3.5) return "good";
  if (rating >= 2.5) return "average";
  return "bad";
};
