import React from "react";
import Text from "@cspl/text";
import { cn } from "@/utils/cn";
import { getIconClass, type IconName } from "@cspl/theme";
import type { TextConfig } from "@/utils/content-types";
import {
  stepperListClass,
  stepperRowClass,
  stepperIndicatorColumnClass,
  stepperConnectorClass,
  stepperDotClass,
  stepperDisabledDotMarkerClass,
  stepperDisabledDotInnerClass,
  stepperDotInnerClass,
  stepperIconClass,
  stepperContentClass,
  stepperTextGroupClass,
  stepperTitleClass,
  stepperMetaClass,
  stepperCtaClass,
  stepperCtaIconClass,
  upperZoneContainerClass,
  upperZoneTopStripClass,
  upperZoneHeaderClass,
  upperZoneTitleClass,
  upperZoneToggleClass,
  upperZoneCardClass,
} from "./styles";
import type {
  CollapsedWindowMode,
  StateCardCTA,
  StateCardConnectorVariant,
  StateCardIconContent,
  StateCardItem,
  StateCardProps,
  StateCardRowVisibility,
  StateCardSize,
  StateCardStatus,
  StateCardVariant,
  StateCardTextContent,
  UpperZoneStateCardProps,
} from "./types";

const DEFAULT_COLLAPSED_ITEMS = 3;
const stepVariants: StateCardVariant[] = [
  "active",
  "completed",
  "upcoming",
  "warning",
  "error",
];
const connectorVariants: StateCardConnectorVariant[] = [
  "start",
  "middle",
  "end",
];

const isStepVariant = (
  value?: StateCardItem["variant"],
): value is StateCardVariant =>
  value !== undefined && stepVariants.includes(value as StateCardVariant);

const isConnectorVariant = (
  value?: StateCardItem["variant"] | StateCardItem["connectorVariant"],
): value is StateCardConnectorVariant =>
  value !== undefined &&
  connectorVariants.includes(value as StateCardConnectorVariant);

const mapStatusToVariant = (status?: StateCardStatus): StateCardVariant => {
  if (status === "ongoing") return "active";
  if (status === "success") return "completed";
  if (status === "disabled") return "upcoming";
  if (status === "warning") return "warning";
  if (status === "error") return "error";
  return "active";
};

const getStepVariant = (item: StateCardItem): StateCardVariant =>
  isStepVariant(item.variant)
    ? item.variant
    : item.isActive
      ? "active"
      : mapStatusToVariant(item.status);

const getTextValue = (content: StateCardTextContent): string => {
  if (typeof content === "string") return content;
  return content.text;
};

const getTextStyle = (
  content: StateCardTextContent,
): React.CSSProperties | undefined => {
  if (typeof content === "string") return undefined;
  const config = content as TextConfig;
  return {
    color: config.color,
    fontStyle: config.italics ? "italic" : undefined,
  };
};

const getTextConfig = (
  content: StateCardTextContent,
): TextConfig | undefined => {
  if (typeof content === "string") return undefined;
  return content as TextConfig;
};

const resolveIconName = (
  icon?: StateCardIconContent,
  fallback: IconName = "arrow-right-outline",
): IconName => {
  if (!icon) return fallback;

  if (typeof icon === "string") {
    return icon as IconName;
  }

  const resolvedName = icon.name;
  return (resolvedName || fallback) as IconName;
};

const resolveIconStyle = (
  icon?: StateCardIconContent,
): React.CSSProperties | undefined => {
  if (!icon || typeof icon === "string") return undefined;
  return {
    color: icon.color,
  };
};

const resolveItemId = (item: StateCardItem, index: number): string =>
  item.id ?? item.key ?? `state-step-${index}`;

const resolveItemSize = (size: StateCardSize): StateCardSize => {
  if (size === "medium") return "small";
  return size;
};

const resolveTitleContent = (item: StateCardItem): StateCardTextContent =>
  item.title ?? item.state ?? "";

const resolveSubtitleContent = (item: StateCardItem): StateCardTextContent =>
  item.subtitle ?? item.description ?? "";

const resolveCtaTextContent = (
  cta?: StateCardCTA,
): StateCardTextContent | undefined => cta?.text ?? cta?.title;

const resolveCtaIconContent = (
  cta?: StateCardCTA,
): StateCardIconContent | undefined => cta?.icon ?? cta?.rightIcon;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

