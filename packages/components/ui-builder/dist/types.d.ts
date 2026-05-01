import type React from "react";
import type { WidgetType } from "@/utils/widget-types";
import type { ObserverOptions } from "@cspl/observer";
export type ActionPayload = unknown;
export type ActionContext = {
    payload?: ActionPayload;
    node: SchemaNode;
    context: Record<string, unknown>;
};
export type ActionHandler = (ctx: ActionContext) => unknown;
export type ActionsMap = Record<string, ActionHandler>;
export type SchemaNode = {
    id?: React.Key;
    key?: string;
    type: WidgetType;
    props?: Record<string, unknown>;
    children?: SchemaNode[];
    lazy?: boolean;
    observer?: ObserverOptions & {
        enabled?: boolean;
    };
};
export type ExposedActions = Record<string, (payload?: unknown) => unknown>;
export type ComponentProps = Record<string, unknown> & {
    children?: React.ReactNode;
    actions?: ExposedActions;
};
export type RegistryNode = React.LazyExoticComponent<React.ComponentType<ComponentProps>> | React.ComponentType<ComponentProps>;
export type RegistryEntry = {
    node: RegistryNode;
    fallback?: React.ComponentType<ComponentProps>;
};
export type ComponentRegistry = Partial<Record<WidgetType, RegistryEntry>>;
export interface RendererProps {
    schema: SchemaNode[];
    errorBoundary: React.ComponentType<React.PropsWithChildren>;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map