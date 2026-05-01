import { ComponentCard } from "./ComponentCard.tsx";
import type { CatalogComponent } from "../../types.ts";

interface ComponentGridProps {
  components: CatalogComponent[];
  storybookBaseUrl: string;
  onSelect: (component: CatalogComponent) => void;
}

export function ComponentGrid({ components, storybookBaseUrl, onSelect }: ComponentGridProps) {
  if (components.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span
          className="material-symbols-outlined text-[48px] mb-4"
          style={{ color: "rgba(90,89,84,0.25)" }}
        >
          search_off
        </span>
        <p className="text-sm font-semibold mb-1" style={{ color: "#1a1a18" }}>No components found</p>
        <p className="text-xs" style={{ color: "#5c5b57" }}>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "24px",
      }}
    >
      {components.map((component, index) => (
        <ComponentCard
          key={component.name}
          component={component}
          storybookBaseUrl={storybookBaseUrl}
          onSelect={onSelect}
          index={index}
        />
      ))}
    </div>
  );
}
