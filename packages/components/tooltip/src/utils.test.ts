import {
  calculatePosition,
  isPositionInViewport,
  constrainToViewport,
  getFallbackDirection,
} from "./utils";
import { TooltipDirection, TooltipAlignment } from "./types";
import { FALLBACK_DIRECTIONS, VIEWPORT_PADDING } from "./constants";

describe("Tooltip Utils", () => {
  describe("getFallbackDirection", () => {
    it("returns correct fallback for each direction", () => {
      expect(getFallbackDirection(TooltipDirection.Top)).toBe(
        FALLBACK_DIRECTIONS[TooltipDirection.Top],
      );
      expect(getFallbackDirection(TooltipDirection.Bottom)).toBe(
        FALLBACK_DIRECTIONS[TooltipDirection.Bottom],
      );
      expect(getFallbackDirection(TooltipDirection.Left)).toBe(
        FALLBACK_DIRECTIONS[TooltipDirection.Left],
      );
      expect(getFallbackDirection(TooltipDirection.Right)).toBe(
        FALLBACK_DIRECTIONS[TooltipDirection.Right],
      );
    });
  });

  describe("calculatePosition", () => {
    const triggerRect = {
      top: 100,
      bottom: 150,
      left: 200,
      right: 300,
      width: 100,
      height: 50,
    } as DOMRect;

    const tooltipRect = {
      width: 80,
      height: 40,
    } as DOMRect;

    const offset = 8;

    describe("Direction: Top", () => {
      it("aligns left", () => {
        const pos = calculatePosition(
          TooltipDirection.Top,
          TooltipAlignment.Left,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.top).toBe(52); // 100 - 40 - 8
        expect(pos.left).toBe(200);
      });

      it("aligns center", () => {
        const pos = calculatePosition(
          TooltipDirection.Top,
          TooltipAlignment.Center,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.top).toBe(52);
        expect(pos.left).toBe(210); // 200 + (100 - 80) / 2
      });

      it("aligns right", () => {
        const pos = calculatePosition(
          TooltipDirection.Top,
          TooltipAlignment.Right,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.top).toBe(52);
        expect(pos.left).toBe(220); // 300 - 80
      });
    });

    describe("Direction: Bottom", () => {
      it("aligns left", () => {
        const pos = calculatePosition(
          TooltipDirection.Bottom,
          TooltipAlignment.Left,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.top).toBe(158); // 150 + 8
        expect(pos.left).toBe(200);
      });

      it("aligns center", () => {
        const pos = calculatePosition(
          TooltipDirection.Bottom,
          TooltipAlignment.Center,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.top).toBe(158);
        expect(pos.left).toBe(210);
      });

      it("aligns right", () => {
        const pos = calculatePosition(
          TooltipDirection.Bottom,
          TooltipAlignment.Right,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.top).toBe(158);
        expect(pos.left).toBe(220);
      });
    });

    describe("Direction: Left", () => {
      it("aligns top", () => {
        const pos = calculatePosition(
          TooltipDirection.Left,
          TooltipAlignment.Top,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.left).toBe(112); // 200 - 80 - 8
        expect(pos.top).toBe(100);
      });

      it("aligns center", () => {
        const pos = calculatePosition(
          TooltipDirection.Left,
          TooltipAlignment.Center,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.left).toBe(112);
        expect(pos.top).toBe(105); // 100 + (50 - 40) / 2
      });

      it("aligns bottom", () => {
        const pos = calculatePosition(
          TooltipDirection.Left,
          TooltipAlignment.Bottom,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.left).toBe(112);
        expect(pos.top).toBe(110); // 150 - 40
      });
    });

    describe("Direction: Right", () => {
      it("aligns top", () => {
        const pos = calculatePosition(
          TooltipDirection.Right,
          TooltipAlignment.Top,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.left).toBe(308); // 300 + 8
        expect(pos.top).toBe(100);
      });

      it("aligns center", () => {
        const pos = calculatePosition(
          TooltipDirection.Right,
          TooltipAlignment.Center,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.left).toBe(308);
        expect(pos.top).toBe(105);
      });

      it("aligns bottom", () => {
        const pos = calculatePosition(
          TooltipDirection.Right,
          TooltipAlignment.Bottom,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.left).toBe(308);
        expect(pos.top).toBe(110);
      });

      it("defaults to center for invalid alignment", () => {
        const pos = calculatePosition(
          TooltipDirection.Right,
          "invalid" as unknown as TooltipAlignment,
          triggerRect,
          tooltipRect,
          offset,
        );
        expect(pos.left).toBe(308);
        expect(pos.top).toBe(105); // Should default to center
      });
    });
  });

  describe("isPositionInViewport", () => {
    beforeEach(() => {
      Object.defineProperty(window, "innerWidth", {
        value: 1024,
        writable: true,
      });
      Object.defineProperty(window, "innerHeight", {
        value: 768,
        writable: true,
      });
    });

    it("returns true when position is fully in viewport", () => {
      const position = { top: 100, left: 100 };
      const dimensions = { width: 200, height: 100 };
      expect(isPositionInViewport(position, dimensions)).toBe(true);
    });

    it("returns false when position is too far left", () => {
      const position = { top: 100, left: 0 };
      const dimensions = { width: 200, height: 100 };
      expect(isPositionInViewport(position, dimensions)).toBe(false);
    });

    it("returns false when position is too far top", () => {
      const position = { top: 0, left: 100 };
      const dimensions = { width: 200, height: 100 };
      expect(isPositionInViewport(position, dimensions)).toBe(false);
    });

    it("returns false when position extends beyond right edge", () => {
      const position = { top: 100, left: 900 };
      const dimensions = { width: 200, height: 100 };
      expect(isPositionInViewport(position, dimensions)).toBe(false);
    });

    it("returns false when position extends beyond bottom edge", () => {
      const position = { top: 700, left: 100 };
      const dimensions = { width: 200, height: 100 };
      expect(isPositionInViewport(position, dimensions)).toBe(false);
    });

    it("respects custom padding", () => {
      const position = { top: 20, left: 20 };
      const dimensions = { width: 200, height: 100 };
      expect(isPositionInViewport(position, dimensions, 16)).toBe(true);
      expect(isPositionInViewport(position, dimensions, 24)).toBe(false);
    });
  });

  describe("constrainToViewport", () => {
    beforeEach(() => {
      Object.defineProperty(window, "innerWidth", {
        value: 1024,
        writable: true,
      });
      Object.defineProperty(window, "innerHeight", {
        value: 768,
        writable: true,
      });
    });

    it("does not modify position when already in viewport", () => {
      const position = { top: 100, left: 100 };
      const dimensions = { width: 200, height: 100 };
      const result = constrainToViewport(position, dimensions);
      expect(result).toEqual(position);
    });

    it("constrains left edge to padding", () => {
      const position = { top: 100, left: -50 };
      const dimensions = { width: 200, height: 100 };
      const result = constrainToViewport(position, dimensions);
      expect(result.left).toBe(VIEWPORT_PADDING);
      expect(result.top).toBe(100);
    });

    it("constrains top edge to padding", () => {
      const position = { top: -50, left: 100 };
      const dimensions = { width: 200, height: 100 };
      const result = constrainToViewport(position, dimensions);
      expect(result.top).toBe(VIEWPORT_PADDING);
      expect(result.left).toBe(100);
    });

    it("constrains right edge", () => {
      const position = { top: 100, left: 900 };
      const dimensions = { width: 200, height: 100 };
      const result = constrainToViewport(position, dimensions);
      expect(result.left).toBe(1024 - 200 - VIEWPORT_PADDING);
      expect(result.top).toBe(100);
    });

    it("constrains bottom edge", () => {
      const position = { top: 700, left: 100 };
      const dimensions = { width: 200, height: 100 };
      const result = constrainToViewport(position, dimensions);
      expect(result.top).toBe(768 - 100 - VIEWPORT_PADDING);
      expect(result.left).toBe(100);
    });

    it("respects custom padding", () => {
      const position = { top: -50, left: -50 };
      const dimensions = { width: 200, height: 100 };
      const result = constrainToViewport(position, dimensions, 16);
      expect(result.top).toBe(16);
      expect(result.left).toBe(16);
    });
  });
});
