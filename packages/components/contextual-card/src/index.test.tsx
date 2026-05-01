import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ContextualCard from "./index";
import type { ContextualCardProps } from "./index";

// Mock data for contract-based props
const mockCardProps: ContextualCardProps = {
  id: "1",
  media: {
    url: "https://example.com/car.jpg",
    alt: "Test Car",
  },
  leftBadge: {
    iconBackgroundColor: "rgba(42, 107, 74, 1)",
    icon: "currency-rupee",
    text: "5.5 Lakh",
  },
  buName: "BUY USED CAR",
  buColor: "rgba(78, 24, 141, 1)",
  title: "Test Car Title",
  subTitle: "Test Car Subtitle",
  badges: [
    {
      id: "1",
      title: "Verified",
    },
    {
      id: "2",
      title: "Best Deal",
    },
  ],
  cta: {
    text: "Test CTA",
    redirection: {},
  },
};

describe("ContextualCard", () => {
  it("renders contextual-card component and is visible", () => {
    render(<ContextualCard {...mockCardProps} />);
    expect(screen.getByTestId("contextual-card")).toBeInTheDocument();
  });

  it("renders with all contract props", () => {
    const onCardClick = jest.fn();
    const onCtaClick = jest.fn();

    render(
      <ContextualCard
        {...mockCardProps}
        onCardClick={onCardClick}
        onCtaClick={onCtaClick}
      />,
    );

    expect(screen.getByText("BUY USED CAR")).toBeInTheDocument();
    expect(screen.getByText("Test Car Title")).toBeInTheDocument();
    expect(screen.getByText("Test Car Subtitle")).toBeInTheDocument();
    expect(screen.getByText("5.5 Lakh")).toBeInTheDocument();
    expect(screen.getByText("Test CTA")).toBeInTheDocument();
    // Find image by src attribute using DOM query
    const container = screen.getByTestId("contextual-card");
    const mainImage = container.querySelector(
      'img[src="https://example.com/car.jpg"]',
    );
    expect(mainImage).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();
    expect(screen.getByText("Best Deal")).toBeInTheDocument();
  });

  it("applies business unit color correctly", () => {
    render(<ContextualCard {...mockCardProps} />);
    const buNameElement = screen.getByText("BUY USED CAR");
    expect(buNameElement).toHaveStyle({ color: "rgba(78, 24, 141, 1)" });
  });

  it("renders left badge with custom background color", () => {
    render(<ContextualCard {...mockCardProps} />);
    expect(screen.getByText("5.5 Lakh")).toBeInTheDocument();

    // Find the container with the background color (it's the parent of the text element)
    const textElement = screen.getByText("5.5 Lakh");
    const badgeContainer = textElement.parentElement;
    const iconElement = badgeContainer?.firstChild as HTMLElement;

    expect(iconElement).toBeInTheDocument();
    // Check that the background color is applied using toHaveStyle
    expect(iconElement).toHaveStyle({
      backgroundColor: "rgba(42, 107, 74, 1)",
    });
  });

  it("renders media with correct src and alt", () => {
    render(<ContextualCard {...mockCardProps} />);
    // Find the main media image by querying the DOM directly
    const container = screen.getByTestId("contextual-card");
    const mainImage = container.querySelector(
      'img[src="https://example.com/car.jpg"]',
    );
    expect(mainImage).toBeInTheDocument();
    expect(mainImage).toHaveAttribute("src", "https://example.com/car.jpg");
    expect(mainImage).toHaveAttribute("alt", "Test Car");
  });

  it("handles click events correctly", () => {
    const onCardClick = jest.fn();
    const onCtaClick = jest.fn();

    render(
      <ContextualCard
        {...mockCardProps}
        onCardClick={onCardClick}
        onCtaClick={onCtaClick}
      />,
    );

    fireEvent.click(screen.getByTestId("contextual-card"));
    expect(onCardClick).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText("Test CTA").parentElement!);
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("renders badges correctly", () => {
    render(<ContextualCard {...mockCardProps} />);
    expect(screen.getByText("Verified")).toBeInTheDocument();
    expect(screen.getByText("Best Deal")).toBeInTheDocument();
  });

  it("renders without badges when empty array", () => {
    const propsWithoutBadges = { ...mockCardProps, badges: [] };
    render(<ContextualCard {...propsWithoutBadges} />);

    expect(screen.queryByText("Verified")).not.toBeInTheDocument();
    expect(screen.queryByText("Best Deal")).not.toBeInTheDocument();
  });

  it("applies custom className when provided", () => {
    render(<ContextualCard {...mockCardProps} className="custom-class" />);
    expect(screen.getByTestId("contextual-card")).toHaveClass("custom-class");
  });

  it("handles different business units correctly", () => {
    const sellCarProps: ContextualCardProps = {
      ...mockCardProps,
      buName: "SELL YOUR CAR",
      buColor: "rgba(220, 38, 127, 1)",
      leftBadge: {
        ...mockCardProps.leftBadge,
        iconBackgroundColor: "rgba(220, 38, 127, 1)",
      },
    };

    render(<ContextualCard {...sellCarProps} />);

    const buElement = screen.getByText("SELL YOUR CAR");
    expect(buElement).toBeInTheDocument();
    expect(buElement).toHaveStyle({ color: "rgba(220, 38, 127, 1)" });
  });

  it("renders CTA button correctly", () => {
    render(<ContextualCard {...mockCardProps} />);
    expect(screen.getByText("Test CTA")).toBeInTheDocument();
  });

  it("does not crash when optional props are undefined", () => {
    const minimalProps: ContextualCardProps = {
      id: "1",
      media: { url: "https://example.com/car.jpg" },
      leftBadge: {
        iconBackgroundColor: "rgba(42, 107, 74, 1)",
        icon: "currency-rupee",
        text: "5.5 Lakh",
      },
      buName: "BUY",
      buColor: "red",
      title: "Title",
      subTitle: "Subtitle",
      badges: [],
      cta: { text: "CTA", redirection: {} },
    };

    expect(() => {
      render(<ContextualCard {...minimalProps} />);
    }).not.toThrow();

    expect(screen.getByTestId("contextual-card")).toBeInTheDocument();
  });

  it("handles media without alt text", () => {
    const propsWithoutAlt = {
      ...mockCardProps,
      media: { url: "https://example.com/car.jpg" },
    };

    render(<ContextualCard {...propsWithoutAlt} />);
    // Find the main media image by querying the DOM directly since role might not be available
    const container = screen.getByTestId("contextual-card");
    const mainImage = container.querySelector(
      'img[src="https://example.com/car.jpg"]',
    );
    expect(mainImage).toBeInTheDocument();
    expect(mainImage).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  // it("renders reg-icon when specified in leftBadge", () => {
  //   const propsWithRegIcon = {
  //     ...mockCardProps,
  //     leftBadge: {
  //       iconBackgroundColor: "rgba(42, 107, 74, 1)",
  //       icon: "reg-icon" as const,
  //       text: "Test Reg",
  //     },
  //   };

  //   render(<ContextualCard {...propsWithRegIcon} />);
  //   expect(screen.getByText("Test Reg")).toBeInTheDocument();

  //   // Verify the reg-icon CSS class is applied
  //   const regIconContainer = screen.getByText("Test Reg").parentElement
  //     ?.firstChild as HTMLElement;
  //   expect(regIconContainer).toBeInTheDocument();

  //   // Check that it contains the reg-icon CSS class
  //   const iconElement = regIconContainer?.querySelector("i");
  //   expect(iconElement).toBeInTheDocument();
  //   expect(iconElement).toHaveClass("reg-icon");
  //   expect(iconElement).toHaveClass("text-white-500");
  // });
});