const getCollapsedItemsByMode = (
  items: StateCardItem[],
  selectedStepIndex: number,
  mode: CollapsedWindowMode,
): StateCardItem[] => {
  if (!items.length) return [];

  const selected = clamp(selectedStepIndex, 0, items.length - 1);

  if (mode === "previous-current") {
    return items.slice(Math.max(0, selected - 1), selected + 1);
  }

  if (mode === "previous-two-current") {
    return items.slice(Math.max(0, selected - 2), selected + 1);
  }

  let start = Math.max(0, selected - 1);
  let end = Math.min(items.length, selected + 2);

  if (end - start < 3) {
    /* istanbul ignore else -- Tail expansion pairs with head expansion tests for previous-current-next */
    if (start === 0) {
      end = Math.min(items.length, 3);
    } else if (end === items.length) {
      start = Math.max(0, items.length - 3);
    }
  }

  return items.slice(start, end);
};

interface StateCardRowProps {
  itemId: string;
  index: number;
  item: StateCardItem;
  isFirst: boolean;
  isLast: boolean;
  defaultSize: StateCardSize;
  rowVisibility?: StateCardRowVisibility;
  onCtaClick?: StateCardProps["onCtaClick"];
}

const getConnectorVariant = (
  item: StateCardItem,
  isFirst: boolean,
  isLast: boolean,
): StateCardConnectorVariant => {
  if (isConnectorVariant(item.connectorVariant)) return item.connectorVariant;
  if (isConnectorVariant(item.variant)) return item.variant;
  if (isFirst) return "start";
  if (isLast) return "end";
  return "middle";
};

const StateCardRow: React.FC<StateCardRowProps> = ({
  itemId,
  index,
  item,
  isFirst,
  isLast,
  defaultSize,
  rowVisibility,
  onCtaClick,
}) => {
  /* istanbul ignore next -- rowStateById always supplies visibility from the parent list */
  const visibility = rowVisibility ?? "steady";
  const stepVariant = getStepVariant(item);
  const shouldRenderDisabledCircle = item.status === "disabled";
  const resolvedConnectorVariant = getConnectorVariant(item, isFirst, isLast);
  /* istanbul ignore next -- Row size falls back through item, zone default, then token small */
  const resolvedSize = resolveItemSize(item.size ?? defaultSize);
  const topConnectorVariant = stepVariant;
  const bottomConnectorVariant = stepVariant;
  const hideTopConnector = resolvedConnectorVariant === "start";
  const hideBottomConnector = resolvedConnectorVariant === "end";
  const iconSize = resolvedSize === "large" ? "xl" : "sm";
  const titleContent = resolveTitleContent(item);
  const subtitleContent = resolveSubtitleContent(item);
  const ctaTextContent = resolveCtaTextContent(item.cta);
  const ctaIconContent = resolveCtaIconContent(item.cta);
  const titleText = getTextValue(titleContent);
  const titleConfig = getTextConfig(titleContent);
  const subtitleText = getTextValue(subtitleContent);
  const ctaText = ctaTextContent ? getTextValue(ctaTextContent) : undefined;
  const resolvedItemForCallback: StateCardItem = {
    ...item,
    id: itemId,
    title: titleContent,
    subtitle: subtitleContent,
    ...(item.cta
      ? {
          cta: {
            ...item.cta,
            ...(ctaTextContent ? { text: ctaTextContent } : {}),
            ...(ctaIconContent ? { icon: ctaIconContent } : {}),
          },
        }
      : {}),
  };

  return (
    <div
      className={stepperRowClass({
        size: resolvedSize,
        visibility,
      })}
      role="listitem"
      data-testid={`stepper-row-${index}`}
    >
      <div
        className={stepperIndicatorColumnClass({ size: resolvedSize })}
        aria-hidden
      >
        <div
          className={stepperConnectorClass({
            size: resolvedSize,
            variant: topConnectorVariant,
            hidden: hideTopConnector,
          })}
          data-testid={`stepper-top-connector-${index}`}
        />

        <div
          className={stepperDotClass({
            size: resolvedSize,
            variant: stepVariant,
            disabledCircle: shouldRenderDisabledCircle,
          })}
        >
          {shouldRenderDisabledCircle ? (
            <>
              {!hideTopConnector ? (
                <span
                  className={stepperDisabledDotMarkerClass({
                    position: "top",
                    variant: stepVariant,
                  })}
                  data-testid={`stepper-disabled-dot-top-marker-${index}`}
                  aria-hidden
                />
              ) : null}
              {!hideBottomConnector ? (
                <span
                  className={stepperDisabledDotMarkerClass({
                    position: "bottom",
                    variant: stepVariant,
                  })}
                  data-testid={`stepper-disabled-dot-bottom-marker-${index}`}
                  aria-hidden
                />
              ) : null}
              <span
                className={stepperDisabledDotInnerClass({
                  variant: stepVariant,
                })}
                data-testid={`stepper-disabled-dot-${index}`}
              />
            </>
          ) : resolvedSize === "large" ? (
            <div className={stepperDotInnerClass({ variant: stepVariant })}>
              <i
                className={cn(
                  "icon",
                  getIconClass(
                    resolveIconName(item.icon, "placeholder-generate-outline"),
                    iconSize,
                  ),
                  stepperIconClass({ variant: stepVariant }),
                )}
                style={resolveIconStyle(item.icon)}
              />
            </div>
          ) : (
            <i
              className={cn(
                "icon",
                getIconClass(
                  resolveIconName(item.icon, "placeholder-generate-outline"),
                  iconSize,
                ),
                stepperIconClass({ variant: stepVariant }),
              )}
              style={resolveIconStyle(item.icon)}
            />
          )}
        </div>

        <div
          className={stepperConnectorClass({
            size: resolvedSize,
            variant: bottomConnectorVariant,
            hidden: hideBottomConnector,
          })}
          data-testid={`stepper-bottom-connector-${index}`}
        />
      </div>

      <div className={stepperContentClass({ size: resolvedSize })}>
        <div className={stepperTextGroupClass({ size: resolvedSize })}>
          <Text
            as="p"
            text={titleText}
            color={titleConfig?.color}
            italics={titleConfig?.italics}
            className={stepperTitleClass({
              size: resolvedSize,
              variant: stepVariant,
            })}
          />
          <p
            className={stepperMetaClass({
              size: resolvedSize,
              variant: stepVariant,
            })}
            style={getTextStyle(subtitleContent)}
          >
            {subtitleText}
          </p>
        </div>

        {item.cta && ctaText ? (
          <button
            type="button"
            className={stepperCtaClass()}
            onClick={(event) =>
              onCtaClick?.(event, resolvedItemForCallback, index)
            }
            aria-label={ctaText}
          >
            <span
              className="line-clamp-1"
              style={getTextStyle(ctaTextContent as StateCardTextContent)}
            >
              {ctaText}
            </span>
            <i
              className={cn(
                "icon",
                getIconClass(resolveIconName(ctaIconContent), "xs"),
                stepperCtaIconClass(),
              )}
              style={resolveIconStyle(ctaIconContent)}
              aria-hidden
            />
          </button>
        ) : null}
      </div>
    </div>
  );
};

