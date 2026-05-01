import React from "react";
import type { Mode } from "@/utils/mode";
export declare const TagTypes: {
    readonly Character: "character";
    readonly Dot: "dot";
};
export type TagType = (typeof TagTypes)[keyof typeof TagTypes];
export declare const TagSizes: {
    readonly Small: "small";
    readonly Large: "large";
};
export type TagSize = (typeof TagSizes)[keyof typeof TagSizes];
export interface TagProps {
    children: React.ReactNode;
    mode?: Mode;
    size?: TagSize;
    type?: TagType;
}
declare const Tag: React.FC<TagProps>;
export default Tag;
//# sourceMappingURL=index.d.ts.map