import type { ComponentRegistry, SchemaNode } from "./types";
export declare const createDefaultRegistry: (schema?: SchemaNode[]) => Promise<ComponentRegistry>;
type RegistryResource = {
    read: () => ComponentRegistry;
};
export declare const getRegistryResource: (schema?: SchemaNode[]) => RegistryResource;
export {};
//# sourceMappingURL=registry.d.ts.map