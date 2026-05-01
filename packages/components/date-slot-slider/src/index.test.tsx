/// <reference types="@testing-library/jest-dom" />

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import DateSlotSlider from "./index";
import type { DateSlotItem } from "./index";

type ListCTA = {
  text?: string;
  leadingIcon?: string;
  trailingIcon?: string;
  redirection?: unknown;
};

type WidgetHeader = {
  title?: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: ListCTA;
  onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  variant?: "large" | "small";
};

describe("DateSlotSlider", () => {
  const mockItems: DateSlotItem[] = [
    { title: "Today", subTitle: "18 Aug", value: "2024-08-18" },
    { title: "Tomorrow", subTitle: "19 Aug", value: "2024-08-19" },
    { title: "Mon", subTitle: "20 Aug", value: "2024-08-20" },
    { title: "Tue", subTitle: "21 Aug", value: "2024-08-21", isDisabled: true },
    { title: "Wed", subTitle: "22 Aug", value: "2024-08-22" },
  ];

  it("renders all date slots correctly", () => {
    render(<DateSlotSlider items={mockItems} />);
    expect(screen.getByText("Today")).toBeInTheDocument();
    expect(screen.getByText("Tomorrow")).toBeInTheDocument();
    expect(screen.getByText("18 Aug")).toBeInTheDocument();
    expect(screen.getByText("19 Aug")).toBeInTheDocument();
  });

  it("renders view-all option when showViewAll is true", () => {
    render(<DateSlotSlider items={mockItems} showViewAll={true} />);
    expect(screen.getByText("All dates")).toBeInTheDocument();
  });

  it("does not render view-all option when showViewAll is false", () => {
    render(<DateSlotSlider items={mockItems} showViewAll={false} />);
    expect(screen.queryByText("All dates")).not.toBeInTheDocument();
  });

  it("handles date selection", () => {
    const handleSelect = jest.fn();
    render(<DateSlotSlider items={mockItems} onDateSelect={handleSelect} />);

    const dateSlot = screen.getByText("19 Aug").closest('[role="button"]');
    if (dateSlot) fireEvent.click(dateSlot);

    expect(handleSelect).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" }),
      { title: "Tomorrow", subTitle: "19 Aug", value: "2024-08-19" },
      1,
    );
  });

  it("does not select disabled dates", () => {
    const handleSelect = jest.fn();
    render(<DateSlotSlider items={mockItems} onDateSelect={handleSelect} />);

    const dateSlot = screen.getByText("21 Aug").closest('[role="button"]');
    if (dateSlot) fireEvent.click(dateSlot);

    expect(handleSelect).not.toHaveBeenCalled();
  });

  it("handles view-all selection", () => {
    const handleSelect = jest.fn();
    render(
      <DateSlotSlider
        items={mockItems}
        showViewAll={true}
        onDateSelect={handleSelect}
      />,
    );

    const viewAllSlot = screen
      .getByText("All dates")
      .closest('[role="button"]');
    if (viewAllSlot) fireEvent.click(viewAllSlot);

    expect(handleSelect).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" }),
      { title: "", subTitle: "", value: "" },
      0,
    );
  });

  it("applies selected state based on selectedDate prop", () => {
    render(<DateSlotSlider items={mockItems} selectedDate="2024-08-19" />);

    const selectedSlot = screen.getByText("19 Aug").closest('[role="button"]');
    expect(selectedSlot).toHaveClass(
      "border-brand-blue-300",
      "bg-brand-blue-25",
    );
  });

  it("highlights selected date based on selectedDate prop", () => {
    render(<DateSlotSlider items={mockItems} selectedDate="2024-08-20" />);

    const selectedSlot = screen.getByText("20 Aug").closest('[role="button"]');
    const unselectedSlot = screen
      .getByText("19 Aug")
      .closest('[role="button"]');

    expect(selectedSlot).toHaveClass("border-brand-blue-300");
    expect(unselectedSlot).not.toHaveClass("border-brand-blue-300");
  });

  it("renders with proper container structure", () => {
    const { container } = render(<DateSlotSlider items={mockItems} />);

    const outerContainer = container.querySelector(".w-full");
    const sliderContainer = container.querySelector(".flex.overflow-x-auto");
    expect(outerContainer).toBeInTheDocument();
    expect(sliderContainer).toBeInTheDocument();
  });

  it("hides scrollbar with proper classes", () => {
    const { container } = render(<DateSlotSlider items={mockItems} />);

    const scrollContainer = container.querySelector(".scrollbar-none");
    expect(scrollContainer).toBeInTheDocument();
    expect(scrollContainer).toHaveClass("[&::-webkit-scrollbar]:hidden");
  });

  it("applies correct gap and padding using design tokens", () => {
    const { container } = render(<DateSlotSlider items={mockItems} />);

    const sliderContainer = container.querySelector(".gap-120");
    expect(sliderContainer).toBeInTheDocument();
    expect(sliderContainer).toHaveClass("pb-80");
  });

  it("renders empty state when slots array is empty", () => {
    const { container } = render(<DateSlotSlider items={[]} />);

    const slots = container.querySelectorAll('[role="button"]');
    expect(slots).toHaveLength(0);
  });

  it("renders LineTitle when widgetHeader is provided", () => {
    render(
      <DateSlotSlider
        items={mockItems}
        widgetHeader={{
          title: "Select date",
          description: "Choose your preferred date",
        }}
      />,
    );

    expect(screen.getByText("Select date")).toBeInTheDocument();
    expect(screen.getByText("Choose your preferred date")).toBeInTheDocument();
  });

  it("does not render LineTitle when widgetHeader is not provided", () => {
    render(<DateSlotSlider items={mockItems} />);

    expect(screen.queryByText("Select date")).not.toBeInTheDocument();
  });

  it("handles empty widgetHeader object", () => {
    const { container } = render(
      <DateSlotSlider items={mockItems} widgetHeader={{}} />,
    );
    expect(container.querySelector(".mb-120")).not.toBeInTheDocument();
  });

  it("renders LineTitle with only title (no description)", () => {
    render(
      <DateSlotSlider
        items={mockItems}
        widgetHeader={{
          title: "Available dates",
        }}
      />,
    );

    expect(screen.getByText("Available dates")).toBeInTheDocument();
  });

  it("applies correct margin bottom to LineTitle container", () => {
    const { container } = render(
      <DateSlotSlider
        items={mockItems}
        widgetHeader={{
          title: "Select date",
        }}
      />,
    );

    const lineTitleContainer = container.querySelector(".mb-120");
    expect(lineTitleContainer).toBeInTheDocument();
  });

  it("handles empty slots with widgetHeader", () => {
    render(
      <DateSlotSlider
        items={[]}
        widgetHeader={{
          title: "No dates available",
          description: "Please check back later",
        }}
      />,
    );

    expect(screen.getByText("No dates available")).toBeInTheDocument();
    expect(screen.getByText("Please check back later")).toBeInTheDocument();

    const slots = screen.queryAllByRole("button");
    expect(slots).toHaveLength(0);
  });

  it("handles complex widgetHeader structure", () => {
    render(
      <DateSlotSlider
        items={mockItems}
        widgetHeader={
          {
            title: "Book your appointment",
            description: "Select from available dates below",
            metadata: { category: "booking" },
          } as WidgetHeader
        }
      />,
    );

    expect(screen.getByText("Book your appointment")).toBeInTheDocument();
    expect(
      screen.getByText("Select from available dates below"),
    ).toBeInTheDocument();
  });

  describe("onView functionality", () => {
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
      window.IntersectionObserver = mockIntersectionObserver;
    });

    afterEach(() => {
      jest.clearAllMocks();
    });

    it("calls onView when item comes into view", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <DateSlotSlider items={mockItems} onView={handleView} />,
      );

      // Simulate intersection observer callback
      const observerCallback = mockIntersectionObserver.mock.calls[0][0];

      // Simulate item coming into view
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      await waitFor(() => {
        expect(handleView).toHaveBeenCalledWith(mockItems[0], 0);
      });
    });

    it("does not call onView when item goes out of view", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <DateSlotSlider items={mockItems} onView={handleView} />,
      );

      const observerCallback = mockIntersectionObserver.mock.calls[0][0];

      // Simulate item going out of view
      observerCallback([
        {
          isIntersecting: false,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      await waitFor(() => {
        expect(handleView).not.toHaveBeenCalled();
      });
    });

    it("tracks scroll events for onView functionality", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <DateSlotSlider items={mockItems} onView={handleView} />,
      );

      const scrollContainer = container.querySelector(".overflow-x-auto");

      // Simulate scroll event
      fireEvent.scroll(scrollContainer!);

      const observerCallback = mockIntersectionObserver.mock.calls[0][0];

      // Simulate item coming into view after scroll
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      await waitFor(() => {
        expect(handleView).toHaveBeenCalledWith(mockItems[0], 0);
      });
    });

    it("prevents duplicate onView calls for same item", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <DateSlotSlider items={mockItems} onView={handleView} />,
      );

      const observerCallback = mockIntersectionObserver.mock.calls[0][0];

      // Simulate item coming into view multiple times
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      await waitFor(() => {
        expect(handleView).toHaveBeenCalledTimes(1);
        expect(handleView).toHaveBeenCalledWith(mockItems[0], 0);
      });
    });

    it("handles visibility changes for multiple items", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <DateSlotSlider items={mockItems} onView={handleView} />,
      );

      // Get all observer callbacks (one for each item)
      const observerCallbacks = mockIntersectionObserver.mock.calls.map(
        (call) => call[0],
      );

      // Simulate first item coming into view
      observerCallbacks[0]([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      // Simulate second item coming into view
      if (observerCallbacks[1]) {
        observerCallbacks[1]([
          {
            isIntersecting: true,
            target: container.querySelectorAll('[role="button"]')[1],
          },
        ]);
      }

      await waitFor(() => {
        expect(handleView).toHaveBeenCalledTimes(2);
        expect(handleView).toHaveBeenNthCalledWith(1, mockItems[0], 0);
        expect(handleView).toHaveBeenNthCalledWith(2, mockItems[1], 1);
      });
    });

    it("calls onView for already viewed items after scroll", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <DateSlotSlider items={mockItems} onView={handleView} />,
      );

      const observerCallback = mockIntersectionObserver.mock.calls[0][0];
      const scrollContainer = container.querySelector(".overflow-x-auto");

      // First, simulate item coming into view (should be called)
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      await waitFor(() => {
        expect(handleView).toHaveBeenCalledTimes(1);
      });

      // Reset the mock
      handleView.mockClear();

      // Simulate item going out of view
      observerCallback([
        {
          isIntersecting: false,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      // Simulate scroll event
      fireEvent.scroll(scrollContainer!);

      // Simulate same item coming into view again after scroll
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      // Should be called again because user has scrolled
      await waitFor(() => {
        expect(handleView).toHaveBeenCalledTimes(1);
        expect(handleView).toHaveBeenCalledWith(mockItems[0], 0);
      });
    });

    it("does not call onView for already viewed items without scroll", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <DateSlotSlider items={mockItems} onView={handleView} />,
      );

      const observerCallback = mockIntersectionObserver.mock.calls[0][0];

      // First, simulate item coming into view (should be called)
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      await waitFor(() => {
        expect(handleView).toHaveBeenCalledTimes(1);
      });

      // Reset the mock
      handleView.mockClear();

      // Simulate item going out of view
      observerCallback([
        {
          isIntersecting: false,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      // Simulate same item coming into view again WITHOUT scroll
      observerCallback([
        {
          isIntersecting: true,
          target: container.querySelector('[role="button"]'),
        },
      ]);

      // Should NOT be called again because user hasn't scrolled and item was already viewed
      await waitFor(() => {
        expect(handleView).not.toHaveBeenCalled();
      });
    });

    it("works without onView callback", () => {
      const { container } = render(<DateSlotSlider items={mockItems} />);

      const observerCallback = mockIntersectionObserver.mock.calls[0][0];

      // Should not throw error when onView is not provided
      expect(() => {
        observerCallback([
          {
            isIntersecting: true,
            target: container.querySelector('[role="button"]'),
          },
        ]);
      }).not.toThrow();
    });
  });
});
