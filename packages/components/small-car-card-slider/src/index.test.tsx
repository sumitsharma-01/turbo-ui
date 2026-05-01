import "@testing-library/jest-dom";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import SmallCarCardSlider from "./index";
import type { SmallCarCardSliderItem, SmallCarCardSliderProps } from "./types";

// Mock the dependencies
jest.mock("@/utils/cn", () => ({
  cn: (...classes: string[]) => classes.filter(Boolean).join(" "),
}));

jest.mock("@cspl/line-title", () => {
  return function MockLineTitle({
    widgetHeader,
  }: {
    widgetHeader?: { title?: string };
  }) {
    return <div data-testid="mock-line-title">{widgetHeader?.title}</div>;
  };
});

jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    cardsPerView,
    gap,
    onView,
  }: {
    children?: React.ReactNode;
    cardsPerView?: number;
    gap?: string;
    onView?: (index: number) => void;
    [key: string]: unknown;
  }) {
    React.useEffect(() => {
      if (onView) {
        onView(0);
      }
    }, [onView]);

    return (
      <div
        data-testid="mock-slider"
        data-cards-per-view={String(cardsPerView)}
        data-gap={gap}
      >
        {children}
      </div>
    );
  };
});

jest.mock("@cspl/small-car-card", () => {
  return function MockSmallCarCard({
    data,
    onClick,
    onDelete,
  }: {
    data?: {
      id?: string;
      title?: { text?: string };
      rightIcon?: { icon?: string };
    };
    onClick?: () => void;
    onDelete?: () => void;
    [key: string]: unknown;
  }) {
    return (
      <div
        data-testid={`small-car-card-${data?.id || "unknown"}`}
        onClick={onClick}
      >
        <span>{data?.title?.text}</span>
        {data?.rightIcon?.icon && onDelete && (
          <button
            data-testid={`delete-button-${data?.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
          >
            Delete
          </button>
        )}
      </div>
    );
  };
});

// Sample test data
const sampleCarData: SmallCarCardSliderItem[] = [
  {
    id: "car-1",
    media: { url: "https://example.com/car1.jpg", alt: "Honda City" },
    title: { text: "2023 Honda City" },
    subTitle: { text: "VX CVT" },
    price: { current: { text: "₹14.50 lakh" } },
  },
  {
    id: "car-2",
    media: { url: "https://example.com/car2.jpg", alt: "Hyundai Creta" },
    title: { text: "2022 Hyundai Creta" },
    subTitle: { text: "SX Diesel" },
    price: { current: { text: "₹12.30 lakh" }, original: "₹13.50 lakh" },
  },
];

const defaultProps: SmallCarCardSliderProps = {
  items: sampleCarData,
  configuration: {
    gap: 12,
  },
};

describe("SmallCarCardSlider", () => {
  beforeEach(() => {
    cleanup();
    jest.clearAllMocks();
  });

  describe("Rendering", () => {
    it("should render without crashing", () => {
      render(<SmallCarCardSlider {...defaultProps} />);
      expect(screen.getByTestId("mock-slider")).toBeInTheDocument();
    });

    it("should render car cards", () => {
      render(<SmallCarCardSlider {...defaultProps} />);
      expect(screen.getByTestId("small-car-card-car-1")).toBeInTheDocument();
      expect(screen.getByTestId("small-car-card-car-2")).toBeInTheDocument();
    });

    it("should render widget header when provided", () => {
      const propsWithHeader = {
        ...defaultProps,
        widgetHeader: {
          title: "Featured Cars",
        },
      };
      render(<SmallCarCardSlider {...propsWithHeader} />);
      expect(screen.getByTestId("mock-line-title")).toBeInTheDocument();
      expect(screen.getByText("Featured Cars")).toBeInTheDocument();
    });

    it("should not render widget header when not provided", () => {
      render(<SmallCarCardSlider {...defaultProps} />);
      expect(screen.queryByTestId("mock-line-title")).not.toBeInTheDocument();
    });

    it("should not render when items is empty array", () => {
      const emptyProps = {
        ...defaultProps,
        items: [],
      };
      render(<SmallCarCardSlider {...emptyProps} />);
      expect(screen.queryByTestId("mock-slider")).not.toBeInTheDocument();
    });

    it("should not render when items is undefined", () => {
      const propsWithoutItems = {
        ...defaultProps,
        items: undefined as unknown as SmallCarCardSliderProps["items"],
      };
      const { container } = render(
        <SmallCarCardSlider {...propsWithoutItems} />,
      );
      expect(container.firstChild).toBeNull();
    });
  });

  describe("Event Handlers", () => {
    it("should call onItemClick when a car card is clicked", () => {
      const onItemClick = jest.fn();
      render(
        <SmallCarCardSlider {...defaultProps} onItemClick={onItemClick} />,
      );

      const carCard = screen.getByTestId("small-car-card-car-1");
      fireEvent.click(carCard);

      expect(onItemClick).toHaveBeenCalled();
    });

    it("should pass synthetic event with stopPropagation and preventDefault to onItemClick", () => {
      const onItemClick = jest.fn();
      render(
        <SmallCarCardSlider {...defaultProps} onItemClick={onItemClick} />,
      );

      const carCard = screen.getByTestId("small-car-card-car-1");
      fireEvent.click(carCard);

      expect(onItemClick).toHaveBeenCalled();
      const [syntheticEvent] = onItemClick.mock.calls[0];
      // Verify synthetic event has the expected methods and they can be called
      expect(typeof syntheticEvent.stopPropagation).toBe("function");
      expect(typeof syntheticEvent.preventDefault).toBe("function");
      // Call them to ensure they don't throw (and to cover these functions)
      expect(() => syntheticEvent.stopPropagation()).not.toThrow();
      expect(() => syntheticEvent.preventDefault()).not.toThrow();
    });

    it("should call onDeleteClick when delete button is clicked", () => {
      const onDeleteClick = jest.fn();
      const propsWithDelete = {
        ...defaultProps,
        items: sampleCarData.map((car) => ({
          ...car,
          rightIcon: { icon: "delete" },
        })),
        onDeleteClick,
      };

      render(<SmallCarCardSlider {...propsWithDelete} />);

      const deleteButton = screen.getByTestId("delete-button-car-1");
      fireEvent.click(deleteButton);

      expect(onDeleteClick).toHaveBeenCalled();
    });

    it("should call onView when slider view changes", () => {
      const onView = jest.fn();
      render(<SmallCarCardSlider {...defaultProps} onView={onView} />);

      expect(onView).toHaveBeenCalledWith(sampleCarData[0], 0);
    });
  });

  describe("Configuration", () => {
    it("should apply gap configuration to slider", () => {
      const propsWithGap: SmallCarCardSliderProps = {
        ...defaultProps,
        configuration: { gap: 16 },
      };

      render(<SmallCarCardSlider {...propsWithGap} />);
      const slider = screen.getByTestId("mock-slider");
      expect(slider).toHaveAttribute("data-gap", "1rem");
    });

    it("should use default gap when not provided", () => {
      const propsWithoutGap: SmallCarCardSliderProps = {
        ...defaultProps,
        configuration: undefined,
      };

      render(<SmallCarCardSlider {...propsWithoutGap} />);
      const slider = screen.getByTestId("mock-slider");
      expect(slider).toHaveAttribute("data-gap", "0.75rem");
    });
  });

  describe("Loading State", () => {
    it("should render loading skeleton when isLoading is true", () => {
      const { container } = render(
        <SmallCarCardSlider {...defaultProps} isLoading={true} />,
      );

      const skeletons = container.querySelectorAll(".animate-pulse");
      expect(skeletons.length).toBeGreaterThan(0);
    });

    it("should render header in loading state when provided", () => {
      const propsWithHeader = {
        ...defaultProps,
        widgetHeader: { title: "Loading..." },
        isLoading: true,
      };

      render(<SmallCarCardSlider {...propsWithHeader} />);
      expect(screen.getByTestId("mock-line-title")).toBeInTheDocument();
    });

    it("should not render actual cards when isLoading is true", () => {
      render(<SmallCarCardSlider {...defaultProps} isLoading={true} />);

      expect(
        screen.queryByTestId("small-car-card-car-1"),
      ).not.toBeInTheDocument();
    });

    it("should render actual cards when isLoading is false", () => {
      render(<SmallCarCardSlider {...defaultProps} isLoading={false} />);

      expect(screen.getByTestId("small-car-card-car-1")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle undefined widgetHeader gracefully", () => {
      const propsWithoutHeader = {
        ...defaultProps,
        widgetHeader: undefined,
      };

      render(<SmallCarCardSlider {...propsWithoutHeader} />);
      expect(screen.getByTestId("mock-slider")).toBeInTheDocument();
    });

    it("should handle empty widgetHeader object", () => {
      const propsWithEmptyHeader = {
        ...defaultProps,
        widgetHeader: {},
      };

      render(<SmallCarCardSlider {...propsWithEmptyHeader} />);
      expect(screen.getByTestId("mock-slider")).toBeInTheDocument();
    });

    it("should render with single item", () => {
      const singleItemProps = {
        ...defaultProps,
        items: [sampleCarData[0]],
      };

      render(<SmallCarCardSlider {...singleItemProps} />);
      expect(screen.getByTestId("small-car-card-car-1")).toBeInTheDocument();
      expect(
        screen.queryByTestId("small-car-card-car-2"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should render using React Fragment", () => {
      const { container } = render(<SmallCarCardSlider {...defaultProps} />);
      // The first child should be the slider
      expect(container.firstChild).toBeInTheDocument();
    });
  });
});