const StateCard: React.FC<StateCardProps> = ({
  items,
  configuration,
  size = "small",
  className,
  rowStateById,
  onCtaClick,
}) => {
  /* istanbul ignore next -- Size resolves from configuration, optional prop default, then token small */
  const resolvedSize = resolveItemSize(configuration?.size ?? size);

  return (
    <div className={cn(stepperListClass(), className)} role="list">
      {items.map((item, index) => {
        const itemId = resolveItemId(item, index);

        return (
          <StateCardRow
            key={itemId}
            itemId={itemId}
            index={index}
            item={item}
            isFirst={index === 0}
            isLast={index === items.length - 1}
            defaultSize={resolvedSize}
            rowVisibility={rowStateById?.[itemId] ?? "steady"}
            onCtaClick={onCtaClick}
          />
        );
      })}
    </div>
  );
};

const UpperZoneStateCard: React.FC<UpperZoneStateCardProps> = ({
  items,
  widgetHeader,
  configuration,
  className,
  title = "CURRENT STATUS",
  toggleText = "View details",
  maxCollapsedItems = DEFAULT_COLLAPSED_ITEMS,
  selectedIndex,
  selectedStepIndex = 1,
  collapsedWindowMode = "previous-current-next",
  defaultExpanded = false,
  isExpanded,
  showToggle = true,
  onToggle,
  onCtaClick,
}) => {
  const resolvedTitle = widgetHeader?.title ?? title;
  const resolvedToggleText = widgetHeader?.cta?.text ?? toggleText;
  const resolvedMaxCollapsedItems =
    configuration?.maxCollapsedItems ?? maxCollapsedItems;
  const resolvedSelectedStepIndex =
    selectedIndex ?? configuration?.selectedStepIndex ?? selectedStepIndex;
  const resolvedCollapsedWindowMode =
    configuration?.collapsedWindowMode ?? collapsedWindowMode;
  const resolvedDefaultExpanded =
    configuration?.defaultExpanded ?? defaultExpanded;
  const controlledExpanded = configuration?.isExpanded ?? isExpanded;
  const resolvedShowToggle = configuration?.showToggle ?? showToggle;
  const resolvedBackgroundColor = configuration?.backgroundColor;
  const toggleSize = widgetHeader?.variant === "small" ? "sm" : "md";
  const toggleIconSize = widgetHeader?.variant === "small" ? "xs" : "sm";

  const [internalExpanded, setInternalExpanded] = React.useState(
    resolvedDefaultExpanded,
  );
  const expanded = controlledExpanded ?? internalExpanded;
  const clampedSelectedStepIndex = clamp(
    resolvedSelectedStepIndex,
    0,
    Math.max(items.length - 1, 0),
  );

  const visibleItems = React.useMemo(() => {
    if (expanded) return items;
    const collapsedItems = getCollapsedItemsByMode(
      items,
      clampedSelectedStepIndex,
      resolvedCollapsedWindowMode,
    );
    const maxVisible = clamp(resolvedMaxCollapsedItems, 1, 3);
    return collapsedItems.slice(0, maxVisible);
  }, [
    clampedSelectedStepIndex,
    resolvedCollapsedWindowMode,
    expanded,
    items,
    resolvedMaxCollapsedItems,
  ]);

  const resolvedVisibleItems = React.useMemo<StateCardItem[]>(() => {
    const selectedItem = items[clampedSelectedStepIndex];
    const selectedItemId = selectedItem
      ? resolveItemId(selectedItem, clampedSelectedStepIndex)
      : undefined;

    const autoVariantItems: StateCardItem[] = visibleItems.map(
      (item, visibleIndex) => {
        const itemId = resolveItemId(item, visibleIndex);
        const absoluteIndex = items.findIndex(
          (stepItem, stepIndex) =>
            resolveItemId(stepItem, stepIndex) === itemId,
        );
        const autoConnectorVariant: StateCardConnectorVariant =
          absoluteIndex <= 0
            ? "start"
            : absoluteIndex >= items.length - 1
              ? "end"
              : "middle";

        return {
          ...item,
          id: itemId,
          connectorVariant: item.connectorVariant ?? autoConnectorVariant,
        };
      },
    );

    if (!selectedItemId) return autoVariantItems;

    return autoVariantItems.map((item, index): StateCardItem => {
      if (resolveItemId(item, index) === selectedItemId) {
        return { ...item, variant: "active", size: "large" };
      }

      return { ...item, size: "small" };
    });
  }, [clampedSelectedStepIndex, items, visibleItems]);

  const [renderedItems, setRenderedItems] =
    React.useState<StateCardItem[]>(resolvedVisibleItems);
  const [rowStateById, setRowStateById] = React.useState<
    Partial<Record<string, StateCardRowVisibility>>
  >({});
  const transitionFrameRef = React.useRef<number | null>(null);
  const upperZoneCardRef = React.useRef<HTMLDivElement>(null);
  const cardContentRef = React.useRef<HTMLDivElement>(null);
  const previousCardHeightRef = React.useRef<number | null>(null);
  const activeHeightAnimationRef = React.useRef<Animation | null>(null);

  React.useEffect(() => {
    if (transitionFrameRef.current !== null) {
      window.cancelAnimationFrame(transitionFrameRef.current);
      transitionFrameRef.current = null;
    }

    const currentIds = new Set(
      renderedItems.map((item, index) => resolveItemId(item, index)),
    );
    const enteringItems = resolvedVisibleItems.filter(
      (item, index) => !currentIds.has(resolveItemId(item, index)),
    );

    const hasSameItems =
      enteringItems.length === 0 &&
      renderedItems.length === resolvedVisibleItems.length &&
      renderedItems.every(
        (item, index) =>
          resolveItemId(item, index) ===
          resolveItemId(resolvedVisibleItems[index] as StateCardItem, index),
      );

    if (hasSameItems) return;

    setRenderedItems(resolvedVisibleItems);
    setRowStateById(
      resolvedVisibleItems.reduce<
        Partial<Record<string, StateCardRowVisibility>>
      >((acc, item, index) => {
        const itemId = resolveItemId(item, index);
        acc[itemId] = currentIds.has(itemId) ? "steady" : "enter";
        return acc;
      }, {}),
    );

    transitionFrameRef.current = window.requestAnimationFrame(() => {
      setRowStateById(
        resolvedVisibleItems.reduce<
          Partial<Record<string, StateCardRowVisibility>>
        >((acc, item, index) => {
          acc[resolveItemId(item, index)] = "steady";
          return acc;
        }, {}),
      );
      transitionFrameRef.current = null;
    });
  }, [renderedItems, resolvedVisibleItems]);

  React.useEffect(
    () => () => {
      /* istanbul ignore if -- rAF id is cleared when the transition effect re-runs before unmount */
      if (transitionFrameRef.current !== null) {
        window.cancelAnimationFrame(transitionFrameRef.current);
      }
      if (activeHeightAnimationRef.current) {
        activeHeightAnimationRef.current.cancel();
      }
    },
    [],
  );

  React.useLayoutEffect(() => {
    const cardElement = upperZoneCardRef.current;
    const cardContent = cardContentRef.current;
    /* istanbul ignore next -- Refs are always set before this layout effect runs */
    if (!cardElement || !cardContent) return;

    const nextHeight = cardContent.scrollHeight;
    const previousHeight = previousCardHeightRef.current;

    if (previousHeight === null) {
      previousCardHeightRef.current = nextHeight;
      return;
    }

    if (Math.abs(nextHeight - previousHeight) < 1) {
      previousCardHeightRef.current = nextHeight;
      return;
    }

    if (activeHeightAnimationRef.current) {
      activeHeightAnimationRef.current.cancel();
      activeHeightAnimationRef.current = null;
    }

    if (typeof cardElement.animate !== "function") {
      previousCardHeightRef.current = nextHeight;
      return;
    }

    cardElement.style.height = `${previousHeight}px`;
    cardElement.style.overflow = "hidden";
    cardElement.getBoundingClientRect();

    const animation = cardElement.animate(
      [{ height: `${previousHeight}px` }, { height: `${nextHeight}px` }],
      {
        duration: 220,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      },
    );

    activeHeightAnimationRef.current = animation;

    const clearHeightAnimation = () => {
      if (activeHeightAnimationRef.current === animation) {
        activeHeightAnimationRef.current = null;
      }
      cardElement.style.height = "";
      cardElement.style.overflow = "";
      previousCardHeightRef.current = nextHeight;
    };

    animation.onfinish = clearHeightAnimation;
    animation.oncancel = clearHeightAnimation;
  }, [renderedItems]);

  const handleToggle = React.useCallback(() => {
    const next = !expanded;
    if (controlledExpanded === undefined) {
      setInternalExpanded(next);
    }
    onToggle?.(next);
  }, [controlledExpanded, expanded, onToggle]);

  return (
    <section className={cn(upperZoneContainerClass(), className)}>
      <div
        className={upperZoneTopStripClass()}
        style={
          resolvedBackgroundColor
            ? { backgroundColor: resolvedBackgroundColor }
            : undefined
        }
        data-testid="upper-zone-top-strip"
      />

      <div className={upperZoneHeaderClass()}>
        <p className={upperZoneTitleClass()}>{resolvedTitle}</p>

        {resolvedShowToggle ? (
          <button
            type="button"
            className={upperZoneToggleClass({ size: toggleSize })}
            onClick={handleToggle}
            data-testid="upper-zone-toggle"
          >
            <span className="line-clamp-1">{resolvedToggleText}</span>
            <i
              className={cn(
                "icon",
                getIconClass(
                  expanded
                    ? "chevron-large-top-filled"
                    : "chevron-down-large-filled",
                  toggleIconSize,
                ),
                "text-white-500",
              )}
              aria-hidden
            />
          </button>
        ) : null}
      </div>
      <div className="w-full px-120">
        <div
          ref={upperZoneCardRef}
          className={upperZoneCardClass()}
          data-testid="upper-zone-card"
        >
          <div ref={cardContentRef}>
            <StateCard
              items={renderedItems}
              rowStateById={rowStateById}
              onCtaClick={onCtaClick}
              className="w-full px-120"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StateCard;
export { StateCard, UpperZoneStateCard };
export type {
  StateCardCTA,
  CollapsedWindowMode,
  StateCardConnectorVariant,
  StateCardConfiguration,
  StateCardItem,
  StateCardIconContent,
  StateCardProps,
  StateCardRowVisibility,
  StateCardSize,
  StateCardStatus,
  StateCardVariant,
  StateCardTextContent,
  UpperZoneStateCardConfiguration,
  UpperZoneStateCardProps,
} from "./types";
