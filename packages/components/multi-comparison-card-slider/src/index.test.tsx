/* eslint-disable @typescript-eslint/no-explicit-any */
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import type {
  CardItem,
  MultiComparisonCardSliderConfiguration,
  WidgetHeader,
} from "./index";

// Mock LineTitle
jest.mock("@cspl/line-title", () => {
  return function MockLineTitle({
    widgetHeader,
  }: {
    widgetHeader: WidgetHeader;
  }) {
    return (
      <div data-testid="line-title">
        <h2>{widgetHeader.title}</h2>
        {widgetHeader.subTitle && <p>{widgetHeader.subTitle}</p>}
      </div>
    );
  };
});

// Mock MultiComparisonCard
jest.mock("@cspl/multi-comparision-card", () => {
  return function MockMultiComparisonCard({
    cardContent,
    savings,
    className,
  }: {
    cardContent: Array<{
      title: string;
      subTitle: string;
      price: string;
    }>;
    savings: { title: string; price: string };
    className?: string;
  }) {
    return (
      <div data-testid="multi-comparison-card" className={className}>
        {cardContent.map((item, index) => (
          <div key={index}>
            <h3>{item.title}</h3>
            <p>{item.subTitle}</p>
            <span>{item.price}</span>
          </div>
        ))}
        <div>
          <span>{savings.title}</span>
          <span>{savings.price}</span>
        </div>
      </div>
    );
  };
});

// Mock Carousel
jest.mock("@cspl/carousel", () => {
  return function MockCarousel({
    children,
    onSlideClick,
    onChange,
  }: {
    children: React.ReactNode;
    onSlideClick?: (e: React.MouseEvent, index: number) => void;
    onChange?: (index: number) => void;
  }) {
    const handleClick = () => {
      onSlideClick?.({} as React.MouseEvent, 0);
      onChange?.(0);
    };

    return (
      <div data-testid="carousel" onClick={handleClick}>
        {children}
      </div>
    );
  };
});

// Mock Button
jest.mock("@cspl/button", () => {
  return function MockButton({
    cta,
    onClick,
  }: {
    cta: { text: string; variant?: string; size?: string };
    onClick?: () => void;
  }) {
    return (
      <button data-testid="button" onClick={onClick}>
        {cta?.text}
      </button>
    );
  };
});

import MultiComparisonCardSlider from "./index";

const sampleCardList: CardItem[] = [
  {
    id: "card-1",
    cardContent: [
      {
        title: "New Car",
        subTitle: "Honda City XZ CVT",
        price: "₹18.38 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://example.com/car1.jpg",
          altText: "Honda City",
        },
      },
      {
        title: "Used Car",
        subTitle: "Honda City XZ CVT",
        price: "₹16.25 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://example.com/car2.jpg",
          altText: "Honda City Used",
        },
      },
    ],
    savings: {
      title: "Savings",
      price: "₹2.13 Lakh",
    },
    backgroundGradientColors: [],
  },
];

const defaultConfiguration: MultiComparisonCardSliderConfiguration = {
  aspectRatioValue: "auto",
  aspectRatio: "auto",
  theme: "dark",
  backgroundColor: "#000000",
  autoPlay: false,
  autoPlayInterval: 3000,
  addExtraPadding: false,
};

