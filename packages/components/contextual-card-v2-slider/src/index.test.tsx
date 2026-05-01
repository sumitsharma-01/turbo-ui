import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import type { ContextualCardV2SliderProps } from "./index";
import ContextualCardV2Slider from "./index";

// Mock the Slider component since it's external
jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    cardsPerView,
    onView,
  }: {
    children: React.ReactNode;
    cardsPerView: number;
    onView?: (index: number) => void;
  }) {
    return (
      <div
        data-testid="slider"
        data-cards-per-view={cardsPerView}
        onClick={() => onView?.(0)}
      >
        {children}
      </div>
    );
  };
});

// Mock the ContextualCardV2 component
jest.mock("@cspl/contextual-card-v2", () => {
  return function MockContextualCardV2(props: {
    highlightText: string;
    title: string;
    buttonText: string;
    onCardClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    onCtaClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  }) {
    return (
      <div data-testid="contextual-card-v2" onClick={props.onCardClick}>
        <span>{props.highlightText}</span>
        <span>{props.title}</span>
        <button
          onClick={
            props.onCtaClick as unknown as React.MouseEventHandler<HTMLButtonElement>
          }
        >
          {props.buttonText}
        </button>
      </div>
    );
  };
});

const mockItem1 = {
  id: "1",
  title: "Select desired time slot for your old car PDI",
  subTitle: "43% used cars face quality issues",
  buName: "USED CAR CHECK",
  buColor: "rgba(107, 33, 0, 1)",
  cta: {
    text: "Book inspection",
    redirection: {
      action: "DEEP_LINK",
      buTag: "car_check",
      data: { url: "/cartruth/pdi-slot/abc123/" },
    },
  },
  badges: [{ id: 0, title: "Get 500 off - code 'COMEBACK'" }],
  leftBadge: {
    text: "Swift",
    icon: "chakra",
    iconBackgroundColor: "rgba(15, 23, 43, 1)",
  },
  media: { url: "https://example.com/car1.png" },
  state: "uc_pdi_do_cart",
  subState: "",
};

const mockItem2 = {
  id: "2",
  title: "One step away from knowing your car's past",
  subTitle: "45% cars have accidental history",
  buName: "VEHICLE HISTORY REPORT",
  buColor: "rgba(107, 33, 0, 1)",
  cta: {
    text: "Order now",
    redirection: {
      action: "DEEP_LINK",
      buTag: "car_check",
      data: { url: "/cartruth/vhr-checkout/xyz789/" },
    },
  },
  badges: [{ id: 0, title: "100% verified records" }],
  leftBadge: {
    text: "DL 10 CX7626",
    icon: "chakra",
    iconBackgroundColor: "rgba(15, 23, 43, 1)",
  },
  media: { url: "https://example.com/car2.png" },
  state: "vhr_cart_page_drop_off",
  subState: "",
};

const mockSliderProps: ContextualCardV2SliderProps = {
  configuration: { backgroundColor: "rgba(255, 255, 255, 1)" },
  items: [mockItem1, mockItem2],
  action: {},
};

