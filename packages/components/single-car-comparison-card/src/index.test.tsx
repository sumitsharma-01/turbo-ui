import React from "react";
import { render, screen } from "@testing-library/react";
import SingleCarComparisonCard from "./index";
import type { CardContentData } from "./types";

// Mock the Slotmain component
jest.mock("./Slotmain", () => ({
  Slotmain: ({
    className,
    imageUrl,
    imageAlt,
  }: {
    className?: string;
    imageUrl?: string;
    imageAlt?: string;
  }) => {
    const finalAltText = imageAlt || "Car image";
    return (
      <div data-testid="slotmain" className={className}>
        {imageUrl ? (
          <img src={imageUrl} alt={finalAltText} />
        ) : (
          <span>Placeholder</span>
        )}
      </div>
    );
  },
}));

// Mock the Column component
jest.mock("./column", () => ({
  Column: ({
    title,
    finalPrice,
    className,
  }: {
    title: string;
    finalPrice?: { value: string };
    className?: string;
  }) => (
    <div data-testid="column" className={className}>
      <div>{title}</div>
      <div>{finalPrice?.value}</div>
    </div>
  ),
}));

// Mock the icons
jest.mock("./icons", () => ({
  ArrowLeftIcon: ({ className }: { className?: string }) => (
    <div data-testid="arrow-left" className={className} />
  ),
  ArrowRightIcon: ({ className }: { className?: string }) => (
    <div data-testid="arrow-right" className={className} />
  ),
  LaurelBranchLeftIcon: ({ className }: { className?: string }) => (
    <div data-testid="laurel-left" className={className} />
  ),
  LaurelBranchRightIcon: ({ className }: { className?: string }) => (
    <div data-testid="laurel-right" className={className} />
  ),
}));

const sampleCardContent: CardContentData[] = [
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
      {
        title: "Insurance",
        value: "₹1.8L",
      },
      {
        title: "Maintenance",
        value: "₹1.2L",
      },
    ],
    type: "bad",
  },
  {
    title: "Used Car",
    finalPrice: {
      icon: "",
      color: "#FF6467",
      value: "₹4.2 Cr",
    },
    values: [
      {
        title: "On road price",
        value: "₹35.2 Lakh",
      },
      {
        title: "Insurance",
        value: "₹1.2L",
      },
      {
        title: "Maintenance",
        value: "₹0.8L",
      },
    ],
    type: "good",
  },
];

