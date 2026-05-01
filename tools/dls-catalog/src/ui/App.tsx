import { useMemo } from "react";
import { useCatalogData } from "./hooks/useCatalogData.ts";
import { useSearch } from "./hooks/useSearch.ts";
import { useDetailPanel } from "./hooks/useDetailPanel.ts";
import { useStorybookAvailable } from "./hooks/useStorybookAvailable.ts";
import { TopNav } from "./components/TopNav.tsx";
import { Sidebar } from "./components/Sidebar.tsx";
import { ComponentGrid } from "./components/ComponentGrid.tsx";
import { DetailPanel } from "./components/DetailPanel.tsx";
import { StorybookConfigContext } from "./StorybookContext.tsx";

declare const __STORYBOOK_LOCAL_URL__: string;
declare const __STORYBOOK_THEME__: string;

/**
 * Derive the deployed storybook base URL from the current page URL.
 * The catalog is always served at {storybookUrl}/catalog/, so we can strip that suffix.
 * Falls back to the build-time env var or the GitHub Pages URL.
 */
function getDeployedStorybookUrl(): string {
  if (typeof window === "undefined") return "https://turbo-ui.qac24svc.dev";
  const isLocal =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  if (!isLocal) {
    // Strip /catalog (and anything after) from the path to get the storybook root
    const basePath = window.location.pathname.replace(/\/catalog\/?.*$/, "");
    return window.location.origin + basePath;
  }
  return (
    ((window as Record<string, unknown>).__STORYBOOK_BASE_URL__ as string) ||
    "https://turbo-ui.qac24svc.dev"
  );
}

const STORYBOOK_BASE_URL = getDeployedStorybookUrl();

const STORYBOOK_LOCAL_URL = __STORYBOOK_LOCAL_URL__;
const STORYBOOK_THEME = __STORYBOOK_THEME__;

/** Derive a category from the component displayName when AI enrichment hasn't run. */
function deriveCategoryFromName(displayName: string): string {
  const n = displayName.toLowerCase();
  if (n.includes("slider") || n.includes("carousel")) return "slider";
  if (n.includes("card")) return "card";
  if (n.includes("banner")) return "banner";
  if (n.includes("list")) return "list";
  if (n.includes("filter") || n === "filtersbar") return "filter";
  if (
    n.includes("menu") ||
    n.includes("nav") ||
    n.includes("header") ||
    n.includes("footer") ||
    n.includes("breadcrumb") ||
    n === "appbar"
  )
    return "navigation";
  if (n.includes("sheet") || n.includes("drawer") || n.includes("modal") || n.includes("popup"))
    return "modal";
  if (n.includes("tab")) return "tab";
  if (n.includes("button") || n === "fab") return "button";
  if (n.includes("badge") || n.includes("chip") || n.includes("tag") || n.includes("pill"))
    return "badge";
  if (
    n.includes("input") ||
    n.includes("checkbox") ||
    n.includes("radio") ||
    n.includes("switch") ||
    n.includes("textarea") ||
    n.includes("range") ||
    n === "searchinput" ||
    n === "otpinput"
  )
    return "input";
  if (n.includes("video") || n.includes("media")) return "media";
  if (n.startsWith("seo")) return "seo";
  if (n.includes("toast") || n.includes("snackbar") || n.includes("tooltip") || n.includes("popover"))
    return "feedback";
  if (n.includes("loader") || n.includes("spinner") || n.includes("pagination"))
    return "loader";
  if (n.includes("accordion") || n.includes("faq") || n.includes("expandable")) return "accordion";
  return "utility";
}

