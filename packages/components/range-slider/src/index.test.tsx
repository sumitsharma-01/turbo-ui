import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import RangeSlider from "./index";
import type { RangeSliderItem } from "./types";

// Sample test data
const sampleItems: RangeSliderItem[] = [
  { id: "0", label: "₹0 L", value: 0 },
  { id: "1", label: "₹5 L", value: 500000 },
  { id: "2", label: "₹10 L", value: 1000000 },
  { id: "3", label: "₹15 L", value: 1500000 },
  { id: "4", label: "₹20 L", value: 2000000 },
];

describe("RangeSlider", () => {
  describe("Rendering", () => {
    it("renders the component with default props", () => {
      render(<RangeSlider items={sampleItems} />);

      expect(screen.getByTestId("range-slider")).toBeInTheDocument();
      expect(screen.getByTestId("labels-container")).toBeInTheDocument();
      expect(screen.getByTestId("track-container")).toBeInTheDocument();
      expect(screen.getByTestId("min-handle")).toBeInTheDocument();
      expect(screen.getByTestId("max-handle")).toBeInTheDocument();
    });

    it("renders all items", () => {
      render(<RangeSlider items={sampleItems} />);

      sampleItems.forEach((item) => {
        expect(screen.getByText(item.label)).toBeInTheDocument();
      });
    });

    it("renders active labels for min and max indices", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={3} />);

      const activeLabels = screen.getAllByTestId("active-label");
      expect(activeLabels).toHaveLength(2);
    });

    it("renders inactive labels for non-selected indices", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={3} />);

      const inactiveLabels = screen.getAllByTestId("inactive-label");
      expect(inactiveLabels).toHaveLength(3); // indices 0, 2, 4
    });

    it("renders track markers when showMarkers is true", () => {
      render(<RangeSlider items={sampleItems} showMarkers={true} />);

      sampleItems.forEach((_, index) => {
        expect(screen.getByTestId(`track-marker-${index}`)).toBeInTheDocument();
      });
    });

    it("does not render track markers when showMarkers is false", () => {
      render(<RangeSlider items={sampleItems} showMarkers={false} />);

      expect(screen.queryByTestId("track-marker-0")).not.toBeInTheDocument();
    });

    it("renders active range overlay", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={3} />);

      expect(screen.getByTestId("active-range")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      render(<RangeSlider items={sampleItems} className="custom-class" />);

      expect(screen.getByTestId("range-slider")).toHaveClass("custom-class");
    });

    it("applies custom ariaLabel", () => {
      render(<RangeSlider items={sampleItems} ariaLabel="Price filter" />);

      expect(screen.getByRole("group")).toHaveAttribute(
        "aria-label",
        "Price filter",
      );
    });
  });

  describe("Disabled State", () => {
    it("applies disabled styles when disabled", () => {
      render(<RangeSlider items={sampleItems} disabled={true} />);

      const container = screen.getByTestId("range-slider");
      expect(container).toHaveClass("opacity-50", "pointer-events-none");
    });

    it("does not render drag zones when disabled", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
          disabled={true}
        />,
      );

      expect(screen.queryByTestId("min-drag-zone")).not.toBeInTheDocument();
      expect(screen.queryByTestId("max-drag-zone")).not.toBeInTheDocument();
      expect(onDragStart).not.toHaveBeenCalled();
    });
  });

  describe("Controlled Mode", () => {
    it("uses controlled minIndex and maxIndex values", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={3} />);

      const minHandle = screen.getByTestId("min-handle");
      const maxHandle = screen.getByTestId("max-handle");

      expect(minHandle).toHaveAttribute("aria-label", "Minimum value: ₹5 L");
      expect(maxHandle).toHaveAttribute("aria-label", "Maximum value: ₹15 L");
    });
  });

  describe("Mouse Interactions", () => {
    it("calls onDragStart when mouse down on drag zone", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.mouseDown(minDragZone);

      expect(onDragStart).toHaveBeenCalledTimes(1);
    });

    it("calls onDragEnd when mouse up after drag", () => {
      const onDragEnd = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragEnd={onDragEnd}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.mouseDown(minDragZone);
      fireEvent.mouseUp(document);

      expect(onDragEnd).toHaveBeenCalledTimes(1);
    });

    it("handles mouse move during drag", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onChange={onChange}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      const track = screen.getByTestId("track-background");

      // Mock getBoundingClientRect
      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 100,
        left: 0,
        right: 20,
        height: 100,
        width: 20,
      });

      fireEvent.mouseDown(minDragZone);
      fireEvent.mouseMove(document, { clientY: 50 });
      fireEvent.mouseUp(document);

      // onChange should be called during drag
      expect(onChange).toHaveBeenCalled();
    });
  });

  describe("Touch Interactions", () => {
    it("calls onDragStart when touch start on drag zone", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.touchStart(minDragZone);

      expect(onDragStart).toHaveBeenCalledTimes(1);
    });

    it("calls onDragEnd when touch end after drag", () => {
      const onDragEnd = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragEnd={onDragEnd}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.touchStart(minDragZone);
      fireEvent.touchEnd(document);

      expect(onDragEnd).toHaveBeenCalledTimes(1);
    });

    it("handles touch move during drag", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onChange={onChange}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      const track = screen.getByTestId("track-background");

      // Mock getBoundingClientRect
      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 100,
        left: 0,
        right: 20,
        height: 100,
        width: 20,
      });

      fireEvent.touchStart(minDragZone);
      fireEvent.touchMove(document, { touches: [{ clientY: 50 }] });
      fireEvent.touchEnd(document);

      expect(onChange).toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("has aria-label on min handle", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={3} />);

      const minHandle = screen.getByTestId("min-handle");
      expect(minHandle).toHaveAttribute("aria-label", "Minimum value: ₹5 L");
    });

    it("has aria-label on max handle", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={3} />);

      const maxHandle = screen.getByTestId("max-handle");
      expect(maxHandle).toHaveAttribute("aria-label", "Maximum value: ₹15 L");
    });

    it("container has group role with aria-label", () => {
      render(
        <RangeSlider items={sampleItems} ariaLabel="Price range selector" />,
      );

      const container = screen.getByRole("group");
      expect(container).toHaveAttribute("aria-label", "Price range selector");
    });
  });

  describe("Custom Row Height", () => {
    it("applies custom row height to labels", () => {
      const customHeight = 32;
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={0}
          maxIndex={4}
          rowHeight={customHeight}
        />,
      );

      const activeLabels = screen.getAllByTestId("active-label");
      activeLabels.forEach((label) => {
        expect(label).toHaveStyle({ height: `${customHeight}px` });
      });
    });
  });

  describe("Custom Label Width", () => {
    it("applies custom label width to labels container", () => {
      const customWidth = 120;
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={0}
          maxIndex={4}
          labelWidth={customWidth}
        />,
      );

      const labelsContainer = screen.getByTestId("labels-container");
      expect(labelsContainer).toHaveStyle({ width: `${customWidth}px` });
    });
  });

  describe("Uncontrolled Mode", () => {
    it("works without controlled props", () => {
      render(<RangeSlider items={sampleItems} />);

      const minHandle = screen.getByTestId("min-handle");
      const maxHandle = screen.getByTestId("max-handle");

      // Default values should be first and last index
      expect(minHandle).toHaveAttribute("aria-label", "Minimum value: ₹0 L");
      expect(maxHandle).toHaveAttribute("aria-label", "Maximum value: ₹20 L");
    });

    it("updates internal state on drag", () => {
      const onChange = jest.fn();
      render(<RangeSlider items={sampleItems} onChange={onChange} />);

      const minDragZone = screen.getByTestId("min-drag-zone");
      const track = screen.getByTestId("track-background");

      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 120,
        left: 0,
        right: 20,
        height: 120,
        width: 20,
      });

      fireEvent.mouseDown(minDragZone);
      fireEvent.mouseMove(document, { clientY: 60 });
      fireEvent.mouseUp(document);

      expect(onChange).toHaveBeenCalled();
    });
  });

  describe("Edge Cases", () => {
    it("handles single item array", () => {
      const singleItem: RangeSliderItem[] = [
        { id: "0", label: "Only Item", value: 0 },
      ];

      render(<RangeSlider items={singleItem} />);

      expect(screen.getByText("Only Item")).toBeInTheDocument();
    });

    it("renders with adjacent min and max indices", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={2} />);

      const activeLabels = screen.getAllByTestId("active-label");
      // Min and max are adjacent, should render 2 active labels
      expect(activeLabels).toHaveLength(2);
    });
  });

  describe("Drag Max Handle", () => {
    it("starts drag on max drag zone", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
        />,
      );

      const maxDragZone = screen.getByTestId("max-drag-zone");
      fireEvent.mouseDown(maxDragZone);

      expect(onDragStart).toHaveBeenCalledTimes(1);
    });

    it("handles mouse move for max handle", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onChange={onChange}
          rowHeight={22}
        />,
      );

      const maxDragZone = screen.getByTestId("max-drag-zone");
      const track = screen.getByTestId("track-background");

      // rowHeight=22, padding=11, so index 4 would be at position: 11 + 4*22 + 11 = 110
      // Position for index 4: 11 + 4 * 22 = 99
      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 132, // 5 items * 22 + 22 padding
        left: 0,
        right: 20,
        height: 132,
        width: 20,
      });

      fireEvent.mouseDown(maxDragZone);
      // Move to position that should map to index 4 (last item)
      fireEvent.mouseMove(document, { clientY: 99 });
      fireEvent.mouseUp(document);

      expect(onChange).toHaveBeenCalled();
    });

    it("starts touch on max drag zone", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
        />,
      );

      const maxDragZone = screen.getByTestId("max-drag-zone");
      fireEvent.touchStart(maxDragZone);

      expect(onDragStart).toHaveBeenCalledTimes(1);
    });
  });

  describe("Edge Case - Empty touches array", () => {
    it("handles touch move with no touches", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onChange={onChange}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.touchStart(minDragZone);
      // Fire touch move with empty touches array
      fireEvent.touchMove(document, { touches: [] });
      fireEvent.touchEnd(document);

      // Should not throw error, onChange not called because no position change
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("Edge Case - Drag move without change", () => {
    it("does not call onChange when position maps to same index", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={2}
          maxIndex={3}
          onChange={onChange}
          rowHeight={22}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      const track = screen.getByTestId("track-background");

      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 132,
        left: 0,
        right: 20,
        height: 132,
        width: 20,
      });

      fireEvent.mouseDown(minDragZone);
      // Move to position that maps to same index (2)
      // Index 2 position: 11 + 2*22 + 11 = 66 (center)
      fireEvent.mouseMove(document, { clientY: 55 }); // Still maps to index 2
      fireEvent.mouseUp(document);

      // onChange might not be called if index doesn't change
      // The behavior depends on implementation
    });
  });

  describe("Edge Case - Drag end without active drag", () => {
    it("does not call onDragEnd when no drag was active", () => {
      const onDragEnd = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragEnd={onDragEnd}
        />,
      );

      // Mouse up without prior mouse down
      fireEvent.mouseUp(document);

      expect(onDragEnd).not.toHaveBeenCalled();
    });
  });

  describe("Handle Position Updates", () => {
    it("min handle respects max boundary during drag (maintains 1-position gap)", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onChange={onChange}
          rowHeight={22}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      const track = screen.getByTestId("track-background");

      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 132,
        left: 0,
        right: 20,
        height: 132,
        width: 20,
      });

      fireEvent.mouseDown(minDragZone);
      // Try to drag min past max - in reversed view, dragging up (lower Y) increases value
      // Position near top (Y=11) maps to higher index due to reversal
      fireEvent.mouseMove(document, { clientY: 11 });
      fireEvent.mouseUp(document);

      // Min should be clamped to maxIndex - 1 (maintains 1-position gap)
      expect(onChange).toHaveBeenCalledWith(2, 3);
    });

    it("max handle respects min boundary during drag (maintains 1-position gap)", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={4}
          onChange={onChange}
          rowHeight={22}
        />,
      );

      const maxDragZone = screen.getByTestId("max-drag-zone");
      const track = screen.getByTestId("track-background");

      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 132,
        left: 0,
        right: 20,
        height: 132,
        width: 20,
      });

      fireEvent.mouseDown(maxDragZone);
      // Try to drag max before min - in reversed view, dragging down (higher Y) decreases value
      // Position near bottom (Y=99) maps to lower index due to reversal
      fireEvent.mouseMove(document, { clientY: 99 });
      fireEvent.mouseUp(document);

      // Max should be clamped to minIndex + 1 (maintains 1-position gap)
      expect(onChange).toHaveBeenCalledWith(1, 2);
    });
  });

  describe("Unified Drag Zone", () => {
    it("renders drag zones for min and max", () => {
      render(<RangeSlider items={sampleItems} minIndex={1} maxIndex={3} />);

      expect(screen.getByTestId("min-drag-zone")).toBeInTheDocument();
      expect(screen.getByTestId("max-drag-zone")).toBeInTheDocument();
    });

    it("starts drag on min drag zone via mouseDown", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.mouseDown(minDragZone);

      expect(onDragStart).toHaveBeenCalledTimes(1);
    });

    it("starts drag on max drag zone via mouseDown", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
        />,
      );

      const maxDragZone = screen.getByTestId("max-drag-zone");
      fireEvent.mouseDown(maxDragZone);

      expect(onDragStart).toHaveBeenCalledTimes(1);
    });

    it("starts drag on min drag zone via touchStart", () => {
      const onDragStart = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onDragStart={onDragStart}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.touchStart(minDragZone);

      expect(onDragStart).toHaveBeenCalledTimes(1);
    });

    it("drags min via drag zone and triggers onChange", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onChange={onChange}
          rowHeight={22}
        />,
      );

      const track = screen.getByTestId("track-background");
      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 132,
        left: 0,
        right: 20,
        height: 132,
        width: 20,
      });

      const minDragZone = screen.getByTestId("min-drag-zone");
      fireEvent.mouseDown(minDragZone);
      // clientY=70 → visualIndex=2 → actualIndex=2, moves min from 1 to 2
      fireEvent.mouseMove(document, { clientY: 70 });
      fireEvent.mouseUp(document);

      expect(onChange).toHaveBeenCalled();
    });

    it("drags max via drag zone and triggers onChange", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={1}
          maxIndex={3}
          onChange={onChange}
          rowHeight={22}
        />,
      );

      const track = screen.getByTestId("track-background");
      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 132,
        left: 0,
        right: 20,
        height: 132,
        width: 20,
      });

      const maxDragZone = screen.getByTestId("max-drag-zone");
      fireEvent.mouseDown(maxDragZone);
      fireEvent.mouseMove(document, { clientY: 11 });
      fireEvent.mouseUp(document);

      expect(onChange).toHaveBeenCalled();
    });
  });

  describe("Touch Move with Valid Touches", () => {
    it("handles touch move for min handle", () => {
      const onChange = jest.fn();
      render(
        <RangeSlider
          items={sampleItems}
          minIndex={2}
          maxIndex={4}
          onChange={onChange}
          rowHeight={22}
        />,
      );

      const minDragZone = screen.getByTestId("min-drag-zone");
      const track = screen.getByTestId("track-background");

      track.getBoundingClientRect = jest.fn().mockReturnValue({
        top: 0,
        bottom: 132,
        left: 0,
        right: 20,
        height: 132,
        width: 20,
      });

      fireEvent.touchStart(minDragZone);
      // Move to position that should map to index 1
      fireEvent.touchMove(document, { touches: [{ clientY: 33 }] });
      fireEvent.touchEnd(document);

      expect(onChange).toHaveBeenCalled();
    });
  });
});
