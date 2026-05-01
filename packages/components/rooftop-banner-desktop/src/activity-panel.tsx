import React, { useEffect, useRef, useState } from "react";
import ContextualCard from "@cspl/contextual-card";
import { ChipButton } from "@cspl/chip-button";
import IconButton from "@cspl/icon-button";
import { Popover } from "@cspl/popover";
import { Actions } from "@/utils/action";
import type { ActivityPanelProps, ActivityPanelItem } from "./types";

export const ActivityPanel: React.FC<ActivityPanelProps> = ({
  isOpen,
  title = "My Activity",
  items = [],
  viewAllCta,
  emptyStateText = "No recent activity",
  showPreview = false,
  onClose,
  onItemClick,
  onViewAllClick,
  onPreviewDismissed,
  excludeFromClickOutside,
  popoverButtons,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsExpanded(false);
    }
  }, [isOpen]);

  // Click outside handling for preview state only (Popover handles its own)
  useEffect(() => {
    if (!isOpen) return;

    // Only handle click outside for preview state
    const shouldShowPreviewState =
      isOpen && showPreview && !hasInteracted && items.length > 0;
    if (!shouldShowPreviewState) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (panelRef.current?.contains(target)) {
        return;
      }

      if (excludeFromClickOutside?.current?.contains(target)) {
        return;
      }

      onClose?.();
    };

    const timeoutId = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    isOpen,
    onClose,
    excludeFromClickOutside,
    showPreview,
    hasInteracted,
    items.length,
  ]);

  // Escape key handling for preview state only (Popover handles its own)
  useEffect(() => {
    const shouldShowPreviewState =
      isOpen && showPreview && !hasInteracted && items.length > 0;
    if (!shouldShowPreviewState) return;

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => document.removeEventListener("keydown", handleEscKey);
  }, [isOpen, onClose, showPreview, hasInteracted, items.length]);

  const previewItems = items.slice(0, 3);

  const handleViewAllClick = () => {
    setHasInteracted(true);
    setIsExpanded(true);
    onPreviewDismissed?.();
    onViewAllClick?.();
  };

  const handleClose = () => {
    setIsExpanded(false);
    onClose?.();
  };

  // Handle primary button click with redirection support
  const handlePrimaryClick = () => {
    // Always call onClick if provided
    popoverButtons?.primary?.onClick?.();

    if (popoverButtons?.primary?.redirection?.action === Actions.DEEP_LINK) {
      const url = (popoverButtons.primary.redirection.data as { url?: string })
        ?.url;
      if (url) {
        window.location.href = url;
        return;
      }
    }
    if (!popoverButtons?.primary?.redirection) {
      handleViewAllClick();
    }
  };

  // Handle secondary button click with redirection support
  const handleSecondaryClick = () => {
    // Always call onClick if provided
    popoverButtons?.secondary?.onClick?.();

    if (popoverButtons?.secondary?.redirection?.action === Actions.DEEP_LINK) {
      const url = (
        popoverButtons.secondary.redirection.data as { url?: string }
      )?.url;
      if (url) {
        window.location.href = url;
        return;
      }
    }
    if (!popoverButtons?.secondary?.redirection) {
      handleClose();
    }
  };

  // Show preview on first render if isOpen, showPreview is true and hasn't been interacted with
  const shouldShowPreview =
    isOpen && showPreview && !hasInteracted && items.length > 0;

  // Show expanded popover if isOpen and (expanded, preview was dismissed, showPreview is false, or no items)
  // Always show expanded panel even when items.length is 0 to display empty state
  const shouldShowExpanded =
    isOpen &&
    (isExpanded || hasInteracted || !showPreview || items.length === 0);

  // Collapsed preview state - shows stacked cards only, no background (first render only)
  if (shouldShowPreview) {
    return (
      <div
        ref={panelRef}
        className="absolute -right-22 top-full mt-2 z-50 animate-in slide-in-from-top-2 fade-in duration-200"
        data-testid="activity-panel"
      >
        {/* Stacked cards container - no background, cards only */}
        <div className="relative w-[21rem]">
          <div className="relative">
            {/* Arrow pointer with subtle shadow */}
            <div
              className="absolute -top-2 right-25 w-4 h-4 bg-white-500 rotate-45"
              style={{
                zIndex: previewItems.length + 1,
                boxShadow: "-2px -2px 4px rgba(0,0,0,0.06)",
              }}
            />

            {previewItems.map((item: ActivityPanelItem, index: number) => {
              // Card widths: 1st = container width (21rem/336px), 2nd = 280px (17.5rem), 3rd = 240px (15rem)
              const widths = [21, 17.5, 15];
              // Vertical offsets: 1st→2nd = 16px (1rem), 2nd→3rd = 12px (0.75rem)
              const offsets = [0, 1, 1.75];
              // Fallback is defensive code - previewItems is limited to 3 items (indices 0-2)
              // so index >= 3 is impossible, but we keep the fallback for safety
              // istanbul ignore next - defensive code, unreachable in normal operation
              const cardWidth = widths[index] ?? widths[widths.length - 1];
              // istanbul ignore next - defensive code, unreachable in normal operation
              const topPosition = offsets[index] ?? offsets[offsets.length - 1];
              const containerWidth = 21;
              const leftOffset = (containerWidth - cardWidth) / 2;

              return (
                <div
                  key={item.id}
                  className="transition-all duration-300 rounded-2xl overflow-hidden"
                  style={{
                    position: index === 0 ? "relative" : "absolute",
                    top: `${topPosition}rem`,
                    left: `${leftOffset}rem`,
                    width: `${cardWidth}rem`,
                    maxWidth: `${cardWidth}rem`,
                    zIndex: previewItems.length - index,
                    boxShadow:
                      index === 0
                        ? "0 8px 28px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.04)"
                        : "0 4px 16px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
                  }}
                >
                  <ContextualCard
                    id={item.id}
                    media={item.media}
                    leftBadge={
                      item.leftBadge || {
                        iconBackgroundColor: "",
                        text: "",
                      }
                    }
                    buName={item.buName}
                    buColor={item.buColor}
                    title={item.title}
                    subTitle={item.subTitle}
                    badges={item.badges || []}
                    cta={{
                      text: item.cta.text,
                      redirection:
                        (item.cta.redirection as unknown as Record<
                          string,
                          unknown
                        >) || {},
                    }}
                    isSingleCard={true}
                    showBorder={false}
                    onCardClick={() => onItemClick?.(item, index)}
                    className="cursor-pointer"
                    style={{ width: "100%", maxWidth: "100%", minWidth: 0 }}
                  />
                </div>
              );
            })}
            {/* Spacer for stacked cards to account for peek offsets */}
            <div
              style={{
                height: `${previewItems.length === 3 ? 1.75 : previewItems.length === 2 ? 1 : 0}rem`,
              }}
            />
          </div>

          {/* Footer with View All and Close buttons - parallel (side by side) */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <div className="w-fit">
              <ChipButton
                onClick={handleViewAllClick}
                cta={{
                  text: viewAllCta?.text || "View all",
                  variant: "white",
                  size: "medium",
                }}
                data-testid="activity-panel-view-all"
              />
            </div>
            <div className="bg-white-500 rounded-full">
              <IconButton
                onClick={handleClose}
                theme="light"
                icon="cross-large-outline"
                data-testid="activity-panel-close"
                aria-label="Close"
                size="base"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Expanded state - using Popover component
  if (shouldShowExpanded) {
    // Build footer config from popoverButtons
    const footerConfig =
      popoverButtons?.primary || popoverButtons?.secondary
        ? {
            primaryButton: popoverButtons?.primary
              ? {
                  text: popoverButtons.primary.text,
                  onClick: handlePrimaryClick,
                }
              : undefined,
            secondaryButton: popoverButtons?.secondary
              ? {
                  text: popoverButtons.secondary.text,
                  onClick: handleSecondaryClick,
                }
              : undefined,
          }
        : undefined;

    return (
      <div
        className="absolute -right-22 top-full z-50"
        data-testid="activity-panel"
      >
        <Popover
          isOpen={true}
          header={{
            title,
            actionType: "close",
            onActionClick: handleClose,
          }}
          footer={footerConfig}
          onClose={handleClose}
          excludeFromClickOutside={excludeFromClickOutside}
          anchorPosition="right"
          anchorClassName="!right-25"
          position="right"
          testId="activity-panel-popover"
        >
          {items.length > 0 ? (
            <div className="flex flex-col gap-3 p-3">
              {items.map((item: ActivityPanelItem, index: number) => (
                <div key={item.id}>
                  <ContextualCard
                    id={item.id}
                    media={item.media}
                    leftBadge={
                      item.leftBadge || {
                        iconBackgroundColor: "",
                        text: "",
                      }
                    }
                    buName={item.buName}
                    buColor={item.buColor}
                    title={item.title}
                    subTitle={item.subTitle}
                    badges={item.badges || []}
                    cta={{
                      text: item.cta.text,
                      redirection:
                        (item.cta.redirection as unknown as Record<
                          string,
                          unknown
                        >) || {},
                    }}
                    isSingleCard={true}
                    showBorder={true}
                    onCardClick={() => onItemClick?.(item, index)}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    style={{ width: "100%", maxWidth: "100%", minWidth: 0 }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              className="flex items-center justify-center p-8 text-slate-500 min-h-70 text-center"
              data-testid="activity-panel-empty-state"
            >
              <p className="text-sm">{emptyStateText}</p>
            </div>
          )}
        </Popover>
      </div>
    );
  }

  // Nothing to show
  return null;
};

export default ActivityPanel;
