import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils/cn";
import { usePreventScroll } from "@/utils/use-prevent-scroll";
import type {
  FloatingActionButtonProps,
  FABMenuItem,
  FABPosition,
  EdgePosition,
  FABConfiguration,
  SafeAreaMargin,
  Redirection,
} from "./types";
import {
  dimmerVariants,
  menuContainerVariants,
  menuItemVariants,
  menuItemIconContainerVariants,
  menuItemLabelVariants,
  menuItemChevronVariants,
} from "./styles";

type FABPortalProps = {
  id: string;
  children: React.ReactNode;
};

const FABPortal: React.FC<FABPortalProps> = ({ id, children }) => {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let element = document.getElementById(id);
    if (!element) {
      element = document.createElement("div");
      element.setAttribute("id", id);
      document.body.appendChild(element);
    }
    setContainer(element);
  }, [id]);

  return container ? createPortal(children, container) : null;
};

const MenuItem: React.FC<{
  item: FABMenuItem;
  index: number;
  onClose: () => void;
  onMenuItemClick?: (item: FABMenuItem, redirection?: Redirection) => void;
}> = ({ item, index, onClose, onMenuItemClick }) => {
  const handleClick = () => {
    if (!item.disabled) {
      onMenuItemClick?.(item, item.redirection);
      onClose();
    }
  };

  return (
    <div
      className={cn(
        menuItemVariants({
          disabled: item.disabled,
        }),
        "clickBlur",
      )}
      style={{
        animationDelay: `${index * 50}ms`,
      }}
      onClick={handleClick}
      role="button"
      tabIndex={item.disabled ? -1 : 0}
      aria-disabled={item.disabled ? "true" : "false"}
    >
      {/* Icon container */}
      <div className={cn(menuItemIconContainerVariants())}>
        <span className={cn("icon", item.icon, "size-160 text-white-500")} />
      </div>

      {/* Label */}
      <div className={cn(menuItemLabelVariants())}>{item.label?.text}</div>

      {/* Right Icon */}
      {item.rightIcon && (
        <span
          className={cn(
            "icon text-xs",
            item.rightIcon,
            menuItemChevronVariants(),
          )}
        />
      )}
    </div>
  );
};

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  id = "fab-portal",
  mainIcon = "plus-large-filled",
  disabled = false,
  draggable = true,
  inactiveIcon,
  activeIcon = "cross-large-filled",
  items = [],
  isExpanded: controlledExpanded,
  onToggle,
  onClick,
  onMenuItemClick,
  showDimmer = true,
  position = "bottom-right",
  initialEdge,
  safeAreaMargin = 16,
  onPositionChange,
}) => {
  // Extract values from props (contract-based)
  const [internalExpanded, setInternalExpanded] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const isControlled = controlledExpanded !== undefined;
  const isExpanded = isControlled ? controlledExpanded : internalExpanded;

  // Prevent body scroll when menu is open
  usePreventScroll(isExpanded);

  // Constants
  const FAB_SIZE = 48; // 3rem = 48px (from size-480 token)

  // Normalize safe area margin
  const safeArea: Required<SafeAreaMargin> = useMemo(
    () =>
      typeof safeAreaMargin === "number"
        ? {
            top: safeAreaMargin,
            right: safeAreaMargin,
            bottom: safeAreaMargin,
            left: safeAreaMargin,
          }
        : {
            top: safeAreaMargin.top ?? 16,
            right: safeAreaMargin.right ?? 16,
            bottom: safeAreaMargin.bottom ?? 16,
            left: safeAreaMargin.left ?? 16,
          },
    [safeAreaMargin],
  );

  // Dragging state
  const [isDragging, setIsDragging] = useState(false);
  const [fabPosition, setFabPosition] = useState<FABPosition>(() => {
    // Initialize position based on initialEdge or legacy position prop
    const edge: EdgePosition =
      initialEdge || (position?.includes("left") ? "left" : "right");

    return {
      x:
        edge === "left"
          ? safeArea.left
          : window.innerWidth - safeArea.right - FAB_SIZE,
      y: window.innerHeight - safeArea.bottom - FAB_SIZE,
      edge,
    };
  });

  const fabRef = useRef<HTMLDivElement>(null);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const dragStartFabPos = useRef({ x: 0, y: 0 });
  const clickStartTime = useRef(0);
  const hasMoved = useRef(false);

  // Constrain position within safe area bounds
  const constrainPosition = useCallback(
    (x: number, y: number): { x: number; y: number } => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const constrainedX = Math.max(
        safeArea.left,
        Math.min(x, viewportWidth - FAB_SIZE - safeArea.right),
      );
      const constrainedY = Math.max(
        safeArea.top,
        Math.min(y, viewportHeight - FAB_SIZE - safeArea.bottom),
      );

      return { x: constrainedX, y: constrainedY };
    },
    [safeArea, FAB_SIZE],
  );

  // Calculate nearest edge and snap position (left or right only)
  const calculateSnapPosition = useCallback(
    (x: number, y: number): FABPosition => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Calculate distances to left and right edges
      const distToLeft = x;
      const distToRight = viewportWidth - x - FAB_SIZE;

      // Snap to nearest edge (left or right)
      const edge: EdgePosition = distToLeft < distToRight ? "left" : "right";
      const snapX =
        edge === "left"
          ? safeArea.left
          : viewportWidth - FAB_SIZE - safeArea.right;
      const snapY = Math.max(
        safeArea.top,
        Math.min(y, viewportHeight - FAB_SIZE - safeArea.bottom),
      );

      return { x: snapX, y: snapY, edge };
    },
    [safeArea, FAB_SIZE],
  );

  // Handle drag start
  const handleDragStart = useCallback(
    (clientX: number, clientY: number) => {
      if (!draggable || disabled || isExpanded) return;

      setIsDragging(true);
      dragStartPos.current = { x: clientX, y: clientY };
      dragStartFabPos.current = { x: fabPosition.x, y: fabPosition.y };
      clickStartTime.current = Date.now();
      hasMoved.current = false;
    },
    [draggable, disabled, isExpanded, fabPosition],
  );

  // Handle drag move
  const handleDragMove = useCallback(
    (clientX: number, clientY: number) => {
      /* istanbul ignore next */
      if (!isDragging) return;

      const deltaX = clientX - dragStartPos.current.x;
      const deltaY = clientY - dragStartPos.current.y;

      // Check if moved more than threshold (5px)
      if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
        hasMoved.current = true;
      }

      const newX = dragStartFabPos.current.x + deltaX;
      const newY = dragStartFabPos.current.y + deltaY;

      // Constrain position within safe area during drag
      const constrained = constrainPosition(newX, newY);

      setFabPosition((prev) => ({
        ...prev,
        x: constrained.x,
        y: constrained.y,
      }));
    },
    [isDragging, constrainPosition],
  );

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    /* istanbul ignore next */
    if (!isDragging) return;

    setIsDragging(false);

    // Snap to nearest edge
    const snappedPosition = calculateSnapPosition(fabPosition.x, fabPosition.y);
    setFabPosition(snappedPosition);

    if (onPositionChange) {
      onPositionChange(snappedPosition);
    }
  }, [isDragging, fabPosition, calculateSnapPosition, onPositionChange]);

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX, e.clientY);
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      handleDragMove(e.clientX, e.clientY);
    },
    [handleDragMove],
  );

  const handleMouseUp = useCallback(() => {
    handleDragEnd();
  }, [handleDragEnd]);

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      handleDragStart(touch.clientX, touch.clientY);
    }
  };

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (e.touches.length === 1) {
        e.preventDefault(); // Prevent scrolling while dragging
        const touch = e.touches[0];
        handleDragMove(touch.clientX, touch.clientY);
      }
    },
    [handleDragMove],
  );

  const handleTouchEnd = useCallback(() => {
    handleDragEnd();
  }, [handleDragEnd]);

  // Add global event listeners for drag
  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove, {
        passive: false,
      });
      document.addEventListener("touchend", handleTouchEnd);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        document.removeEventListener("touchmove", handleTouchMove);
        document.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [
    isDragging,
    handleMouseMove,
    handleMouseUp,
    handleTouchMove,
    handleTouchEnd,
  ]);

  const handleToggle = useCallback(() => {
    if (disabled || hasMoved.current) {
      hasMoved.current = false;
      return;
    }

    const newExpanded = !isExpanded;

    if (!isControlled) {
      setInternalExpanded(newExpanded);
    }

    onClick?.();
    onToggle?.(newExpanded);
  }, [disabled, isExpanded, isControlled, onClick, onToggle]);

  const handleDimmerClick = useCallback(() => {
    /* istanbul ignore else */
    if (isExpanded) {
      handleToggle();
    }
  }, [isExpanded, handleToggle]);

  // Handle rendering and unmounting with animation
  useEffect(() => {
    if (isExpanded) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isExpanded]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isExpanded) {
        handleToggle();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isExpanded, handleToggle]);

  // Update position on window resize
  useEffect(() => {
    const handleResize = () => {
      const snappedPosition = calculateSnapPosition(
        fabPosition.x,
        fabPosition.y,
      );
      setFabPosition(snappedPosition);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [fabPosition, calculateSnapPosition]);

  // Calculate menu position based on FAB edge
  const getMenuStyle = (): React.CSSProperties => {
    const menuGap = 8; // 0.5rem = 8px (gap-80 token)

    // Menu opens above the button
    if (fabPosition.edge === "left") {
      return {
        position: "absolute",
        left: 0,
        bottom: `${FAB_SIZE + menuGap}px`,
        transformOrigin: "left bottom",
      };
    } else {
      // right edge
      return {
        position: "absolute",
        right: 0,
        bottom: `${FAB_SIZE + menuGap}px`,
        transformOrigin: "right bottom",
      };
    }
  };

  // Get FAB configuration based on state
  const getFABConfig = () => {
    const defaults = {
      inactiveBackground: "bg-brand-blue-400",
      inactiveIconColor: "text-white-500",
      activeBackground: "bg-slate-900",
      activeIconColor: "text-white-500",
    };

    return {
      background: isExpanded
        ? defaults.activeBackground
        : defaults.inactiveBackground,
      iconColor: isExpanded
        ? defaults.activeIconColor
        : defaults.inactiveIconColor,
      icon: isExpanded ? activeIcon : inactiveIcon || mainIcon,
    };
  };

  const fabConfig = getFABConfig();

  return (
    <FABPortal id={id}>
      {/* Dimmer overlay */}
      {showDimmer && shouldRender && (
        <div
          className={dimmerVariants({ visible: isExpanded })}
          onClick={handleDimmerClick}
          aria-hidden="true"
        />
      )}

      {/* FAB Container */}
      <div
        ref={fabRef}
        className="fixed z-1000 flex flex-col items-end gap-80"
        style={{
          left: `${fabPosition.x}px`,
          top: `${fabPosition.y}px`,
          transition: isDragging
            ? "none"
            : "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          cursor:
            draggable && !disabled
              ? isDragging
                ? "grabbing"
                : "grab"
              : "pointer",
          touchAction: draggable ? "none" : "auto",
        }}
      >
        {/* Menu */}
        {shouldRender && items.length > 0 && (
          <div
            className={cn(menuContainerVariants({ visible: isExpanded }))}
            style={getMenuStyle()}
          >
            {items.map((item, index) => (
              <MenuItem
                key={item.id}
                item={item}
                index={index}
                onClose={handleToggle}
                onMenuItemClick={onMenuItemClick}
              />
            ))}
          </div>
        )}

        {/* Main FAB Button */}
        <button
          type="button"
          className={cn(
            "flex items-center justify-center size-480 rounded-full shadow-fab select-none cursor-pointer clickBlur",
            fabConfig.background,
            disabled && "opacity-50 cursor-not-allowed",
          )}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onClick={handleToggle}
          disabled={disabled}
          aria-label={isExpanded ? "Close menu" : "Open menu"}
          aria-expanded={isExpanded}
          style={{
            transition: isDragging ? "none" : "all 0.15s",
          }}
        >
          <div className="flex items-center justify-center pointer-events-none">
            <span
              className={cn(
                "icon pointer-events-none text-xl",
                fabConfig.icon,
                fabConfig.iconColor,
              )}
            />
          </div>
        </button>
      </div>
    </FABPortal>
  );
};

export type {
  FloatingActionButtonProps,
  FABMenuItem,
  FABPosition,
  EdgePosition,
  FABConfiguration,
  SafeAreaMargin,
  Redirection,
};
export default FloatingActionButton;
