import { useState, useCallback, useEffect } from "react";
import type { CatalogComponent } from "../../types.ts";
import { useStorybookConfig, buildIframeUrl } from "../StorybookContext.tsx";
import { StorybookOfflinePlaceholder } from "./StorybookOfflinePlaceholder.tsx";

interface DetailPanelProps {
  component: CatalogComponent | null;
  isOpen: boolean;
  onClose: () => void;
  storybookBaseUrl: string;
}

export function DetailPanel({ component, isOpen, onClose, storybookBaseUrl }: DetailPanelProps) {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);
  const [codeTab, setCodeTab] = useState<"tsx" | "jsx">("tsx");
  const [copied, setCopied] = useState<string | null>(null);

  // Reset story index when component changes
  useEffect(() => {
    setSelectedStoryIndex(0);
  }, [component?.name]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (isOpen) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  const copyToClipboard = useCallback((text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  }, []);

  const { previewUrl, theme, isAvailable } = useStorybookConfig();

  if (!component) return null;

  const selectedStory = component.stories[selectedStoryIndex] ?? component.stories[0];
  const importStatement = `import { ${component.displayName} } from "@cspl/${component.name}";`;
  const storybookUrl = selectedStory
    ? `${storybookBaseUrl}/?path=/story/${selectedStory.storyId}`
    : storybookBaseUrl;
  const props = Object.entries(component.props);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.25)",
          zIndex: 40,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 200ms",
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100%",
          width: "500px",
          maxWidth: "100vw",
          background: "#ffffff",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.12)",
        }}
      >
        {/* Header */}
        <div
          style={{
            flexShrink: 0,
            padding: "24px 24px 16px",
            background: "#ffffff",
            borderBottom: "1px solid rgba(0,0,0,0.07)",
          }}
        >
          {/* Title row */}
          <div className="flex items-start gap-3 mb-3">
            <div style={{ flex: 1, minWidth: 0 }}>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "28px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#1a1a18",
                  lineHeight: 1.2,
                  marginBottom: "6px",
                }}
              >
                {component.displayName}
              </h2>

              {/* "Also known as" from keywords */}
              {component.keywords && component.keywords.length > 0 && (
                <p
                  style={{
                    fontSize: "12px",
                    fontStyle: "italic",
                    color: "#5c5b57",
                    marginBottom: "8px",
                  }}
                >
                  Also known as: {component.keywords.slice(0, 5).join(", ")}
                </p>
              )}

              <div className="flex items-center gap-1.5 flex-wrap">
                {component.category && (
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase"
                    style={{ background: "#e8e6e2", color: "#5c5b57", letterSpacing: "0.05em" }}
                  >
                    {component.category}
                  </span>
                )}
                {component.sectionType && (
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase"
                    style={{ background: "#e8e6e2", color: "#5c5b57", letterSpacing: "0.05em" }}
                  >
                    {component.sectionType}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                padding: "6px",
                borderRadius: "6px",
                color: "#5c5b57",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                flexShrink: 0,
                transition: "background 150ms ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#efede9"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>close</span>
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 mb-3">
            <a
              href={storybookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold"
              style={{
                padding: "7px 14px",
                borderRadius: "6px",
                background: "#000000",
                color: "#ffffff",
                textDecoration: "none",
                transition: "opacity 200ms",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.8"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "15px" }}>open_in_new</span>
              Open in Storybook
            </a>
            <button
              style={{
                padding: "7px",
                borderRadius: "6px",
                border: "1px solid rgba(0,0,0,0.12)",
                color: "#5c5b57",
                background: "transparent",
                cursor: "pointer",
                transition: "background 150ms ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#efede9"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>share</span>
            </button>
          </div>

          {/* Import block */}
          <div
            className="flex items-center gap-2"
            style={{
              background: "#f5f3f0",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: "6px",
              padding: "8px 12px",
            }}
          >
            <code
              style={{
                fontSize: "11px",
                color: "#1a1a18",
                fontFamily: "monospace",
                flex: 1,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {importStatement}
            </code>
            <button
              onClick={() => copyToClipboard(importStatement, "import")}
              style={{
                padding: "4px",
                borderRadius: "4px",
                background: "transparent",
                border: "none",
                color: copied === "import" ? "#1a1a18" : "rgba(90,89,84,0.45)",
                cursor: "pointer",
                flexShrink: 0,
                transition: "color 200ms",
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "15px" }}>
                {copied === "import" ? "check" : "content_copy"}
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div
          className="custom-scrollbar"
          style={{ flex: 1, overflowY: "auto" }}
        >
          {/* Live Preview */}
          {selectedStory && (
            <section style={{ padding: "20px 24px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
              <p
                className="uppercase font-semibold mb-3"
                style={{ fontSize: "10px", color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
              >
                Live Preview
              </p>
              <div
                style={{
                  aspectRatio: "16/6",
                  background: "#f5f3f0",
                  borderRadius: "8px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {isAvailable !== null && previewUrl ? (
                  <iframe
                    key={selectedStory.storyId}
                    src={buildIframeUrl(previewUrl, selectedStory.storyId, theme)}
                    style={{ width: "100%", height: "100%", border: "none" }}
                    title={selectedStory.storyName}
                  />
                ) : isAvailable === false && !previewUrl ? (
                  <StorybookOfflinePlaceholder showStartCommand />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: "11px", color: "rgba(90,89,84,0.3)" }}>Checking Storybook...</span>
                  </div>
                )}
                {selectedStory.domMetadata.dimensions.width > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: "8px",
                      right: "8px",
                      fontSize: "9px",
                      color: "rgba(90,89,84,0.5)",
                      fontFamily: "monospace",
                      background: "rgba(255,255,255,0.85)",
                      padding: "2px 6px",
                      borderRadius: "4px",
                      zIndex: 1,
                    }}
                  >
                    {selectedStory.domMetadata.dimensions.width} × {selectedStory.domMetadata.dimensions.height}
                  </span>
                )}
              </div>

              {/* Variant pills */}
              {component.stories.length > 1 && (
                <div
                  className="custom-scrollbar"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginTop: "12px",
                  }}
                >
                  {component.stories.map((story, i) => (
                    <button
                      key={story.storyId}
                      onClick={() => setSelectedStoryIndex(i)}
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        border: i === selectedStoryIndex
                          ? "2px solid #000000"
                          : "1px solid rgba(0,0,0,0.1)",
                        background: i === selectedStoryIndex ? "#e8e6e2" : "#f5f3f0",
                        fontSize: "11px",
                        fontWeight: i === selectedStoryIndex ? 600 : 400,
                        color: i === selectedStoryIndex ? "#1a1a18" : "#5c5b57",
                        cursor: "pointer",
                        transition: "all 150ms",
                      }}
                    >
                      {story.storyName}
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Description */}
          {component.description && (
            <section style={{ padding: "20px 24px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
              <p
                className="uppercase font-semibold mb-2"
                style={{ fontSize: "10px", color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
              >
                Description
              </p>
              <p style={{ fontSize: "13px", color: "#5c5b57", fontStyle: "italic", lineHeight: 1.6 }}>
                {component.description}
              </p>
            </section>
          )}

          {/* When to use */}
          {component.useCases && component.useCases.length > 0 && (
            <section style={{ padding: "20px 24px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
              <p
                className="uppercase font-semibold mb-3"
                style={{ fontSize: "10px", color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
              >
                When to Use
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {component.useCases.map((useCase, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "16px", color: "#1a1a18", marginTop: "1px", flexShrink: 0 }}
                    >
                      check_small
                    </span>
                    <span style={{ fontSize: "13px", color: "#5c5b57", lineHeight: 1.5 }}>{useCase}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Similar to */}
          {component.similarTo && component.similarTo.length > 0 && (
            <section style={{ padding: "20px 24px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
              <p
                className="uppercase font-semibold mb-2"
                style={{ fontSize: "10px", color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
              >
                Similar To
              </p>
              <p style={{ fontSize: "13px", color: "#5c5b57" }}>
                {component.similarTo.map((name, i) => (
                  <span key={name}>
                    <button
                      style={{
                        color: "#1a1a18",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        fontSize: "inherit",
                        transition: "opacity 200ms",
                        fontWeight: 500,
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.textDecoration = "underline"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.textDecoration = "none"; }}
                    >
                      {name}
                    </button>
                    {i < (component.similarTo?.length ?? 0) - 1 && (
                      <span style={{ margin: "0 6px", color: "rgba(0,0,0,0.2)" }}>/</span>
                    )}
                  </span>
                ))}
              </p>
            </section>
          )}

          {/* Props table */}
          {props.length > 0 && (
            <section style={{ padding: "20px 24px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
              <p
                className="uppercase font-semibold mb-3"
                style={{ fontSize: "10px", color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
              >
                Props
              </p>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                  <thead>
                    <tr>
                      {["Name", "Type", "Req", "Default"].map((col) => (
                        <th
                          key={col}
                          style={{
                            textAlign: col === "Req" ? "center" : "left",
                            paddingBottom: "8px",
                            paddingRight: "12px",
                            color: "rgba(90,89,84,0.45)",
                            fontWeight: 600,
                            fontSize: "10px",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {props.map(([name, info]) => (
                      <tr key={name} style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                        <td style={{ padding: "8px 12px 8px 0" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            {info.required && (
                              <span
                                className="material-symbols-outlined"
                                style={{ fontSize: "12px", color: "#dc2626" }}
                              >
                                priority_high
                              </span>
                            )}
                            <code style={{ fontFamily: "monospace", color: "#1a1a18", fontSize: "12px" }}>
                              {name}
                            </code>
                          </div>
                        </td>
                        <td style={{ padding: "8px 12px 8px 0", maxWidth: "120px" }}>
                          <code
                            style={{
                              fontFamily: "monospace",
                              color: "#5c5b57",
                              fontSize: "11px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              display: "block",
                            }}
                          >
                            {info.type}
                          </code>
                        </td>
                        <td style={{ padding: "8px 12px 8px 0", textAlign: "center" }}>
                          {info.required ? (
                            <span style={{ color: "#dc2626", fontWeight: 700, fontSize: "12px" }}>✓</span>
                          ) : (
                            <span style={{ color: "rgba(90,89,84,0.25)" }}>—</span>
                          )}
                        </td>
                        <td style={{ padding: "8px 0" }}>
                          {info.default ? (
                            <code style={{ fontFamily: "monospace", color: "rgba(90,89,84,0.5)", fontSize: "11px" }}>
                              {info.default}
                            </code>
                          ) : (
                            <span style={{ color: "rgba(90,89,84,0.25)" }}>—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Code block */}
          {component.examples.length > 0 && (
            <section style={{ padding: "20px 24px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <p
                  className="uppercase font-semibold"
                  style={{ fontSize: "10px", color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
                >
                  Code
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "2px",
                    background: "#f5f3f0",
                    border: "1px solid rgba(0,0,0,0.08)",
                    padding: "2px",
                    borderRadius: "6px",
                  }}
                >
                  {(["tsx", "jsx"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setCodeTab(tab)}
                      style={{
                        padding: "3px 10px",
                        borderRadius: "4px",
                        fontSize: "11px",
                        fontWeight: 500,
                        background: codeTab === tab ? "#ffffff" : "transparent",
                        color: codeTab === tab ? "#1a1a18" : "#5c5b57",
                        border: "none",
                        cursor: "pointer",
                        transition: "all 200ms",
                        boxShadow: codeTab === tab ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                      }}
                    >
                      {tab.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ position: "relative" }}>
                <pre
                  className="custom-scrollbar"
                  style={{
                    background: "#1a1a18",
                    borderRadius: "8px",
                    padding: "16px",
                    fontSize: "11px",
                    color: "#e4e2de",
                    fontFamily: "monospace",
                    overflowX: "auto",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    lineHeight: 1.7,
                  }}
                >
                  {component.examples[0].content}
                </pre>
                <button
                  onClick={() => copyToClipboard(component.examples[0].content, "code")}
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    padding: "6px",
                    borderRadius: "6px",
                    background: "rgba(255,255,255,0.08)",
                    border: "none",
                    color: copied === "code" ? "#e4e2de" : "rgba(228,226,222,0.5)",
                    cursor: "pointer",
                    transition: "color 200ms, background 200ms",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.14)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)"; }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "15px" }}>
                    {copied === "code" ? "check" : "content_copy"}
                  </span>
                </button>
              </div>
            </section>
          )}

          {/* DOM Summary */}
          {selectedStory?.domMetadata.domTreeSummary && (
            <section style={{ padding: "20px 24px" }}>
              <p
                className="uppercase font-semibold mb-3"
                style={{ fontSize: "10px", color: "rgba(90,89,84,0.45)", letterSpacing: "0.06em" }}
              >
                DOM Structure
              </p>
              <pre
                className="custom-scrollbar"
                style={{
                  background: "#f5f3f0",
                  borderRadius: "8px",
                  padding: "14px",
                  fontSize: "10px",
                  color: "#5c5b57",
                  fontFamily: "monospace",
                  overflowX: "auto",
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.5,
                }}
              >
                {selectedStory.domMetadata.domTreeSummary}
              </pre>
            </section>
          )}

          {/* Bottom padding */}
          <div style={{ height: "32px" }} />
        </div>
      </div>
    </>
  );
}
