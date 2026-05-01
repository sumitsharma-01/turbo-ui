import { useState, useEffect } from "react";

export interface StorybookAvailability {
  available: boolean | null;
  activeUrl: string;
}

export function useStorybookAvailable(localUrl: string, deployedUrl: string): StorybookAvailability {
  const [available, setAvailable] = useState<boolean | null>(null);

  const isLocalHost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

  const urlToCheck = isLocalHost ? localUrl : deployedUrl;

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);

    fetch(`${urlToCheck}/index.json`, { signal: controller.signal })
      .then(() => setAvailable(true))
      .catch(() => setAvailable(false))
      .finally(() => clearTimeout(timeout));

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [urlToCheck]);

  return {
    available,
    activeUrl: available ? urlToCheck : deployedUrl,
  };
}
