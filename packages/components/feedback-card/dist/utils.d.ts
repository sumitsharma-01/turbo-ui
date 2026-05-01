import type { Mode } from "@/utils/mode";
export declare const getInitialsFromName: (name?: string) => string;
export declare const resolveMode: (theme?: string | Mode) => Mode;
export declare const getBackgroundStyle: (backgroundColor?: string) => React.CSSProperties;
export declare const getUserInitials: (userTitle?: string) => string;
/**
 * Rating type based on value ranges:
 * - Good (Green): 3.5 - 5.0 → Recommended, safe to proceed
 * - Average (Orange): 2.5 - 3.4 → Okay, but review carefully
 * - Bad (Red): 0.0 - 2.4 → Risky, not recommended
 */
export type RatingType = "good" | "average" | "bad";
export declare const getRatingType: (rating: number) => RatingType;
//# sourceMappingURL=utils.d.ts.map