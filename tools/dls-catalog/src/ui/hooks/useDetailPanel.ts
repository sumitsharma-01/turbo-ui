import { useState, useCallback } from "react";
import type { CatalogComponent } from "../../types.ts";

export function useDetailPanel() {
  const [selectedComponent, setSelectedComponent] = useState<CatalogComponent | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback((component: CatalogComponent) => {
    setSelectedComponent(component);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setSelectedComponent(null), 300);
  }, []);

  return { selectedComponent, isOpen, open, close };
}
