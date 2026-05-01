import React from "react";
import { cn } from "@/utils/cn";
import { getIconClass } from "@cspl/theme";
import Text from "@cspl/text";
import Badge from "@cspl/badge";
import LinkButton from "@cspl/link-button";
import type { ExpandableInfoTileProps } from "./types";
import {
  chevronIconVariants,
  containerVariants,
  contentVariants,
  headerButtonVariants,
  headerTitleVariants,
  itemRowVariants,
  itemSubtitleVariants,
  itemTitleVariants,
} from "./styles";

const ExpandableInfoTile: React.FC<ExpandableInfoTileProps> = ({
  header,
  items,
  onExpandedChange,
  onItemCtaClick,
  className,
}) => {
  const isExpandable = Boolean(header?.isExpandable);
  const [isExpanded, setIsExpanded] = React.useState(
    header?.defaultExpanded ?? true,
  );
  const contentId = React.useId();
  const isOpen = isExpandable ? isExpanded : true;

  const handleToggle = React.useCallback(() => {
    if (!isExpandable) return;

    const next = !isExpanded;
    setIsExpanded(next);
    onExpandedChange?.(next);
  }, [isExpandable, isExpanded, onExpandedChange]);

  return (
    <div
      className={cn(containerVariants(), className)}
      data-testid="expandable-info-tile-container"
    >
      {header ? (
        <button
          type="button"
          className={headerButtonVariants({ expandable: isExpandable })}
          onClick={handleToggle}
          {...(isExpandable
            ? { "aria-expanded": isOpen, "aria-controls": contentId }
            : {})}
          data-testid="expandable-info-tile-header"
        >
          <Text
            text={header.title}
            as="p"
            className={headerTitleVariants()}
            data-testid="expandable-info-tile-header-title"
          />
          {isExpandable ? (
            <i
              className={cn(
                getIconClass("chevron-down-large-filled", "base"),
                chevronIconVariants({ expanded: isOpen }),
              )}
              aria-hidden
              data-testid="expandable-info-tile-chevron"
            />
          ) : null}
        </button>
      ) : null}

      <div
        id={contentId}
        className={contentVariants({ open: isOpen })}
        data-testid="expandable-info-tile-content"
      >
        {items.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className={cn(
              itemRowVariants(),
              !header && index === 0 && "border-t-0",
            )}
            data-testid={`expandable-info-tile-item-${index}`}
          >
            <div className="flex items-center justify-between gap-120">
              <div className="flex flex-col gap-20 min-w-0">
                <Text
                  text={item.title}
                  as="p"
                  className={itemTitleVariants()}
                  data-testid={`expandable-info-tile-item-title-${index}`}
                />
                {(item.subtitle || item.badge) && (
                  <div className="flex items-center gap-80">
                    {item.subtitle ? (
                      <Text
                        text={item.subtitle}
                        as="p"
                        className={itemSubtitleVariants()}
                        data-testid={`expandable-info-tile-item-subtitle-${index}`}
                      />
                    ) : null}
                    {item.badge ? (
                      <span
                        data-testid={`expandable-info-tile-item-badge-${index}`}
                      >
                        <Badge {...item.badge} />
                      </span>
                    ) : null}
                  </div>
                )}
              </div>

              {item.cta ? (
                <div data-testid={`expandable-info-tile-item-cta-${index}`}>
                  <LinkButton
                    size="xs"
                    tone="brand"
                    widgetHeader={item.cta}
                    onLinkClick={(event) =>
                      onItemCtaClick?.(event, item, index)
                    }
                  />
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpandableInfoTile;
export type {
  ExpandableInfoTileProps,
  ExpandableInfoTileHeader,
  ExpandableInfoTileItem,
} from "./types";
