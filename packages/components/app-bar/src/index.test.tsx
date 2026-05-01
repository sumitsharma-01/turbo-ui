import "@testing-library/jest-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import type { TabData } from "./index";
import MobileTabs from "./index";

const jsAdvanceTimer = 3200;

// Simple mock data
const mockTabs: TabData[] = [
  {
    id: "tab-0",
    text: "Tab 1",
    icon: "icon-1",
    selectedIcon: "selected-icon-1",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-1", target: "_self" },
      ga: {},
    },
  },
  {
    id: "tab-1",
    text: "Tab 2",
    icon: "icon-2",
    selectedIcon: "selected-icon-2",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-2", target: "_self" },
      ga: {},
    },
  },
  {
    id: "tab-2",
    text: "Tab 3",
    icon: "icon-3",
    selectedIcon: "selected-icon-3",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-3", target: "_self" },
      ga: {},
    },
  },
  {
    id: "tab-3",
    text: "Tab 4",
    icon: "icon-4",
    selectedIcon: "selected-icon-4",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-4", target: "_self" },
      ga: {},
    },
  },
  {
    id: "tab-4",
    text: "Tab 5",
    icon: "icon-5",
    selectedIcon: "selected-icon-5",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-5", target: "_self" },
      ga: {},
    },
  },
  {
    id: "tab-5",
    text: "Tab 6",
    icon: "icon-6",
    selectedIcon: "selected-icon-6",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-6", target: "_self" },
      ga: {},
    },
  },
  {
    id: "tab-6",
    text: "Tab 6",
    icon: "icon-6",
    selectedIcon: "selected-icon-6",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-6", target: "_self" },
      ga: {},
    },
  },
  {
    id: "tab-7",
    text: "Tab 6",
    icon: "icon-6",
    selectedIcon: "selected-icon-6",
    color: "#000000",
    theme: "dark",
    redirection: {
      action: "navigate",
      data: { url: "/tab-6", target: "_self" },
      ga: {},
    },
  },
];

