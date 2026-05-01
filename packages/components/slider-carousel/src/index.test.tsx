import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import SliderCarousel from "./index";

describe("SliderCarousel", () => {
  const mockItems = [
    <div key="1">Card 1</div>,
    <div key="2">Card 2</div>,
    <div key="3">Card 3</div>,
  ];

  const getCurrentLoopSlideText = (container: HTMLElement) => {
    const currentSlide = Array.from(
      container.querySelectorAll('[style*="position: absolute"]'),
    ).find(
      (slide) =>
        (slide as HTMLElement).style.visibility === "visible" &&
        (slide as HTMLElement).style.transform === "translateX(0%)",
    );

    return currentSlide?.textContent;
  };

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Wrap timer cleanup in act() to handle any pending state updates
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  describe("Rendering", () => {
    it("renders with items", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      expect(container.firstChild).toBeTruthy();
    });

    it("does not render when items array is empty", () => {
      const { container } = render(<SliderCarousel items={[]} />);
      expect(container.firstChild).toBeNull();
    });

    it("renders one loop slide node per item", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const slides = container.querySelectorAll(
        '[style*="position: absolute"]',
      );
      expect(slides.length).toBe(3);
    });

    it("has proper container styling", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain("relative");
      expect(wrapper.className).toContain("overflow-hidden");
    });

    it("renders all card content", () => {
      render(<SliderCarousel items={mockItems} />);
      expect(screen.getAllByText("Card 1")).toHaveLength(1);
      expect(screen.getAllByText("Card 2")).toHaveLength(1);
      expect(screen.getAllByText("Card 3")).toHaveLength(1);
    });

    it("applies custom aspect ratio", () => {
      const { container } = render(
        <SliderCarousel items={mockItems} aspectRatioValue="16/9" />,
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.style.aspectRatio).toBe("16/9");
    });
  });

  describe("Navigation Dots", () => {
    it("shows dots when showDots is true and has multiple items", () => {
      render(<SliderCarousel items={mockItems} showDots={true} />);
      const nav = screen.getByRole("navigation");
      expect(nav).toBeInTheDocument();
      const buttons = screen.getAllByRole("button");
      expect(buttons).toHaveLength(3);
    });

    it("hides dots when showDots is false", () => {
      render(<SliderCarousel items={mockItems} showDots={false} />);
      const nav = screen.queryByRole("navigation");
      expect(nav).not.toBeInTheDocument();
    });

    it("does not show dots for single item", () => {
      render(
        <SliderCarousel
          items={[<div key="1">Single Card</div>]}
          showDots={true}
        />,
      );
      const nav = screen.queryByRole("navigation");
      expect(nav).not.toBeInTheDocument();
    });

    it("has proper aria labels on dots", () => {
      render(<SliderCarousel items={mockItems} showDots={true} />);
      expect(screen.getByLabelText("Go to card 1")).toBeInTheDocument();
      expect(screen.getByLabelText("Go to card 2")).toBeInTheDocument();
      expect(screen.getByLabelText("Go to card 3")).toBeInTheDocument();
    });

    it("positions dots inside the carousel", () => {
      render(<SliderCarousel items={mockItems} showDots={true} />);
      const nav = screen.getByRole("navigation");
      expect(nav.className).toContain("absolute");
      expect(nav.className).toContain("bottom-100");
    });

    it("marks active dot with aria-current", () => {
      render(<SliderCarousel items={mockItems} showDots={true} />);
      const firstDot = screen.getByLabelText("Go to card 1");
      expect(firstDot).toHaveAttribute("aria-current", "page");
    });

    it("navigates to specific card when dot is clicked", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          onChange={onChange}
        />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).toHaveBeenCalledWith(1);
    });

    it("applies custom dots configuration", () => {
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          dotsConfiguration={{
            active: "bg-red-500",
            inactive: "bg-blue-500",
            bottom: "bottom-200",
            gap: "gap-100",
          }}
        />,
      );
      const nav = screen.getByRole("navigation");
      expect(nav.className).toContain("bottom-200");
      expect(nav.className).toContain("gap-100");
    });
  });

  describe("Sliding Window Dots", () => {
    const manyItems = Array.from({ length: 10 }, (_, i) => (
      <div key={i}>Card {i + 1}</div>
    ));

    it("shows max 5 dots for many items", () => {
      render(<SliderCarousel items={manyItems} showDots={true} />);
      const buttons = screen.getAllByRole("button");
      expect(buttons).toHaveLength(5);
    });

    it("shows more indicator when not at start", () => {
      render(
        <SliderCarousel items={manyItems} showDots={true} currentIndex={5} />,
      );
      const nav = screen.getByRole("navigation");
      const indicators = nav.querySelectorAll("span");
      expect(indicators.length).toBeGreaterThanOrEqual(1);
    });

    it("shows more indicator when not at end", () => {
      render(
        <SliderCarousel items={manyItems} showDots={true} currentIndex={0} />,
      );
      const nav = screen.getByRole("navigation");
      const indicators = nav.querySelectorAll("span");
      expect(indicators.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("Controlled Mode", () => {
    it("uses controlled index when provided", () => {
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          currentIndex={1}
          onIndexChange={jest.fn()}
        />,
      );
      const secondDot = screen.getByLabelText("Go to card 2");
      expect(secondDot).toHaveAttribute("aria-current", "page");
    });

    it("calls onIndexChange when navigating in controlled mode", () => {
      const onIndexChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          currentIndex={0}
          onIndexChange={onIndexChange}
        />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onIndexChange).toHaveBeenCalledWith(1);
    });

    it("updates when controlled index changes", () => {
      const { rerender } = render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          currentIndex={0}
          onIndexChange={jest.fn()}
        />,
      );

      const firstDot = screen.getByLabelText("Go to card 1");
      expect(firstDot).toHaveAttribute("aria-current", "page");

      rerender(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          currentIndex={2}
          onIndexChange={jest.fn()}
        />,
      );

      const thirdDot = screen.getByLabelText("Go to card 3");
      expect(thirdDot).toHaveAttribute("aria-current", "page");
    });

    it("syncs position when controlled index differs", () => {
      const { rerender } = render(
        <SliderCarousel items={mockItems} showDots={true} currentIndex={0} />,
      );

      rerender(
        <SliderCarousel items={mockItems} showDots={true} currentIndex={1} />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      expect(secondDot).toHaveAttribute("aria-current", "page");
    });

    it("fires onView when the controlled index changes externally", () => {
      const onView = jest.fn();
      const { rerender } = render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          currentIndex={0}
          onView={onView}
        />,
      );

      expect(onView).toHaveBeenCalledWith(mockItems[0], 0);

      onView.mockClear();

      rerender(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          currentIndex={1}
          onView={onView}
        />,
      );

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onView).toHaveBeenCalledTimes(1);
      expect(onView).toHaveBeenCalledWith(mockItems[1], 1);
    });

    it("does not fire duplicate onView when controlled items load for the same index", () => {
      const onView = jest.fn();
      const { rerender } = render(
        <SliderCarousel items={[]} currentIndex={1} onView={onView} />,
      );

      rerender(
        <SliderCarousel items={mockItems} currentIndex={1} onView={onView} />,
      );

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onView).toHaveBeenCalledTimes(1);
      expect(onView).toHaveBeenCalledWith(mockItems[1], 1);
    });

    it("updates the visible slide when the controlled index changes", () => {
      const { container, rerender } = render(
        <SliderCarousel items={mockItems} currentIndex={0} />,
      );

      expect(getCurrentLoopSlideText(container)).toContain("Card 1");

      rerender(<SliderCarousel items={mockItems} currentIndex={1} />);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(getCurrentLoopSlideText(container)).toContain("Card 2");
    });

    it("animates on controlled wrap from last to first", () => {
      const { container, rerender } = render(
        <SliderCarousel items={mockItems} currentIndex={0} />,
      );

      rerender(<SliderCarousel items={mockItems} currentIndex={1} />);
      act(() => {
        jest.advanceTimersByTime(300);
      });

      rerender(<SliderCarousel items={mockItems} currentIndex={2} />);
      act(() => {
        jest.advanceTimersByTime(300);
      });

      rerender(<SliderCarousel items={mockItems} currentIndex={0} />);

      const slides = container.querySelectorAll(
        '[style*="position: absolute"]',
      );
      const hasTransition = Array.from(slides).some((slide) =>
        (slide as HTMLElement).style.transition.includes("transform"),
      );
      expect(hasTransition).toBe(true);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(getCurrentLoopSlideText(container)).toContain("Card 1");
    });
  });

  describe("onChange Callback", () => {
    it("calls onChange when navigating", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          onChange={onChange}
        />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).toHaveBeenCalledWith(1);
    });

    it("calls onChange with correct index when wrapping around", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          onChange={onChange}
        />,
      );

      const thirdDot = screen.getByLabelText("Go to card 3");
      fireEvent.click(thirdDot);
      act(() => {
        jest.advanceTimersByTime(300);
      });
      expect(onChange).toHaveBeenCalledWith(2);

      const firstDot = screen.getByLabelText("Go to card 1");
      fireEvent.click(firstDot);
      act(() => {
        jest.advanceTimersByTime(300);
      });
      expect(onChange).toHaveBeenCalledWith(0);
    });
  });

  describe("Pointer Interactions", () => {
    it("handles pointer down event", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const wrapper = container.firstChild as HTMLElement;

      expect(() => {
        fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });
      }).not.toThrow();
    });

    it("handles pointer move during drag", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const wrapper = container.firstChild as HTMLElement;

      Object.defineProperty(wrapper, "offsetWidth", {
        value: 300,
        configurable: true,
      });

      fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });
      fireEvent.pointerMove(wrapper, { clientX: 50, pointerId: 1 });
      // Should not throw error
    });

    it("handles pointer up event", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const wrapper = container.firstChild as HTMLElement;

      fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });
      fireEvent.pointerUp(wrapper, { clientX: 100, pointerId: 1 });
      // Should not throw error
    });

    it("handles pointer cancel during drag", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const wrapper = container.firstChild as HTMLElement;

      fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });
      expect(() => {
        fireEvent.pointerCancel(wrapper, { clientX: 50, pointerId: 1 });
      }).not.toThrow();
    });

    it("does not navigate if swipe is too small", () => {
      const onChange = jest.fn();
      const { container } = render(
        <SliderCarousel items={mockItems} onChange={onChange} />,
      );
      const wrapper = container.firstChild as HTMLElement;

      Object.defineProperty(wrapper, "offsetWidth", {
        value: 300,
        configurable: true,
      });

      fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });
      fireEvent.pointerUp(wrapper, { clientX: 95, pointerId: 1 }); // Only 5px movement

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("does not start drag when animating", () => {
      const { container } = render(
        <SliderCarousel items={mockItems} showDots={true} />,
      );
      const wrapper = container.firstChild as HTMLElement;

      // Start animation
      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      // Try to start drag during animation - should be ignored
      fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });
      fireEvent.pointerMove(wrapper, { clientX: 50, pointerId: 1 });

      // Complete the animation
      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(screen.getByLabelText("Go to card 3")).toBeInTheDocument();
    });

    it("ignores pointer up when not dragging", () => {
      const onChange = jest.fn();
      const { container } = render(
        <SliderCarousel items={mockItems} onChange={onChange} />,
      );
      const wrapper = container.firstChild as HTMLElement;

      fireEvent.pointerUp(wrapper, { clientX: 50, pointerId: 1 });

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("ignores pointer move when not dragging", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const wrapper = container.firstChild as HTMLElement;

      // Move without starting drag
      expect(() => {
        fireEvent.pointerMove(wrapper, { clientX: 50, pointerId: 1 });
      }).not.toThrow();
    });

    it("does not navigate single item", () => {
      const onChange = jest.fn();
      const { container } = render(
        <SliderCarousel
          items={[<div key="1">Single</div>]}
          onChange={onChange}
        />,
      );
      const wrapper = container.firstChild as HTMLElement;

      fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });
      fireEvent.pointerUp(wrapper, { clientX: 0, pointerId: 1 });

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("Transition Effects", () => {
    it("applies transition during animation", () => {
      const { container } = render(
        <SliderCarousel items={mockItems} showDots={true} />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      // During animation, slides should have transition
      const slides = container.querySelectorAll(
        '[style*="position: absolute"]',
      );
      const hasTransition = Array.from(slides).some((slide) =>
        (slide as HTMLElement).style.transition.includes("transform"),
      );
      expect(hasTransition).toBe(true);
    });

    it("removes transition when not animating", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);

      // Not animating - slides should have transition: none
      const slides = container.querySelectorAll(
        '[style*="position: absolute"]',
      );
      const allNoTransition = Array.from(slides).every(
        (slide) => (slide as HTMLElement).style.transition === "none",
      );
      expect(allNoTransition).toBe(true);
    });

    it("completes animation after duration", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          onChange={onChange}
        />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      // Before duration
      expect(onChange).not.toHaveBeenCalled();

      // After duration
      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).toHaveBeenCalledWith(1);
    });
  });

  describe("goToIndex Navigation", () => {
    it("does not navigate to same index", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          onChange={onChange}
        />,
      );

      const firstDot = screen.getByLabelText("Go to card 1");
      fireEvent.click(firstDot); // Already at index 0

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("finds shortest path forward", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          onChange={onChange}
        />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onChange).toHaveBeenCalledWith(1);
    });

    it("navigates via shortest path", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          currentIndex={2}
          onChange={onChange}
        />,
      );

      const firstDot = screen.getByLabelText("Go to card 1");
      fireEvent.click(firstDot);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      // Navigation takes one step via shortest circular path
      expect(onChange).toHaveBeenCalled();
    });
  });

  describe("onView Callback", () => {
    it("renders with onView prop without errors", async () => {
      const onView = jest.fn();
      let container: HTMLElement;
      await act(async () => {
        const result = render(
          <SliderCarousel items={mockItems} onView={onView} />,
        );
        container = result.container;
      });
      expect(container!.firstChild).toBeInTheDocument();
    });

    it("triggers onView when navigating", async () => {
      const onView = jest.fn();
      await act(async () => {
        render(
          <SliderCarousel items={mockItems} showDots={true} onView={onView} />,
        );
      });

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onView).toHaveBeenCalledWith(mockItems[1], 1);
    });

    it("does not fire duplicate onView for same index", async () => {
      const onView = jest.fn();
      await act(async () => {
        render(
          <SliderCarousel items={mockItems} showDots={true} onView={onView} />,
        );
      });

      // Initial mount fires onView for index 0
      expect(onView).toHaveBeenCalledWith(mockItems[0], 0);

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);
      act(() => {
        jest.advanceTimersByTime(300);
      });

      // Click same dot again (already at index 1)
      fireEvent.click(secondDot);
      act(() => {
        jest.advanceTimersByTime(300);
      });

      // Should fire twice: once on mount (index 0), once on navigate (index 1)
      // Clicking same dot again should NOT add another call
      expect(onView).toHaveBeenCalledTimes(2);
      expect(onView).toHaveBeenLastCalledWith(mockItems[1], 1);
    });
  });

  describe("Edge Cases", () => {
    it("handles single item gracefully", () => {
      const { container } = render(
        <SliderCarousel items={[<div key="1">Single</div>]} />,
      );
      expect(container.firstChild).toBeInTheDocument();
    });

    it("handles unmount gracefully during drag", () => {
      const { container, unmount } = render(
        <SliderCarousel items={mockItems} />,
      );
      const wrapper = container.firstChild as HTMLElement;

      fireEvent.pointerDown(wrapper, { clientX: 100, pointerId: 1 });

      expect(() => unmount()).not.toThrow();
    });

    it("handles unmount during animation", () => {
      const { unmount } = render(
        <SliderCarousel items={mockItems} showDots={true} />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      fireEvent.click(secondDot);

      expect(() => unmount()).not.toThrow();
    });

    it("handles rapid dot clicks during animation", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          showDots={true}
          onChange={onChange}
        />,
      );

      const secondDot = screen.getByLabelText("Go to card 2");
      const thirdDot = screen.getByLabelText("Go to card 3");

      // Click rapidly
      fireEvent.click(secondDot);
      fireEvent.click(thirdDot); // Should be ignored during animation

      act(() => {
        jest.advanceTimersByTime(300);
      });

      // Only first click should register
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith(1);
    });
  });

  describe("Slide Visibility", () => {
    it("hides slides far from current position", () => {
      const manyItems = Array.from({ length: 8 }, (_, i) => (
        <div key={i}>Card {i + 1}</div>
      ));
      const { container } = render(<SliderCarousel items={manyItems} />);
      const slides = container.querySelectorAll(
        '[style*="position: absolute"]',
      );

      const hiddenSlides = Array.from(slides).filter(
        (slide) => (slide as HTMLElement).style.visibility === "hidden",
      );

      // Some slides should be hidden (far from current)
      expect(hiddenSlides.length).toBeGreaterThan(0);
    });

    it("shows slides near current position", () => {
      const { container } = render(<SliderCarousel items={mockItems} />);
      const slides = container.querySelectorAll(
        '[style*="position: absolute"]',
      );

      const visibleSlides = Array.from(slides).filter(
        (slide) => (slide as HTMLElement).style.visibility === "visible",
      );

      // At least current slide should be visible
      expect(visibleSlides.length).toBeGreaterThan(0);
    });
  });

  describe("Non-loop mode (loop=false) — LinearCarousel", () => {
    it("renders each item exactly once without duplication", () => {
      render(<SliderCarousel items={mockItems} loop={false} />);
      expect(screen.getAllByText("Card 1")).toHaveLength(1);
      expect(screen.getAllByText("Card 2")).toHaveLength(1);
      expect(screen.getAllByText("Card 3")).toHaveLength(1);
    });

    it("uses scroll-snap container instead of absolute positioning", () => {
      render(<SliderCarousel items={mockItems} loop={false} />);
      const container = screen.getByTestId("linear-carousel");
      expect(container).toBeInTheDocument();
      const scrollContainer = container.firstElementChild as HTMLElement;
      expect(scrollContainer.className).toContain("snap-x");
      expect(scrollContainer.className).toContain("snap-mandatory");
    });

    it("renders slides with snap-start alignment", () => {
      render(<SliderCarousel items={mockItems} loop={false} />);
      const container = screen.getByTestId("linear-carousel");
      const slides = container.firstElementChild?.children;
      expect(slides).toHaveLength(3);
      Array.from(slides!).forEach((slide) => {
        expect((slide as HTMLElement).className).toContain("snap-start");
        expect((slide as HTMLElement).className).toContain("shrink-0");
      });
    });

    it("does not render when items array is empty", () => {
      const { container } = render(<SliderCarousel items={[]} loop={false} />);
      expect(container.firstChild).toBeNull();
    });

    it("fires onView for initial slide on mount", () => {
      const onView = jest.fn();
      render(<SliderCarousel items={mockItems} loop={false} onView={onView} />);
      expect(onView).toHaveBeenCalledTimes(1);
      expect(onView).toHaveBeenCalledWith(mockItems[0], 0);
    });

    it("fires onChange and onView on scroll to a new slide", () => {
      const onChange = jest.fn();
      const onView = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          loop={false}
          onChange={onChange}
          onView={onView}
        />,
      );

      onView.mockClear();

      const container = screen.getByTestId("linear-carousel");
      const scrollEl = container.firstElementChild as HTMLElement;

      Object.defineProperty(scrollEl, "clientWidth", { value: 300 });
      Object.defineProperty(scrollEl, "scrollLeft", { value: 300 });
      fireEvent.scroll(scrollEl);

      expect(onChange).toHaveBeenCalledWith(1);
      expect(onView).toHaveBeenCalledWith(mockItems[1], 1);
    });

    it("does not fire duplicate onView for same index", () => {
      const onView = jest.fn();
      render(<SliderCarousel items={mockItems} loop={false} onView={onView} />);

      onView.mockClear();

      const container = screen.getByTestId("linear-carousel");
      const scrollEl = container.firstElementChild as HTMLElement;
      Object.defineProperty(scrollEl, "clientWidth", { value: 300 });

      // Scroll to index 1
      Object.defineProperty(scrollEl, "scrollLeft", { value: 300 });
      fireEvent.scroll(scrollEl);
      expect(onView).toHaveBeenCalledTimes(1);

      // Scroll fires again but still at index 1
      fireEvent.scroll(scrollEl);
      expect(onView).toHaveBeenCalledTimes(1);
    });

    it("ignores out-of-bounds scroll positions", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel items={mockItems} loop={false} onChange={onChange} />,
      );

      const container = screen.getByTestId("linear-carousel");
      const scrollEl = container.firstElementChild as HTMLElement;
      Object.defineProperty(scrollEl, "clientWidth", { value: 300 });
      Object.defineProperty(scrollEl, "scrollLeft", { value: 3000 });
      fireEvent.scroll(scrollEl);

      expect(onChange).not.toHaveBeenCalled();
    });

    it("handles scroll when clientWidth is 0", () => {
      const onChange = jest.fn();
      render(
        <SliderCarousel items={mockItems} loop={false} onChange={onChange} />,
      );

      const container = screen.getByTestId("linear-carousel");
      const scrollEl = container.firstElementChild as HTMLElement;
      Object.defineProperty(scrollEl, "clientWidth", { value: 0 });
      fireEvent.scroll(scrollEl);

      expect(onChange).not.toHaveBeenCalled();
    });

    it("renders dots and highlights active slide", () => {
      render(<SliderCarousel items={mockItems} loop={false} showDots={true} />);
      const nav = screen.getByRole("navigation");
      expect(nav).toBeInTheDocument();
      const buttons = screen.getAllByRole("button");
      expect(buttons).toHaveLength(3);
      expect(screen.getByLabelText("Go to card 1")).toHaveAttribute(
        "aria-current",
        "page",
      );
    });

    it("scrolls to slide on dot click", () => {
      render(<SliderCarousel items={mockItems} loop={false} showDots={true} />);

      const container = screen.getByTestId("linear-carousel");
      const scrollEl = container.firstElementChild as HTMLElement;
      const scrollToSpy = jest.fn();
      scrollEl.scrollTo = scrollToSpy;
      Object.defineProperty(scrollEl, "clientWidth", { value: 300 });

      fireEvent.click(screen.getByLabelText("Go to card 2"));
      expect(scrollToSpy).toHaveBeenCalledWith({
        left: 300,
        behavior: "smooth",
      });
    });

    it("fires onItemClick when a slide is clicked", () => {
      const onItemClick = jest.fn();
      render(
        <SliderCarousel
          items={mockItems}
          loop={false}
          onItemClick={onItemClick}
        />,
      );

      fireEvent.click(screen.getByText("Card 2"));
      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        mockItems[1],
        1,
      );
    });

    it("hides scrollbar via inline styles", () => {
      render(<SliderCarousel items={mockItems} loop={false} />);
      const container = screen.getByTestId("linear-carousel");
      const scrollEl = container.firstElementChild as HTMLElement;
      expect(scrollEl.style.scrollbarWidth).toBe("none");
    });

    it("applies custom aspect ratio", () => {
      render(
        <SliderCarousel
          items={mockItems}
          loop={false}
          aspectRatioValue="16/9"
        />,
      );
      const container = screen.getByTestId("linear-carousel");
      expect(container.style.aspectRatio).toBe("16/9");
    });

    it("does not show dots for single item", () => {
      render(
        <SliderCarousel
          items={[<div key="1">Solo</div>]}
          loop={false}
          showDots={true}
        />,
      );
      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    });

    it("does not show dots when showDots is false", () => {
      render(
        <SliderCarousel items={mockItems} loop={false} showDots={false} />,
      );
      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    });

    it("applies custom dotsConfiguration classes", () => {
      render(
        <SliderCarousel
          items={mockItems}
          loop={false}
          showDots={true}
          dotsConfiguration={{
            active: "bg-red-500",
            inactive: "bg-blue-500",
            bottom: "bottom-200",
            gap: "gap-80",
          }}
        />,
      );

      const nav = screen.getByRole("navigation");
      expect(nav.className).toContain("bottom-200");
      expect(nav.className).toContain("gap-80");

      const activeBtn = screen.getByLabelText("Go to card 1");
      expect(activeBtn.className).toContain("bg-red-500");

      const inactiveBtn = screen.getByLabelText("Go to card 2");
      expect(inactiveBtn.className).toContain("bg-blue-500");
    });
  });
});