export function App() {
  const { data: rawData, loading, error } = useCatalogData();
  const { available: storybookAvailable, activeUrl: storybookActiveUrl } = useStorybookAvailable(
    STORYBOOK_LOCAL_URL,
    STORYBOOK_BASE_URL
  );

  const data = useMemo(
    () =>
      rawData
        .filter((comp) => comp.stories.length > 0 || Object.keys(comp.props).length > 0)
        .map((comp) => ({
          ...comp,
          category: comp.category ?? deriveCategoryFromName(comp.displayName),
        })),
    [rawData]
  );

  const search = useSearch(data);
  const panel = useDetailPanel();

  const totalStories = useMemo(() => data.reduce((sum, c) => sum + c.stories.length, 0), [data]);
  const categories = useMemo(
    () => [...new Set(data.map((c) => c.category).filter(Boolean) as string[])].sort(),
    [data]
  );
  const categoryCount = categories.length;

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          background: "#f5f3f0",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "40px", color: "#1a1a18", animation: "pulse 1.5s ease-in-out infinite" }}
          >
            bolt
          </span>
          <p style={{ fontSize: "13px", color: "#5c5b57" }}>Loading catalog...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          background: "#f5f3f0",
          textAlign: "center",
          padding: "24px",
        }}
      >
        <span
          className="material-symbols-outlined"
          style={{ fontSize: "48px", color: "rgba(90,89,84,0.25)", marginBottom: "16px" }}
        >
          error_outline
        </span>
        <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a18", marginBottom: "8px" }}>
          Failed to load catalog
        </h2>
        <p style={{ fontSize: "13px", color: "#5c5b57", marginBottom: "16px" }}>{error}</p>
        <p style={{ fontSize: "11px", color: "rgba(90,89,84,0.5)" }}>
          Run:{" "}
          <code
            style={{
              fontFamily: "monospace",
              background: "#efede9",
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            npm run catalog:generate
          </code>
        </p>
      </div>
    );
  }

  const isLocalHost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

  // On localhost: only use iframe when local storybook is confirmed running (cross-origin block otherwise).
  // When deployed: fall back to the deployed storybook URL (same origin, iframe works).
  const previewUrl: string | null = storybookAvailable
    ? storybookActiveUrl
    : isLocalHost
    ? null
    : STORYBOOK_BASE_URL;

  return (
    <StorybookConfigContext.Provider
      value={{
        localUrl: STORYBOOK_LOCAL_URL,
        deployedUrl: STORYBOOK_BASE_URL,
        previewUrl,
        theme: STORYBOOK_THEME,
        isAvailable: storybookAvailable,
      }}
    >
      <div style={{ height: "100vh", overflow: "hidden", background: "#f5f3f0" }}>
        <TopNav query={search.query} onQueryChange={search.setQuery} />

        {/* Layout: sidebar + main content, below fixed nav */}
        <div style={{ display: "flex", height: "100vh", paddingTop: "64px" }}>
          <Sidebar
            filters={search.filters}
            categories={categories}
            onToggleCategory={search.toggleCategory}
            onToggleInteractive={search.toggleInteractive}
            onClear={search.clearFilters}
          />

          {/* Main content — scrollable, hero at top */}
          <main
            className="custom-scrollbar"
            style={{ flex: 1, overflowY: "auto" }}
          >
            {/* Hero section */}
            <div
              className="grid-bg"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "200px",
                textAlign: "center",
                padding: "48px 32px 36px",
              }}
            >
              <h1
                className="hero-title"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(36px, 5vw, 64px)",
                  fontWeight: 800,
                  color: "#1a1a18",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  marginBottom: "14px",
                }}
              >
                Component Library
              </h1>
              <p
                className="hero-subtitle"
                style={{
                  fontSize: "13px",
                  color: "#5c5b57",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span>{search.totalCount} components</span>
                <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "#c8c6c2", display: "inline-block" }} />
                <span>{categoryCount} categories</span>
                <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "#c8c6c2", display: "inline-block" }} />
                <span>{totalStories} stories</span>
              </p>
            </div>

            {/* Search result hint */}
            {search.query && (
              <div style={{ padding: "16px 32px 0" }}>
                <p style={{ fontSize: "12px", color: "#5c5b57" }}>
                  {search.results.length} result{search.results.length !== 1 ? "s" : ""} for{" "}
                  <span style={{ fontWeight: 600, color: "#1a1a18" }}>"{search.query}"</span>
                </p>
              </div>
            )}

            {/* Grid */}
            <div style={{ padding: "24px 32px 40px" }}>
              <ComponentGrid
                components={search.results}
                storybookBaseUrl={STORYBOOK_BASE_URL}
                onSelect={panel.open}
              />
            </div>
          </main>
        </div>

        {/* Detail panel */}
        <DetailPanel
          component={panel.selectedComponent}
          isOpen={panel.isOpen}
          onClose={panel.close}
          storybookBaseUrl={STORYBOOK_BASE_URL}
        />
      </div>
    </StorybookConfigContext.Provider>
  );
}
