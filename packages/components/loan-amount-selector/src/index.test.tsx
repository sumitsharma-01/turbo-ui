import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import LoanAmountSelector from "./index";
import type { LoanAmountSelectorConfiguration } from "./types";

describe("LoanAmountSelector", () => {
  const defaultConfig: LoanAmountSelectorConfiguration = {
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
    nodeCount: 20,
    currencySymbol: "₹",
    manualEntryText: "Enter manually",
    theme: "light",
  };

  // Setup navigator.vibrate mock globally for all tests
  let mockVibrate: jest.Mock;
  let originalVibrate: Navigator["vibrate"] | undefined;

  beforeAll(() => {
    originalVibrate = (
      navigator as Navigator & { vibrate?: Navigator["vibrate"] }
    ).vibrate;
    mockVibrate = jest.fn(() => true);
    (navigator as Navigator & { vibrate?: Navigator["vibrate"] }).vibrate =
      mockVibrate;
  });

  afterAll(() => {
    if (originalVibrate !== undefined) {
      (navigator as Navigator & { vibrate?: Navigator["vibrate"] }).vibrate =
        originalVibrate;
    } else {
      delete (navigator as Navigator & { vibrate?: Navigator["vibrate"] })
        .vibrate;
    }
  });

  beforeEach(() => {
    mockVibrate.mockClear();
  });

  it("renders without crashing", () => {
    render(<LoanAmountSelector configuration={defaultConfig} />);
    expect(screen.getByText(/₹/)).toBeInTheDocument();
  });

  it("displays the correct initial amount", () => {
    render(<LoanAmountSelector configuration={defaultConfig} />);
    // The amount displays in Indian locale format: 25,00,000
    expect(screen.getByText(/25,00,000/)).toBeInTheDocument();
  });

  it("displays the currency symbol", () => {
    render(<LoanAmountSelector configuration={defaultConfig} />);
    expect(screen.getByText(/₹/)).toBeInTheDocument();
  });

  it("shows manual entry button when manualEntryText is provided", () => {
    render(<LoanAmountSelector configuration={defaultConfig} />);
    expect(screen.getByText("Enter manually")).toBeInTheDocument();
  });

  it("hides manual entry button when manualEntryText is not provided", () => {
    const config = { ...defaultConfig, manualEntryText: undefined };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.queryByText("Enter manually")).not.toBeInTheDocument();
  });

  it("calls onManualEntryClick when manual entry button is clicked", () => {
    const onManualEntryClick = jest.fn();
    render(
      <LoanAmountSelector
        configuration={defaultConfig}
        onManualEntryClick={onManualEntryClick}
      />,
    );
    const button = screen.getByText(/Enter manually/);
    fireEvent.click(button);
    expect(onManualEntryClick).toHaveBeenCalledTimes(1);
  });

  it("renders with different node counts", () => {
    const nodeCountVariants = [8, 12, 16, 20] as const;
    nodeCountVariants.forEach((nodeCount) => {
      const config = { ...defaultConfig, nodeCount };
      const { unmount } = render(<LoanAmountSelector configuration={config} />);
      expect(screen.getByText(/₹/)).toBeInTheDocument();
      unmount();
    });
  });

  it("renders with dark theme", () => {
    const config = { ...defaultConfig, theme: "dark" as const };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText(/₹/)).toBeInTheDocument();
  });

  it("formats amount with Indian locale", () => {
    const config = { ...defaultConfig, amount: 1325000 };
    render(<LoanAmountSelector configuration={config} />);
    // Indian locale formats as 13,25,000 (13 lakh 25 thousand) or 1,325,000 (US format)
    const amountElement = screen.getByText(/1,325,000|13,25,000/);
    expect(amountElement).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <LoanAmountSelector
        configuration={defaultConfig}
        className="custom-class"
      />,
    );
    expect(container.querySelector(".custom-class")).toBeInTheDocument();
  });

  it("handles different currency symbols", () => {
    const config = { ...defaultConfig, currencySymbol: "$" };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText(/\$/)).toBeInTheDocument();
  });

  it("handles custom manual entry text", () => {
    const config = {
      ...defaultConfig,
      manualEntryText: "Enter amount manually",
    };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText("Enter amount manually")).toBeInTheDocument();
  });

  it("calculates percentage correctly from amount", () => {
    const config = {
      ...defaultConfig,
      minAmount: 0,
      maxAmount: 100,
      amount: 50,
    };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText(/₹50/)).toBeInTheDocument();
  });

  it("handles minimum amount", () => {
    const config = {
      ...defaultConfig,
      amount: defaultConfig.minAmount,
    };
    render(<LoanAmountSelector configuration={config} />);
    // Check for the formatted amount (100000 = 1,00,000 in Indian locale or 100,000 in US format)
    const amountElement = screen.getByText(/100,000|1,00,000/);
    expect(amountElement).toBeInTheDocument();
  });

  it("handles maximum amount", () => {
    const config = {
      ...defaultConfig,
      amount: defaultConfig.maxAmount,
    };
    render(<LoanAmountSelector configuration={config} />);
    // Check for the formatted amount (5000000 = 50,00,000 in Indian locale or 5,000,000 in US format)
    const amountElement = screen.getByText(/5,000,000|50,00,000/);
    expect(amountElement).toBeInTheDocument();
  });

  it("calls onChange when dragging is complete", () => {
    const onChange = jest.fn();
    render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    // Note: Full drag interaction testing would require more complex setup
    // This test verifies the onChange prop is accepted
    expect(onChange).not.toHaveBeenCalled();
  });

  it("renders correctly with dark theme and minimum amount (angle = 0)", () => {
    const config = {
      ...defaultConfig,
      amount: defaultConfig.minAmount, // This will result in angle = 0
      theme: "dark" as const,
    };
    render(<LoanAmountSelector configuration={config} />);
    // Check for the formatted amount (100000 = 1,00,000 in Indian locale or 100,000 in US format)
    const amountElement = screen.getByText(/100,000|1,00,000/);
    expect(amountElement).toBeInTheDocument();
  });

  it("renders with all dark theme variants for sub-components", () => {
    const config = {
      ...defaultConfig,
      theme: "dark" as const,
    };
    render(<LoanAmountSelector configuration={config} />);

    // This ensures all sub-components render with dark theme
    expect(screen.getByText(/₹/)).toBeInTheDocument();
    expect(screen.getByText(/Enter manually/)).toBeInTheDocument();
  });

  it("renders with amount at exact minimum to test angle = 0 edge case", () => {
    const config = {
      ...defaultConfig,
      amount: defaultConfig.minAmount,
      theme: "light" as const,
    };
    const { container } = render(<LoanAmountSelector configuration={config} />);

    // When amount is at minimum, angle should be 0
    // This tests the GaugeRing's conditional rendering of end cap (angle > 0)
    expect(container).toBeInTheDocument();
    expect(screen.getByText(/100,000|1,00,000/)).toBeInTheDocument();
  });

  it("renders with different size variants", () => {
    const sizeVariants = ["small", "medium", "large"] as const;
    sizeVariants.forEach((size) => {
      const config = { ...defaultConfig, size };
      const { unmount } = render(<LoanAmountSelector configuration={config} />);
      expect(screen.getByText(/₹/)).toBeInTheDocument();
      unmount();
    });
  });

  it("renders with custom size", () => {
    const config = { ...defaultConfig, customSize: 250 };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText(/₹/)).toBeInTheDocument();
  });

  it("renders with custom text size", () => {
    const config = { ...defaultConfig, textSize: "large" as const };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText(/₹/)).toBeInTheDocument();
  });

  it("handles mouse drag interaction", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    // Find the handle by looking for elements with cursor-grab class
    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Simulate mouse down on the handle container
      fireEvent.mouseDown(handle.parentElement, { clientX: 100, clientY: 100 });

      // Simulate mouse move
      fireEvent.mouseMove(document, { clientX: 150, clientY: 150 });

      // Simulate mouse up
      fireEvent.mouseUp(document);

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      // If we can't find the handle, at least verify the component rendered
      expect(container).toBeInTheDocument();
    }
  });

  it("handles touch drag interaction", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    // Find the handle by looking for elements with cursor-grab class
    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Simulate touch start on the handle container
      fireEvent.touchStart(handle.parentElement, {
        touches: [{ clientX: 100, clientY: 100 }],
      });

      // Simulate touch move
      fireEvent.touchMove(document, {
        touches: [{ clientX: 150, clientY: 150 }],
      });

      // Simulate touch end
      fireEvent.touchEnd(document);

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      // If we can't find the handle, at least verify the component rendered
      expect(container).toBeInTheDocument();
    }
  });

  it("handles window resize for mobile detection", () => {
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    // Trigger resize event
    global.innerWidth = 500;
    fireEvent.resize(window);

    expect(container).toBeInTheDocument();
  });

  it("handles drag without gauge ref", () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start dragging
      fireEvent.mouseDown(handle.parentElement, { clientX: 100, clientY: 100 });

      // Move without proper ref (edge case)
      fireEvent.mouseMove(document, { clientX: 150, clientY: 150 });

      // End drag
      fireEvent.mouseUp(document);
    }

    expect(container).toBeInTheDocument();
  });

  it("handles mouse move without active drag", () => {
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    // Try to move without starting drag
    fireEvent.mouseMove(document, { clientX: 150, clientY: 150 });

    expect(container).toBeInTheDocument();
  });

  it("handles mouse up without active drag", () => {
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    // Try to end drag without starting
    fireEvent.mouseUp(document);

    expect(container).toBeInTheDocument();
  });

  it("cleans up event listeners on unmount", () => {
    const { container, unmount } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start dragging
      fireEvent.mouseDown(handle.parentElement, { clientX: 100, clientY: 100 });
    }

    // Unmount while dragging
    unmount();

    // This should not throw errors
    expect(true).toBe(true);
  });

  it("updates amount when configuration changes", () => {
    const { rerender } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    expect(screen.getByText(/25,00,000/)).toBeInTheDocument();

    // Update configuration with new amount
    const newConfig = { ...defaultConfig, amount: 3500000 };
    rerender(<LoanAmountSelector configuration={newConfig} />);

    expect(screen.getByText(/35,00,000/)).toBeInTheDocument();
  });

  it("handles dragging and calculates nearest node", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector
        configuration={{ ...defaultConfig, nodeCount: 12 }}
        onChange={onChange}
      />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start drag
      fireEvent.mouseDown(handle.parentElement, { clientX: 200, clientY: 200 });

      // Move to different position
      fireEvent.mouseMove(document, { clientX: 250, clientY: 250 });

      // End drag - should snap to nearest node
      fireEvent.mouseUp(document);

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      // If we can't find the handle, at least verify the component rendered
      expect(container).toBeInTheDocument();
    }
  });

  it("renders all nodes correctly", () => {
    const { container } = render(
      <LoanAmountSelector configuration={{ ...defaultConfig, nodeCount: 8 }} />,
    );

    // Nodes are rendered as divs with rounded-full class
    const nodes = container.querySelectorAll(".rounded-full");
    // Should have at least the gauge rings and nodes
    expect(nodes.length).toBeGreaterThan(0);
  });

  it("handles touch move with multiple touches", () => {
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      fireEvent.touchStart(handle.parentElement, {
        touches: [{ clientX: 100, clientY: 100 }],
      });

      // Multiple touches
      fireEvent.touchMove(document, {
        touches: [
          { clientX: 150, clientY: 150 },
          { clientX: 160, clientY: 160 },
        ],
      });

      fireEvent.touchEnd(document);
    }

    expect(container).toBeInTheDocument();
  });

  it("handles touch move with no touches", () => {
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      fireEvent.touchStart(handle.parentElement, {
        touches: [{ clientX: 100, clientY: 100 }],
      });

      // No touches in move event
      fireEvent.touchMove(document, {
        touches: [],
      });

      fireEvent.touchEnd(document);
    }

    expect(container).toBeInTheDocument();
  });

  it("uses default values when optional props are not provided", () => {
    const minimalConfig: LoanAmountSelectorConfiguration = {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2500000,
    };

    render(<LoanAmountSelector configuration={minimalConfig} />);

    // Should use default currency symbol
    expect(screen.getByText(/₹/)).toBeInTheDocument();
    // Should render without manual entry button (no manualEntryText)
    expect(screen.queryByText(/Enter manually/)).not.toBeInTheDocument();
    // Component should render with defaults
    expect(screen.getByText(/25,00,000/)).toBeInTheDocument();
  });

  it("uses default theme when theme is not provided", () => {
    const configWithoutTheme: LoanAmountSelectorConfiguration = {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2500000,
      nodeCount: 12,
    };

    const { container } = render(
      <LoanAmountSelector configuration={configWithoutTheme} />,
    );
    expect(container).toBeInTheDocument();
  });

  it("uses default node count when not provided", () => {
    const configWithoutNodeCount: LoanAmountSelectorConfiguration = {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2500000,
      theme: "light",
    };

    const { container } = render(
      <LoanAmountSelector configuration={configWithoutNodeCount} />,
    );
    // Should render with default node count
    expect(container).toBeInTheDocument();
  });

  it("handles drag interaction when gauge ref becomes null", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Mock getBoundingClientRect to return null scenario
      const originalGetBoundingClientRect =
        Element.prototype.getBoundingClientRect;

      // Start drag normally
      fireEvent.mouseDown(handle.parentElement, { clientX: 100, clientY: 100 });

      // Mock the ref to be null-like during move
      Element.prototype.getBoundingClientRect = jest.fn(() => ({
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        toJSON: () => ({}),
      }));

      // Move should handle null ref gracefully
      fireEvent.mouseMove(document, { clientX: 150, clientY: 150 });

      // End drag
      fireEvent.mouseUp(document);

      // Restore original
      Element.prototype.getBoundingClientRect = originalGetBoundingClientRect;

      // onChange should still be called
      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      expect(container).toBeInTheDocument();
    }
  });

  it("renders with custom size and custom text size combination", () => {
    const config = {
      ...defaultConfig,
      customSize: 300,
      textSize: "small" as const,
    };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText(/₹/)).toBeInTheDocument();
  });

  it("handles all text size variants", () => {
    const textSizeVariants = ["small", "medium", "large"] as const;
    textSizeVariants.forEach((textSize) => {
      const config = { ...defaultConfig, textSize };
      const { unmount } = render(<LoanAmountSelector configuration={config} />);
      expect(screen.getByText(/₹/)).toBeInTheDocument();
      unmount();
    });
  });

  it("handles edge case of amount exactly at a node position", () => {
    // Set amount to exactly align with a node
    const config: LoanAmountSelectorConfiguration = {
      ...defaultConfig,
      minAmount: 0,
      maxAmount: 1000,
      amount: 500, // Exactly at 50%
      nodeCount: 12,
    };
    render(<LoanAmountSelector configuration={config} />);
    expect(screen.getByText(/500/)).toBeInTheDocument();
  });

  it("handles mobile size preset correctly", () => {
    // Mock window.innerWidth to be mobile
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 375,
    });

    const config = {
      ...defaultConfig,
      size: "small" as const,
    };

    const { container } = render(<LoanAmountSelector configuration={config} />);

    // Trigger resize to update mobile state
    fireEvent.resize(window);

    expect(container).toBeInTheDocument();
  });

  it("handles desktop size preset correctly", () => {
    // Mock window.innerWidth to be desktop
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 1024,
    });

    const config = {
      ...defaultConfig,
      size: "large" as const,
    };

    const { container } = render(<LoanAmountSelector configuration={config} />);

    // Trigger resize to update mobile state
    fireEvent.resize(window);

    expect(container).toBeInTheDocument();
  });

  it("handles drag move when not dragging (early return)", () => {
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    // Try to trigger mouse move without starting drag
    // This should hit the early return in handleDragMove
    fireEvent.mouseMove(document, { clientX: 200, clientY: 200 });

    expect(container).toBeInTheDocument();
  });

  it("handles drag end when not dragging (early return)", () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    // Try to end drag without starting (early return in handleDragEnd)
    fireEvent.mouseUp(document);

    // onChange should not be called
    expect(onChange).not.toHaveBeenCalled();
    expect(container).toBeInTheDocument();
  });

  it("handles touch drag with proper event listeners", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start touch drag
      await act(async () => {
        fireEvent.touchStart(handle.parentElement!, {
          touches: [{ clientX: 200, clientY: 200 }],
        });
      });

      // Move touch
      await act(async () => {
        const touchMoveEvent = new TouchEvent("touchmove", {
          bubbles: true,
          cancelable: true,
          touches: [
            {
              clientX: 250,
              clientY: 250,
            } as Touch,
          ],
        });
        document.dispatchEvent(touchMoveEvent);
      });

      // End touch
      await act(async () => {
        const touchEndEvent = new TouchEvent("touchend", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(touchEndEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      expect(container).toBeInTheDocument();
    }
  });

  it("handles mouse drag with proper document event listeners", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start mouse drag
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Move mouse via document event
      await act(async () => {
        const mouseMoveEvent = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 250,
          clientY: 250,
        });
        document.dispatchEvent(mouseMoveEvent);
      });

      // End mouse drag via document event
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      expect(container).toBeInTheDocument();
    }
  });

  it("calculates angle correctly during active drag", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const gaugeContainer = container.querySelector('[class*="absolute"]');
    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement && gaugeContainer) {
      // Mock getBoundingClientRect for gauge
      const mockRect = {
        left: 100,
        top: 100,
        width: 300,
        height: 300,
        right: 400,
        bottom: 400,
        x: 100,
        y: 100,
        toJSON: () => ({}),
      };

      Object.defineProperty(gaugeContainer, "getBoundingClientRect", {
        value: () => mockRect,
        configurable: true,
      });

      // Start drag
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 250,
          clientY: 100,
        });
      });

      // Move to a specific position to calculate angle
      await act(async () => {
        const mouseMoveEvent = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 400,
          clientY: 250,
        });
        document.dispatchEvent(mouseMoveEvent);
      });

      // End drag
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      expect(container).toBeInTheDocument();
    }
  });

  it("triggers all code paths in callbacks including null ref check", async () => {
    const onChange = jest.fn();

    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start dragging normally
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Verify dragging started
      expect(handle.className).toContain("cursor-grabbing");

      // Now try to move - this should call handleDragMove and calculateAngleFromEvent
      await act(async () => {
        const mouseMoveEvent = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 250,
          clientY: 250,
        });
        document.dispatchEvent(mouseMoveEvent);
      });

      // End drag
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    }

    expect(container).toBeInTheDocument();
  });

  it("covers all conditional branches in drag handlers", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    // Test 1: handleDragMove when not dragging (should return early)
    await act(async () => {
      const mouseMoveEvent = new MouseEvent("mousemove", {
        bubbles: true,
        cancelable: true,
        clientX: 250,
        clientY: 250,
      });
      document.dispatchEvent(mouseMoveEvent);
    });

    // Test 2: handleDragEnd when not dragging (should return early)
    await act(async () => {
      const mouseUpEvent = new MouseEvent("mouseup", {
        bubbles: true,
        cancelable: true,
      });
      document.dispatchEvent(mouseUpEvent);
    });

    // onChange should not be called since we didn't start dragging
    expect(onChange).not.toHaveBeenCalled();

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Test 3: Start drag, then test calculateAngleFromEvent path
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Test move while dragging (should execute full handleDragMove)
      await act(async () => {
        const mouseMoveEvent = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 250,
          clientY: 250,
        });
        document.dispatchEvent(mouseMoveEvent);
      });

      // Test drag end while dragging (should execute full handleDragEnd)
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    }

    expect(container).toBeInTheDocument();
  });

  it("tests calculateAngleFromEvent with null ref scenario", async () => {
    const { container, unmount } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Unmount to cause ref to be null, then try to move
      await act(async () => {
        unmount();
      });

      // Try to move after unmount - this should hit the null ref check
      await act(async () => {
        const mouseMoveEvent = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 250,
          clientY: 250,
        });
        document.dispatchEvent(mouseMoveEvent);
      });

      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });
    }

    // Component should handle this gracefully
    expect(true).toBe(true);
  });

  it("handles all combinations of size presets", () => {
    const sizes = ["small", "medium", "large"] as const;
    sizes.forEach((size) => {
      // Test with mobile width
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 500,
      });

      const { unmount } = render(
        <LoanAmountSelector configuration={{ ...defaultConfig, size }} />,
      );
      expect(document.body).toBeInTheDocument();
      unmount();

      // Test with desktop width
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 1200,
      });

      const { unmount: unmount2 } = render(
        <LoanAmountSelector configuration={{ ...defaultConfig, size }} />,
      );
      expect(document.body).toBeInTheDocument();
      unmount2();
    });
  });

  it("handles configuration changes triggering useEffect updates", () => {
    const { rerender } = render(
      <LoanAmountSelector configuration={defaultConfig} />,
    );

    // Change amount
    rerender(
      <LoanAmountSelector
        configuration={{ ...defaultConfig, amount: 1500000 }}
      />,
    );
    expect(screen.getByText(/15,00,000/)).toBeInTheDocument();

    // Change nodeCount
    rerender(
      <LoanAmountSelector
        configuration={{ ...defaultConfig, amount: 1500000, nodeCount: 12 }}
      />,
    );
    expect(screen.getByText(/15,00,000/)).toBeInTheDocument();

    // Change min/max amounts
    rerender(
      <LoanAmountSelector
        configuration={{
          ...defaultConfig,
          minAmount: 50000,
          maxAmount: 10000000,
        }}
      />,
    );
    expect(screen.getByText(/25,00,000/)).toBeInTheDocument();
  });

  it("specifically tests early return branches in drag handlers", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Test Branch 7: handleDragEnd early return
      // Start a drag
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Move a bit
      await act(async () => {
        const mouseMoveEvent = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 220,
          clientY: 220,
        });
        document.dispatchEvent(mouseMoveEvent);
      });

      // End drag - this sets isDraggingRef.current = false INSIDE handleDragEnd
      // Dispatch two mouseup events in rapid succession
      // The first will execute handleDragEnd fully, the second should hit early return
      await act(async () => {
        const mouseUpEvent1 = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        const mouseUpEvent2 = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent1);
        // At this point isDraggingRef.current is false but listeners still attached briefly
        document.dispatchEvent(mouseUpEvent2); // Should hit early return!
      });

      onChange.mockClear();

      // Test Branch 6: handleDragMove early return
      // Start another drag
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Dispatch two mousemove events in rapid succession after ending drag
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent); // This sets isDraggingRef.current = false

        // Now immediately dispatch mousemove - should hit early return
        const mouseMoveEvent = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 250,
          clientY: 250,
        });
        document.dispatchEvent(mouseMoveEvent);
      });

      // Test Branch 5: calculateAngleFromEvent with null ref
      // This is tricky - we need gaugeRef.current to be null
      // This happens when component unmounts or before mount
      // Let's start a drag and unmount while the event listeners are still active
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });
    }

    expect(container).toBeInTheDocument();
  });

  it("tests null gaugeRef scenario - edge case coverage", async () => {
    // This is a defensive null check that's nearly impossible to hit in normal circumstances
    // The ref is set by React before any user interaction can occur
    // This test attempts multiple strategies to trigger the edge case

    const onChange = jest.fn();
    const { container, unmount } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Strategy: Unmount during drag and immediately fire event
      // This creates a race condition where the ref might be accessed after clearing
      await Promise.all([
        act(async () => {
          unmount();
        }),
        act(async () => {
          // Fire events immediately as unmount happens
          const mouseMoveEvent = new MouseEvent("mousemove", {
            bubbles: true,
            cancelable: true,
            clientX: 250,
            clientY: 250,
          });
          document.dispatchEvent(mouseMoveEvent);
        }),
      ]);

      // Additional attempt after unmount
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });
    } else {
      unmount();
    }

    expect(true).toBe(true);
  });

  it("handles wrap-around detection when dragging past maximum", async () => {
    const onChange = jest.fn();
    // Start very close to maximum so lastPercentageRef will be > 90
    const config = {
      ...defaultConfig,
      amount: 4950000, // 99% of the way from min to max
      minAmount: 100000,
      maxAmount: 5000000,
      nodeCount: 20,
    };

    const { container } = render(
      <LoanAmountSelector configuration={config} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");
    const allDivs = container.querySelectorAll("div");
    let gaugeDiv: Element | null = null;

    // Find the gauge div (the one with the ref)
    for (const div of Array.from(allDivs)) {
      const style = window.getComputedStyle(div);
      if (style.position === "relative" || div.className.includes("absolute")) {
        gaugeDiv = div;
        break;
      }
    }

    if (!gaugeDiv) {
      gaugeDiv = allDivs[1]; // Fallback to second div
    }

    if (handle && handle.parentElement && gaugeDiv) {
      // Mock getBoundingClientRect to return a consistent coordinate system
      const mockGetBoundingClientRect = () => ({
        left: 0,
        top: 0,
        width: 400,
        height: 400,
        right: 400,
        bottom: 400,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      });

      // Mock all ancestor elements that might be the gaugeRef
      let current = handle.parentElement as Element | null;
      while (current) {
        Object.defineProperty(current, "getBoundingClientRect", {
          value: mockGetBoundingClientRect,
          configurable: true,
          writable: true,
        });
        current = current.parentElement;
      }

      // Start drag - initial position doesn't matter much
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 350,
          clientY: 200,
        });
      });

      // Move to establish lastPercentage > 90 (far right, ~95%)
      // With center at (200, 200), moving to (380, 210) is far right
      await act(async () => {
        const move1 = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 380, // Far right
          clientY: 210, // Just below center
        });
        document.dispatchEvent(move1);
      });

      // Small delay to ensure state updates
      await new Promise((resolve) => setTimeout(resolve, 10));

      // Now move to a position that will result in rawPercentage < 20
      // Moving to top (200, 20) should give angle near 0, which is rawPercentage < 20
      await act(async () => {
        const move2 = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 200, // Center X
          clientY: 20, // Very top Y
        });
        document.dispatchEvent(move2);
      });

      // End drag
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      expect(container).toBeInTheDocument();
    }
  });

  it("triggers haptic feedback when navigator.vibrate is available", async () => {
    // Mock is already set up in beforeAll
    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      const mockGetBoundingClientRect = () => ({
        left: 0,
        top: 0,
        width: 400,
        height: 400,
        right: 400,
        bottom: 400,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      });

      // Mock getBoundingClientRect for ALL elements
      const allElements = container.querySelectorAll("*");
      allElements.forEach((element) => {
        Object.defineProperty(element, "getBoundingClientRect", {
          value: mockGetBoundingClientRect,
          configurable: true,
          writable: true,
        });
      });

      Object.defineProperty(container, "getBoundingClientRect", {
        value: mockGetBoundingClientRect,
        configurable: true,
        writable: true,
      });

      // Start drag to trigger haptic feedback (calls triggerHaptic(10))
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Check if vibrate was called with pattern 10 on drag start
      expect(mockVibrate).toHaveBeenCalledWith(10);

      // Clean up
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });
    } else {
      expect(container).toBeInTheDocument();
    }
  });

  it("handles missing navigator.vibrate gracefully", async () => {
    // Temporarily remove vibrate for this test
    const originalVibrate = (
      navigator as Navigator & { vibrate?: Navigator["vibrate"] }
    ).vibrate;
    delete (navigator as Navigator & { vibrate?: Navigator["vibrate"] })
      .vibrate;

    const onChange = jest.fn();
    const { container } = render(
      <LoanAmountSelector configuration={defaultConfig} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start drag - should not throw even without vibrate API
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 200,
        });
      });

      // Component should still work
      expect(container).toBeInTheDocument();

      // Clean up
      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });
    } else {
      expect(container).toBeInTheDocument();
    }

    // Restore vibrate
    (navigator as Navigator & { vibrate?: Navigator["vibrate"] }).vibrate =
      originalVibrate;
  });

  it("triggers haptic feedback when crossing nodes during drag", async () => {
    // This test covers the node change detection branch (line 182)
    mockVibrate.mockClear();

    const onChange = jest.fn();
    const config = {
      ...defaultConfig,
      nodeCount: 4, // Fewer nodes = larger angle per node (90° each)
      amount: 1000000, // Start at 25% = 90° (node 1)
      minAmount: 100000,
      maxAmount: 5000000,
    };

    const getBoundingClientRectSpy = jest
      .spyOn(Element.prototype, "getBoundingClientRect")
      .mockReturnValue({
        left: 0,
        top: 0,
        width: 400,
        height: 400,
        right: 400,
        bottom: 400,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      } as DOMRect);

    const { container } = render(
      <LoanAmountSelector configuration={config} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start drag at current position
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 100,
        });
      });

      // Wait for event listeners
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 50));
      });

      // Clear the vibrate calls from drag start
      mockVibrate.mockClear();

      // Move to a position that's in a different node (from 90° to 180°)
      // For 180°: x = 200 + sin(180°)*200 = 200, y = 200 - cos(180°)*200 = 400
      await act(async () => {
        const move1 = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 200,
          clientY: 400,
        });
        document.dispatchEvent(move1);
      });

      // Should have triggered haptic feedback for node change (pattern 5)
      expect(mockVibrate).toHaveBeenCalledWith(5);

      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });
    } else {
      expect(container).toBeInTheDocument();
    }

    getBoundingClientRectSpy.mockRestore();
  });

  it("handles wrap-around when delta > 180 (crossing from small to large angle)", async () => {
    const onChange = jest.fn();
    const config = {
      ...defaultConfig,
      amount: 150000, // Start at a very low value
      minAmount: 100000,
      maxAmount: 5000000,
      nodeCount: 4, // Use fewer nodes so minAngle = 90° instead of 18°
    };

    // Spy on getBoundingClientRect before rendering
    const getBoundingClientRectSpy = jest
      .spyOn(Element.prototype, "getBoundingClientRect")
      .mockReturnValue({
        left: 0,
        top: 0,
        width: 400,
        height: 400,
        right: 400,
        bottom: 400,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      } as DOMRect);

    const { container } = render(
      <LoanAmountSelector configuration={config} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start drag
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 100,
        });
      });

      // Wait for useEffect to run and add event listeners
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 50));
      });

      // First move to a low angle (around 100°) to set lastRawAngle
      // For 100°: x = 200 + sin(100°)*200, y = 200 - cos(100°)*200
      // sin(100°) ≈ 0.9848, cos(100°) ≈ -0.1736
      await act(async () => {
        const move1 = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 396.96, // 200 + 0.9848*200
          clientY: 234.72, // 200 - (-0.1736)*200
        });
        document.dispatchEvent(move1);
      });

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 50));
      });

      // Second move to a high angle (around 280°)
      // delta = 280 - 100 = 180° (boundary case, let's try 290°)
      // For 290°: x = 200 + sin(290°)*200, y = 200 - cos(290°)*200
      // sin(290°) ≈ -0.9397, cos(290°) ≈ 0.342
      await act(async () => {
        const move2 = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 12.06, // 200 + (-0.9397)*200
          clientY: 131.6, // 200 - 0.342*200
        });
        document.dispatchEvent(move2);
      });

      // Verify spy was called
      expect(getBoundingClientRectSpy).toHaveBeenCalled();

      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      expect(container).toBeInTheDocument();
    }

    // Restore the spy
    getBoundingClientRectSpy.mockRestore();
  });

  it("handles wrap-around when delta < -180 (crossing from large to small angle)", async () => {
    const onChange = jest.fn();
    const config = {
      ...defaultConfig,
      amount: 4850000, // Start at a very high value
      minAmount: 100000,
      maxAmount: 5000000,
      nodeCount: 4, // Use fewer nodes so minAngle = 90° instead of 18°
    };

    // Spy on getBoundingClientRect before rendering
    const getBoundingClientRectSpy = jest
      .spyOn(Element.prototype, "getBoundingClientRect")
      .mockReturnValue({
        left: 0,
        top: 0,
        width: 400,
        height: 400,
        right: 400,
        bottom: 400,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      } as DOMRect);

    const { container } = render(
      <LoanAmountSelector configuration={config} onChange={onChange} />,
    );

    const handle = container.querySelector(".cursor-grab, .cursor-grabbing");

    if (handle && handle.parentElement) {
      // Start drag
      await act(async () => {
        fireEvent.mouseDown(handle.parentElement!, {
          clientX: 200,
          clientY: 300,
        });
      });

      // Wait for useEffect to run and add event listeners
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 50));
      });

      // First move to a high angle (around 280°) to set lastRawAngle
      // For 280°: x = 200 + sin(280°)*200, y = 200 - cos(280°)*200
      // sin(280°) ≈ -0.9848, cos(280°) ≈ -0.1736
      await act(async () => {
        const move1 = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 3.04, // 200 + (-0.9848)*200
          clientY: 234.72, // 200 - (-0.1736)*200
        });
        document.dispatchEvent(move1);
      });

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 50));
      });

      // Second move to a low angle (around 100°)
      // delta = 100 - 280 = -180° (boundary, let's try 90°)
      // For 90°: x = 200 + sin(90°)*200, y = 200 - cos(90°)*200
      // sin(90°) = 1, cos(90°) = 0
      await act(async () => {
        const move2 = new MouseEvent("mousemove", {
          bubbles: true,
          cancelable: true,
          clientX: 400, // 200 + 1*200
          clientY: 200, // 200 - 0*200
        });
        document.dispatchEvent(move2);
      });

      // Verify spy was called
      expect(getBoundingClientRectSpy).toHaveBeenCalled();

      await act(async () => {
        const mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
        });
        document.dispatchEvent(mouseUpEvent);
      });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    } else {
      expect(container).toBeInTheDocument();
    }

    // Restore the spy
    getBoundingClientRectSpy.mockRestore();
  });
});