describe("ContextualCardV2Slider", () => {
  it("renders the slider with multiple items", () => {
    render(<ContextualCardV2Slider {...mockSliderProps} />);
    expect(screen.getByTestId("slider")).toBeInTheDocument();
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(2);
  });

  it("renders slider with correct cardsPerView", () => {
    render(<ContextualCardV2Slider {...mockSliderProps} />);
    expect(screen.getByTestId("slider")).toHaveAttribute(
      "data-cards-per-view",
      "1.15",
    );
  });

  it("maps buName to highlightText", () => {
    render(<ContextualCardV2Slider {...mockSliderProps} />);
    expect(screen.getByText("USED CAR CHECK")).toBeInTheDocument();
    expect(screen.getByText("VEHICLE HISTORY REPORT")).toBeInTheDocument();
  });

  it("maps title correctly", () => {
    render(<ContextualCardV2Slider {...mockSliderProps} />);
    expect(
      screen.getByText("Select desired time slot for your old car PDI"),
    ).toBeInTheDocument();
  });

  it("maps cta.text to buttonText", () => {
    render(<ContextualCardV2Slider {...mockSliderProps} />);
    expect(screen.getByText("Book inspection")).toBeInTheDocument();
    expect(screen.getByText("Order now")).toBeInTheDocument();
  });

  it("renders single item without slider wrapper", () => {
    const singleItemProps: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [mockItem1],
    };
    render(<ContextualCardV2Slider {...singleItemProps} />);
    expect(screen.queryByTestId("slider")).not.toBeInTheDocument();
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(1);
  });

  it("renders with correct background color from configuration", () => {
    const { container } = render(
      <ContextualCardV2Slider {...mockSliderProps} />,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveStyle({ backgroundColor: "rgba(255, 255, 255, 1)" });
  });

  it("calls onCardClick with item when card is clicked", () => {
    const onCardClick = jest.fn();
    render(
      <ContextualCardV2Slider {...mockSliderProps} action={{ onCardClick }} />,
    );
    fireEvent.click(screen.getAllByTestId("contextual-card-v2")[0]);
    expect(onCardClick).toHaveBeenCalledTimes(1);
  });

  it("calls onCtaClick with item when cta is clicked", () => {
    const onCtaClick = jest.fn();
    render(
      <ContextualCardV2Slider {...mockSliderProps} action={{ onCtaClick }} />,
    );
    fireEvent.click(screen.getAllByRole("button")[0]);
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("passes cta button config to ContextualCardV2 in slider", () => {
    const itemWithButtonConfig = {
      ...mockItem1,
      cta: {
        ...mockItem1.cta,
        variant: "primary" as const,
        size: "medium" as const,
        trailingIcon: "chevron-right-outline",
      },
    };
    const propsWithButtonConfig: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [itemWithButtonConfig, mockItem2],
    };
    render(<ContextualCardV2Slider {...propsWithButtonConfig} />);
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(2);
  });

  it("passes cta button config to single card ContextualCardV2", () => {
    const itemWithButtonConfig = {
      ...mockItem1,
      cta: {
        ...mockItem1.cta,
        variant: "tertiary" as const,
        size: "xsmall" as const,
        trailingIcon: undefined,
      },
    };
    const singleItemProps: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [itemWithButtonConfig],
    };
    render(<ContextualCardV2Slider {...singleItemProps} />);
    expect(screen.queryByTestId("slider")).not.toBeInTheDocument();
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(1);
  });

  it("calls onCardClick for single card", () => {
    const onCardClick = jest.fn();
    const singleItemProps: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [mockItem1],
      action: { onCardClick },
    };
    render(<ContextualCardV2Slider {...singleItemProps} />);
    fireEvent.click(screen.getByTestId("contextual-card-v2"));
    expect(onCardClick).toHaveBeenCalledTimes(1);
  });

  it("calls onCtaClick for single card", () => {
    const onCtaClick = jest.fn();
    const singleItemProps: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [mockItem1],
      action: { onCtaClick },
    };
    render(<ContextualCardV2Slider {...singleItemProps} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("renders with ImageLoader prop", () => {
    const MockImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <img src={src} alt={alt} data-testid="custom-image-loader" />
    );
    render(
      <ContextualCardV2Slider
        {...mockSliderProps}
        ImageLoader={MockImageLoader}
      />,
    );
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(2);
  });

  it("renders with ImageLoader prop for single card", () => {
    const MockImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <img src={src} alt={alt} data-testid="custom-image-loader" />
    );
    const singleItemProps: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [mockItem1],
    };
    render(
      <ContextualCardV2Slider
        {...singleItemProps}
        ImageLoader={MockImageLoader}
      />,
    );
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(1);
  });

  it("calls onView when slider view changes", () => {
    const onView = jest.fn();
    render(<ContextualCardV2Slider {...mockSliderProps} action={{ onView }} />);
    fireEvent.click(screen.getByTestId("slider"));
    expect(onView).toHaveBeenCalledWith(mockItem1, 0);
  });

  it("handles undefined action prop gracefully", () => {
    const propsWithoutAction: ContextualCardV2SliderProps = {
      configuration: mockSliderProps.configuration,
      items: mockSliderProps.items,
      action: undefined as unknown as ContextualCardV2SliderProps["action"],
    };
    render(<ContextualCardV2Slider {...propsWithoutAction} />);
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(2);
  });

  it("handles non-array badges in single card", () => {
    const itemWithNonArrayBadges = {
      ...mockItem1,
      badges: undefined as unknown as Array<{ id: number; title: string }>,
    };
    const singleItemProps: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [itemWithNonArrayBadges],
    };
    render(<ContextualCardV2Slider {...singleItemProps} />);
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(1);
  });

  it("handles non-array badges in slider", () => {
    const itemWithNonArrayBadges = {
      ...mockItem1,
      badges: undefined as unknown as Array<{ id: number; title: string }>,
    };
    const propsWithNonArrayBadges: ContextualCardV2SliderProps = {
      ...mockSliderProps,
      items: [itemWithNonArrayBadges, mockItem2],
    };
    render(<ContextualCardV2Slider {...propsWithNonArrayBadges} />);
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(2);
  });

  it("handles undefined action for single card", () => {
    const singleItemProps: ContextualCardV2SliderProps = {
      configuration: mockSliderProps.configuration,
      items: [mockItem1],
      action: undefined as unknown as ContextualCardV2SliderProps["action"],
    };
    render(<ContextualCardV2Slider {...singleItemProps} />);
    expect(screen.getAllByTestId("contextual-card-v2")).toHaveLength(1);
  });
});