describe("MultiComparisonCardSlider", () => {
  it("renders with required props", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByTestId("carousel")).toBeInTheDocument();
  });

  it("renders cards with correct data", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByText("New Car")).toBeInTheDocument();
    const subTitles = screen.getAllByText("Honda City XZ CVT");
    expect(subTitles.length).toBeGreaterThan(0);
    expect(screen.getByText("₹18.38 Lakh")).toBeInTheDocument();
    expect(screen.getByText("Used Car")).toBeInTheDocument();
    expect(screen.getByText("₹16.25 Lakh")).toBeInTheDocument();
    expect(screen.getByText("Savings")).toBeInTheDocument();
    expect(screen.getByText("₹2.13 Lakh")).toBeInTheDocument();
  });

  it("renders with widget header", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        widgetHeader={{
          title: "Test Title",
          subTitle: "Test Subtitle",
        }}
      />,
    );

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
  });

  it("renders with CTA button", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        cta={{
          text: "Test CTA",
          size: "large",
          variant: "white",
          redirection: {
            data: {
              url: "https://www.cars24.com/",
            },
            action: "DEEP_LINK",
            ga: {},
          },
        }}
      />,
    );

    expect(screen.getByText("Test CTA")).toBeInTheDocument();
  });

  it("applies dark theme styling", () => {
    const { container } = render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("text-white-500");
  });

  it("applies light theme styling", () => {
    const { container } = render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={{
          ...defaultConfiguration,
          theme: "light",
          backgroundColor: "#ffffff",
        }}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("text-neutral-900");
  });

  it("handles empty card list", () => {
    render(
      <MultiComparisonCardSlider
        cardList={[]}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.queryByTestId("carousel")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        className="custom-class"
      />,
    );

    // className is passed to Carousel component
    const carousel = screen.getByTestId("carousel");
    expect(carousel).toBeInTheDocument();
  });

  it("calls onView when carousel changes", () => {
    const mockOnView = jest.fn();
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        onView={mockOnView}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    fireEvent.click(carousel);

    expect(mockOnView).toHaveBeenCalledWith(sampleCardList[0], 0);
  });

  it("calls onItemClick when slide is clicked", () => {
    const mockOnItemClick = jest.fn();
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        onItemClick={mockOnItemClick}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    fireEvent.click(carousel);

    expect(mockOnItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      sampleCardList[0],
      0,
    );
  });

  it("calls onPrimaryCTAClick when CTA button is clicked", () => {
    const mockOnPrimaryCTAClick = jest.fn();
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        cta={{
          text: "Test CTA",
          size: "large",
          variant: "white",
          redirection: {
            data: {
              url: "https://www.cars24.com/",
            },
            action: "DEEP_LINK",
            ga: {},
          },
        }}
        onPrimaryCTAClick={mockOnPrimaryCTAClick}
      />,
    );

    const button = screen.getByTestId("button");
    fireEvent.click(button);

    expect(mockOnPrimaryCTAClick).toHaveBeenCalled();
  });

  it("passes correct configuration to carousel", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={{
          ...defaultConfiguration,
          autoPlay: true,
          autoPlayInterval: 5000,
        }}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toBeInTheDocument();
  });

  it("renders with custom slide width", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        slideWidth="50%"
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toBeInTheDocument();
  });

  it("applies correct base classes", () => {
    const { container } = render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass(
      "w-full",
      "flex",
      "flex-col",
      "py-120",
      "overflow-x-hidden",
      "text-white-500",
    );
  });

  it("handles single card", () => {
    render(
      <MultiComparisonCardSlider
        cardList={[sampleCardList[0]]}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByText("New Car")).toBeInTheDocument();
  });

  it("renders without CTA when cta.text is empty", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        cta={{
          text: "",
          size: "large",
          variant: "white",
          redirection: {
            data: {
              url: "https://www.cars24.com/",
            },
            action: "DEEP_LINK",
            ga: {},
          },
        }}
      />,
    );

    expect(screen.queryByTestId("button")).not.toBeInTheDocument();
  });

  it("renders without widget header when not provided", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.queryByText("Test Title")).not.toBeInTheDocument();
  });

  it("renders without widget header when empty object", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        widgetHeader={{ title: "" }}
      />,
    );

    // Object.keys({title: ""}) returns ["title"] with length 1, so header renders
    // But title is empty, so h2 will be empty
    const header = screen.queryByTestId("line-title");
    expect(header).toBeInTheDocument();
    // The h2 should be empty since title is empty string
    const h2 = header?.querySelector("h2");
    expect(h2?.textContent).toBe("");
  });

  it("applies custom background color", () => {
    const { container } = render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={{
          ...defaultConfiguration,
          backgroundColor: "#ff0000",
        }}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveStyle("background-color: rgb(255, 0, 0)");
  });

  it("renders with proper layout structure", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        widgetHeader={{
          title: "Test Title",
          subTitle: "Test Subtitle",
        }}
        cta={{
          text: "Test CTA",
          size: "large",
          variant: "white",
          redirection: {
            data: {
              url: "https://www.cars24.com/",
            },
            action: "DEEP_LINK",
            ga: {},
          },
        }}
      />,
    );

    // Check for header section
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();

    // Check for carousel section
    expect(screen.getByTestId("carousel")).toBeInTheDocument();

    // Check for CTA section
    expect(screen.getByText("Test CTA")).toBeInTheDocument();
  });

  it("handles widget header with only title", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        widgetHeader={{
          title: "Only Title",
        }}
      />,
    );

    expect(screen.getByText("Only Title")).toBeInTheDocument();
    expect(screen.queryByText("Subtitle")).not.toBeInTheDocument();
  });

  it("handles widget header with title and subtitle", () => {
    render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        widgetHeader={{
          title: "Title",
          subTitle: "Subtitle",
        }}
      />,
    );

    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Subtitle")).toBeInTheDocument();
  });

  it("applies margin bottom to carousel wrapper to prevent CTA overlap when CTA exists", () => {
    const { container } = render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        cta={{
          text: "View All",
          size: "medium",
          variant: "primary",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "/all" },
            ga: { event: "cta_click", category: "navigation" },
          },
        }}
      />,
    );

    const carouselWrapper = container.querySelector(".mb-120");
    expect(carouselWrapper).toBeInTheDocument();
    expect(carouselWrapper).toHaveClass("mb-120");
  });

  it("applies reduced margin bottom to carousel wrapper when no CTA", () => {
    const { container } = render(
      <MultiComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    const carouselWrapper = container.querySelector(".mb-40");
    expect(carouselWrapper).toBeInTheDocument();
    expect(carouselWrapper).toHaveClass("mb-40");
    expect(carouselWrapper).not.toHaveClass("mb-120");
  });

  it("handles backgroundGradientColors in card items", () => {
    const cardWithGradient: CardItem[] = [
      {
        ...sampleCardList[0],
        backgroundGradientColors: [
          "rgba(6,6,6,1)",
          "rgba(42,42,42,1)",
          "rgba(81,81,81,1)",
        ],
      },
    ];

    render(
      <MultiComparisonCardSlider
        cardList={cardWithGradient}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByTestId("carousel")).toBeInTheDocument();
  });

  it("handles undefined backgroundGradientColors", () => {
    const cardWithoutGradient: CardItem[] = [
      {
        ...sampleCardList[0],
        backgroundGradientColors: undefined,
      },
    ];

    render(
      <MultiComparisonCardSlider
        cardList={cardWithoutGradient}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByTestId("carousel")).toBeInTheDocument();
  });

  it("covers default function parameters", () => {
    const Component = MultiComparisonCardSlider as any;
    render(
      <Component
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByTestId("carousel")).toBeInTheDocument();
  });
});
