import React from "react";
import type { StepCardProps } from "./types";
/**
 * Step Card Component
 *
 * A versatile card component for displaying step/task information with:
 * - Pre-title bar with icon, text, and optional link button
 * - Image slot (left side)
 * - Title with optional badge
 * - Description text (max 2 lines)
 * - Banner slot (optional, 3 sizes)
 * - Primary CTA button
 * - Right chevron for navigation (optional)
 * - Configurable box shadow
 *
 * @example
 * ```tsx
 * <StepCard
 *   title="Upload Documents"
 *   description="Please upload your documents to proceed"
 *   preTitle={{
 *     icon: "document-outline",
 *     text: "Step 1 of 3",
 *     linkButton: { cta: { text: "Skip" } }
 *   }}
 *   badge={{ text: "Required", variant: "warning" }}
 *   cta={{
 *     text: "Upload Now",
 *     variant: "primary",
 *     onClick: () => console.log("clicked")
 *   }}
 *   showChevron
 *   showShadow={false}
 *   media={{ url: "https://example.com/car.png", alt: "Car", fallbackUrl: "", type: "image" }}
 * />
 * ```
 */
declare const StepCard: React.FC<StepCardProps>;
export default StepCard;
export type { StepCardProps, StepCardPreTitle, StepCardBadge, StepCardBanner, StepCardBannerSize, StepCardCTA, Media, } from "./types";
//# sourceMappingURL=index.d.ts.map