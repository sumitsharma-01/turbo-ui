import { widgetContainerClass } from "@/utils/widget-common-styles";

/**
 * Re-exports common widgetContainerClass as wrapperClass for backward compatibility
 * Note: Original had gap-120 in base classes, now handled separately in component
 */
const wrapperClass = widgetContainerClass;

export { wrapperClass };
