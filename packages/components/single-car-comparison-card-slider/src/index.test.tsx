import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import type {
  CTA,
  CardItem,
  SingleCarComparisonCardSliderConfiguration,
  WidgetHeader,
} from "./index";

// Mock LineTitle
const mockLineTitle = jest.fn((props) => {
  React.useEffect(() => {
    if (props.onLinkClick) {
      props.onLinkClick();
    }
  }, [props]);

  const { widgetHeader } = props;

  return (
    <div>
      {widgetHeader?.title && <h2>{widgetHeader.title}</h2>}
      {widgetHeader?.subTitle && <p>{widgetHeader.subTitle}</p>}
      {widgetHeader?.description && <p>{widgetHeader.description}</p>}
      {(widgetHeader?.badge || widgetHeader?.tag) && (
        <span>
          {widgetHeader.badge?.text || widgetHeader.badge || widgetHeader.tag}
        </span>
      )}
      {widgetHeader?.cta && (
        <a href="#" onClick={props.onLinkClick}>
          {widgetHeader.cta.text}
        </a>
      )}
    </div>
  );
});

jest.mock("@cspl/line-title", () => ({
  __esModule: true,
  default: mockLineTitle,
}));

// Mock SingleCarComparisonCard
jest.mock("@cspl/single-car-comparison-card", () => {
  return function MockSingleCarComparisonCard({
    title,
    description,
  }: {
    title: string;
    description: string;
  }) {
    return (
      <div data-testid="single-car-comparison-card">
        <h3>{title}</h3>
        <p>{description}</p>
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
jest.mock("../../button/src", () => {
  const MockButton = ({
    cta,
    onClick,
    className,
    ...props
  }: {
    cta: { text: string; variant?: string; size?: string };
    onClick?: () => void;
    className?: string;
    [key: string]: unknown;
  }) => {
    const { text } = cta;
    return (
      <button onClick={onClick} className={className} {...props}>
        {text}
      </button>
    );
  };
  MockButton.displayName = "MockButton";
  return MockButton;
});

import SingleCarComparisonCardSlider from "./index";

const sampleCardList: CardItem[] = [
  {
    id: "card-1",
    title: "Audi A4 2020",
    description: "5 years ownership cost",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl: "https://example.com/audi.jpg",
      altText: "Audi A4 2020",
    },
    comparison: {
      title: "You can save up to",
      price: "₹30 Lakh",
    },
    cardContent: [
      {
        title: "New Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹6.7 Cr",
        },
        values: [
          {
            title: "On road price",
            value: "₹53.7 Lakh",
          },
        ],
        type: "bad" as const,
      },
    ],
    backgroundGradientColors: [],
    redirection: {
      data: {},
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
];

const defaultConfiguration: SingleCarComparisonCardSliderConfiguration = {
  aspectRatioValue: "auto",
  aspectRatio: "auto",
  theme: "dark",
  backgroundColor: "black",
  autoPlay: false,
  autoPlayInterval: 3000,
  addExtraPadding: false,
};

describe("SingleCarComparisonCardSlider", () => {
  beforeEach(() => {
    jest.clearAllTimers();
  });

  it("renders with required props", () => {
    render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByTestId("carousel")).toBeInTheDocument();
  });

  it("renders cards correctly", () => {
    render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    expect(screen.getByText("Audi A4 2020")).toBeInTheDocument();
    expect(screen.getByText("5 years ownership cost")).toBeInTheDocument();
  });

  it("renders with widget header", () => {
    const widgetHeader: WidgetHeader = {
      title: "Test Title",
      subTitle: "Test Subtitle",
    };

    render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        widgetHeader={widgetHeader}
      />,
    );

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
  });

  it("renders with CTA button", () => {
    const cta: CTA = {
      text: "Test CTA",
      size: "large",
      variant: "white",
      redirection: {
        data: {},
        action: "DEEP_LINK",
        ga: {},
      },
    };

    render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        cta={cta}
      />,
    );

    expect(screen.getByText("Test CTA")).toBeInTheDocument();
  });

  it("handles empty card list", () => {
    const { container } = render(
      <SingleCarComparisonCardSlider
        cardList={[]}
        configuration={defaultConfiguration}
      />,
    );

    expect(container.firstChild).toBeNull();
  });

  it("calls onView when carousel changes", () => {
    const mockOnView = jest.fn();
    render(
      <SingleCarComparisonCardSlider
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
      <SingleCarComparisonCardSlider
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
    const cta: CTA = {
      text: "Test CTA",
      size: "large",
      variant: "white",
      redirection: {
        data: {},
        action: "DEEP_LINK",
        ga: {},
      },
    };

    render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
        cta={cta}
        onPrimaryCTAClick={mockOnPrimaryCTAClick}
      />,
    );

    const button = screen.getByText("Test CTA");
    fireEvent.click(button);

    expect(mockOnPrimaryCTAClick).toHaveBeenCalled();
  });

  it("applies dark theme styling", () => {
    const { container } = render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={defaultConfiguration}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("text-white-500");
  });

  it("applies light theme styling", () => {
    const lightConfig = {
      ...defaultConfiguration,
      theme: "light" as const,
      backgroundColor: "white",
    };

    const { container } = render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={lightConfig}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("text-neutral-900");
  });

  it("applies custom background color", () => {
    const { container } = render(
      <SingleCarComparisonCardSlider
        cardList={sampleCardList}
        configuration={{
          ...defaultConfiguration,
          backgroundColor: "#ff0000",
        }}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveStyle("background-color: #ff0000");
  });
});
