import React from "react";
import type { InlineBannerProps } from "./types";
/**
 * InlineBanner Component
 *
 * An inline alert component for displaying feedback messages with various states and themes.
 * Supports warning, success, error, and info states with light and dark themes.
 *
 * @example
 * ```tsx
 * <InlineBanner
 *   title="New Message Alert"
 *   description="New message received!"
 *   state="success"
 *   theme="dark"
 *   action={{ text: "Undo", onClick: () => {} }}
 * />
 * ```
 */
declare const InlineBanner: React.FC<InlineBannerProps>;
export default InlineBanner;
export type { InlineBannerProps, InlineBannerState, InlineBannerTheme, InlineBannerLayout, InlineBannerAction, } from "./types";
//# sourceMappingURL=index.d.ts.map