describe("SingleCarComparisonCard", () => {
  const defaultProps = {
    title: "Audi A4 2020",
    description: "5 years ownership cost",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl: "",
      altText: "",
    },
    comparison: {
      title: "You can save up to",
      price: "₹30 Lakh",
    },
    cardContent: sampleCardContent,
    backgroundGradientColors: [],
  };

  it("renders with required props", () => {
    render(<SingleCarComparisonCard {...defaultProps} />);

    expect(screen.getByText("Audi A4 2020")).toBeInTheDocument();
    expect(screen.getByText("5 years ownership cost")).toBeInTheDocument();
    expect(screen.getByText("You can save up to")).toBeInTheDocument();
    expect(screen.getByText("₹30 Lakh")).toBeInTheDocument();
  });

  it("renders columns correctly", () => {
    render(<SingleCarComparisonCard {...defaultProps} />);

    const columns = screen.getAllByTestId("column");
    expect(columns).toHaveLength(2);
    expect(screen.getByText("New Car")).toBeInTheDocument();
    expect(screen.getByText("Used Car")).toBeInTheDocument();
  });

  it("renders with image when imageUrl is provided", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        image={{
          ...defaultProps.image,
          imageUrl: "https://example.com/car.jpg",
          altText: "Test Car",
        }}
      />,
    );

    const slotmain = screen.getByTestId("slotmain");
    expect(slotmain).toBeInTheDocument();
    expect(screen.getByAltText("Test Car")).toBeInTheDocument();
  });

  it("renders placeholder when no imageUrl is provided", () => {
    render(<SingleCarComparisonCard {...defaultProps} />);

    const slotmain = screen.getByTestId("slotmain");
    expect(slotmain).toBeInTheDocument();
    expect(screen.getByText("Placeholder")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <SingleCarComparisonCard {...defaultProps} className="custom-class" />,
    );

    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("applies custom background gradient when provided", () => {
    const gradientColors = ["#ff0000", "#00ff00", "#0000ff"];
    const { container } = render(
      <SingleCarComparisonCard
        {...defaultProps}
        backgroundGradientColors={gradientColors}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveStyle({
      background: "linear-gradient(339deg, #ff0000, #00ff00, #0000ff)",
    });
  });

  it("uses default gradient when no custom gradient is provided", () => {
    const { container } = render(<SingleCarComparisonCard {...defaultProps} />);

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass(
      "bg-[linear-gradient(339deg,rgba(6,6,6,1)_20%,rgba(42,42,42,1)_71%,rgba(81,81,81,1)_100%)]",
    );
  });

  it("renders all icon components", () => {
    render(<SingleCarComparisonCard {...defaultProps} />);

    expect(screen.getByTestId("arrow-left")).toBeInTheDocument();
    expect(screen.getByTestId("arrow-right")).toBeInTheDocument();
    expect(screen.getByTestId("laurel-left")).toBeInTheDocument();
    expect(screen.getByTestId("laurel-right")).toBeInTheDocument();
  });

  it("handles empty cardContent array", () => {
    render(<SingleCarComparisonCard {...defaultProps} cardContent={[]} />);

    const columns = screen.queryAllByTestId("column");
    expect(columns).toHaveLength(0);
  });

  it("handles single column", () => {
    const singleColumn = [sampleCardContent[0]];
    render(
      <SingleCarComparisonCard {...defaultProps} cardContent={singleColumn} />,
    );

    const columns = screen.getAllByTestId("column");
    expect(columns).toHaveLength(1);
    expect(screen.getByText("New Car")).toBeInTheDocument();
  });

  it("handles three columns", () => {
    const threeColumns: CardContentData[] = [
      ...sampleCardContent,
      {
        title: "Hybrid Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹3.5 Cr",
        },
        values: [
          {
            title: "Fuel Cost",
            value: "₹1.5L",
          },
          {
            title: "Insurance",
            value: "₹1.0L",
          },
          {
            title: "Maintenance",
            value: "₹0.7L",
          },
        ],
        type: "good",
      },
    ];
    render(
      <SingleCarComparisonCard {...defaultProps} cardContent={threeColumns} />,
    );

    const columns = screen.getAllByTestId("column");
    expect(columns).toHaveLength(3);
    expect(screen.getByText("Hybrid Car")).toBeInTheDocument();
  });

  it("applies correct base classes", () => {
    const { container } = render(<SingleCarComparisonCard {...defaultProps} />);

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass(
      "flex",
      "flex-col",
      "w-full",
      "max-w-[18rem]",
      "min-w-[16rem]",
      "items-center",
      "gap-2",
      "px-3",
      "py-4",
      "relative",
      "rounded-3xl",
      "overflow-hidden",
    );
  });

  it("handles undefined image altText with default value", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        image={{
          ...defaultProps.image,
          imageUrl: "https://example.com/car.jpg",
          altText: undefined,
        }}
      />,
    );

    // When altText is undefined, Slotmain defaults to "Car image"
    expect(screen.getByAltText("Car image")).toBeInTheDocument();
  });

  it("renders with custom image altText", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        image={{
          ...defaultProps.image,
          imageUrl: "https://example.com/car.jpg",
          altText: "Custom Alt Text",
        }}
      />,
    );

    expect(screen.getByAltText("Custom Alt Text")).toBeInTheDocument();
  });

  it("handles undefined comparison properties", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        comparison={{
          title: "",
          price: "",
        }}
      />,
    );

    const comparisonTitle = screen.queryByText("You can save up to");
    expect(comparisonTitle).not.toBeInTheDocument();
  });

  it("handles empty cardContent gracefully", () => {
    const { container } = render(
      <SingleCarComparisonCard {...defaultProps} cardContent={[]} />,
    );

    const columns = screen.queryAllByTestId("column");
    expect(columns).toHaveLength(0);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders with undefined image object", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        image={{
          imageUrl: undefined,
          altText: undefined,
        }}
      />,
    );

    expect(screen.getByText("Placeholder")).toBeInTheDocument();
  });

  it("handles undefined image object gracefully", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        image={undefined as unknown as typeof defaultProps.image}
      />,
    );

    expect(screen.getByText("Placeholder")).toBeInTheDocument();
    expect(screen.getByText("Audi A4 2020")).toBeInTheDocument();
  });

  it("handles undefined comparison object gracefully", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        comparison={undefined as unknown as typeof defaultProps.comparison}
      />,
    );

    expect(screen.getByText("Audi A4 2020")).toBeInTheDocument();
  });

  it("handles empty string imageUrl", () => {
    render(
      <SingleCarComparisonCard
        {...defaultProps}
        image={{
          ...defaultProps.image,
          imageUrl: "",
        }}
      />,
    );

    expect(screen.getByText("Placeholder")).toBeInTheDocument();
  });

  it("handles undefined backgroundGradientColors", () => {
    const { container } = render(
      <SingleCarComparisonCard
        {...defaultProps}
        backgroundGradientColors={undefined}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass(
      "bg-[linear-gradient(339deg,rgba(6,6,6,1)_20%,rgba(42,42,42,1)_71%,rgba(81,81,81,1)_100%)]",
    );
  });
});
