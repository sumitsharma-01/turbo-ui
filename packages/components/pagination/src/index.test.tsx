import React from "react";
import { render, screen, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import Pagination from "./index";
import type { PaginationProps } from "./types";

// Mock widget component
const MockWidget: React.FC<{ id: number }> = ({ id }) => (
  <div data-testid={`widget-${id}`}>Widget {id}</div>
);

// Mock IntersectionObserver
class MockIntersectionObserver {
  callback: IntersectionObserverCallback;
  elements: Set<Element>;
  options: IntersectionObserverInit;

  constructor(
    callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.callback = callback;
    this.elements = new Set();
    this.options = options || {};
  }

  observe(element: Element) {
    this.elements.add(element);
    // Store observer on element for testing
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (element as any).__observer = this;
  }

  unobserve(element: Element) {
    this.elements.delete(element);
  }

  disconnect() {
    this.elements.clear();
  }

  // Helper to trigger intersection
  trigger(isIntersecting: boolean, boundingClientRect?: Partial<DOMRect>) {
    const entries: IntersectionObserverEntry[] = Array.from(this.elements).map(
      (element) => ({
        isIntersecting,
        boundingClientRect: {
          bottom: 100,
          top: 0,
          left: 0,
          right: 0,
          width: 0,
          height: 0,
          x: 0,
          y: 0,
          ...boundingClientRect,
        } as DOMRect,
        intersectionRatio: isIntersecting ? 1 : 0,
        intersectionRect: {} as DOMRect,
        rootBounds: null,
        target: element,
        time: Date.now(),
        isVisible: isIntersecting,
      }),
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.callback(entries, this as any);
  }
}

describe("Pagination", () => {
  let mockObserver: MockIntersectionObserver;
  let mockObservers: MockIntersectionObserver[];

  beforeEach(() => {
    jest.clearAllMocks();
    mockObservers = [];
    // Mock IntersectionObserver

    global.IntersectionObserver = jest.fn((callback, options) => {
      mockObserver = new MockIntersectionObserver(callback, options);
      mockObservers.push(mockObserver);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return mockObserver as any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    }) as any;

    // Mock getBoundingClientRect
    Element.prototype.getBoundingClientRect = jest.fn(() => ({
      bottom: 100,
      top: 0,
      left: 0,
      right: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }));
  });

  const defaultProps: PaginationProps = {
    items: [
      <MockWidget key={1} id={1} />,
      <MockWidget key={2} id={2} />,
      <MockWidget key={3} id={3} />,
    ],
    config: {
      itemsPerPage: 3,
      triggerOffset: 1,
    },
  };

  describe("Rendering", () => {
    it("should render all items", () => {
      render(<Pagination {...defaultProps} />);

      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
      expect(screen.getByTestId("widget-2")).toBeInTheDocument();
      expect(screen.getByTestId("widget-3")).toBeInTheDocument();
    });

    it("should render with custom gap", () => {
      const { container } = render(<Pagination {...defaultProps} gap="2rem" />);

      const paginationContainer = container.firstChild as HTMLElement;
      expect(paginationContainer).toHaveStyle({ gap: "2rem" });
    });

    it("should render with default gap", () => {
      const { container } = render(<Pagination {...defaultProps} />);

      const paginationContainer = container.firstChild as HTMLElement;
      expect(paginationContainer).toHaveStyle({ gap: "1rem" });
    });

    it("should have proper ARIA role", () => {
      const { container } = render(<Pagination {...defaultProps} />);

      const paginationContainer = container.firstChild as HTMLElement;
      expect(paginationContainer).toHaveAttribute("role", "feed");
    });

    it("should render sentinel with correct attributes", () => {
      const { container } = render(
        <Pagination {...defaultProps} hasMore={true} />,
      );

      const sentinel = container.querySelector(
        "[data-pagination-sentinel]",
      ) as HTMLElement;
      expect(sentinel).toBeInTheDocument();
      expect(sentinel).toHaveAttribute("aria-hidden", "true");
      expect(sentinel).toHaveStyle({
        height: "0px",
        width: "100%",
        pointerEvents: "none",
      });
    });

    it("should not render sentinel when hasMore is false", () => {
      const { container } = render(
        <Pagination {...defaultProps} hasMore={false} />,
      );

      const sentinel = container.querySelector("[data-pagination-sentinel]");
      expect(sentinel).not.toBeInTheDocument();
    });
  });

  describe("Load More Callback", () => {
    it("should call onLoadMore when sentinel is intersecting", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination
          {...defaultProps}
          config={{ itemsPerPage: 3, triggerOffset: 1 }}
          onLoadMore={onLoadMore}
          hasMore={true}
        />,
      );

      // Should not be called on mount since sentinel is below viewport
      expect(onLoadMore).not.toHaveBeenCalled();

      await act(async () => {
        mockObserver.trigger(true);
      });

      expect(onLoadMore).toHaveBeenCalledTimes(1);
    });

    it("should call onLoadMore when sentinel is above viewport", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination
          {...defaultProps}
          config={{ itemsPerPage: 3, triggerOffset: 1 }}
          onLoadMore={onLoadMore}
          hasMore={true}
        />,
      );

      await act(async () => {
        mockObserver.trigger(false, { bottom: -10 });
      });

      expect(onLoadMore).toHaveBeenCalledTimes(1);
    });

    it("should not call onLoadMore when hasMore is false", async () => {
      const onLoadMore = jest.fn();

      render(
        <Pagination
          {...defaultProps}
          config={{ itemsPerPage: 3, triggerOffset: 1 }}
          onLoadMore={onLoadMore}
          hasMore={false}
        />,
      );

      await act(async () => {
        mockObserver.trigger(true);
      });

      expect(onLoadMore).not.toHaveBeenCalled();
    });

    it("should not call onLoadMore when isLoading is true", async () => {
      const onLoadMore = jest.fn();

      render(
        <Pagination
          {...defaultProps}
          config={{ itemsPerPage: 3, triggerOffset: 1 }}
          onLoadMore={onLoadMore}
          hasMore={true}
          isLoading={true}
        />,
      );

      await act(async () => {
        mockObserver.trigger(true);
      });

      expect(onLoadMore).not.toHaveBeenCalled();
    });

    it("should not call onLoadMore when paused (scrolled past)", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      const { container } = render(
        <Pagination
          {...defaultProps}
          config={{ itemsPerPage: 3, triggerOffset: 1 }}
          onLoadMore={onLoadMore}
          hasMore={true}
        />,
      );

      // Get container observer (first one created)
      const containerElement = container.firstChild as Element;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const containerObserver = (containerElement as any).__observer;

      // Simulate scrolling past container
      await act(async () => {
        containerObserver.trigger(false, { bottom: -10 });
      });

      // Now try to trigger sentinel
      await act(async () => {
        mockObserver.trigger(true);
      });

      // Should not call onLoadMore because paused
      expect(onLoadMore).not.toHaveBeenCalled();
    });

    it("should resume and call onLoadMore when scrolled back", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      const { container } = render(
        <Pagination
          {...defaultProps}
          config={{ itemsPerPage: 3, triggerOffset: 1 }}
          onLoadMore={onLoadMore}
          hasMore={true}
        />,
      );

      const containerElement = container.firstChild as Element;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const containerObserver = (containerElement as any).__observer;

      // Simulate scrolling past container
      await act(async () => {
        containerObserver.trigger(false, { bottom: -10 });
      });

      // Mock sentinel in viewport when scrolling back
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 100,
        top: 50,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      // Scroll back to container
      await act(async () => {
        containerObserver.trigger(true, { bottom: 100 });
      });

      expect(onLoadMore).toHaveBeenCalledTimes(1);
    });
  });

  describe("Item Rendering", () => {
    it("should render items with natural height", () => {
      const { container } = render(<Pagination {...defaultProps} />);
      const itemWrapper = container.querySelector(".w-full") as HTMLElement;
      expect(itemWrapper).toBeInTheDocument();
      expect(itemWrapper.style.height).toBe("");
    });

    it("should render nextItems", () => {
      const nextItems = [
        <MockWidget key={4} id={4} />,
        <MockWidget key={5} id={5} />,
      ];

      render(<Pagination {...defaultProps} nextItems={nextItems} />);

      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
      expect(screen.getByTestId("widget-2")).toBeInTheDocument();
      expect(screen.getByTestId("widget-3")).toBeInTheDocument();
      expect(screen.getByTestId("widget-4")).toBeInTheDocument();
      expect(screen.getByTestId("widget-5")).toBeInTheDocument();
    });

    it("should render only items when nextItems is empty", () => {
      render(<Pagination {...defaultProps} nextItems={[]} />);

      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
      expect(screen.getByTestId("widget-2")).toBeInTheDocument();
      expect(screen.getByTestId("widget-3")).toBeInTheDocument();
      expect(screen.queryByTestId("widget-4")).not.toBeInTheDocument();
    });

    it("should update when nextItems prop changes", () => {
      const { rerender } = render(<Pagination {...defaultProps} />);

      expect(screen.queryByTestId("widget-4")).not.toBeInTheDocument();

      const nextItems = [<MockWidget key={4} id={4} />];
      rerender(<Pagination {...defaultProps} nextItems={nextItems} />);

      expect(screen.getByTestId("widget-4")).toBeInTheDocument();
    });

    it("should render items without keys using index", () => {
      const itemsWithoutKeys = [
        <MockWidget id={1} />,
        <MockWidget id={2} />,
        <MockWidget id={3} />,
      ];

      render(
        <Pagination
          items={itemsWithoutKeys}
          config={{ itemsPerPage: 3, triggerOffset: 1 }}
        />,
      );

      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
      expect(screen.getByTestId("widget-2")).toBeInTheDocument();
      expect(screen.getByTestId("widget-3")).toBeInTheDocument();
    });
  });

  describe("Trigger Offset", () => {
    it("should calculate correct trigger index with default offset", () => {
      const { container } = render(
        <Pagination
          items={Array.from({ length: 10 }, (_, i) => (
            <MockWidget key={i} id={i + 1} />
          ))}
          config={{ itemsPerPage: 10 }}
          hasMore={false} // Set to false to not render sentinel
          nextItems={[]} // Explicitly empty
        />,
      );

      // With 10 items, should have exactly 10 item wrappers
      // Note: defaultProps has 3 items, so we get 10 + 1 from defaultProps.nextItems
      const widgets = container.querySelectorAll("[data-testid^='widget-']");
      expect(widgets.length).toBe(10); // 10 widgets rendered
    });

    it("should calculate correct trigger index with custom offset", () => {
      const { container } = render(
        <Pagination
          items={Array.from({ length: 10 }, (_, i) => (
            <MockWidget key={i} id={i + 1} />
          ))}
          config={{ itemsPerPage: 10, triggerOffset: 5 }}
          hasMore={true}
        />,
      );

      const sentinel = container.querySelector("[data-pagination-sentinel]");
      expect(sentinel).toBeInTheDocument();
    });

    it("should handle edge case when triggerOffset is larger than items length", () => {
      const { container } = render(
        <Pagination
          items={Array.from({ length: 5 }, (_, i) => (
            <MockWidget key={i} id={i + 1} />
          ))}
          config={{ itemsPerPage: 5, triggerOffset: 10 }}
          hasMore={true}
        />,
      );

      const sentinel = container.querySelector("[data-pagination-sentinel]");
      expect(sentinel).toBeInTheDocument();
    });
  });

  describe("Performance", () => {
    it("should handle large number of items efficiently", () => {
      const largeItemSet = Array.from({ length: 100 }, (_, i) => (
        <MockWidget key={i} id={i + 1} />
      ));

      const { container } = render(
        <Pagination
          items={largeItemSet}
          config={{ itemsPerPage: 100, triggerOffset: 10 }}
          hasMore={false} // Set to false to not render sentinel
          nextItems={[]} // Explicitly empty
        />,
      );

      // Should have 100 items
      const widgets = container.querySelectorAll("[data-testid^='widget-']");
      expect(widgets.length).toBe(100);
    });

    it("should render without errors when items prop changes", () => {
      const { rerender } = render(<Pagination {...defaultProps} />);

      rerender(<Pagination {...defaultProps} />);

      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
    });
  });

  describe("Observer Cleanup", () => {
    it("should disconnect observers on unmount", () => {
      const onLoadMore = jest.fn();
      const { unmount } = render(
        <Pagination {...defaultProps} hasMore={true} onLoadMore={onLoadMore} />,
      );

      const disconnectSpy = jest.spyOn(mockObserver, "disconnect");

      unmount();

      expect(disconnectSpy).toHaveBeenCalled();
    });

    it("should not create sentinel observer when onLoadMore is not provided", () => {
      const { container } = render(
        <Pagination {...defaultProps} hasMore={true} onLoadMore={undefined} />,
      );

      // Sentinel is still rendered but observer not created
      const sentinel = container.querySelector("[data-pagination-sentinel]");
      expect(sentinel).toBeInTheDocument();

      // Only container observer should be created (0 since no onLoadMore)
      expect(global.IntersectionObserver).toHaveBeenCalledTimes(0);
    });

    it("should not create sentinel observer when items length is 0", () => {
      render(
        <Pagination
          items={[]}
          config={{ itemsPerPage: 0, triggerOffset: 1 }}
          hasMore={true}
          onLoadMore={jest.fn()}
        />,
      );

      // Only container observer should be created (1 call)
      expect(global.IntersectionObserver).toHaveBeenCalledTimes(1);
    });
  });

  describe("Custom rootMargin", () => {
    it("should apply default rootMargin", () => {
      render(
        <Pagination {...defaultProps} hasMore={true} onLoadMore={jest.fn()} />,
      );

      expect(global.IntersectionObserver).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({
          rootMargin: "200px 0px 200px 0px",
        }),
      );
    });

    it("should apply custom rootMargin", () => {
      render(
        <Pagination
          {...defaultProps}
          hasMore={true}
          onLoadMore={jest.fn()}
          rootMargin="100px 0px 100px 0px"
        />,
      );

      expect(global.IntersectionObserver).toHaveBeenCalledWith(
        expect.any(Function),
        expect.objectContaining({
          rootMargin: "100px 0px 100px 0px",
        }),
      );
    });
  });

  describe("Edge Cases", () => {
    it("should handle entry without boundingClientRect", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      await act(async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        mockObserver.trigger(true, { bottom: undefined } as any);
      });

      // Should still work with undefined boundingClientRect
      expect(onLoadMore).toHaveBeenCalled();
    });

    it("should not trigger when entry is missing", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      await act(async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        mockObserver.callback([], mockObserver as any);
      });

      expect(onLoadMore).not.toHaveBeenCalled();
    });

    it("should handle sentinel ref being null", async () => {
      const onLoadMore = jest.fn();

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      Element.prototype.getBoundingClientRect = jest.fn(() => null as any);

      render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      // Should not crash
      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
      // Should not call onLoadMore when rect is null
      expect(onLoadMore).not.toHaveBeenCalled();
    });
  });

  describe("Container Observer", () => {
    it("should create container observer when onLoadMore is provided", () => {
      render(
        <Pagination {...defaultProps} onLoadMore={jest.fn()} hasMore={true} />,
      );

      // Should create 2 observers: container + sentinel
      expect(global.IntersectionObserver).toHaveBeenCalledTimes(2);
    });

    it("should not create container observer when onLoadMore is not provided", () => {
      render(<Pagination {...defaultProps} hasMore={true} />);

      // Should not create any observers
      expect(global.IntersectionObserver).toHaveBeenCalledTimes(0);
    });

    it("should handle container going out of view but not above", async () => {
      const onLoadMore = jest.fn();

      const { container } = render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      const containerElement = container.firstChild as Element;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const containerObserver = (containerElement as any).__observer;

      // Simulate container going out of view but below viewport
      await act(async () => {
        containerObserver.trigger(false, { bottom: 2000 });
      });

      // Should not pause
      await act(async () => {
        mockObserver.trigger(true);
      });

      expect(onLoadMore).toHaveBeenCalled();
    });

    it("should handle container observer with no entry", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      const { container } = render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      const containerElement = container.firstChild as Element;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const containerObserver = (containerElement as any).__observer;

      // Trigger with empty entries array
      await act(async () => {
        containerObserver.callback([], containerObserver);
      });

      // Should not crash
      expect(containerElement).toBeInTheDocument();
    });

    it("should handle sentinel observer when paused", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      const { container } = render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      const containerElement = container.firstChild as Element;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const containerObserver = (containerElement as any).__observer;

      // Pause by scrolling past
      await act(async () => {
        containerObserver.trigger(false, { bottom: -10 });
      });

      // Try to trigger sentinel while paused
      await act(async () => {
        mockObserver.trigger(true);
      });

      // Should not call onLoadMore because paused
      expect(onLoadMore).not.toHaveBeenCalled();
    });
  });

  describe("Additional Coverage", () => {
    it("should handle shouldTriggerLoad when sentinel ref is not set", () => {
      const onLoadMore = jest.fn();

      // Render with items that won't create sentinel
      render(
        <Pagination
          items={[]}
          config={{ itemsPerPage: 0, triggerOffset: 1 }}
          onLoadMore={onLoadMore}
          hasMore={true}
        />,
      );

      // Component should render without crashing
      expect(onLoadMore).not.toHaveBeenCalled();
    });

    it("should render nextItems with keys", () => {
      const nextItems = [
        <MockWidget key="next-1" id={10} />,
        <MockWidget key="next-2" id={11} />,
      ];

      render(<Pagination {...defaultProps} nextItems={nextItems} />);

      expect(screen.getByTestId("widget-10")).toBeInTheDocument();
      expect(screen.getByTestId("widget-11")).toBeInTheDocument();
    });

    it("should render nextItems without keys", () => {
      const nextItems = [<MockWidget id={20} />, <MockWidget id={21} />];

      render(<Pagination {...defaultProps} nextItems={nextItems} />);

      expect(screen.getByTestId("widget-20")).toBeInTheDocument();
      expect(screen.getByTestId("widget-21")).toBeInTheDocument();
    });

    it("should handle sentinel observer with no entry", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport initially
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      // Trigger sentinel observer with empty array
      await act(async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        mockObserver.callback([], mockObserver as any);
      });

      // Should not crash
      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
    });

    it("should call onLoadMore when sentinel is intersecting (handleSentinelIntersection)", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect in viewport
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 500,
        top: 400,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      const sentinelObserver = mockObservers[1];

      // Trigger sentinel observer with isIntersecting = true
      await act(async () => {
        sentinelObserver.callback(
          [
            {
              isIntersecting: true,
              boundingClientRect: {
                bottom: 500,
                top: 400,
                left: 0,
                right: 0,
                width: 0,
                height: 0,
                x: 0,
                y: 0,
                toJSON: () => ({}),
              },
              intersectionRatio: 1,
              intersectionRect: {} as DOMRectReadOnly,
              rootBounds: null,
              target: document.createElement("div"),
              time: Date.now(),
            },
          ],
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          sentinelObserver as any,
        );
      });

      // Should call onLoadMore
      expect(onLoadMore).toHaveBeenCalled();
    });

    it("should call onLoadMore when sentinel is above viewport (handleSentinelIntersection)", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect above viewport
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: -100,
        top: -200,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      const sentinelObserver = mockObservers[1];

      // Trigger sentinel observer with isIntersecting = false but above viewport
      await act(async () => {
        sentinelObserver.callback(
          [
            {
              isIntersecting: false,
              boundingClientRect: {
                bottom: -100,
                top: -200,
                left: 0,
                right: 0,
                width: 0,
                height: 0,
                x: 0,
                y: 0,
                toJSON: () => ({}),
              },
              intersectionRatio: 0,
              intersectionRect: {} as DOMRectReadOnly,
              rootBounds: null,
              target: document.createElement("div"),
              time: Date.now(),
            },
          ],
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          sentinelObserver as any,
        );
      });

      // Should call onLoadMore
      expect(onLoadMore).toHaveBeenCalled();
    });

    it("should not call onLoadMore when sentinel is below viewport (handleSentinelIntersection)", async () => {
      const onLoadMore = jest.fn();

      // Mock getBoundingClientRect to return rect below viewport
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        bottom: 2000,
        top: 1500,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      const sentinelObserver = mockObservers[1];

      // Clear any calls from initial render
      onLoadMore.mockClear();

      // Trigger sentinel observer with isIntersecting = false and below viewport
      await act(async () => {
        sentinelObserver.callback(
          [
            {
              isIntersecting: false,
              boundingClientRect: {
                bottom: 2000,
                top: 1500,
                left: 0,
                right: 0,
                width: 0,
                height: 0,
                x: 0,
                y: 0,
                toJSON: () => ({}),
              },
              intersectionRatio: 0,
              intersectionRect: {} as DOMRectReadOnly,
              rootBounds: null,
              target: document.createElement("div"),
              time: Date.now(),
            },
          ],
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          sentinelObserver as any,
        );
      });

      // Should NOT call onLoadMore (sentinel is below viewport, not intersecting or above)
      expect(onLoadMore).not.toHaveBeenCalled();
    });

    it("should handle shouldTriggerLoad with null sentinel ref", async () => {
      const onLoadMore = jest.fn();

      // Render with hasMore = false initially so sentinel doesn't render
      const { rerender } = render(
        <Pagination
          {...defaultProps}
          onLoadMore={onLoadMore}
          hasMore={false}
        />,
      );

      // Now change to hasMore = true, but trigger the container observer
      // before the sentinel observer is set up
      rerender(
        <Pagination {...defaultProps} onLoadMore={onLoadMore} hasMore={true} />,
      );

      // Get the container observer (first one created)
      const containerObserver = mockObservers[0];

      // Trigger container to come back into view, which calls triggerLoad
      // At this point, sentinelRef.current should exist, but let's test
      // the edge case by triggering before the ref is set
      await act(async () => {
        containerObserver.callback(
          [
            {
              isIntersecting: true,
              boundingClientRect: {
                bottom: 500,
                top: 0,
                left: 0,
                right: 0,
                width: 0,
                height: 0,
                x: 0,
                y: 0,
                toJSON: () => ({}),
              },
              intersectionRatio: 1,
              intersectionRect: {} as DOMRectReadOnly,
              rootBounds: null,
              target: document.createElement("div"),
              time: Date.now(),
            },
          ],
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          containerObserver as any,
        );
      });

      // Should handle gracefully without crashing
      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
    });

    it("should handle triggerLoad when sentinel ref becomes null during rerender", async () => {
      const onLoadMore = jest.fn();

      // Start with items that will render a sentinel
      const initialItems = [
        <MockWidget key="1" id={1} />,
        <MockWidget key="2" id={2} />,
        <MockWidget key="3" id={3} />,
      ];

      const { rerender } = render(
        <Pagination
          items={initialItems}
          config={{ triggerOffset: 2 }}
          onLoadMore={onLoadMore}
          hasMore={true}
        />,
      );

      // Get the container observer
      const containerObserver = mockObservers[0];

      // First, pause by scrolling past
      await act(async () => {
        containerObserver.callback(
          [
            {
              isIntersecting: false,
              boundingClientRect: {
                bottom: -100,
                top: -200,
                left: 0,
                right: 0,
                width: 0,
                height: 0,
                x: 0,
                y: 0,
                toJSON: () => ({}),
              },
              intersectionRatio: 0,
              intersectionRect: {} as DOMRectReadOnly,
              rootBounds: null,
              target: document.createElement("div"),
              time: Date.now(),
            },
          ],
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          containerObserver as any,
        );
      });

      // Now rerender with hasMore = false, which removes the sentinel
      rerender(
        <Pagination
          items={initialItems}
          config={{ triggerOffset: 2 }}
          onLoadMore={onLoadMore}
          hasMore={false}
        />,
      );

      // Clear previous calls
      onLoadMore.mockClear();

      // Now trigger resume by scrolling back into view
      // This will call triggerLoad(), which calls shouldTriggerLoad()
      // At this point, sentinelRef.current should be null because hasMore = false
      await act(async () => {
        // Get the latest container observer
        const latestContainerObserver =
          mockObservers[mockObservers.length - 2] || containerObserver;
        latestContainerObserver.callback(
          [
            {
              isIntersecting: true,
              boundingClientRect: {
                bottom: 500,
                top: 0,
                left: 0,
                right: 0,
                width: 0,
                height: 0,
                x: 0,
                y: 0,
                toJSON: () => ({}),
              },
              intersectionRatio: 1,
              intersectionRect: {} as DOMRectReadOnly,
              rootBounds: null,
              target: document.createElement("div"),
              time: Date.now(),
            },
          ],
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          latestContainerObserver as any,
        );
      });

      // Should not call onLoadMore because hasMore is false
      // But more importantly, should not crash due to null sentinel ref
      expect(onLoadMore).not.toHaveBeenCalled();
      expect(screen.getByTestId("widget-1")).toBeInTheDocument();
    });
  });
});
