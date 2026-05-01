interface StorybookOfflinePlaceholderProps {
  showStartCommand?: boolean;
}

const isLocalHost =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

export function StorybookOfflinePlaceholder({ showStartCommand }: StorybookOfflinePlaceholderProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        background: "#f1f3ff",
      }}
    >
      <span
        className="material-symbols-outlined"
        style={{ fontSize: "24px", color: "rgba(72,95,141,0.3)" }}
      >
        play_circle
      </span>
      <p style={{ fontSize: "11px", color: "rgba(72,95,141,0.5)", textAlign: "center", margin: 0 }}>
        Start Storybook to preview
      </p>
      {showStartCommand && isLocalHost && (
        <code
          style={{
            fontSize: "10px",
            color: "#485f8d",
            background: "rgba(255,255,255,0.8)",
            padding: "3px 8px",
            borderRadius: "4px",
            fontFamily: "monospace",
          }}
        >
          npm run dev-storybook
        </code>
      )}
    </div>
  );
}
