export interface IntersectionObserverOptions {
    /** The element that is used as the viewport for checking visibility. Must be the ancestor of the target. Defaults to the browser viewport if not specified or if null. */
    root?: Element | null;
    /** Margin around the root. Can be specified in pixels or percentages. */
    rootMargin?: string;
    /** Margin around nested scroll containers. Same format as rootMargin. */
    scrollMargin?: string;
    /** Either a single number or an array of numbers which indicate at what percentage of the target's visibility the observer's callback should be executed. */
    threshold?: number | number[];
    /** The minimum delay between notifications when tracking visibility (requires trackVisibility: true). */
    delay?: number;
    /** A boolean indicating whether this observer should track changes in a target's visibility. */
    trackVisibility?: boolean;
}
export interface IntersectionObserverEntry {
    /** The bounds rectangle of the target element. */
    boundingClientRect: DOMRectReadOnly;
    /** The ratio of the intersectionRect to the boundingClientRect. */
    intersectionRatio: number;
    /** A DOMRectReadOnly representing the target's visible area. */
    intersectionRect: DOMRectReadOnly;
    /** A Boolean value which is true if the target element intersects with the intersection observer's root. */
    isIntersecting: boolean;
    /** A DOMRectReadOnly for the intersection observer's root. */
    rootBounds: DOMRectReadOnly | null;
    /** The Element whose intersection with the root changed. */
    target: Element;
    /** A DOMHighResTimeStamp indicating the time at which the intersection was recorded. */
    time: number;
}
export type IntersectionObserverCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void;
export interface ObserverOptions extends IntersectionObserverOptions {
    /** HTML tag to render as the wrapper element */
    as?: keyof JSX.IntrinsicElements;
    /** Whether to start observing immediately on mount */
    enabled?: boolean;
    /** Whether to unobserve after first intersection */
    once?: boolean;
    /** Additional CSS classes */
    className?: string;
    /** Additional props to pass to the wrapper element */
    [key: string]: unknown;
}
export interface ObserverProps {
    /** The element(s) to render and observe */
    children: React.ReactNode;
    /** Callback function called when intersection changes occur */
    callback?: IntersectionObserverCallback;
    /** Observer options including intersection observer options and component-specific options */
    options?: ObserverOptions;
}
//# sourceMappingURL=types.d.ts.map