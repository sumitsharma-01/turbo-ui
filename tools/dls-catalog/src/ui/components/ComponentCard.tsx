import { useState, useEffect, useRef } from "react";
import type { CatalogComponent } from "../../types.ts";
import { useStorybookConfig, buildIframeUrl } from "../StorybookContext.tsx";
interface ComponentCardProps {
  component: CatalogComponent;
  storybookBaseUrl: string;
  onSelect: (component: CatalogComponent) => void;
  index: number;
}

export function ComponentCard({ component, storybookBaseUrl, onSelect, index }: ComponentCardProps) {
  const [hovered, setHovered] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { previewUrl, theme } = useStorybookConfig();

  const primaryStory = component.stories[0];
  const storybookUrl = primaryStory
    ? `${storybookBaseUrl}/?path=/story/${primaryStory.storyId}`
    : storybookBaseUrl;

  const propCount = Object.keys(component.props).length;
  const storyCount = component.stories.length;

  // Lazy-load iframe only when card enters the viewport
  useEffect(() => {
    if (!primaryStory) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIframeReady(true); },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [primaryStory]);

  // Cap stagger at 30 cards to avoid long delays for large grids
  const staggerIndex = Math.min(index, 30);

  return (
    <div
      ref={cardRef}
      className="card-animated overflow-hidden cursor-pointer flex flex-col"
      style={
        {
          "--card-index": staggerIndex,
          background: "#ffffff",
          border: hovered ? "1px solid rgba(0,0,0,0.22)" : "1px solid rgba(0,0,0,0.08)",
          borderRadius: "6px",
          boxShadow: hovered
            ? "0 8px 24px rgba(0,0,0,0.07)"
            : "none",
          transform: hovered ? "translateY(-3px)" : "none",
          transition: "border-color 200ms ease, box-shadow 200ms ease, transform 200ms ease",
        } as React.CSSProperties
      }
      onClick={() => onSelect(component)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Preview area */}
      <div
        className="relative overflow-hidden"
        style={{ height: "200px", background: "#f5f3f0" }}
      >
        {iframeReady && primaryStory && previewUrl ? (
          <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
            <iframe
              src={buildIframeUrl(previewUrl, primaryStory.storyId, theme)}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "1280px",
                height: "960px",
                transform: "scale(0.203125)",
                transformOrigin: "top left",
                border: "none",
                pointerEvents: "none",
              }}
              title={component.displayName}
            />
          </div>
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: "#eeece8" }}
          >
            <span
              className="font-black"
              style={{
                fontSize: "36px",
                color: "rgba(90,89,84,0.18)",
                fontFamily: "'Playfair Display', Georgia, serif",
              }}
            >
              {component.displayName.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: "rgba(0,0,0,0.72)",
            opacity: hovered ? 1 : 0,
            pointerEvents: hovered ? "auto" : "none",
            transition: "opacity 180ms ease",
          }}
        >
          <a
            href={storybookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-sm font-medium text-white hover:underline"
          >
            View in Storybook
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Name row */}
        <div className="flex items-baseline gap-2 mb-1.5">
          <h3
            className="flex-1 truncate"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "18px",
              fontWeight: 700,
              color: "#1a1a18",
              letterSpacing: "-0.01em",
              lineHeight: 1.2,
            }}
          >
            {component.displayName}
          </h3>
          <span
            style={{
              fontSize: "13px",
              color: "#5c5b57",
              fontWeight: 400,
              flexShrink: 0,
            }}
          >
            {storyCount}
          </span>
        </div>

        {/* Keywords / also known as */}
        {component.keywords && component.keywords.length > 0 && (
          <p
            style={{
              fontSize: "11px",
              fontStyle: "italic",
              color: "#5c5b57",
              marginBottom: "8px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {component.keywords.slice(0, 4).join(", ")}
          </p>
        )}

        {/* Category badge */}
        {component.category && (
          <div className="flex items-center gap-1.5 mb-3 flex-wrap">
            <span
              className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase"
              style={{
                background: "#e8e6e2",
                color: "#5c5b57",
                letterSpacing: "0.05em",
              }}
            >
              {component.category}
            </span>
            {component.sectionType && (
              <span
                className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase"
                style={{
                  background: "#e8e6e2",
                  color: "#5c5b57",
                  letterSpacing: "0.05em",
                }}
              >
                {component.sectionType}
              </span>
            )}
          </div>
        )}

        {/* Description */}
        {component.description && (
          <p
            className="text-xs leading-relaxed mb-3 flex-1"
            style={{
              color: "#5c5b57",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical" as const,
              overflow: "hidden",
            }}
          >
            {component.description}
          </p>
        )}

        {/* Footer */}
        <div
          className="flex items-center gap-3 pt-3 text-[11px]"
          style={{
            color: "rgba(90,89,84,0.45)",
            borderTop: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <span>{storyCount} variant{storyCount !== 1 ? "s" : ""}</span>
          <span style={{ width: "1px", height: "10px", background: "rgba(0,0,0,0.12)" }} />
          <span>{propCount} prop{propCount !== 1 ? "s" : ""}</span>
        </div>
      </div>
    </div>
  );
}
