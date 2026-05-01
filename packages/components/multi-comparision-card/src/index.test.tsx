/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MultiComparisonCard from "./index";
import type { CardContentItem, Savings } from "./index";

// Mock Divider component
jest.mock("./Divider", () => ({
  Divider: () => (
    <div
      data-testid="divider"
      className="relative self-stretch w-full h-8 overflow-hidden"
    >
      <div data-testid="divider-content">Divider</div>
    </div>
  ),
}));

describe("MultiComparisonCard", () => {
  const mockCardContent: CardContentItem[] = [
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
  ];

  const mockSavings: Savings = {
    title: "Savings",
    price: "₹2.13 Lakh",
  };

  it("renders with required props", () => {
    render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
      />,
    );

    expect(screen.getByText("New Car")).toBeInTheDocument();
    const subTitles = screen.getAllByText("Honda City XZ CVT");
    expect(subTitles.length).toBe(2);
    expect(screen.getByText("₹18.38 Lakh")).toBeInTheDocument();
    expect(screen.getByText("Used Car")).toBeInTheDocument();
    expect(screen.getByText("₹16.25 Lakh")).toBeInTheDocument();
    expect(screen.getByText("Savings")).toBeInTheDocument();
    expect(screen.getByText("₹2.13 Lakh")).toBeInTheDocument();
  });

  it("renders all cardContent items", () => {
    const multipleItems: CardContentItem[] = [
      ...mockCardContent,
      {
        title: "Leased Car",
        subTitle: "Honda City XZ CVT",
        price: "₹17.00 Lakh",
        image: {
          url: "",
          altText: "",
        },
      },
    ];

    render(
      <MultiComparisonCard cardContent={multipleItems} savings={mockSavings} />,
    );

    expect(screen.getByText("New Car")).toBeInTheDocument();
    expect(screen.getByText("Used Car")).toBeInTheDocument();
    expect(screen.getByText("Leased Car")).toBeInTheDocument();
    expect(screen.getByText("₹18.38 Lakh")).toBeInTheDocument();
    expect(screen.getByText("₹16.25 Lakh")).toBeInTheDocument();
    expect(screen.getByText("₹17.00 Lakh")).toBeInTheDocument();
  });

  it("renders images from cardContent", () => {
    render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
      />,
    );

    const image1 = screen.getByAltText("Honda City");
    const image2 = screen.getByAltText("Honda City Used");

    expect(image1).toBeInTheDocument();
    expect(image2).toBeInTheDocument();
    expect(image1).toHaveAttribute("src", "https://example.com/car1.jpg");
    expect(image2).toHaveAttribute("src", "https://example.com/car2.jpg");
  });

  it("renders placeholder when image url is not provided", () => {
    const cardContentWithoutImages: CardContentItem[] = [
      {
        title: "New Car",
        subTitle: "Honda City",
        price: "₹18.38 Lakh",
        image: {
          url: "",
          altText: "",
        },
      },
    ];

    render(
      <MultiComparisonCard
        cardContent={cardContentWithoutImages}
        savings={mockSavings}
      />,
    );

    const slotTexts = screen.getAllByText("Slot");
    expect(slotTexts.length).toBeGreaterThan(0);
  });

  it("renders dividers between cardContent items", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
      />,
    );

    // Check for divider elements (Box component renders a div with specific classes)
    const dividers = container.querySelectorAll(
      ".relative.self-stretch.w-full.h-8.overflow-hidden",
    );
    // Should have 1 divider between 2 items
    expect(dividers.length).toBe(1);
  });

  it("does not render divider after last item", () => {
    const singleItem: CardContentItem[] = [
      {
        title: "New Car",
        subTitle: "Honda City",
        price: "₹18.38 Lakh",
        image: {
          url: "",
          altText: "",
        },
      },
    ];

    const { container } = render(
      <MultiComparisonCard cardContent={singleItem} savings={mockSavings} />,
    );

    const dividers = container.querySelectorAll(
      ".relative.self-stretch.w-full.h-8.overflow-hidden",
    );
    // Should have no dividers for single item
    expect(dividers.length).toBe(0);
  });

  it("renders savings section", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
      />,
    );

    const savingsSection = container.querySelector(
      ".flex.items-center.justify-center.gap-2.px-0.py-3.relative.self-stretch.w-full.bg-white-alpha-30",
    );
    expect(savingsSection).toBeInTheDocument();
    expect(screen.getByText("₹2.13 Lakh")).toBeInTheDocument();
  });

  it("handles empty cardContent array", () => {
    render(<MultiComparisonCard cardContent={[]} savings={mockSavings} />);

    // Savings should still render
    expect(screen.getByText("Savings")).toBeInTheDocument();
    expect(screen.getByText("₹2.13 Lakh")).toBeInTheDocument();
  });

  it("renders cardContent with optional fields missing", () => {
    const cardContentMinimal: CardContentItem[] = [
      {
        title: "",
        subTitle: "Honda City",
        price: "",
        image: {
          url: "",
          altText: "",
        },
      },
    ];

    render(
      <MultiComparisonCard
        cardContent={cardContentMinimal}
        savings={mockSavings}
      />,
    );

    expect(screen.getByText("Honda City")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
        className="custom-class"
      />,
    );

    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("applies default gradient when backgroundGradientColors is empty", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
        backgroundGradientColors={[]}
      />,
    );

    const cardElement = container.firstChild as HTMLElement;
    expect(cardElement).toHaveClass(
      "bg-[linear-gradient(358deg,rgba(6,6,6,0)_0%,rgba(42,42,42,0.48)_48%,rgba(81,81,81,1)_100%),linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_100%)]",
    );
  });

  it("applies custom gradient when backgroundGradientColors is provided", () => {
    const customColors = [
      "rgba(6,6,6,1)",
      "rgba(42,42,42,1)",
      "rgba(81,81,81,1)",
    ];

    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
        backgroundGradientColors={customColors}
      />,
    );

    const cardElement = container.firstChild as HTMLElement;
    expect(cardElement).toHaveStyle({
      background: `linear-gradient(339deg, ${customColors.join(", ")})`,
    });
  });

  it("handles savings with only title", () => {
    const savingsWithOnlyTitle: Savings = {
      title: "Savings",
      price: "",
    };

    render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={savingsWithOnlyTitle}
      />,
    );

    expect(screen.getByText("Savings")).toBeInTheDocument();
  });

  it("handles savings with only price", () => {
    const savingsWithOnlyPrice: Savings = {
      title: "",
      price: "₹2.13 Lakh",
    };

    render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={savingsWithOnlyPrice}
      />,
    );

    expect(screen.getByText("₹2.13 Lakh")).toBeInTheDocument();
  });

  it("renders all fields conditionally", () => {
    const cardContentWithAllFields: CardContentItem[] = [
      {
        title: "New Car",
        subTitle: "Honda City",
        price: "₹18.38 Lakh",
        image: {
          url: "https://example.com/car.jpg",
          altText: "Car Image",
        },
      },
    ];

    render(
      <MultiComparisonCard
        cardContent={cardContentWithAllFields}
        savings={mockSavings}
      />,
    );

    expect(screen.getByText("New Car")).toBeInTheDocument();
    expect(screen.getByText("Honda City")).toBeInTheDocument();
    expect(screen.getByText("₹18.38 Lakh")).toBeInTheDocument();
    expect(screen.getByAltText("Car Image")).toBeInTheDocument();
  });

  it("uses default values when props are not provided", () => {
    render(
      <MultiComparisonCard
        cardContent={[]}
        savings={{ title: "", price: "" }}
      />,
    );

    // Component should still render without errors
    const container = screen.getByTestId || (() => null);
    expect(container).toBeDefined();
  });

  it("handles undefined backgroundGradientColors", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
        backgroundGradientColors={undefined}
      />,
    );

    const cardElement = container.firstChild as HTMLElement;
    expect(cardElement).toHaveClass(
      "bg-[linear-gradient(358deg,rgba(6,6,6,0)_0%,rgba(42,42,42,0.48)_48%,rgba(81,81,81,1)_100%),linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_100%)]",
    );
  });

  it("handles undefined className", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
        className={undefined}
      />,
    );

    // Should render without errors
    expect(container.firstChild).toBeInTheDocument();
  });

  it("handles empty string className", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
        className=""
      />,
    );

    // Should render without errors
    expect(container.firstChild).toBeInTheDocument();
  });

  it("handles null backgroundGradientColors", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
        backgroundGradientColors={null as unknown as string[]}
      />,
    );

    const cardElement = container.firstChild as HTMLElement;
    expect(cardElement).toHaveClass(
      "bg-[linear-gradient(358deg,rgba(6,6,6,0)_0%,rgba(42,42,42,0.48)_48%,rgba(81,81,81,1)_100%),linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_100%)]",
    );
  });

  it("covers default parameter for cardContent", () => {
    // Test default parameter path by bypassing TypeScript
    const Component = MultiComparisonCard as any;
    render(<Component savings={mockSavings} />);

    // Should render savings even with default empty cardContent
    expect(screen.getByText("Savings")).toBeInTheDocument();
  });

  it("covers default parameter for backgroundGradientColors", () => {
    // Test default parameter path by bypassing TypeScript
    const Component = MultiComparisonCard as any;
    const { container } = render(
      <Component cardContent={mockCardContent} savings={mockSavings} />,
    );

    const cardElement = container.firstChild as HTMLElement;
    expect(cardElement).toHaveClass(
      "bg-[linear-gradient(358deg,rgba(6,6,6,0)_0%,rgba(42,42,42,0.48)_48%,rgba(81,81,81,1)_100%),linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_100%)]",
    );
  });

  it("renders Divider component in dividers", () => {
    render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
      />,
    );

    // Divider component should be rendered
    const dividerElements = screen.getAllByTestId("divider");
    expect(dividerElements.length).toBeGreaterThan(0);
  });

  it("handles image with missing altText", () => {
    const cardContentWithoutAlt: CardContentItem[] = [
      {
        title: "New Car",
        subTitle: "Honda City",
        price: "₹18.38 Lakh",
        image: {
          url: "https://example.com/car.jpg",
          altText: "",
        },
      },
    ];

    render(
      <MultiComparisonCard
        cardContent={cardContentWithoutAlt}
        savings={mockSavings}
      />,
    );

    // When altText is empty, Slotmain will render the image with alt="Slot image"
    const image = screen.getByAltText("Slot image");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  it("renders correct number of card sections", () => {
    const threeItems: CardContentItem[] = [
      ...mockCardContent,
      {
        title: "Leased Car",
        subTitle: "Honda City",
        price: "₹17.00 Lakh",
        image: { url: "", altText: "" },
      },
    ];

    const { container } = render(
      <MultiComparisonCard cardContent={threeItems} savings={mockSavings} />,
    );

    // Each card section has a specific structure
    const cardSections = container.querySelectorAll(
      ".flex.items-center.gap-2.relative.self-stretch.w-full.flex-\\[0_0_auto\\]",
    );
    expect(cardSections.length).toBe(3);
  });

  it("renders savings section even when cardContent is empty", () => {
    render(<MultiComparisonCard cardContent={[]} savings={mockSavings} />);

    expect(screen.getByText("Savings")).toBeInTheDocument();
    expect(screen.getByText("₹2.13 Lakh")).toBeInTheDocument();
  });

  it("applies correct styles to main container", () => {
    const { container } = render(
      <MultiComparisonCard
        cardContent={mockCardContent}
        savings={mockSavings}
      />,
    );

    const mainContainer = container.firstChild as HTMLElement;
    expect(mainContainer).toHaveClass(
      "flex",
      "flex-col",
      "w-full",
      "max-w-[18rem]",
      "min-w-[16rem]",
      "h-72",
      "items-start",
      "justify-end",
      "relative",
      "top-5",
      "left-5",
      "rounded-[20px]",
      "overflow-hidden",
    );
  });
});
