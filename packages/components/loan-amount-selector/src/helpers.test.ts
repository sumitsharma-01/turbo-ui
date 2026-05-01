import {
  calculateAngleFromEvent,
  calculateAmountFromPercentage,
  calculatePercentageFromAmount,
  calculateNearestNode,
  snapToNode,
  calculateCircularPosition,
  calculateNodePosition,
  isMobileWidth,
  getInitialSyncFromAmount,
  getSnappedPercentage,
  getDisplayPercentage,
  calculateNodeSteps,
  getSnappedPercentage,
  getDisplayPercentage,
  calculateNodeSteps,
} from "./helpers";

describe("LoanAmountSelector Helpers", () => {
  describe("calculateNodeSteps", () => {
    it("calculates equal steps floored to nearest 1000", () => {
      // Range: 4,900,000 (100k to 5M)
      // 20 nodes, so 19 segments (node 1 to node 20)
      // Raw step: 4,900,000 / 19 = 257,894.74
      // Floored: 257,000
      const result = calculateNodeSteps(100000, 5000000, 20);

      expect(result).toHaveLength(21); // 0 to 20
      expect(result[0]).toBe(100000); // Node 0 (not used in UI)
      expect(result[1]).toBe(100000); // Node 1 starts at minAmount
      expect(result[20]).toBe(5000000); // Node 20 at maxAmount

      // First segment: node 1 to node 2
      expect(result[2]).toBe(100000 + 257000); // 357,000

      // Equal steps for nodes 2 to 19
      for (let i = 2; i < 20; i++) {
        expect(result[i]).toBe(100000 + 257000 * (i - 1));
      }
    });

    it("handles remainder in last segment", () => {
      // Range: 4,900,000, 19 segments
      // Raw step: 257,894.74, floored: 257,000
      // After 18 steps of 257,000: 100,000 + 257,000 * 18 = 4,726,000
      // Remainder: 5,000,000 - 4,726,000 = 274,000
      const result = calculateNodeSteps(100000, 5000000, 20);

      const secondToLast = result[19];
      const last = result[20];
      const lastSegmentStep = last - secondToLast;

      // Last segment should handle the remainder
      expect(lastSegmentStep).toBe(5000000 - secondToLast);
      expect(lastSegmentStep).toBe(274000); // Remainder
    });

    it("floors step to nearest 1000", () => {
      // Range: 4,876,543
      // 19 segments
      // Raw step: 4,876,543 / 19 = 256,660.16
      // Floored: 256,000
      const result = calculateNodeSteps(123457, 5000000, 20);

      expect(result[0]).toBe(123457); // Node 0
      expect(result[1]).toBe(123457); // Node 1 at min
      expect(result[2]).toBe(123457 + 256000); // First step
      expect(result[3]).toBe(123457 + 256000 * 2); // Second step
      expect(result[20]).toBe(5000000); // Node 20 at max
    });

    it("handles small range", () => {
      const result = calculateNodeSteps(10000, 50000, 8);

      // Range: 40,000, 7 segments
      // Raw step: 40,000 / 7 = 5,714.29
      // Floored: 5,000
      expect(result[0]).toBe(10000);
      expect(result[1]).toBe(10000); // Node 1 at min
      expect(result[2]).toBe(15000); // 10k + 5k
      expect(result[8]).toBe(50000); // Node 8 at max
    });

    it("handles very small range requiring flooring", () => {
      const result = calculateNodeSteps(1000, 2500, 8);

      // Range: 1,500, 7 segments
      // Raw step: 1,500 / 7 = 214.29
      // Floored: 0 (floors to nearest 1000)
      expect(result[0]).toBe(1000);
      expect(result[1]).toBe(1000); // Node 1 at min
      expect(result[8]).toBe(2500); // Node 8 at max
    });

    it("handles single node", () => {
      const result = calculateNodeSteps(100000, 200000, 1);

      expect(result).toHaveLength(2);
      expect(result[0]).toBe(100000);
      expect(result[1]).toBe(200000);
    });

    it("handles zero or negative nodeCount", () => {
      const result1 = calculateNodeSteps(100000, 500000, 0);
      expect(result1).toEqual([100000]);

      const result2 = calculateNodeSteps(100000, 500000, -5);
      expect(result2).toEqual([100000]);
    });

    it("handles zero range", () => {
      const result = calculateNodeSteps(100000, 100000, 20);

      // All nodes should be at the same value
      expect(result).toHaveLength(21);
      result.forEach((amount) => {
        expect(amount).toBe(100000);
      });
    });

    it("calculates correct steps for 12 nodes", () => {
      // Range: 900,000 (100k to 1M)
      // 11 segments
      // Raw step: 900,000 / 11 = 81,818.18
      // Floored: 81,000
      const result = calculateNodeSteps(100000, 1000000, 12);

      expect(result).toHaveLength(13);
      expect(result[0]).toBe(100000);
      expect(result[1]).toBe(100000); // Node 1 at min
      expect(result[2]).toBe(181000); // 100k + 81k
      expect(result[3]).toBe(262000); // 100k + 81k * 2
      expect(result[12]).toBe(1000000); // Node 12 at max
    });

    it("prevents intermediate nodes from exceeding maxAmount with Math.floor", () => {
      // Regression test for the Math.round issue
      // Range: 1600 (1000 to 2600), nodeCount: 4
      // Raw step: 1600 / 3 = 533.33
      // Math.floor(533.33 / 1000) * 1000 = 0
      // This ensures no intermediate node exceeds maxAmount (2600)
      const result = calculateNodeSteps(1000, 2600, 4);

      expect(result).toHaveLength(5);
      expect(result[0]).toBe(1000); // Node 0
      expect(result[1]).toBe(1000); // Node 1 at min

      // All intermediate nodes should stay <= maxAmount
      for (let i = 2; i < 4; i++) {
        expect(result[i]).toBeLessThanOrEqual(2600);
      }

      expect(result[4]).toBe(2600); // Node 4 at max

      // Verify array is monotonically increasing
      for (let i = 1; i < result.length; i++) {
        expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
      }
    });

    it("avoids zero-length segments by using linear steps when baseStep would be 0", () => {
      // Range: 1600 (1000 to 2600), nodeCount: 4
      // Raw step: 1600 / 3 = 533.33
      // Floored: 0 (would create duplicates)
      // Should fallback to linear steps without rounding
      const result = calculateNodeSteps(1000, 2600, 4);

      // Verify no duplicate consecutive values (except nodes 0 and 1 which are both minAmount by design)
      for (let i = 2; i < result.length; i++) {
        expect(result[i]).toBeGreaterThan(result[i - 1]);
      }

      // Verify endpoints
      expect(result[0]).toBe(1000); // Node 0 (not used in UI)
      expect(result[1]).toBe(1000); // Node 1 at minAmount
      expect(result[4]).toBe(2600); // Node 4 at maxAmount

      // Verify all segments between nodes 1-4 have positive span
      for (let i = 1; i < result.length - 1; i++) {
        const segmentSpan = result[i + 1] - result[i];
        expect(segmentSpan).toBeGreaterThan(0);
      }
    });
  });

  describe("calculateAngleFromEvent", () => {
    it("calculates angle from top center (0 degrees)", () => {
      const gaugeRect = {
        left: 100,
        top: 100,
        width: 200,
        height: 200,
      } as DOMRect;

      // Point directly above center
      const result = calculateAngleFromEvent(200, 50, gaugeRect);
      expect(result).toBeCloseTo(0, 1);
    });

    it("calculates angle from right center (90 degrees)", () => {
      const gaugeRect = {
        left: 100,
        top: 100,
        width: 200,
        height: 200,
      } as DOMRect;

      // Point directly to the right of center
      const result = calculateAngleFromEvent(350, 200, gaugeRect);
      expect(result).toBeCloseTo(25, 0);
    });

    it("handles negative angles correctly", () => {
      const gaugeRect = {
        left: 100,
        top: 100,
        width: 200,
        height: 200,
      } as DOMRect;

      // Point to the left of center (should wrap around)
      const result = calculateAngleFromEvent(50, 200, gaugeRect);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(100);
    });

    it("handles position at top-left resulting in negative angle", () => {
      const gaugeRect = {
        left: 100,
        top: 100,
        width: 200,
        height: 200,
      } as DOMRect;

      // Point to the left of center at same Y level (270 degrees area)
      const result = calculateAngleFromEvent(100, 200, gaugeRect);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(100);
    });

    it("clamps percentage to 0-100 range", () => {
      const gaugeRect = {
        left: 100,
        top: 100,
        width: 200,
        height: 200,
      } as DOMRect;

      const result = calculateAngleFromEvent(200, 100, gaugeRect);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(100);
    });
  });

  describe("calculateAmountFromPercentage", () => {
    it("calculates amount at 0% (node 0)", () => {
      const result = calculateAmountFromPercentage(0, 100000, 5000000, 20);
      expect(result).toBe(100000); // At node 0
    });

    it("calculates amount at node 1 (5%)", () => {
      const result = calculateAmountFromPercentage(5, 100000, 5000000, 20);
      // Node 1: 100,000 (minAmount)
      expect(result).toBe(100000);
    });

    it("calculates amount at node 2 (10%)", () => {
      const result = calculateAmountFromPercentage(10, 100000, 5000000, 20);
      // Node 2: 100,000 + 257,000 = 357,000
      expect(result).toBe(357000);
    });

    it("calculates amount at node 10 (50%)", () => {
      const result = calculateAmountFromPercentage(50, 100000, 5000000, 20);
      // Node 10: 100,000 + 257,000 * 9 = 2,413,000
      expect(result).toBe(2413000);
    });

    it("calculates amount at 100%", () => {
      const result = calculateAmountFromPercentage(100, 100000, 5000000, 20);
      expect(result).toBe(5000000);
    });

    it("interpolates between nodes", () => {
      // Test at 52.5% (halfway between node 10 and 11)
      const result = calculateAmountFromPercentage(52.5, 100000, 5000000, 20);
      // Node 10: 2,413,000, Node 11: 2,670,000
      // Halfway: 2,541,500
      expect(result).toBeCloseTo(2541500, 0);
    });

    it("handles zero range", () => {
      const result = calculateAmountFromPercentage(50, 1000, 1000, 20);
      expect(result).toBe(1000);
    });

    it("handles invalid nodeCount with linear mapping", () => {
      const result = calculateAmountFromPercentage(50, 100000, 5000000, 0);
      expect(result).toBe(2550000);
    });

    it("handles boundary at 100%", () => {
      const result = calculateAmountFromPercentage(100, 100000, 5000000, 20);
      expect(result).toBe(5000000);
    });
  });

  describe("calculatePercentageFromAmount", () => {
    it("calculates percentage at minimum amount (node 0/1)", () => {
      const result = calculatePercentageFromAmount(100000, 100000, 5000000, 20);
      expect(result).toBeCloseTo(0, 1); // Can be 0 or 5 since node 0 and 1 are both 100k
    });

    it("calculates percentage at node 2 amount", () => {
      // Node 2: 357,000
      const result = calculatePercentageFromAmount(357000, 100000, 5000000, 20);
      expect(result).toBeCloseTo(10, 1); // 10% for node 2
    });

    it("calculates percentage at middle amount (node 10)", () => {
      // Node 10: 2,413,000
      const result = calculatePercentageFromAmount(
        2413000,
        100000,
        5000000,
        20,
      );
      expect(result).toBeCloseTo(50, 1);
    });

    it("calculates percentage at maximum amount", () => {
      const result = calculatePercentageFromAmount(
        5000000,
        100000,
        5000000,
        20,
      );
      expect(result).toBe(100);
    });

    it("interpolates percentage within a segment", () => {
      // Between node 10 (2,413,000) and node 11 (2,670,000)
      // At 2,541,500 (halfway)
      const result = calculatePercentageFromAmount(
        2541500,
        100000,
        5000000,
        20,
      );
      expect(result).toBeCloseTo(52.5, 1); // 52.5% is halfway between node 10 and 11
    });

    it("handles zero range", () => {
      const result = calculatePercentageFromAmount(1000, 1000, 1000, 20);
      expect(result).toBeCloseTo(5, 1); // Returns node 1's percentage
    });

    it("handles invalid nodeCount with linear mapping", () => {
      const result = calculatePercentageFromAmount(2550000, 100000, 5000000, 0);
      expect(result).toBeCloseTo(50, 1);
    });

    it("handles zero range with invalid nodeCount", () => {
      const result = calculatePercentageFromAmount(1000, 1000, 1000, 0);
      expect(result).toBe(0);
    });

    it("clamps amount above max", () => {
      const result = calculatePercentageFromAmount(
        6000000,
        100000,
        5000000,
        20,
      );
      expect(result).toBe(100);
    });

    it("clamps amount below min", () => {
      const result = calculatePercentageFromAmount(50000, 100000, 5000000, 20);
      expect(result).toBeCloseTo(0, 1);
    });
  });

  describe("calculateNearestNode", () => {
    it("calculates nearest node at 0%", () => {
      const result = calculateNearestNode(0, 20);
      expect(result).toBe(0);
    });

    it("calculates nearest node at 50%", () => {
      const result = calculateNearestNode(50, 20);
      expect(result).toBe(10);
    });

    it("calculates nearest node at 100%", () => {
      const result = calculateNearestNode(100, 20);
      expect(result).toBe(20);
    });

    it("rounds to nearest node", () => {
      const result = calculateNearestNode(47, 20);
      expect(result).toBe(9);
    });

    it("handles zero or negative node count", () => {
      const result1 = calculateNearestNode(50, 0);
      expect(result1).toBe(0);

      const result2 = calculateNearestNode(50, -5);
      expect(result2).toBe(0);
    });
  });

  describe("snapToNode", () => {
    it("snaps percentage to nearest node", () => {
      const result = snapToNode(47, 20);
      expect(result).toBe(45);
    });

    it("snaps to 0% node", () => {
      const result = snapToNode(2, 20);
      expect(result).toBe(0);
    });

    it("snaps to 100% node", () => {
      const result = snapToNode(98, 20);
      expect(result).toBe(100);
    });

    it("handles zero or negative node count", () => {
      const result1 = snapToNode(47, 0);
      expect(result1).toBe(47);

      const result2 = snapToNode(47, -5);
      expect(result2).toBe(47);
    });
  });

  describe("calculateCircularPosition", () => {
    it("calculates position at 0 degrees (top)", () => {
      const result = calculateCircularPosition(0, 100, 200, 200);
      expect(result.x).toBeCloseTo(200, 1);
      expect(result.y).toBeCloseTo(100, 1);
    });

    it("calculates position at 90 degrees (right)", () => {
      const result = calculateCircularPosition(90, 100, 200, 200);
      expect(result.x).toBeCloseTo(300, 1);
      expect(result.y).toBeCloseTo(200, 1);
    });

    it("calculates position at 180 degrees (bottom)", () => {
      const result = calculateCircularPosition(180, 100, 200, 200);
      expect(result.x).toBeCloseTo(200, 1);
      expect(result.y).toBeCloseTo(300, 1);
    });

    it("calculates position at 270 degrees (left)", () => {
      const result = calculateCircularPosition(270, 100, 200, 200);
      expect(result.x).toBeCloseTo(100, 1);
      expect(result.y).toBeCloseTo(200, 1);
    });
  });

  describe("calculateNodePosition", () => {
    it("calculates position for first node", () => {
      const result = calculateNodePosition(0, 20, 100, 200, 200);
      expect(result.x).toBeCloseTo(200, 1);
      expect(result.y).toBeCloseTo(100, 1);
    });

    it("calculates position for middle node", () => {
      const result = calculateNodePosition(10, 20, 100, 200, 200);
      expect(result.x).toBeCloseTo(200, 1);
      expect(result.y).toBeCloseTo(300, 1);
    });

    it("calculates position for last node", () => {
      const result = calculateNodePosition(20, 20, 100, 200, 200);
      expect(result.x).toBeCloseTo(200, 1);
      expect(result.y).toBeCloseTo(100, 1);
    });

    it("handles zero or negative node count", () => {
      const result1 = calculateNodePosition(5, 0, 100, 200, 200);
      expect(result1.x).toBeCloseTo(200, 1);
      expect(result1.y).toBeCloseTo(100, 1);

      const result2 = calculateNodePosition(5, -10, 100, 200, 200);
      expect(result2.x).toBeCloseTo(200, 1);
      expect(result2.y).toBeCloseTo(100, 1);
    });
  });

  describe("isMobileWidth", () => {
    it("returns true for width below default breakpoint", () => {
      expect(isMobileWidth(500)).toBe(true);
      expect(isMobileWidth(767)).toBe(true);
    });

    it("returns false for width at or above default breakpoint", () => {
      expect(isMobileWidth(768)).toBe(false);
      expect(isMobileWidth(1024)).toBe(false);
    });

    it("uses custom breakpoint", () => {
      expect(isMobileWidth(500, 600)).toBe(true);
      expect(isMobileWidth(700, 600)).toBe(false);
    });

    it("handles edge cases", () => {
      expect(isMobileWidth(0)).toBe(true);
      expect(isMobileWidth(10000)).toBe(false);
    });
  });

  describe("getInitialSyncFromAmount", () => {
    it("calculates initial percentage and node from amount", () => {
      const result = getInitialSyncFromAmount(2413000, 100000, 5000000, 20);
      // 2,413,000 is exactly at node 10
      expect(result.percentage).toBe(50);
      expect(result.node).toBe(10);
    });

    it("handles amount at minimum", () => {
      const result = getInitialSyncFromAmount(100000, 100000, 5000000, 20);
      // 100,000 is at node 0 and node 1, but should snap to closest displayed node
      expect(result.node).toBeGreaterThanOrEqual(0);
      expect(result.node).toBeLessThanOrEqual(1);
    });

    it("handles amount at maximum", () => {
      const result = getInitialSyncFromAmount(5000000, 100000, 5000000, 20);
      expect(result.percentage).toBe(100);
      expect(result.node).toBe(20);
    });

    it("snaps to nearest node", () => {
      // Amount between nodes - should snap to nearest
      const result = getInitialSyncFromAmount(2541500, 100000, 5000000, 20);
      // 2,541,500 is halfway between node 10 (2,413,000) and node 11 (2,670,000)
      // Percentage: ~52.5%
      // Nearest node: 11 (55%)
      expect(result.node).toBe(11);
      expect(result.percentage).toBeCloseTo(55, 10);
    });

    it("handles zero or negative node count", () => {
      const result1 = getInitialSyncFromAmount(2550000, 100000, 5000000, 0);
      // With nodeCount = 0, should return rawPercentage without snapping
      expect(result1.percentage).toBeCloseTo(50, 1);
      expect(result1.node).toBe(0);

      const result2 = getInitialSyncFromAmount(2550000, 100000, 5000000, -5);
      expect(result2.percentage).toBeCloseTo(50, 1);
      expect(result2.node).toBe(0);
    });
  });

  describe("getSnappedPercentage", () => {
    it("calculates snapped percentage from current node at 0%", () => {
      const result = getSnappedPercentage(0, 20);
      expect(result).toBe(0);
    });

    it("calculates snapped percentage from current node at 50%", () => {
      const result = getSnappedPercentage(10, 20);
      expect(result).toBe(50);
    });

    it("calculates snapped percentage from current node at 100%", () => {
      const result = getSnappedPercentage(20, 20);
      expect(result).toBe(100);
    });

    it("handles middle nodes correctly", () => {
      const result = getSnappedPercentage(5, 20);
      expect(result).toBe(25);
    });
  });

  describe("getDisplayPercentage", () => {
    it("returns drag percentage when dragging", () => {
      const result = getDisplayPercentage(true, 45.5, 50);
      expect(result).toBe(45.5);
    });

    it("returns snapped percentage when not dragging", () => {
      const result = getDisplayPercentage(false, 45.5, 50);
      expect(result).toBe(50);
    });

    it("handles edge cases", () => {
      expect(getDisplayPercentage(true, 0, 5)).toBe(0);
      expect(getDisplayPercentage(false, 95, 100)).toBe(100);
    });
  });
});
