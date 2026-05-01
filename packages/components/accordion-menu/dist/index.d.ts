import React from "react";
import type { AccordionMenuProps } from "./types";
/**
 * AccordionMenu Component
 *
 * An expandable menu component with checkbox selection support.
 * Features:
 * - Expandable/collapsible header with nested items
 * - Checkbox selection for header and individual items
 * - Indeterminate state when some children are selected
 * - Visual states based on expanded and selected status
 *
 * @example
 * ```tsx
 * <AccordionMenu
 *   id="cities"
 *   header={{
 *     id: "delhi",
 *     label: { text: "Delhi" },
 *     description: { text: "NCR" },
 *     caption: [{ text: "(388)" }]
 *   }}
 *   items={[
 *     { id: "south", label: { text: "South Delhi" }, caption: [{ text: "(120)" }] },
 *     { id: "north", label: { text: "North Delhi" }, caption: [{ text: "(98)" }] },
 *   ]}
 *   expanded={true}
 *   onToggle={(id, expanded) => console.log(id, expanded)}
 *   onChildSelect={(accordionId, childId, selected) => console.log(accordionId, childId, selected)}
 * />
 * ```
 */
declare const AccordionMenu: React.FC<AccordionMenuProps>;
export type { AccordionMenuProps, AccordionMenuItem } from "./types";
export default AccordionMenu;
//# sourceMappingURL=index.d.ts.map