import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { cn } from "@/utils/cn";
import { ButtonCore } from "@cspl/button-core";
import {
  containerVariants,
  gaugeContainerVariants,
  sliderRingVariants,
  grayRingVariants,
  innerCircleVariants,
  sliderHandleContainerVariants,
  sliderHandleOuterVariants,
  sliderHandleMiddleVariants,
  sliderHandleInnerVariants,
  sliderHandleOuterVariantsBefore,
  amountTextVariants,
  manualEntryButtonVariants,
  manualEntryUnderlineVariants,
  nodeVariants,
} from "./styles";
import type { LoanAmountSelectorProps } from "./types";
import {
  GAUGE_GRADIENT,
  MOBILE_BREAKPOINT,
  DEFAULT_NODE_COUNT,
  DEFAULT_CURRENCY_SYMBOL,
} from "./constants";
import {
  calculateAngleFromEvent as calculateAngleHelper,
  calculateAmountFromPercentage,
  calculatePercentageFromAmount,
  calculateNearestNode,
  snapToNode,
  calculateNodePosition,
  isMobileWidth,
  getActualGaugeSize,
  getRingDimensions,
  getActualTextSize,
  getAngleFromPercentage,
  getHandlePosition,
  getGaugeRingCapPosition,
} from "./helpers";

