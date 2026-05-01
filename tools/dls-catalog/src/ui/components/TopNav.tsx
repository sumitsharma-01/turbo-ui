interface TopNavProps {
  query: string;
  onQueryChange: (q: string) => void;
}

export function TopNav({ query, onQueryChange }: TopNavProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 h-16 z-50 glass-panel flex items-center px-6 gap-6"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="material-symbols-outlined" style={{ color: "#1a1a18" }}>bolt</span>
        <span className="font-bold text-sm tracking-tight" style={{ color: "#1a1a18" }}>Turbo UI</span>
      </div>

      {/* Search bar */}
      <div className="flex-1 max-w-xl relative">
        <span
          className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px]"
          style={{ color: "#5c5b57" }}
        >
          search
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search components..."
          style={{
            width: "100%",
            height: "36px",
            paddingLeft: "36px",
            paddingRight: "56px",
            borderRadius: "6px",
            background: "#f5f3f0",
            border: "1px solid rgba(0,0,0,0.12)",
            fontSize: "13px",
            color: "#1a1a18",
            outline: "none",
            transition: "border-color 200ms",
          }}
          onFocus={(e) => { e.target.style.borderColor = "#000000"; }}
          onBlur={(e) => { e.target.style.borderColor = "rgba(0,0,0,0.12)"; }}
        />
        <span
          className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] px-1.5 py-0.5 rounded"
          style={{ color: "#5c5b57", background: "#efede9" }}
        >
          ⌘K
        </span>
      </div>

      {/* Active nav indicator */}
      <div
        className="hidden md:flex items-center px-3 py-1.5 rounded-md text-sm font-medium"
        style={{ color: "#ffffff", background: "#000000" }}
      >
        Components
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1 ml-auto shrink-0">
        {(["settings", "help_outline"] as const).map((icon) => (
          <button
            key={icon}
            className="p-2 rounded-md transition-colors duration-200"
            style={{ color: "#5c5b57" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#efede9"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
          >
            <span className="material-symbols-outlined text-[20px]">{icon}</span>
          </button>
        ))}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ml-1"
          style={{ background: "#1a1a18", color: "#ffffff" }}
        >
          TU
        </div>
      </div>
    </header>
  );
}
