import { useState, useEffect } from "react";
import type { CatalogComponent } from "../../types.ts";

export function useCatalogData() {
  const [data, setData] = useState<CatalogComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    const files = [`${base}catalog.json`, `${base}catalog-pre-enrichment.json`];

    const tryNext = (index: number) => {
      if (index >= files.length) {
        setError("No catalog found. Run the pipeline first.");
        setLoading(false);
        return;
      }
      fetch(files[index])
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((json) => {
          setData(json as CatalogComponent[]);
          setLoading(false);
        })
        .catch(() => tryNext(index + 1));
    };

    tryNext(0);
  }, []);

  return { data, loading, error };
}
