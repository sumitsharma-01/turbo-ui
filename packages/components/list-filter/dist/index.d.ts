import React from "react";
import type { ListFilterProps } from "./types";
/**
 * ListFilter Component
 *
 * A selectable filter item with checkbox or radio button, optional star rating, icon, caption, and description.
 * Used in filter lists and menus.
 *
 * @example
 * ```tsx
 * <ListFilter
 *   id="filter-1"
 *   label={{ text: "Label" }}
 *   description={{ text: "Description" }}
 *   caption={[{ text: "(388)" }]}
 *   showRating={true}
 *   rating={3}
 *   configuration={{ variant: "checkbox" }}
 *   selected={false}
 *   onClick={(id, selected) => console.log(id, selected)}
 * />
 * ```
 */
declare const ListFilter: React.FC<ListFilterProps>;
export type { ListFilterProps, ListFilterVariant, ListFilterConfiguration, LabelConfig, SubTextConfig, DescriptionConfig, ItemConfig, CaptionConfig, MediaConfig, } from "./types";
export default ListFilter;
//# sourceMappingURL=index.d.ts.map