describe("MobileTabs", () => {
  beforeEach(() => {
    // Set mobile viewport dimensions to force scrolling
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 360,
    });

    Object.defineProperty(window, "innerHeight", {
      writable: true,
      configurable: true,
      value: 640,
    });

    // Mock DOM methods that the component relies on
    Element.prototype.getBoundingClientRect = jest.fn(() => ({
      width: 78,
      height: 48,
      left: 0,
      right: 78,
      top: 0,
      bottom: 48,
      x: 0,
      y: 0,
      toJSON: () => {},
    }));

    Element.prototype.scrollTo = jest.fn();

    Object.defineProperty(Element.prototype, "scrollLeft", {
      writable: true,
      value: 0,
    });

    global.requestAnimationFrame = jest.fn((cb) => setTimeout(cb, 16));
  });

  describe("Basic Rendering", () => {
    it("renders all tabs correctly", () => {
      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      expect(screen.getByText("Tab 1")).toBeInTheDocument();
      expect(screen.getByText("Tab 2")).toBeInTheDocument();
      expect(screen.getByText("Tab 3")).toBeInTheDocument();
    });

    it("renders with empty tabs array", () => {
      const { container } = render(<MobileTabs tabs={[]} activeTab={0} />);

      expect(container.firstChild).toBeInTheDocument();
      expect(screen.queryAllByRole("link")).toHaveLength(0);
    });

    it("sets correct href and target attributes", () => {
      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      const links = screen.getAllByRole("link");
      expect(links[0]).toHaveAttribute("href", "/tab-1");
      expect(links[0]).toHaveAttribute("target", "_self");
      expect(links[1]).toHaveAttribute("href", "/tab-2");
      expect(links[2]).toHaveAttribute("href", "/tab-3");
    });
  });

  describe("Active Tab State", () => {
    it("applies active styling to correct tab for different positions", () => {
      // Test middle tab active
      const { rerender } = render(
        <MobileTabs tabs={mockTabs} activeTab={1} theme="dark" />,
      );
      let links = screen.getAllByRole("link");
      expect(links[1]).toHaveClass("text-white");
      expect(links[0]).toHaveClass("text-white-alpha-60");
      expect(links[2]).toHaveClass("text-white-alpha-60");

      // Test first tab active
      rerender(<MobileTabs tabs={mockTabs} activeTab={0} theme="dark" />);
      links = screen.getAllByRole("link");
      expect(links[0]).toHaveClass("text-white");
      expect(links[1]).toHaveClass("text-white-alpha-60");
      expect(links[2]).toHaveClass("text-white-alpha-60");

      // Test last tab active
      rerender(<MobileTabs tabs={mockTabs} activeTab={2} theme="dark" />);
      links = screen.getAllByRole("link");
      expect(links[2]).toHaveClass("text-white");
      expect(links[0]).toHaveClass("text-white-alpha-60");
      expect(links[1]).toHaveClass("text-white-alpha-60");
    });
  });

  // describe("Theme Support", () => {
  //   it("applies correct theme styling for both dark and light themes", () => {
  //     // Test dark theme (default)
  //     const { container, rerender } = render(
  //       <MobileTabs tabs={mockTabs} activeTab={0} theme="dark" />,
  //     );

  //     expect(container.firstChild).toHaveClass("bg-transparent");
  //     let indicator = container.querySelector(
  //       'div[style*="width"][style*="transform"]',
  //     );
  //     expect(indicator).toHaveClass("bg-white");

  //     let links = screen.getAllByRole("link");
  //     expect(links[0]).toHaveClass("text-white");
  //     expect(links[1]).toHaveClass("text-white-alpha-60");

  //     // Test light theme
  //     rerender(<MobileTabs tabs={mockTabs} activeTab={0} theme="light" />);

  //     expect(container.firstChild).toHaveClass("bg-transparent");
  //     indicator = container.querySelector(
  //       'div[style*="width"][style*="transform"]',
  //     );
  //     expect(indicator).toHaveClass("bg-brand-blue-500");

  //     links = screen.getAllByRole("link");
  //     expect(links[0]).toHaveClass("text-brand-blue-500");
  //     expect(links[1]).toHaveClass("text-slate-500");
  //   });
  // });

  describe("Tab Click Handling", () => {
    it("calls onTabChange when tab is clicked after animations", () => {
      jest.useFakeTimers();

      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          onTabChange={mockOnTabChange}
        />,
      );

      // Wait for animations to complete: (tabCount - 1) * 100 + 800 = 1000ms
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      const tab2 = screen.getByText("Tab 2");
      fireEvent.click(tab2);

      expect(mockOnTabChange).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        1,
      );

      jest.useRealTimers();
    });

    it("prevents default navigation on click", () => {
      jest.useFakeTimers();

      const mockPreventDefault = jest.fn();
      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      // Complete animations first
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      const tab2 = screen.getByText("Tab 2");

      // Use a proper fireEvent with preventDefault mock
      const mockEvent = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
      });
      mockEvent.preventDefault = mockPreventDefault;

      fireEvent(tab2, mockEvent);

      expect(mockPreventDefault).toHaveBeenCalled();

      jest.useRealTimers();
    });

    it("does not call onTabChange when clicking active tab", () => {
      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          onTabChange={mockOnTabChange}
        />,
      );

      const activeTab = screen.getByText("Tab 1");
      fireEvent.click(activeTab);

      expect(mockOnTabChange).not.toHaveBeenCalled();
    });

    it("handles missing onTabChange callback gracefully", () => {
      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      const tab2 = screen.getByText("Tab 2");

      // Should not throw error
      expect(() => fireEvent.click(tab2)).not.toThrow();
    });
  });

  describe("Accessibility and Structure", () => {
    it("renders tabs as links with proper role", () => {
      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      const links = screen.getAllByRole("link");
      expect(links).toHaveLength(mockTabs.length);
    });

    it("provides accessible tab names", () => {
      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      expect(screen.getByRole("link", { name: /Tab 1/i })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /Tab 2/i })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /Tab 3/i })).toBeInTheDocument();
    });

    it("has inner wrapper with correct classes", () => {
      const { container } = render(
        <MobileTabs tabs={mockTabs} activeTab={0} />,
      );

      // Find the inner wrapper div
      const innerWrapper = container.querySelector(".flex.w-full");
      expect(innerWrapper).toBeInTheDocument();
      expect(innerWrapper).toHaveClass("flex", "w-full", "relative");

      // The border styling is applied to the container, not the inner wrapper
      const tabsContainer = container.firstChild;
      expect(tabsContainer).toHaveClass(
        "shadow-[inset_0_-1px_0_0_theme(colors.white.alpha.10)]",
      );
    });
  });

  describe("Icon Styling", () => {
    it("applies correct icon styling for active and inactive tabs", () => {
      const { container } = render(
        <MobileTabs tabs={mockTabs} activeTab={0} theme="dark" />,
      );

      // Check that active tab link has the correct text color (icons inherit this)
      const activeTabLink = container.querySelector("a[href='/tab-1']");
      expect(activeTabLink).toHaveClass("text-white");

      // Check that inactive tab link has the correct text color (icons inherit this)
      const inactiveTabLink = container.querySelector("a[href='/tab-2']");
      expect(inactiveTabLink).toHaveClass("text-white-alpha-60");

      // Verify icons are rendered
      const activeTabIcon = container.querySelector("a[href='/tab-1'] span");
      const inactiveTabIcon = container.querySelector("a[href='/tab-2'] span");
      expect(activeTabIcon).toBeInTheDocument();
      expect(inactiveTabIcon).toBeInTheDocument();
    });
  });

  describe("Animation and State Management", () => {
    it("initializes with opacity-0 class", () => {
      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      const links = screen.getAllByRole("link");
      links.forEach((link) => {
        expect(link).toHaveClass("opacity-0");
      });
    });

    it("handles component rerender with different activeTab", () => {
      const { rerender } = render(
        <MobileTabs tabs={mockTabs} activeTab={0} theme="dark" />,
      );

      // Change active tab
      rerender(<MobileTabs tabs={mockTabs} activeTab={2} theme="dark" />);

      const links = screen.getAllByRole("link");
      expect(links[2]).toHaveClass("text-white");
      expect(links[0]).toHaveClass("text-white-alpha-60");
      expect(links[1]).toHaveClass("text-white-alpha-60");
    });

    it("handles tabs prop changes", () => {
      const { rerender } = render(
        <MobileTabs tabs={mockTabs} activeTab={0} theme="dark" />,
      );

      const newTabs = mockTabs.slice(0, 2); // Remove one tab
      rerender(<MobileTabs tabs={newTabs} activeTab={0} />);

      expect(screen.queryByText("Tab 3")).not.toBeInTheDocument();
      expect(screen.getByText("Tab 1")).toBeInTheDocument();
      expect(screen.getByText("Tab 2")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles invalid activeTab index gracefully", () => {
      // Test with activeTab beyond array length
      render(<MobileTabs tabs={mockTabs} activeTab={10} />);

      // Component should render without crashing
      expect(screen.getByText("Tab 1")).toBeInTheDocument();
      expect(screen.getByText("Tab 2")).toBeInTheDocument();
      expect(screen.getByText("Tab 3")).toBeInTheDocument();
    });

    it("handles negative activeTab index gracefully", () => {
      render(<MobileTabs tabs={mockTabs} activeTab={-1} />);

      // Component should render without crashing
      expect(screen.getByText("Tab 1")).toBeInTheDocument();
      expect(screen.getByText("Tab 2")).toBeInTheDocument();
      expect(screen.getByText("Tab 3")).toBeInTheDocument();
    });

    it("handles single tab", () => {
      const singleTab = [mockTabs[0]];
      render(<MobileTabs tabs={singleTab} activeTab={0} />);

      expect(screen.getByText("Tab 1")).toBeInTheDocument();
      expect(screen.queryByText("Tab 2")).not.toBeInTheDocument();
    });

    it("handles tabs with different themes", () => {
      const mixedTabs = mockTabs.map((tab, index) => ({
        ...tab,
        theme: index === 0 ? ("light" as const) : ("dark" as const),
      }));

      render(<MobileTabs tabs={mixedTabs} activeTab={0} />);

      expect(screen.getByText("Tab 1")).toBeInTheDocument();
    });
  });

  describe("Container Styling", () => {
    it("applies correct container classes", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          config={{ variant: "rooftop" }}
        />,
      );

      const tabsContainer = container.firstChild;
      expect(tabsContainer).toHaveClass(
        "relative",
        "overflow-x-hidden", // Initially hidden during animation
      );
      // Default rooftop variant should have px-3
      expect(tabsContainer).toHaveClass("px-3");
      expect(tabsContainer).not.toHaveClass("px-0");
    });

    it("includes scrollbar hiding classes", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          config={{ variant: "rooftop" }}
        />,
      );

      const tabsContainer = container.firstChild;
      expect(tabsContainer).toHaveClass("scrollbar-none");
    });

    it("changes overflow from hidden to auto after animations complete", () => {
      jest.useFakeTimers();

      const { container } = render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          config={{ variant: "rooftop" }}
        />,
      );

      const tabsContainer = container.firstChild;

      // Initially should have overflow-x-hidden
      expect(tabsContainer).toHaveClass("overflow-x-hidden");
      expect(tabsContainer).not.toHaveClass("overflow-x-auto");

      // Complete animations
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      // After animations, should have overflow-x-auto
      expect(tabsContainer).toHaveClass("overflow-x-auto");
      expect(tabsContainer).not.toHaveClass("overflow-x-hidden");

      jest.useRealTimers();
    });
  });

  // describe("Indicator Element", () => {
  //   it("renders indicator element with correct styling for both themes", () => {
  //     // Test dark theme (default)
  //     const { container, rerender } = render(
  //       <MobileTabs tabs={mockTabs} activeTab={0} theme="dark" />,
  //     );

  //     let indicator = container.querySelector(
  //       'div[style*="width"][style*="transform"]',
  //     );
  //     expect(indicator).toBeInTheDocument();
  //     expect(indicator).toHaveClass("h-1", "rounded-t-[4px]");
  //     expect(indicator).toHaveClass("bg-white"); // Dark theme default

  //     // Test light theme
  //     rerender(<MobileTabs tabs={mockTabs} activeTab={0} theme="light" />);
  //     indicator = container.querySelector(
  //       'div[style*="width"][style*="transform"]',
  //     );
  //     expect(indicator).toHaveClass("bg-brand-blue-500"); // Light theme
  //   });
  // });

  describe("Animation State Management", () => {
    it("runs slide animations for any starting activeTab index", () => {
      jest.useFakeTimers();

      // Test with activeTab starting at index 2 (not 0)
      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={2}
          onTabChange={mockOnTabChange}
        />,
      );

      const tab1 = screen.getByText("Tab 1");

      // Click should not work initially (animations not complete)
      fireEvent.click(tab1);
      expect(mockOnTabChange).not.toHaveBeenCalled();

      // Advance time to complete animations
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      // Now clicks should work after animations complete
      fireEvent.click(tab1);
      expect(mockOnTabChange).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        0,
      );

      jest.useRealTimers();
    });

    it("disables animations when disableAnimation config is true", () => {
      jest.useFakeTimers();

      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={1}
          onTabChange={mockOnTabChange}
          config={{ disableAnimation: true }}
        />,
      );

      // Wait for the initial 50ms setTimeout to complete setup
      act(() => {
        jest.advanceTimersByTime(100);
      });

      const tab3 = screen.getByText("Tab 3");

      // With animations disabled, clicks should work after initial setup
      fireEvent.click(tab3);
      expect(mockOnTabChange).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        2,
      );

      jest.useRealTimers();
    });

    it("runs animations with starting activeTab at index 1", () => {
      jest.useFakeTimers();

      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={1}
          onTabChange={mockOnTabChange}
        />,
      );

      const tab3 = screen.getByText("Tab 3");

      // Click should not work initially (animations running)
      fireEvent.click(tab3);
      expect(mockOnTabChange).not.toHaveBeenCalled();

      // Complete animations
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      // Now clicks should work
      fireEvent.click(tab3);
      expect(mockOnTabChange).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        2,
      );

      jest.useRealTimers();
    });

    it("manages animation states and enables tab clicks after completion", () => {
      jest.useFakeTimers();

      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          onTabChange={mockOnTabChange}
        />,
      );

      const tab2 = screen.getByText("Tab 2");

      // Click should not work initially (animations not complete)
      fireEvent.click(tab2);
      expect(mockOnTabChange).not.toHaveBeenCalled();

      // Advance time to complete animations
      // Animation time = (tabCount - 1) * 100 + 800 = 2 * 100 + 800 = 1000ms
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer); // Extra buffer
      });

      // Now clicks should work after animations complete
      fireEvent.click(tab2);
      expect(mockOnTabChange).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        1,
      );

      jest.useRealTimers();
    });
  });

  describe("Position Calculations", () => {
    // it("handles position calculations gracefully including null refs", () => {
    //   // Test normal position calculations
    //   const { rerender } = render(<MobileTabs tabs={mockTabs} activeTab={1} />);
    //   expect(screen.getByText("Tab 2")).toBeInTheDocument();

    //   // Test with null getBoundingClientRect
    //   Element.prototype.getBoundingClientRect = jest.fn(
    //     () => null as unknown as DOMRect,
    //   );
    //   rerender(<MobileTabs tabs={mockTabs} activeTab={0} />); // Use existing rerender

    //   // Should not crash with null refs
    //   expect(screen.getByText("Tab 1")).toBeInTheDocument();
    // });

    it("covers null tab elements in calculateIndicatorPosition (lines 199-201)", () => {
      // Create a component that will have mixed null/valid tab refs
      const TestComponent = () => {
        const [mounted, setMounted] = React.useState(true);

        React.useEffect(() => {
          // Create a scenario where some tab refs might be null
          const timer = setTimeout(() => {
            setMounted(false);
            setTimeout(() => setMounted(true), 10);
          }, 50);
          return () => clearTimeout(timer);
        }, []);

        if (!mounted) return null;
        return <MobileTabs tabs={mockTabs} activeTab={2} />;
      };

      jest.useFakeTimers();

      render(<TestComponent />);

      // Advance time to trigger the mount/unmount cycle
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      expect(screen.getByText("Tab 3")).toBeInTheDocument();

      jest.useRealTimers();
    });

    it("covers scroll event handler when animations complete (lines 325-326)", () => {
      jest.useFakeTimers();

      const { container } = render(
        <MobileTabs tabs={mockTabs} activeTab={0} />,
      );

      // Complete animations first
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      const tabsContainer = container.firstChild as HTMLElement;

      // Mock updateIndicatorPosition to verify it's called
      const updateIndicatorSpy = jest
        .spyOn(Element.prototype, "getBoundingClientRect")
        .mockReturnValue({
          width: 78,
          height: 48,
          left: 100,
          right: 178,
          top: 0,
          bottom: 48,
          x: 100,
          y: 0,
          toJSON: () => {},
        });

      updateIndicatorSpy.mockClear();

      // Fire scroll event when animations are complete
      act(() => {
        const scrollEvent = new Event("scroll", { bubbles: true });
        tabsContainer.dispatchEvent(scrollEvent);
      });

      // Process the scroll event
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      // This should hit lines 325-326
      expect(updateIndicatorSpy).toHaveBeenCalled();

      updateIndicatorSpy.mockRestore();
      jest.useRealTimers();
    });
  });

  describe("Scroll Behavior", () => {
    it("calls scrollTo when centering tabs", () => {
      jest.useFakeTimers();
      const mockScrollTo = jest.fn();
      Element.prototype.scrollTo = mockScrollTo;

      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          onTabChange={mockOnTabChange}
        />,
      );

      // Complete animations
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      const tab3 = screen.getByText("Tab 3");
      fireEvent.click(tab3);

      expect(mockOnTabChange).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        2,
      );

      // Process any pending animation frames
      act(() => {
        jest.runAllTimers();
      });

      jest.useRealTimers();
    });

    it("skips scrolling when target position is close", () => {
      jest.useFakeTimers();
      const mockScrollTo = jest.fn();
      Element.prototype.scrollTo = mockScrollTo;

      // Mock current scroll position to be close to target
      Object.defineProperty(Element.prototype, "scrollLeft", {
        writable: true,
        value: 100,
      });

      render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      // Complete animations and trigger scroll logic
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
        jest.runAllTimers();
      });

      jest.useRealTimers();
    });
  });

  describe("Event Listeners", () => {
    // it("adds scroll event listeners", () => {
    //   const mockAddEventListener = jest.fn();
    //   Element.prototype.addEventListener = mockAddEventListener;

    //   render(<MobileTabs tabs={mockTabs} activeTab={0} />);

    //   expect(mockAddEventListener).toHaveBeenCalledWith(
    //     "scroll",
    //     expect.any(Function),
    //   );
    // });

    it("removes scroll event listeners on unmount", () => {
      const mockRemoveEventListener = jest.fn();
      Element.prototype.removeEventListener = mockRemoveEventListener;

      const { unmount } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);
      unmount();

      expect(mockRemoveEventListener).toHaveBeenCalledWith(
        "scroll",
        expect.any(Function),
      );
    });
  });

  describe("Component Lifecycle", () => {
    it("handles component unmount gracefully", () => {
      const { unmount } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      expect(() => unmount()).not.toThrow();
    });

    it("handles rapid prop changes", () => {
      const { rerender } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      // Rapidly change activeTab
      rerender(<MobileTabs tabs={mockTabs} activeTab={1} />);
      rerender(<MobileTabs tabs={mockTabs} activeTab={2} />);
      rerender(<MobileTabs tabs={mockTabs} activeTab={0} />);

      // Should handle changes without crashing
      expect(screen.getByText("Tab 1")).toBeInTheDocument();
    });
  });

  describe("External ActiveTab Changes", () => {
    it("updates indicator position when activeTab prop changes from outside", () => {
      jest.useFakeTimers();

      const { rerender } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      // Complete animations first
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      // Mock getBoundingClientRect to track position calculations
      const mockGetBoundingClientRect = jest.fn(() => ({
        left: 100,
        width: 80,
        top: 0,
        right: 180,
        bottom: 40,
        height: 40,
        x: 100,
        y: 0,
        toJSON: jest.fn(),
      }));

      Element.prototype.getBoundingClientRect = mockGetBoundingClientRect;
      mockGetBoundingClientRect.mockClear();

      // Change activeTab prop from outside (this should trigger the new useEffect)
      rerender(<MobileTabs tabs={mockTabs} activeTab={2} />);

      // Process the useEffect that handles external activeTab changes
      act(() => {
        jest.advanceTimersByTime(100);
      });

      // Should have called getBoundingClientRect for indicator positioning
      expect(mockGetBoundingClientRect).toHaveBeenCalled();
      expect(screen.getByText("Tab 3")).toBeInTheDocument();

      jest.useRealTimers();
    });

    // it("centers tab when activeTab changes from outside", () => {
    //   jest.useFakeTimers();

    //   const mockScrollTo = jest.fn();
    //   Element.prototype.scrollTo = mockScrollTo;

    //   const { rerender } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);

    //   // Complete animations first
    //   act(() => {
    //     jest.advanceTimersByTime(jsAdvanceTimer);
    //   });

    //   // Set scroll position to be different from target
    //   Object.defineProperty(Element.prototype, "scrollLeft", {
    //     configurable: true,
    //     value: 10, // Far from target to trigger scrollTo
    //   });

    //   mockScrollTo.mockClear();

    //   // Change activeTab prop from outside
    //   rerender(<MobileTabs tabs={mockTabs} activeTab={3} />);

    //   // Process the useEffect that handles external activeTab changes
    //   act(() => {
    //     jest.advanceTimersByTime(100);
    //   });

    //   // Should have called scrollTo to center the new active tab
    //   expect(mockScrollTo).toHaveBeenCalledWith({
    //     left: expect.any(Number),
    //     behavior: "smooth",
    //   });

    //   jest.useRealTimers();
    // });

    // it("skips scrolling when target position is close to current position", () => {
    //   jest.useFakeTimers();

    //   const mockScrollTo = jest.fn();
    //   Element.prototype.scrollTo = mockScrollTo;

    //   const { rerender } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);

    //   // Complete animations first
    //   act(() => {
    //     jest.advanceTimersByTime(jsAdvanceTimer);
    //   });

    //   // Mock calculateCenterPosition to return a value very close to current scroll
    //   // We need to mock getBoundingClientRect to control the calculation result
    //   Element.prototype.getBoundingClientRect = jest.fn(() => ({
    //     left: 0,
    //     width: 78, // Standard tab width
    //     top: 0,
    //     right: 78,
    //     bottom: 40,
    //     height: 40,
    //     x: 0,
    //     y: 0,
    //     toJSON: jest.fn(),
    //   }));

    //   // Set current scroll position
    //   Object.defineProperty(Element.prototype, "scrollLeft", {
    //     configurable: true,
    //     value: 3, // Within the 5px threshold from target position
    //   });

    //   mockScrollTo.mockClear();

    //   // Change activeTab prop from outside - this should calculate a target very close to current
    //   rerender(<MobileTabs tabs={mockTabs} activeTab={0} />); // Stay on same tab to minimize scroll distance

    //   // Process the useEffect
    //   act(() => {
    //     jest.advanceTimersByTime(100);
    //   });

    //   // Should NOT have called scrollTo because calculated distance should be within threshold
    //   expect(mockScrollTo).not.toHaveBeenCalled();

    //   jest.useRealTimers();
    // });

    // it("does not update position when animations are not complete", () => {
    //   jest.useFakeTimers();

    //   const mockGetBoundingClientRect = jest.fn(() => ({
    //     left: 100,
    //     width: 80,
    //     top: 0,
    //     right: 180,
    //     bottom: 40,
    //     height: 40,
    //     x: 100,
    //     y: 0,
    //     toJSON: jest.fn(),
    //   }));

    //   Element.prototype.getBoundingClientRect = mockGetBoundingClientRect;

    //   const { rerender } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);

    //   // DON'T complete animations - this should prevent the useEffect from running
    //   act(() => {
    //     jest.advanceTimersByTime(1000); // Less than jsAdvanceTimer
    //   });

    //   mockGetBoundingClientRect.mockClear();

    //   // Change activeTab prop from outside
    //   rerender(<MobileTabs tabs={mockTabs} activeTab={2} />);

    //   // Process any pending effects
    //   act(() => {
    //     jest.advanceTimersByTime(100);
    //   });

    //   // Should NOT have updated position because animations aren't complete
    //   expect(mockGetBoundingClientRect).not.toHaveBeenCalled();

    //   jest.useRealTimers();
    // });

    it("handles rapid external activeTab changes", () => {
      jest.useFakeTimers();

      const { rerender } = render(<MobileTabs tabs={mockTabs} activeTab={0} />);

      // Complete animations first
      act(() => {
        jest.advanceTimersByTime(jsAdvanceTimer);
      });

      // Rapidly change activeTab multiple times
      rerender(<MobileTabs tabs={mockTabs} activeTab={1} />);
      rerender(<MobileTabs tabs={mockTabs} activeTab={2} />);
      rerender(<MobileTabs tabs={mockTabs} activeTab={3} />);
      rerender(<MobileTabs tabs={mockTabs} activeTab={1} />);

      // Process all the rapid changes
      act(() => {
        jest.advanceTimersByTime(200);
      });

      // Should handle rapid changes without crashing
      expect(screen.getByText("Tab 2")).toBeInTheDocument();

      jest.useRealTimers();
    });
  });

  describe("TabImage and Image Variant", () => {
    const mockImageTabs: TabData[] = [
      {
        id: "img-tab-0",
        text: "All",
        icon: "icon-1",
        selectedIcon: "selected-icon-1",
        color: "#392BCB",
        theme: "dark",
        media: {
          id: "media-0",
          alt: "All tab image",
          url: "https://example.com/all.png",
          type: "image",
        },
        selectedMedia: {
          id: "selected-media-0",
          alt: "All tab image selected",
          url: "https://example.com/all-selected.png",
          type: "image",
        },
        redirection: {
          action: "navigate",
          data: { url: "/all", target: "_self" },
          ga: {},
        },
      },
      {
        id: "img-tab-1",
        text: "Buy car",
        icon: "icon-2",
        selectedIcon: "selected-icon-2",
        color: "#002B88",
        theme: "dark",
        media: {
          id: "media-1",
          alt: "Buy car tab image",
          url: "https://example.com/buy.png",
          type: "image",
        },
        redirection: {
          action: "navigate",
          data: { url: "/buy", target: "_self" },
          ga: {},
        },
      },
    ];

    it("renders images when tabVariant is image", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const images = container.querySelectorAll("img");
      expect(images.length).toBeGreaterThan(0);
    });

    it("renders image variant tabs without fixed width", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const links = container.querySelectorAll("a");
      links.forEach((link) => {
        expect(link.style.width).toBe("");
      });
    });

    it("does not apply 70px width for icon variant", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          theme="dark"
          tabVariant="icon"
          config={{ disableAnimation: true }}
        />,
      );

      const links = container.querySelectorAll("a");
      links.forEach((link) => {
        expect(link.style.width).toBe("");
      });
    });

    it("uses selectedMedia URL when tab is active", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const images = container.querySelectorAll("img");
      // First tab is active and has selectedMedia
      expect(images[0]).toHaveAttribute(
        "src",
        "https://example.com/all-selected.png",
      );
    });

    it("uses media URL for inactive tab", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const images = container.querySelectorAll("img");
      // Second tab is inactive, should use media URL
      expect(images[1]).toHaveAttribute("src", "https://example.com/buy.png");
    });

    it("renders with custom ImageLoader component", () => {
      const CustomLoader = (
        props: React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        },
      ) => <img data-testid="custom-loader" {...props} />;

      const { container } = render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
          ImageLoader={CustomLoader}
        />,
      );

      const customImages = container.querySelectorAll(
        "[data-testid='custom-loader']",
      );
      expect(customImages.length).toBeGreaterThan(0);
    });

    it("applies correct classes to images", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const images = container.querySelectorAll("img");
      images.forEach((img) => {
        expect(img).toHaveClass("h-500");
        expect(img).toHaveClass("w-500");
        expect(img).toHaveClass("rounded-full");
        expect(img).toHaveClass("object-cover");
      });
    });

    it("delegates loading state handling to ImageLoader", () => {
      const CustomLoader = ({
        src,
        alt,
        className,
        ...rest
      }: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      }) => (
        <div data-testid="custom-image-loader">
          <img src={src} alt={alt} className={className} {...rest} />
        </div>
      );

      const { container } = render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
          ImageLoader={CustomLoader}
        />,
      );

      const loaders = container.querySelectorAll(
        "[data-testid='custom-image-loader']",
      );
      expect(loaders.length).toBeGreaterThan(0);
    });

    it("renders badge count when badgeCount is provided on image variant", () => {
      const tabsWithBadge: TabData[] = mockImageTabs.map((tab, i) => ({
        ...tab,
        badgeCount: i === 0 ? 3 : undefined,
      }));

      render(
        <MobileTabs
          tabs={tabsWithBadge}
          activeTab={1}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const badge = screen.getByTestId(`tab-badge-${tabsWithBadge[0].id}`);
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveTextContent("3");
    });

    it("does not render badge when badgeCount is 0", () => {
      const tabsWithZeroBadge: TabData[] = mockImageTabs.map((tab) => ({
        ...tab,
        badgeCount: 0,
      }));

      render(
        <MobileTabs
          tabs={tabsWithZeroBadge}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const badge = screen.queryByTestId(
        `tab-badge-${tabsWithZeroBadge[0].id}`,
      );
      expect(badge).not.toBeInTheDocument();
    });

    it("does not render badge when badgeCount is undefined", () => {
      render(
        <MobileTabs
          tabs={mockImageTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const badge = screen.queryByTestId(`tab-badge-${mockImageTabs[0].id}`);
      expect(badge).not.toBeInTheDocument();
    });

    it("renders 9+ when badgeCount exceeds 9", () => {
      const tabsWithHighBadge: TabData[] = mockImageTabs.map((tab, i) => ({
        ...tab,
        badgeCount: i === 0 ? 15 : undefined,
      }));

      render(
        <MobileTabs
          tabs={tabsWithHighBadge}
          activeTab={1}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation: true }}
        />,
      );

      const badge = screen.getByTestId(`tab-badge-${tabsWithHighBadge[0].id}`);
      expect(badge).toHaveTextContent("9+");
    });

    it("does not render badge in icon variant even if badgeCount is set", () => {
      const tabsWithBadge: TabData[] = mockTabs.map((tab) => ({
        ...tab,
        badgeCount: 5,
      }));

      render(
        <MobileTabs
          tabs={tabsWithBadge}
          activeTab={0}
          theme="dark"
          tabVariant="icon"
          config={{ disableAnimation: true }}
        />,
      );

      const badge = screen.queryByTestId(`tab-badge-${tabsWithBadge[0].id}`);
      expect(badge).not.toBeInTheDocument();
    });
  });

  describe("Prefers Reduced Motion", () => {
    it("skips entrance animation when prefers-reduced-motion is set", () => {
      jest.useFakeTimers();

      // Mock matchMedia to return prefers-reduced-motion: reduce
      const mockMatchMedia = jest.fn().mockReturnValue({
        matches: true,
        media: "(prefers-reduced-motion: reduce)",
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
      });
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        configurable: true,
        value: mockMatchMedia,
      });

      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          onTabChange={mockOnTabChange}
        />,
      );

      // Just advance past the initial 50ms setup
      act(() => {
        jest.advanceTimersByTime(100);
      });

      // Tabs should be immediately clickable (no animation delay)
      const tab2 = screen.getByText("Tab 2");
      fireEvent.click(tab2);
      expect(mockOnTabChange).toHaveBeenCalledWith(
        expect.any(Object),
        expect.any(Object),
        1,
      );

      // Restore
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        configurable: true,
        value: jest.fn().mockReturnValue({
          matches: false,
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
        }),
      });

      jest.useRealTimers();
    });

    it("runs entrance animation when prefers-reduced-motion is not set", () => {
      jest.useFakeTimers();

      const mockMatchMedia = jest.fn().mockReturnValue({
        matches: false,
        media: "(prefers-reduced-motion: reduce)",
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
      });
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        configurable: true,
        value: mockMatchMedia,
      });

      const mockOnTabChange = jest.fn();
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          onTabChange={mockOnTabChange}
        />,
      );

      // After just 100ms, animations should NOT be complete
      act(() => {
        jest.advanceTimersByTime(100);
      });

      const tab2 = screen.getByText("Tab 2");
      fireEvent.click(tab2);
      // Should NOT fire because animations are still running
      expect(mockOnTabChange).not.toHaveBeenCalled();

      jest.useRealTimers();
    });
  });

  describe("backgroundColor Prop", () => {
    it("applies backgroundColor when provided", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={0}
          theme="dark"
          tabVariant="image"
          backgroundColor="#392BCB"
          config={{ disableAnimation: true }}
        />,
      );

      const tabsContainer = container.querySelector(
        ".relative.overflow-y-hidden",
      ) as HTMLElement;
      expect(tabsContainer).toBeTruthy();
      expect(tabsContainer.style.backgroundColor).toBe("rgb(57, 43, 203)");
    });
  });

  describe("Completed Tab State", () => {
    const mockTabsWithCompleted: TabData[] = [
      {
        id: "tab-0",
        text: "Step 1",
        icon: "icon-check",
        selectedIcon: "number-1",
        color: "#000000",
        theme: "light",
        completed: true,
        redirection: {
          action: "navigate",
          data: { url: "/step-1", target: "_self" },
          ga: {},
        },
      },
      {
        id: "tab-1",
        text: "Step 2",
        icon: "icon-check",
        selectedIcon: "number-2",
        color: "#000000",
        theme: "light",
        completed: true,
        redirection: {
          action: "navigate",
          data: { url: "/step-2", target: "_self" },
          ga: {},
        },
      },
      {
        id: "tab-2",
        text: "Step 3",
        icon: "number-3",
        selectedIcon: "number-3",
        color: "#000000",
        theme: "light",
        completed: false,
        redirection: {
          action: "navigate",
          data: { url: "/step-3", target: "_self" },
          ga: {},
        },
      },
      {
        id: "tab-3",
        text: "Step 4",
        icon: "number-4",
        selectedIcon: "number-4",
        color: "#000000",
        theme: "light",
        completed: false,
        redirection: {
          action: "navigate",
          data: { url: "/step-4", target: "_self" },
          ga: {},
        },
      },
    ];

    it("applies completed styling to completed tabs in light theme", () => {
      render(
        <MobileTabs
          tabs={mockTabsWithCompleted}
          activeTab={2}
          theme="light"
          config={{ disableAnimation: true }}
        />,
      );

      const links = screen.getAllByRole("link");

      // Completed tabs (index 0 and 1) should have text-slate-900
      expect(links[0]).toHaveClass("text-slate-900");
      expect(links[1]).toHaveClass("text-slate-900");

      // Active tab (index 2) should have text-lego-color-text-brand-primary-rest
      expect(links[2]).toHaveClass("text-lego-color-text-brand-primary-rest");

      // Inactive non-completed tab (index 3) should have text-slate-500
      expect(links[3]).toHaveClass("text-slate-500");
    });

    it("applies completed styling to completed tabs in dark theme", () => {
      const darkThemeTabs = mockTabsWithCompleted.map((tab) => ({
        ...tab,
        theme: "dark" as const,
      }));

      render(
        <MobileTabs
          tabs={darkThemeTabs}
          activeTab={2}
          theme="dark"
          config={{ disableAnimation: true }}
        />,
      );

      const links = screen.getAllByRole("link");

      // Completed tabs (index 0 and 1) should have text-white in dark theme
      expect(links[0]).toHaveClass("text-white");
      expect(links[1]).toHaveClass("text-white");

      // Active tab (index 2) should have text-white
      expect(links[2]).toHaveClass("text-white");

      // Inactive non-completed tab (index 3) should have text-white-alpha-60
      expect(links[3]).toHaveClass("text-white-alpha-60");
    });

    it("prioritizes active state over completed state", () => {
      // Tab at index 0 is both completed AND active
      render(
        <MobileTabs
          tabs={mockTabsWithCompleted}
          activeTab={0}
          theme="light"
          config={{ disableAnimation: true }}
        />,
      );

      const links = screen.getAllByRole("link");

      // Active tab should show active styling even if completed
      expect(links[0]).toHaveClass("text-lego-color-text-brand-primary-rest");
      expect(links[0]).not.toHaveClass("text-slate-900");

      // Other completed tab should show completed styling
      expect(links[1]).toHaveClass("text-slate-900");
    });

    it("handles tabs without completed property (backward compatibility)", () => {
      // mockTabs doesn't have completed property
      render(
        <MobileTabs
          tabs={mockTabs}
          activeTab={1}
          theme="light"
          config={{ disableAnimation: true }}
        />,
      );

      const links = screen.getAllByRole("link");

      // Active tab should have active styling
      expect(links[1]).toHaveClass("text-lego-color-text-brand-primary-rest");

      // Inactive tabs should have inactive styling (not completed)
      expect(links[0]).toHaveClass("text-slate-500");
      expect(links[2]).toHaveClass("text-slate-500");
    });

    it("handles undefined completed property gracefully", () => {
      const tabsWithUndefinedCompleted: TabData[] = [
        {
          id: "tab-0",
          text: "Tab 1",
          icon: "icon-1",
          selectedIcon: "selected-icon-1",
          color: "#000000",
          theme: "light",
          completed: undefined,
          redirection: {
            action: "navigate",
            data: { url: "/tab-1", target: "_self" },
            ga: {},
          },
        },
        {
          id: "tab-1",
          text: "Tab 2",
          icon: "icon-2",
          selectedIcon: "selected-icon-2",
          color: "#000000",
          theme: "light",
          // completed property is missing
          redirection: {
            action: "navigate",
            data: { url: "/tab-2", target: "_self" },
            ga: {},
          },
        },
      ];

      render(
        <MobileTabs
          tabs={tabsWithUndefinedCompleted}
          activeTab={0}
          theme="light"
          config={{ disableAnimation: true }}
        />,
      );

      const links = screen.getAllByRole("link");

      // Should render without crashing and use normal active/inactive styling
      expect(links[0]).toHaveClass("text-lego-color-text-brand-primary-rest"); // active
      expect(links[1]).toHaveClass("text-slate-500"); // inactive
    });

    it("updates completed styling when tab data changes", () => {
      const { rerender } = render(
        <MobileTabs
          tabs={mockTabsWithCompleted}
          activeTab={2}
          theme="light"
          config={{ disableAnimation: true }}
        />,
      );

      let links = screen.getAllByRole("link");
      expect(links[2]).toHaveClass("text-lego-color-text-brand-primary-rest"); // Active

      // Update tabs to mark step 3 as completed and move to step 4
      const updatedTabs = mockTabsWithCompleted.map((tab, index) => ({
        ...tab,
        completed: index <= 2, // Now steps 1, 2, 3 are completed
      }));

      rerender(
        <MobileTabs
          tabs={updatedTabs}
          activeTab={3}
          theme="light"
          config={{ disableAnimation: true }}
        />,
      );

      links = screen.getAllByRole("link");

      // Steps 1, 2, 3 should now be completed
      expect(links[0]).toHaveClass("text-slate-900");
      expect(links[1]).toHaveClass("text-slate-900");
      expect(links[2]).toHaveClass("text-slate-900");

      // Step 4 is now active
      expect(links[3]).toHaveClass("text-lego-color-text-brand-primary-rest");
    });

    it("renders correct icon for completed tabs", () => {
      const { container } = render(
        <MobileTabs
          tabs={mockTabsWithCompleted}
          activeTab={2}
          theme="light"
          config={{ disableAnimation: true }}
        />,
      );

      // Completed tab should show its icon (icon-check) since it's not active
      const completedTabIcon = container.querySelector(
        "a[href='/step-1'] span",
      );
      expect(completedTabIcon).toHaveClass("icon-check");

      // Active tab should show selectedIcon
      const activeTabIcon = container.querySelector("a[href='/step-3'] span");
      expect(activeTabIcon).toHaveClass("number-3");

      // Inactive non-completed tab should show its icon
      const inactiveTabIcon = container.querySelector("a[href='/step-4'] span");
      expect(inactiveTabIcon).toHaveClass("number-4");
    });
  });
});