// LoanAmountSelector Component
const LoanAmountSelector: React.FC<LoanAmountSelectorProps> = ({
  configuration,
  onChange,
  onManualEntryClick,
  className,
}) => {
  const {
    minAmount,
    maxAmount,
    amount,
    nodeCount = DEFAULT_NODE_COUNT,
    currencySymbol = DEFAULT_CURRENCY_SYMBOL,
    manualEntryText,
    theme = "light",
    size = "medium",
    customSize,
    textSize,
  } = configuration;

  const gaugeRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const [dragPercentage, setDragPercentage] = useState(0);
  const lastPercentageRef = useRef(0);
  const cumulativeAngleRef = useRef(0); // Track cumulative angle in degrees (0-360)
  const lastRawAngleRef = useRef(0); // Track last raw angle to detect wraps
  const [currentNode, setCurrentNode] = useState(1); // Start at node 1, not 0
  const lastHapticNodeRef = useRef(1); // Track last node for haptic feedback
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Haptic feedback helper
  const triggerHaptic = useCallback((pattern: number | number[]) => {
    /* istanbul ignore else - navigator.vibrate availability is tested */
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  }, []);

  // Detect screen size for responsive sizing
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(isMobileWidth(window.innerWidth, MOBILE_BREAKPOINT));
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Sync percentage and node from amount when config changes
  useEffect(() => {
    const percentage = calculatePercentageFromAmount(
      amount,
      minAmount,
      maxAmount,
      nodeCount,
    );
    const node = calculateNearestNode(percentage, nodeCount);
    setDragPercentage(percentage);
    lastPercentageRef.current = percentage;
    setCurrentNode(node);
    setIsMounted(true);
  }, [amount, minAmount, maxAmount, nodeCount]);

  const displayPercentage = dragPercentage;

  const calculateAngleFromEvent = useCallback(
    (clientX: number, clientY: number) => {
      /* istanbul ignore next */
      if (!gaugeRef.current) return 0;
      const rect = gaugeRef.current.getBoundingClientRect();
      return calculateAngleHelper(clientX, clientY, rect);
    },
    [],
  );

  const handleDragStart = useCallback(() => {
    isDraggingRef.current = true;
    setIsGrabbing(true);

    // Initialize cumulative angle from current drag percentage
    const currentAngle = (dragPercentage / 100) * 360;
    cumulativeAngleRef.current = currentAngle;
    lastRawAngleRef.current = currentAngle;

    // Light haptic feedback on drag start
    triggerHaptic(10);
  }, [dragPercentage, triggerHaptic]);

  const handleDragMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!isDraggingRef.current) return;

      const rawPercentage = calculateAngleFromEvent(clientX, clientY);
      const rawAngle = (rawPercentage / 100) * 360; // Convert to degrees
      const lastRawAngle = lastRawAngleRef.current;

      // Detect wrap-around and calculate delta
      let delta = rawAngle - lastRawAngle;

      // If delta is huge (>180°), we wrapped around
      /* istanbul ignore next - Defensive check for wrap-around, difficult to test with component constraints */
      if (delta > 180) {
        delta -= 360; // Crossed from 359° to 0° (counter-clockwise)
        /* istanbul ignore next - Defensive check for wrap-around, difficult to test with component constraints */
      } else if (delta < -180) {
        delta += 360; // Crossed from 0° to 359° (clockwise)
      }

      // Accumulate the angle
      let newAngle = cumulativeAngleRef.current + delta;

      // Clamp to valid range (min to max)
      const minAngle = (1 / nodeCount) * 360; // Minimum angle (e.g., 18° for 20 nodes)
      const maxAngle = 360;

      newAngle = Math.max(minAngle, Math.min(maxAngle, newAngle));

      // Update refs
      cumulativeAngleRef.current = newAngle;
      lastRawAngleRef.current = rawAngle;

      // Convert back to percentage for display
      const percentage = (newAngle / 360) * 100;

      setDragPercentage(percentage);
      lastPercentageRef.current = percentage;

      // Calculate which node we're closest to
      const nearestNode = calculateNearestNode(percentage, nodeCount);

      // Trigger haptic feedback when crossing to a new node
      /* istanbul ignore else - node change detection is tested */
      if (nearestNode !== lastHapticNodeRef.current) {
        triggerHaptic(5); // Subtle feedback for node crossing
        lastHapticNodeRef.current = nearestNode;
      }

      setCurrentNode(nearestNode);
    },
    [calculateAngleFromEvent, nodeCount, triggerHaptic],
  );

  const handleDragEnd = useCallback(() => {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;
    setIsGrabbing(false);

    // Snap to nearest node
    const snappedPercent = snapToNode(dragPercentage, nodeCount);
    const snappedNode = calculateNearestNode(snappedPercent, nodeCount);

    setDragPercentage(snappedPercent);
    setCurrentNode(snappedNode);
    lastPercentageRef.current = snappedPercent;

    // Calculate final amount
    const finalAmount = calculateAmountFromPercentage(
      snappedPercent,
      minAmount,
      maxAmount,
      nodeCount,
    );
    onChange?.(Math.round(finalAmount));

    // Confirmation haptic feedback on snap
    triggerHaptic(15);
  }, [
    dragPercentage,
    nodeCount,
    minAmount,
    maxAmount,
    onChange,
    triggerHaptic,
  ]);

  // Mouse events
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      handleDragStart();
    },
    [handleDragStart],
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      handleDragMove(e.clientX, e.clientY);
    };

    const handleMouseUp = () => {
      handleDragEnd();
    };

    if (isGrabbing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isGrabbing, handleDragMove, handleDragEnd]);

  // Touch events
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      handleDragStart();
    },
    [handleDragStart],
  );

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        handleDragMove(touch.clientX, touch.clientY);
      }
    };

    const handleTouchEnd = () => {
      handleDragEnd();
    };

    if (isGrabbing) {
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isGrabbing, handleDragMove, handleDragEnd]);

  // Calculate displayed amount: during drag, use displayPercentage; otherwise use snapped percentage
  const displayedAmount = Math.round(
    calculateAmountFromPercentage(
      displayPercentage,
      minAmount,
      maxAmount,
      nodeCount,
    ),
  );

  // Format amount with Indian locale
  const formattedAmount = displayedAmount.toLocaleString("en-IN");

  const actualSize = useMemo(
    () => getActualGaugeSize(customSize, isMobile, size),
    [customSize, isMobile, size],
  );
  const { ringThickness, ringRadius, handleRadius, trackRadius } = useMemo(
    () => getRingDimensions(actualSize),
    [actualSize],
  );
  const actualTextSize = useMemo(
    () => getActualTextSize(textSize, size),
    [textSize, size],
  );
  const angle = useMemo(
    () => getAngleFromPercentage(displayPercentage),
    [displayPercentage],
  );
  const { x: handleX, y: handleY } = useMemo(
    () => getHandlePosition(angle, ringRadius, ringThickness),
    [angle, ringRadius, ringThickness],
  );
  const { capSize, endCapX, endCapY } = useMemo(
    () => getGaugeRingCapPosition(handleX, handleY, ringThickness),
    [handleX, handleY, ringThickness],
  );
  const nodePositions = useMemo(
    () =>
      Array.from({ length: nodeCount }, (_, i) =>
        calculateNodePosition(
          i,
          nodeCount,
          trackRadius,
          ringRadius,
          ringRadius,
        ),
      ),
    [nodeCount, trackRadius, ringRadius],
  );

  return (
    <div className={cn(containerVariants({ theme }), className)}>
      <div
        ref={gaugeRef}
        className={cn(gaugeContainerVariants({ isMounted }))}
        style={{
          width: `${actualSize}px`,
          height: `${actualSize}px`,
        }}
      >
        {/* ============================================ */}
        {/* GAUGE RING - Progressive fill with rounded caps */}
        {/* ============================================ */}

        {/* Gray background ring - always visible */}
        <div className={cn(grayRingVariants({ theme }))} />

        {/* Colored progress ring - masked to show only filled portion */}
        <div
          className={cn(sliderRingVariants({ theme }))}
          style={{
            maskImage: `conic-gradient(from 0deg, transparent 0deg, transparent 0deg, black 0deg, black ${angle}deg, transparent ${angle}deg)`,
            WebkitMaskImage: `conic-gradient(from 0deg, transparent 0deg, transparent 0deg, black 0deg, black ${angle}deg, transparent ${angle}deg)`,
          }}
        />

        {/* End cap - rounded corner at the end of the gauge (at current angle) */}
        {angle > 0 && (
          <div
            className="absolute rounded-full pointer-events-none left-0 top-0 z-2 mix-blend-normal"
            style={{
              width: `${actualSize}px`,
              height: `${actualSize}px`,
              background: GAUGE_GRADIENT,
              clipPath: `circle(${capSize / 2}px at ${endCapX + capSize / 2}px ${endCapY + capSize / 2}px)`,
              WebkitClipPath: `circle(${capSize / 2}px at ${endCapX + capSize / 2}px ${endCapY + capSize / 2}px)`,
            }}
          />
        )}

        {/* ============================================ */}
        {/* INNER CIRCLE - Amount display & manual entry */}
        {/* ============================================ */}
        <div
          className={cn(innerCircleVariants({ theme }), "z-2")}
          style={{
            top: `${ringThickness}px`,
            left: `${ringThickness}px`,
            width: `${actualSize - ringThickness * 2}px`,
            height: `${actualSize - ringThickness * 2}px`,
          }}
        >
          {/* Amount display */}
          <div
            className={cn(
              amountTextVariants({ theme, size: actualTextSize, isMounted }),
            )}
          >
            {currencySymbol}
            {formattedAmount}
          </div>

          {/* Manual entry button */}
          {manualEntryText && (
            <ButtonCore
              className={cn(manualEntryButtonVariants({ theme }))}
              onClick={onManualEntryClick}
              type="button"
              aria-label={manualEntryText}
            >
              <div className="flex items-center gap-1">
                <span className="keyboard  icon-xs" />
                <span>{manualEntryText}</span>
              </div>
              <div className={cn(manualEntryUnderlineVariants({ theme }))} />
            </ButtonCore>
          )}
        </div>

        {/* ============================================ */}
        {/* SCALE NODES - Marker dots on the ring */}
        {/* ============================================ */}
        {nodePositions.map((nodePosition, i) => {
          // Node is active (colored) if it's AHEAD of current position
          // (i.e., gauge hasn't reached it yet)
          const isActive = i > currentNode;

          return (
            <div
              key={i}
              className={cn(
                nodeVariants({
                  isActive,
                  theme,
                  isMounted,
                }),
                "z-1 -translate-x-1/2 -translate-y-1/2",
              )}
              style={{
                left: `${nodePosition.x}px`,
                top: `${nodePosition.y}px`,
              }}
            />
          );
        })}

        {/* ============================================ */}
        {/* SLIDER HANDLE - Draggable control with layered circles */}
        {/* ============================================ */}
        <div
          className={cn(sliderHandleContainerVariants({ isMounted }), "z-3")}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          style={{
            width: `${handleRadius * 2}px`,
            height: `${handleRadius * 2}px`,
            left: `${handleX}px`,
            top: `${handleY}px`,
            transform: "translate(-50%, -50%)",
            transition:
              !isMounted || isDraggingRef.current ? "none" : "all 0.2s ease",
          }}
        >
          {/* Outermost circle - colored border (1st layer) */}
          <div className={cn(sliderHandleOuterVariantsBefore())}>
            {/* White/gray gradient layer (2nd layer) */}
            <div
              className={cn(
                sliderHandleOuterVariants({ theme }),
                "absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96%] h-[96%]",
              )}
            />

            {/* Middle circle (3rd layer) */}
            <div
              className={cn(
                sliderHandleMiddleVariants({ theme }),
                "absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%]",
              )}
            />

            {/* Inner circle (4th layer) */}
            <div
              className={cn(
                sliderHandleInnerVariants({ isGrabbing, theme }),
                "absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[62%] h-[62%]",
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

LoanAmountSelector.displayName = "LoanAmountSelector";

export default LoanAmountSelector;
export { LoanAmountSelector };
export type {
  LoanAmountSelectorProps,
  LoanAmountSelectorConfiguration,
  LoanAmountSelectorSize,
  LoanAmountSelectorTextSize,
} from "./types";
