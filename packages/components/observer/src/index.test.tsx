import React from "react";
import { render, screen, act } from "@testing-library/react";
import Observer from "./index";
import type { IntersectionObserverCallback } from "./types";

// Add jest-dom matchers
import "@testing-library/jest-dom";

// Mock IntersectionObserver
const mockIntersectionObserver = jest.fn();
const mockObserve = jest.fn();
const mockUnobserve = jest.fn();
const mockDisconnect = jest.fn();

beforeEach(() => {
  mockIntersectionObserver.mockReturnValue({
    observe: mockObserve,
    unobserve: mockUnobserve,
    disconnect: mockDisconnect,
  });

  // Setup IntersectionObserver mock
  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: mockIntersectionObserver,
  });

  Object.defineProperty(global, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: mockIntersectionObserver,
  });

  // Clear all mocks
  jest.clearAllMocks();
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("Observer", () => {
  it("renders children correctly", () => {
    render(<Observer callback={jest.fn()}>Test Content</Observer>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <Observer callback={jest.fn()} options={{ className: "custom-class" }}>
        Custom
      </Observer>,
    );
    const element = screen.getByText("Custom");
    expect(element).toHaveClass("custom-class");
  });

  it("creates IntersectionObserver when callback is provided", () => {
    const mockCallback = jest.fn();
    render(<Observer callback={mockCallback}>Test Content</Observer>);

    expect(mockIntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({
        root: null,
        rootMargin: "0px",
        threshold: 0,
      }),
    );
  });

  it("observes element when rendered", () => {
    const mockCallback = jest.fn();
    render(<Observer callback={mockCallback}>Test Content</Observer>);

    expect(mockObserve).toHaveBeenCalledWith(expect.any(Element));
  });

  it("does not create observer when enabled is false", () => {
    const mockCallback = jest.fn();
    render(
      <Observer callback={mockCallback} options={{ enabled: false }}>
        Test Content
      </Observer>,
    );

    expect(mockIntersectionObserver).not.toHaveBeenCalled();
  });

  it("does not create observer when callback is not provided", () => {
    render(<Observer>Test Content</Observer>);

    expect(mockIntersectionObserver).not.toHaveBeenCalled();
  });

  it("passes correct options to IntersectionObserver", () => {
    const mockCallback = jest.fn();
    const observerOptions = {
      threshold: [0, 0.5, 1],
      rootMargin: "10px 20px",
      root: null,
    };

    render(
      <Observer callback={mockCallback} options={observerOptions}>
        Test Content
      </Observer>,
    );

    expect(mockIntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining(observerOptions),
    );
  });

  it("calls onIntersection callback when intersection occurs", () => {
    const mockCallback = jest.fn();
    let observerCallback: IntersectionObserverCallback;

    mockIntersectionObserver.mockImplementation((callback) => {
      observerCallback = callback;
      return {
        observe: mockObserve,
        unobserve: mockUnobserve,
        disconnect: mockDisconnect,
      };
    });

    render(<Observer callback={mockCallback}>Test Content</Observer>);

    // Simulate intersection
    const mockEntries = [
      {
        isIntersecting: true,
        intersectionRatio: 0.5,
        target: document.createElement("div"),
        boundingClientRect: {} as DOMRectReadOnly,
        intersectionRect: {} as DOMRectReadOnly,
        rootBounds: {} as DOMRectReadOnly,
        time: Date.now(),
      },
    ];

    const mockObserver = {
      observe: mockObserve,
      unobserve: mockUnobserve,
      disconnect: mockDisconnect,
    } as unknown as IntersectionObserver;

    act(() => {
      observerCallback(mockEntries, mockObserver);
    });

    expect(mockCallback).toHaveBeenCalledWith(mockEntries, mockObserver);
  });

  it("unobserves after first intersection when once is true", () => {
    const mockCallback = jest.fn();
    let observerCallback: IntersectionObserverCallback;

    mockIntersectionObserver.mockImplementation((callback) => {
      observerCallback = callback;
      return {
        observe: mockObserve,
        unobserve: mockUnobserve,
        disconnect: mockDisconnect,
      };
    });

    render(
      <Observer callback={mockCallback} options={{ once: true }}>
        Test Content
      </Observer>,
    );

    // Simulate intersection
    const mockEntries = [
      {
        isIntersecting: true,
        intersectionRatio: 0.5,
        target: document.createElement("div"),
        boundingClientRect: {} as DOMRectReadOnly,
        intersectionRect: {} as DOMRectReadOnly,
        rootBounds: {} as DOMRectReadOnly,
        time: Date.now(),
      },
    ];

    const mockObserver = {
      observe: mockObserve,
      unobserve: mockUnobserve,
      disconnect: mockDisconnect,
    } as unknown as IntersectionObserver;

    act(() => {
      observerCallback(mockEntries, mockObserver);
    });

    expect(mockUnobserve).toHaveBeenCalledWith(expect.any(Element));
  });

  it("renders with custom HTML element using as prop", () => {
    render(
      <Observer
        callback={jest.fn()}
        options={{ as: "section", "data-testid": "custom-element" }}
      >
        Test Content
      </Observer>,
    );

    expect(screen.getByTestId("custom-element").tagName).toBe("SECTION");
  });

  it("disconnects observer on unmount", () => {
    const mockCallback = jest.fn();
    const { unmount } = render(
      <Observer callback={mockCallback}>Test Content</Observer>,
    );

    unmount();

    expect(mockDisconnect).toHaveBeenCalled();
  });

  it("adds experimental scrollMargin option when supported", () => {
    // Mock scrollMargin support
    Object.defineProperty(IntersectionObserver.prototype, "scrollMargin", {
      value: "10px",
      configurable: true,
    });

    const mockCallback = jest.fn();
    render(
      <Observer callback={mockCallback} options={{ scrollMargin: "10px 20px" }}>
        Test Content
      </Observer>,
    );

    expect(mockIntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({
        scrollMargin: "10px 20px",
      }),
    );

    // Clean up
    delete (
      IntersectionObserver.prototype as unknown as Record<string, unknown>
    ).scrollMargin;
  });

  it("adds experimental delay option when supported and value is greater than 0", () => {
    // Mock delay support
    Object.defineProperty(IntersectionObserver.prototype, "delay", {
      value: 100,
      configurable: true,
    });

    const mockCallback = jest.fn();
    render(
      <Observer callback={mockCallback} options={{ delay: 500 }}>
        Test Content
      </Observer>,
    );

    expect(mockIntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({
        delay: 500,
      }),
    );

    // Clean up
    delete (
      IntersectionObserver.prototype as unknown as Record<string, unknown>
    ).delay;
  });

  it("adds experimental trackVisibility option when supported", () => {
    // Mock trackVisibility support
    Object.defineProperty(IntersectionObserver.prototype, "trackVisibility", {
      value: true,
      configurable: true,
    });

    const mockCallback = jest.fn();
    render(
      <Observer callback={mockCallback} options={{ trackVisibility: true }}>
        Test Content
      </Observer>,
    );

    expect(mockIntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({
        trackVisibility: true,
      }),
    );

    // Clean up
    delete (
      IntersectionObserver.prototype as unknown as Record<string, unknown>
    ).trackVisibility;
  });

  it("handles cleanup in unmount effect even if main observer is null", () => {
    const mockCallback = jest.fn();
    const { unmount } = render(
      <Observer callback={mockCallback}>Test Content</Observer>,
    );

    // This test ensures the cleanup effect runs without errors
    unmount();
    expect(mockDisconnect).toHaveBeenCalled();
  });

  it("does not add delay option when value is 0 or negative", () => {
    const mockCallback = jest.fn();
    render(
      <Observer callback={mockCallback} options={{ delay: 0 }}>
        Test Content
      </Observer>,
    );

    expect(mockIntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.not.objectContaining({
        delay: expect.anything(),
      }),
    );
  });

  it("does not add scrollMargin option when value is empty", () => {
    const mockCallback = jest.fn();
    render(
      <Observer callback={mockCallback} options={{ scrollMargin: "" }}>
        Test Content
      </Observer>,
    );

    expect(mockIntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.not.objectContaining({
        scrollMargin: expect.anything(),
      }),
    );
  });
});
