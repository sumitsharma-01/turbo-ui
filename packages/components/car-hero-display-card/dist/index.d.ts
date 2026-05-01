import React from "react";
import type { CarHeroDisplayCardProps } from "./types";
/**
 * Car Hero Display Card Component
 *
 * A card component designed to display car information with:
 * - Logo slot (top-left)
 * - Optional link button (top-right)
 * - Title text (max 35 characters, 1 line)
 * - Optional registration plate (bottom-left)
 * - Image slot (bottom-right)
 *
 * @example
 * ```tsx
 * <CarHeroDisplayCard
 *   title="2019 Honda Civic EXL"
 *   regPlateText="DL 10 CQ7291"
 *   logo={<img src="logo.png" alt="Honda" />}
 *   imageContent={<img src="car.png" alt="Honda Civic" />}
 *   linkButton={{
 *     cta: {
 *       text: "View Details",
 *       leadingIcon: "arrow-right-outline",
 *     }
 *   }}
 *   theme="light"
 * />
 * ```
 */
declare const CarHeroDisplayCard: React.FC<CarHeroDisplayCardProps>;
export default CarHeroDisplayCard;
export type { CarHeroDisplayCardProps } from "./types";
//# sourceMappingURL=index.d.ts.map