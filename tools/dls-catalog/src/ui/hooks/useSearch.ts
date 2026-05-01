import { useMemo, useState, useCallback, useRef, useEffect } from "react";
import Fuse from "fuse.js";
import type { CatalogComponent } from "../../types.ts";

export interface Filters {
  category: string[];
  sectionType: string[];
  hasInteractive: boolean | null;
}

const FUSE_OPTIONS: Fuse.IFuseOptions<CatalogComponent> = {
  keys: [
    { name: "displayName", weight: 3 },
    { name: "description", weight: 2 },
    { name: "keywords", weight: 2 },
    { name: "useCases", weight: 1.5 },
    { name: "name", weight: 1 },
    { name: "category", weight: 1 },
    { name: "sectionType", weight: 1 },
  ],
  threshold: 0.3,
  includeScore: true,
  minMatchCharLength: 2,
};

export function useSearch(data: CatalogComponent[]) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>({
    category: [],
    sectionType: [],
    hasInteractive: null,
  });
  const [sortBy, setSortBy] = useState<"relevance" | "alphabetical">("relevance");
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce query
  useEffect(() => {
    debounceRef.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const fuse = useMemo(() => new Fuse(data, FUSE_OPTIONS), [data]);

  const results = useMemo(() => {
    let items: CatalogComponent[];

    // Search
    if (debouncedQuery.trim()) {
      items = fuse.search(debouncedQuery).map((r) => r.item);
    } else {
      items = [...data];
    }

    // Apply filters
    if (filters.category.length > 0) {
      items = items.filter((c) => c.category && filters.category.includes(c.category));
    }
    if (filters.sectionType.length > 0) {
      items = items.filter((c) => c.sectionType && filters.sectionType.includes(c.sectionType));
    }
    if (filters.hasInteractive !== null) {
      items = items.filter((c) => {
        const hasInteractive = c.stories.some(
          (s) => s.domMetadata.interactiveElements.length > 0
        );
        return filters.hasInteractive ? hasInteractive : !hasInteractive;
      });
    }

    // Sort
    if (sortBy === "alphabetical" || !debouncedQuery.trim()) {
      items.sort((a, b) => a.displayName.localeCompare(b.displayName));
    }

    return items;
  }, [data, debouncedQuery, filters, sortBy, fuse]);

  const toggleCategory = useCallback((cat: string) => {
    setFilters((f) => ({
      ...f,
      category: f.category.includes(cat)
        ? f.category.filter((c) => c !== cat)
        : [...f.category, cat],
    }));
  }, []);

  const toggleSectionType = useCallback((type: string) => {
    setFilters((f) => ({
      ...f,
      sectionType: f.sectionType.includes(type)
        ? f.sectionType.filter((t) => t !== type)
        : [...f.sectionType, type],
    }));
  }, []);

  const toggleInteractive = useCallback(() => {
    setFilters((f) => ({
      ...f,
      hasInteractive:
        f.hasInteractive === null ? true : f.hasInteractive === true ? false : null,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({ category: [], sectionType: [], hasInteractive: null });
    setQuery("");
  }, []);

  return {
    query,
    setQuery,
    filters,
    sortBy,
    setSortBy,
    results,
    toggleCategory,
    toggleSectionType,
    toggleInteractive,
    clearFilters,
    totalCount: data.length,
  };
}
