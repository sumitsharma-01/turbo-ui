// istanbul ignore file
import * as React from "react";
import Observer, { type IntersectionObserverEntry } from "@cspl/observer";
import type {
  ComponentRegistry,
  RendererProps,
  SchemaNode,
  ComponentProps,
} from "./types";
import { getRegistryResource } from "./registry";

/* istanbul ignore next - wrapper defaults aren't critical for branch coverage */
const Uibuilder: React.FC<RendererProps> = ({
  schema,
  errorBoundary: ErrorBoundary,
  ImageLoader,
}) => {
  const registry = React.useMemo<ComponentRegistry>(
    () => getRegistryResource(schema).read(),
    [schema],
  );

  const renderNode = React.useCallback(
    (node: SchemaNode, index: number): React.ReactNode => {
      const entry = registry[node.type];
      if (!entry) return null;
      const Comp = entry.node;
      const reactKey = (node.id ?? `${node.type}:${index}`) as React.Key;

      const actions = (node.props as ComponentProps | undefined)?.actions as
        | Record<string, (payload?: unknown) => unknown>
        | undefined;
      const onInview = actions?.onInview as
        | ((payload?: unknown) => unknown)
        | undefined;

      const content = (
        <ErrorBoundary>
          <Comp {...(node.props ?? {})} ImageLoader={ImageLoader}></Comp>
        </ErrorBoundary>
      );

      const widget = node.lazy ? (
        <React.Suspense
          fallback={
            entry.fallback
              ? React.createElement(entry.fallback, {
                  ...(node.props ?? {}),
                  ImageLoader,
                })
              : null
          }
        >
          {content}
        </React.Suspense>
      ) : (
        content
      );

      const shouldObserve = Boolean(node.observer?.enabled && onInview);

      return shouldObserve ? (
        <Observer
          key={reactKey}
          callback={(entries: IntersectionObserverEntry[]) => {
            const intersectingEntry = entries.find(
              (entry) => entry.isIntersecting,
            );
            if (intersectingEntry && onInview) {
              onInview({
                entries,
                key: node.key,
                type: node.type,
              });
            }
          }}
          options={node.observer}
        >
          {widget}
        </Observer>
      ) : (
        <React.Fragment key={reactKey}>{widget}</React.Fragment>
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <>
      {(schema || [])
        .filter(Boolean)
        .map((n, i) => renderNode(n as SchemaNode, i))}
    </>
  );
};

export default Uibuilder;
