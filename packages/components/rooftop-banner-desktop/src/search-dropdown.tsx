import React from "react";
import type {
  SearchDropdownProps,
  SearchDropdownSection,
  SearchItem,
} from "./types";
import Chip from "@cspl/chip";
import SuggestionCard from "@cspl/suggestion-card";
import { Actions } from "@/utils/action";
import { cn } from "@/utils/cn";

// Leading icon component for SuggestionCard with gray background
const LeadingIconWrapper: React.FC<{
  iconClass: string;
}> = ({ iconClass }) => (
  <div className="flex items-center justify-center shrink-0 w-400 h-400 bg-slate-100 rounded-80">
    <i className={cn(iconClass, "text-2xl text-slate-900")} />
  </div>
);

// Render a single search section
const renderSearchSection = (
  section: SearchDropdownSection,
  sectionIndex: number,
) => {
  const {
    title,
    primaryCta,
    leftIcon,
    ctaClick,
    items,
    onItemClick,
    renderType = "list",
  } = section;

  // Static trailing icon for list type
  const trailingIcon = "chevron-right-outline";

  if (!items || items.length === 0) return null;

  // For list type, use leftIcon or default to magnifying-glass-outline
  // For chip type, use leftIcon directly (should be provided in props)
  const defaultLeftIcon =
    renderType === "chip"
      ? leftIcon || "high-demand-filled"
      : leftIcon || "magnifying-glass-outline";

  // Extract deepLinkUrl helper
  const getDeepLinkUrl = (item: SearchItem) => {
    return item.redirection?.action === Actions.DEEP_LINK
      ? ((item.redirection?.data as unknown as { url?: string })?.url ??
          undefined)
      : undefined;
  };

  // Handle item click
  const handleItemClick = (
    item: SearchItem,
    index: number,
    e: React.MouseEvent,
  ) => {
    // Always prevent default and call onItemClick to allow parent to handle navigation
    e.preventDefault();
    onItemClick?.(item, index);
  };

  // Handle primary CTA click
  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (primaryCta?.redirection?.action === Actions.DEEP_LINK) {
      const url = (primaryCta.redirection.data as unknown as { url?: string })
        ?.url;
      if (url) {
        window.location.href = url;
        return;
      }
    }
    ctaClick?.();
  };

  const primaryCtaUrl =
    primaryCta?.redirection?.action === Actions.DEEP_LINK
      ? ((primaryCta.redirection.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;
  const CtaContainer: React.ElementType = primaryCtaUrl ? "a" : "button";

  return (
    <div key={sectionIndex} className={cn(sectionIndex > 0 ? "mt-240" : "")}>
      {/* Section Header */}
      {(title || primaryCta) && (
        <div className="flex items-center justify-between mb-120">
          {title && (
            <h5 className="text-fs-160 font-semibold text-slate-900 leading-[20px]">
              {title}
            </h5>
          )}
          {primaryCta && (
            <CtaContainer
              {...(primaryCtaUrl ? { href: primaryCtaUrl } : {})}
              onClick={handleCtaClick}
              className="text-fs-130 font-semibold text-brand-blue-300 underline leading-[16px]"
              data-testid={`section-cta-${sectionIndex}`}
            >
              {primaryCta.text}
            </CtaContainer>
          )}
        </div>
      )}

      {/* Section Content */}
      <div className={renderType === "chip" ? "flex flex-wrap gap-120" : ""}>
        {items.map((item, itemIndex) => {
          const deepLinkUrl = getDeepLinkUrl(item);
          const Container: React.ElementType = deepLinkUrl ? "a" : "div";

          if (renderType === "chip") {
            return (
              <Container
                key={itemIndex}
                {...(deepLinkUrl ? { href: deepLinkUrl } : {})}
                onClick={(e: React.MouseEvent) =>
                  handleItemClick(item, itemIndex, e)
                }
                data-testid={`search-item-${sectionIndex}-${itemIndex}`}
                className={cn((onItemClick || deepLinkUrl) && "cursor-pointer")}
              >
                <Chip
                  size="medium"
                  label={item.label}
                  leadingIcon={defaultLeftIcon}
                />
              </Container>
            );
          }

          // renderType === "list" - uses SuggestionCard with static trailing icon
          return (
            <Container
              key={itemIndex}
              {...(deepLinkUrl ? { href: deepLinkUrl } : {})}
              onClick={(e: React.MouseEvent) =>
                handleItemClick(item, itemIndex, e)
              }
              data-testid={`search-item-${sectionIndex}-${itemIndex}`}
              className={cn((onItemClick || deepLinkUrl) && "cursor-pointer")}
            >
              <SuggestionCard
                title={item.label}
                leadingIcon={<LeadingIconWrapper iconClass={defaultLeftIcon} />}
                trailingIcon={trailingIcon}
              />
            </Container>
          );
        })}
      </div>
    </div>
  );
};

export const SearchDropdown: React.FC<SearchDropdownProps> = ({
  sections,
  isOpen,
}) => {
  if (!isOpen) return null;

  if (!sections || sections.length === 0) {
    return (
      <div
        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white-500 rounded-240 shadow-lg z-50 p-240 w-full max-w-8000 max-h-111 overflow-y-auto"
        data-testid="search-dropdown"
      />
    );
  }

  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white-500 rounded-240 shadow-lg z-50 p-240 w-full max-w-8000 max-h-111 overflow-y-auto"
      data-testid="search-dropdown"
    >
      {sections.map((section, index) => renderSearchSection(section, index))}
    </div>
  );
};
