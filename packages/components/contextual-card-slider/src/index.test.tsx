import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import React from "react";
import type { ContextualCardSliderProps } from "./index";
import ContextualCardSlider from "./index";

// Mock the Slider component since it's external
jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    cardsPerView,
  }: {
    children: React.ReactNode;
    cardsPerView: number;
  }) {
    return (
      <div data-testid="slider" data-cards-per-view={cardsPerView}>
        {children}
      </div>
    );
  };
});

// Mock the ContextualCard component
jest.mock("@cspl/contextual-card", () => {
  return function MockContextualCard(props: {
    id: string;
    title: string;
    buName: string;
  }) {
    return (
      <div data-testid="contextual-card" data-card-id={props.id}>
        <span>{props.title}</span>
        <span>{props.buName}</span>
      </div>
    );
  };
});

// Mock data matching the contract
const mockSliderProps: ContextualCardSliderProps = {
  configuration: {
    backgroundColor: "rgba(58, 44, 203, 1)",
  },
  items: [
    {
      id: "1",
      media: {
        url: "https://example.com/car1.jpg",
        alt: "Car 1",
      },
      leftBadge: {
        iconBackgroundColor: "rgba(42, 107, 74, 1)",
        icon: "currency-rupee",
        text: "5.5 Lakh",
      },
      buName: "BUY USED CAR",
      buColor: "rgba(78, 24, 141, 1)",
      title: "Test drive scheduled",
      subTitle: "2022 Skoda Kodiak",
      badges: [
        {
          id: "1",
          title: "Verified",
        },
      ],
      cta: {
        text: "Test drive details",
        redirection: {},
      },
    },
    {
      id: "2",
      media: {
        url: "https://example.com/car2.jpg",
      },
      leftBadge: {
        iconBackgroundColor: "rgba(220, 38, 127, 1)",
        icon: "currency-rupee",
        text: "12.5 Lakh",
      },
      buName: "SELL YOUR CAR",
      buColor: "rgba(220, 38, 127, 1)",
      title: "Car inspection completed",
      subTitle: "2021 Honda City",
      badges: [],
      cta: {
        text: "Get Best Price",
        redirection: {},
      },
    },
  ],
};

describe("ContextualCardSlider", () => {
  it("renders the slider container with correct styling", () => {
    const { container } = render(<ContextualCardSlider {...mockSliderProps} />);
    const sliderContainer = container.firstChild as HTMLElement;

    expect(sliderContainer).toHaveClass("w-full", "pt-5", "px-3", "pb-3.5");
    expect(sliderContainer).toHaveStyle({
      backgroundColor: "rgba(58, 44, 203, 1)",
    });
  });

  it("renders the Slider component with correct cardsPerView", () => {
    render(<ContextualCardSlider {...mockSliderProps} />);
    const slider = screen.getByTestId("slider");

    expect(slider).toBeInTheDocument();
    expect(slider).toHaveAttribute("data-cards-per-view", "1.15");
  });

  it("renders all card items", () => {
    render(<ContextualCardSlider {...mockSliderProps} />);

    expect(screen.getAllByTestId("contextual-card")).toHaveLength(2);
    expect(screen.getByText("Test drive scheduled")).toBeInTheDocument();
    expect(screen.getByText("Car inspection completed")).toBeInTheDocument();
    expect(screen.getByText("BUY USED CAR")).toBeInTheDocument();
    expect(screen.getByText("SELL YOUR CAR")).toBeInTheDocument();
  });

  it("passes correct props to ContextualCard components", () => {
    render(<ContextualCardSlider {...mockSliderProps} />);

    const cards = screen.getAllByTestId("contextual-card");
    expect(cards[0]).toHaveAttribute("data-card-id", "1");
    expect(cards[1]).toHaveAttribute("data-card-id", "2");
  });

  it("renders with correct background color from configuration", () => {
    const customConfig = {
      ...mockSliderProps,
      configuration: {
        backgroundColor: "rgba(255, 0, 0, 1)",
      },
    };
    const { container } = render(<ContextualCardSlider {...customConfig} />);
    const sliderContainer = container.firstChild as HTMLElement;

    expect(sliderContainer).toHaveStyle({
      backgroundColor: "rgba(255, 0, 0, 1)",
    });
  });

  it("renders with single item", () => {
    const singleItemProps: ContextualCardSliderProps = {
      ...mockSliderProps,
      items: [mockSliderProps.items[0]],
    };

    render(<ContextualCardSlider {...singleItemProps} />);

    expect(screen.getAllByTestId("contextual-card")).toHaveLength(1);
    expect(screen.getByText("Test drive scheduled")).toBeInTheDocument();
  });

  it("renders with empty items array", () => {
    const emptyItemsProps: ContextualCardSliderProps = {
      ...mockSliderProps,
      items: [],
    };

    render(<ContextualCardSlider {...emptyItemsProps} />);

    expect(screen.queryAllByTestId("contextual-card")).toHaveLength(0);
    expect(screen.getByTestId("slider")).toBeInTheDocument();
  });

  it("applies different background colors", () => {
    const customColorProps: ContextualCardSliderProps = {
      ...mockSliderProps,
      configuration: {
        backgroundColor: "rgba(255, 0, 0, 1)",
      },
    };

    const { container } = render(
      <ContextualCardSlider {...customColorProps} />,
    );
    const sliderContainer = container.firstChild as HTMLElement;

    expect(sliderContainer).toHaveStyle({
      backgroundColor: "rgba(255, 0, 0, 1)",
    });
  });
});
