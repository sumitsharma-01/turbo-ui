import React from "react";
import type { ObserverProps } from "./types";
export type { IntersectionObserverCallback, IntersectionObserverEntry, IntersectionObserverOptions, ObserverOptions, ObserverProps, } from "./types";
/**
 * Observer component that wraps the Intersection Observer API.
 * Provides a performant way to observe when elements enter/exit the viewport or a specified root element.
 *
 * @example
 * ```tsx
 * <Observer
 *   callback={(entries) => {
 *     entries.forEach(entry => {
 *       if (entry.isIntersecting) {
 *         console.log('Element is visible!');
 *       }
 *     });
 *   }}
 *   options={{
 *     threshold: 0.5,
 *     rootMargin: '20px',
 *     once: true,
 *     as: 'section',
 *     className: 'my-observer'
 *   }}
 * >
 *   <div>Content to observe</div>
 * </Observer>
 * ```
 */
declare const Observer: React.FC<ObserverProps>;
export default Observer;
//# sourceMappingURL=index.d.ts.map