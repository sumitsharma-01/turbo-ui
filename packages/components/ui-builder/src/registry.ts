// istanbul ignore file

import * as React from "react";
import type { ComponentRegistry, ComponentProps, SchemaNode } from "./types";
import { WIDGET_TYPES, MODULE_IMPORTERS } from "@/utils/widget-types";

const ensureComponent = (type: unknown): React.ComponentType<ComponentProps> =>
  typeof type === "function"
    ? (type as React.ComponentType<ComponentProps>)
    : () => null;

const loadLazy = (importer: () => Promise<unknown>) =>
  React.lazy(async () => {
    const mod = await importer();
    const rec = mod as Record<string, unknown>;
    return { default: ensureComponent(rec.default) };
  });

const loadEager = async (importer: () => Promise<unknown>) => {
  const mod = await importer();
  const rec = mod as Record<string, unknown>;
  return ensureComponent(rec.default);
};

export const createDefaultRegistry = async (
  schema: SchemaNode[] = [],
): Promise<ComponentRegistry> => {
  const registry: ComponentRegistry = {};
  const pending: Promise<void>[] = [];

  schema.forEach((node) => {
    if (!node?.type) return;
    const typeKey = node.type as keyof typeof WIDGET_TYPES;
    const importer = MODULE_IMPORTERS[typeKey];
    if (!importer) return;

    /* istanbul ignore next  */
    const importNode =
      "node" in importer
        ? importer.node
        : (importer as unknown as () => Promise<unknown>);
    /* istanbul ignore next  */
    const importFallback =
      "fallback" in importer && importer.fallback
        ? importer.fallback
        : undefined;

    if (node.lazy) {
      const entry = {
        node: loadLazy(importNode),
      } as ComponentRegistry[keyof ComponentRegistry];
      registry[typeKey] = entry;

      /* istanbul ignore next  */
      if (importFallback) {
        pending.push(
          loadEager(importFallback).then((fb) => {
            // mutate the same object to avoid extra registry writes
            (
              entry as { fallback?: React.ComponentType<ComponentProps> }
            ).fallback = fb;
          }),
        );
      }
    } else {
      pending.push(
        loadEager(importNode).then((cmp) => {
          const existing = registry[typeKey];
          registry[typeKey] = { node: cmp, fallback: existing?.fallback };
        }),
      );
    }
  });

  if (pending.length) await Promise.all(pending);
  return registry;
};

// Suspense resource for registry without using state/effect
type RegistryResource = { read: () => ComponentRegistry };

const registryResourceCache = new WeakMap<SchemaNode[], RegistryResource>();

export const getRegistryResource = (
  schema: SchemaNode[] = [],
): RegistryResource => {
  const cached = registryResourceCache.get(schema);
  if (cached) return cached;

  // Fast path: if schema contains no known widget types, avoid suspending
  const hasKnownType = schema.some((node) => {
    const typeKey = (node?.type ?? "") as keyof typeof WIDGET_TYPES;
    return Boolean(MODULE_IMPORTERS[typeKey]);
  });

  if (!hasKnownType) {
    const resource: RegistryResource = {
      read: () => ({}) as ComponentRegistry,
    };
    registryResourceCache.set(schema, resource);
    return resource;
  }

  let status: "pending" | "success" | "error" = "pending";
  let result: ComponentRegistry | undefined;
  let error: unknown;

  const suspender = createDefaultRegistry(schema).then(
    (reg) => {
      status = "success";
      result = reg;
    },
    (err) => {
      status = "error";
      error = err;
    },
  );

  const resource: RegistryResource = {
    read: () => {
      if (status === "pending") throw suspender;
      if (status === "error") throw error;
      return result as ComponentRegistry;
    },
  };

  registryResourceCache.set(schema, resource);
  return resource;
};
