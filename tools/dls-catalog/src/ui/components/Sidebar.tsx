import type { Filters } from "../hooks/useSearch.ts";

const CATEGORY_ICONS: Record<string, string> = {
  card: "credit_card",
  slider: "view_carousel",
  banner: "campaign",
  list: "format_list_bulleted",
  filter: "filter_list",
  navigation: "menu",
  modal: "open_in_full",
  tab: "tab",
  button: "smart_button",
  badge: "label",
  input: "edit_note",
  media: "play_circle",
  seo: "travel_explore",
  feedback: "notifications",
  loader: "hourglass_empty",
  accordion: "expand_circle_down",
  utility: "build",
  layout: "grid_view",
  overlay: "layers",
  commerce: "shopping_cart",
  "data-display": "bar_chart",
  "data-input": "edit_note",
};

function categoryIcon(cat: string): string {
  const lower = cat.toLowerCase().replace(/\s+/g, "-");
  return CATEGORY_ICONS[lower] ?? CATEGORY_ICONS[lower.split("-")[0]] ?? "category";
}

function categoryLabel(cat: string): string {
  return cat
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

interface SidebarProps {
  filters: Filters;
  categories: string[];
  onToggleCategory: (category: string) => void;
  onToggleInteractive: () => void;
  onClear: () => void;
}

export function Sidebar({ filters, categories, onToggleCategory, onToggleInteractive, onClear }: SidebarProps) {
  const hasActiveFilters = filters.category.length > 0 || filters.hasInteractive !== null;

  return (
    <aside
      className="w-64 shrink-0 flex flex-col h-full overflow-hidden"
      style={{
        background: "#efede9",
        borderRight: "1px solid rgba(0,0,0,0.07)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-6 pb-3">
        <span
          className="text-xs font-semibold uppercase"
          style={{ color: "#5c5b57", letterSpacing: "0.06em" }}
        >
          Filters
        </span>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="text-xs transition-colors duration-200"
            style={{ color: "#1a1a18", textDecoration: "underline", textUnderlineOffset: "2px" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.6"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
          >
            Reset
          </button>
        )}
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-2 pb-2">
        {/* Category section */}
        <p
          className="px-3 pb-2 pt-1 text-xs font-semibold uppercase"
          style={{ color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
        >
          Category
        </p>
        <div className="flex flex-col gap-0.5">
          {categories.map((cat) => {
            const active = filters.category.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => onToggleCategory(cat)}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm text-left"
                style={{
                  background: active ? "#1a1a18" : "transparent",
                  color: active ? "#ffffff" : "#5c5b57",
                  fontWeight: active ? 500 : 400,
                  transition: "background 150ms ease, color 150ms ease",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.background = "#e4e2de";
                    (e.currentTarget as HTMLButtonElement).style.color = "#1a1a18";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = "#5c5b57";
                  }
                }}
              >
                <span className="material-symbols-outlined text-[18px]">{categoryIcon(cat)}</span>
                {categoryLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Interactive toggle */}
        <div className="mt-5">
          <p
            className="px-3 pb-2 text-xs font-semibold uppercase"
            style={{ color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
          >
            Interactions
          </p>
          <button
            onClick={onToggleInteractive}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm"
            style={{
              background: filters.hasInteractive !== null ? "#1a1a18" : "transparent",
              color: filters.hasInteractive !== null ? "#ffffff" : "#5c5b57",
              fontWeight: filters.hasInteractive !== null ? 500 : 400,
              transition: "background 150ms ease, color 150ms ease",
            }}
            onMouseEnter={(e) => {
              if (filters.hasInteractive === null) {
                (e.currentTarget as HTMLButtonElement).style.background = "#e4e2de";
                (e.currentTarget as HTMLButtonElement).style.color = "#1a1a18";
              }
            }}
            onMouseLeave={(e) => {
              if (filters.hasInteractive === null) {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#5c5b57";
              }
            }}
          >
            <span className="material-symbols-outlined text-[18px]">touch_app</span>
            {filters.hasInteractive === null
              ? "Has Interactions"
              : filters.hasInteractive
              ? "Interactive: Yes"
              : "Interactive: No"}
          </button>
        </div>
      </div>

      {/* Footer */}
      <div
        className="p-4 flex flex-col gap-2"
        style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}
      >
        {[
          { icon: "description", label: "Documentation" },
          { icon: "feedback", label: "Give Feedback" },
        ].map(({ icon, label }) => (
          <a
            key={label}
            href="#"
            className="flex items-center gap-2 text-xs transition-colors duration-200"
            style={{ color: "#5c5b57" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#1a1a18"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#5c5b57"; }}
          >
            <span className="material-symbols-outlined text-[16px]">{icon}</span>
            {label}
          </a>
        ))}
      </div>
    </aside>
  );
}
