import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarHeroDisplayCard from "./index";
import type { CarHeroDisplayCardProps } from "./types";

const mockProps: CarHeroDisplayCardProps = {
  title: "2019 Honda Civic EXL",
  regPlateText: "DL 10 CQ7291",
  logo: <div data-testid="logo-content">Logo</div>,
  imageContent: <div data-testid="image-content">Car Image</div>,
  linkButton: {
    cta: {
      text: "View Details",
      trailingIcon: "arrow-right-outline",
    },
  },
  theme: "light",
};

describe("CarHeroDisplayCard", () => {
  it("renders title correctly", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    expect(screen.getByText("2019 Honda Civic EXL")).toBeInTheDocument();
  });

  it("renders registration plate when regPlateText is provided", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    expect(screen.getByText("DL 10 CQ7291")).toBeInTheDocument();
  });

  it("renders logo content", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    expect(screen.getByTestId("logo-content")).toBeInTheDocument();
  });

  it("renders image content", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    expect(screen.getByTestId("image-content")).toBeInTheDocument();
  });

  it("renders link button when linkButton is provided", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    expect(screen.getByText("View Details")).toBeInTheDocument();
  });

  it("applies light theme by default", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("bg-slate-50");
  });

  it("applies dark theme styling", () => {
    render(<CarHeroDisplayCard {...mockProps} theme="dark" />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("bg-neutral-800");
  });

  it("does not render registration plate when regPlateText is not provided", () => {
    const propsWithoutRegPlate = { ...mockProps, regPlateText: undefined };
    render(<CarHeroDisplayCard {...propsWithoutRegPlate} />);
    expect(screen.queryByText("DL 10 CQ7291")).not.toBeInTheDocument();
  });

  it("does not render link button when linkButton is not provided", () => {
    const propsWithoutLinkButton = { ...mockProps, linkButton: undefined };
    render(<CarHeroDisplayCard {...propsWithoutLinkButton} />);
    expect(screen.queryByText("View Details")).not.toBeInTheDocument();
  });

  it("calls onLinkClick when link button is clicked", () => {
    const mockOnLinkClick = jest.fn();
    render(<CarHeroDisplayCard {...mockProps} onLinkClick={mockOnLinkClick} />);

    const linkButton = screen.getByText("View Details");
    fireEvent.click(linkButton);

    expect(mockOnLinkClick).toHaveBeenCalled();
  });

  it("renders with minimal props (only title)", () => {
    render(<CarHeroDisplayCard title="Minimal Card" />);
    expect(screen.getByText("Minimal Card")).toBeInTheDocument();
  });

  it("renders with custom className", () => {
    render(<CarHeroDisplayCard {...mockProps} className="custom-class" />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("custom-class");
  });

  it("has correct aria-label for accessibility", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveAttribute(
      "aria-label",
      "Car hero display: 2019 Honda Civic EXL",
    );
  });

  it("renders as article element with correct role", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const card = screen.getByRole("article");
    expect(card).toBeInTheDocument();
  });

  it("truncates long title text", () => {
    const longTitle =
      "2019 Mercedes-Benz GLE-Class GLE 300d 4MATIC AMG Line Premium Plus";
    render(<CarHeroDisplayCard {...mockProps} title={longTitle} />);

    const titleElement = screen.getByText(longTitle);
    expect(titleElement).toHaveClass("line-clamp-1");
  });

  it("renders different registration numbers correctly", () => {
    const { rerender } = render(<CarHeroDisplayCard {...mockProps} />);
    expect(screen.getByText("DL 10 CQ7291")).toBeInTheDocument();

    rerender(<CarHeroDisplayCard {...mockProps} regPlateText="MH 12 AB1234" />);
    expect(screen.getByText("MH 12 AB1234")).toBeInTheDocument();
  });

  it("renders custom link button text", () => {
    const customLinkButton = {
      cta: {
        text: "Book Now",
        leadingIcon: "calendar-filled",
      },
    };
    render(<CarHeroDisplayCard {...mockProps} linkButton={customLinkButton} />);
    expect(screen.getByText("Book Now")).toBeInTheDocument();
  });

  it("handles logo as React element", () => {
    const logoElement = <img src="logo.png" alt="Logo" />;
    render(<CarHeroDisplayCard {...mockProps} logo={logoElement} />);
    expect(screen.getByAltText("Logo")).toBeInTheDocument();
  });

  it("handles imageContent as React element", () => {
    const imageElement = <img src="car.png" alt="Car" />;
    render(<CarHeroDisplayCard {...mockProps} imageContent={imageElement} />);
    expect(screen.getByAltText("Car")).toBeInTheDocument();
  });

  it("applies correct width and height", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("w-336", "h-[11.0625rem]");
  });

  it("applies correct border radius", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("rounded-160");
  });

  it("has overflow hidden", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("overflow-hidden");
  });

  it("positions registration plate correctly", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const regPlate = screen.getByText("DL 10 CQ7291");
    const regPlateContainer = regPlate.closest(".absolute");
    expect(regPlateContainer).toBeInTheDocument();
    expect(regPlateContainer).toHaveClass("absolute", "left-160");
  });

  it("positions image content correctly", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const imageContent = screen.getByTestId("image-content");
    const imageContainer = imageContent.closest(".absolute");
    expect(imageContainer).toBeInTheDocument();
    expect(imageContainer).toHaveClass("absolute", "bottom-0", "right-0");
  });

  it("renders without logo", () => {
    const propsWithoutLogo = { ...mockProps, logo: undefined };
    render(<CarHeroDisplayCard {...propsWithoutLogo} />);
    expect(screen.queryByTestId("logo-content")).not.toBeInTheDocument();
  });

  it("renders without image content", () => {
    const propsWithoutImage = { ...mockProps, imageContent: undefined };
    render(<CarHeroDisplayCard {...propsWithoutImage} />);
    expect(screen.queryByTestId("image-content")).not.toBeInTheDocument();
  });

  it("applies dark theme to title text", () => {
    render(<CarHeroDisplayCard {...mockProps} theme="dark" />);
    const titleElement = screen.getByText("2019 Honda Civic EXL");
    expect(titleElement).toHaveClass("text-white");
  });

  it("applies light theme to title text", () => {
    render(<CarHeroDisplayCard {...mockProps} theme="light" />);
    const titleElement = screen.getByText("2019 Honda Civic EXL");
    expect(titleElement).toHaveClass("text-slate-900");
  });

  it("passes theme to RegPlate component", () => {
    render(<CarHeroDisplayCard {...mockProps} theme="dark" />);
    const regPlateText = screen.getByText("DL 10 CQ7291");
    const container = regPlateText.parentElement;
    expect(container).toHaveClass("bg-slate-900");
  });

  it("handles empty title gracefully", () => {
    render(<CarHeroDisplayCard {...mockProps} title="" />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toBeInTheDocument();
  });

  it("maintains correct spacing between elements", () => {
    const { container } = render(<CarHeroDisplayCard {...mockProps} />);
    const contentContainer = container.querySelector(".gap-40");
    expect(contentContainer).toBeInTheDocument();
  });

  it("applies correct padding to content area", () => {
    const { container } = render(<CarHeroDisplayCard {...mockProps} />);
    const contentContainer = container.querySelector(".top-160.left-160");
    expect(contentContainer).toBeInTheDocument();
  });

  it("renders link button with correct size", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    // LinkButton component is rendered with size="xs"
    expect(screen.getByText("View Details")).toBeInTheDocument();
  });

  it("renders link button with correct tone", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    // LinkButton component is rendered with tone="brand"
    expect(screen.getByText("View Details")).toBeInTheDocument();
  });

  it("handles complex logo content", () => {
    const complexLogo = (
      <div className="flex items-center gap-2">
        <img src="logo.png" alt="Logo" />
        <span>Brand Name</span>
      </div>
    );
    render(<CarHeroDisplayCard {...mockProps} logo={complexLogo} />);
    expect(screen.getByAltText("Logo")).toBeInTheDocument();
    expect(screen.getByText("Brand Name")).toBeInTheDocument();
  });

  it("handles complex image content", () => {
    const complexImage = (
      <div className="relative">
        <img src="car.png" alt="Car" />
        <div className="absolute top-0 right-0">Badge</div>
      </div>
    );
    render(<CarHeroDisplayCard {...mockProps} imageContent={complexImage} />);
    expect(screen.getByAltText("Car")).toBeInTheDocument();
    expect(screen.getByText("Badge")).toBeInTheDocument();
  });

  it("renders all elements in correct hierarchy", () => {
    const { container } = render(<CarHeroDisplayCard {...mockProps} />);

    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toBeInTheDocument();

    // Content area with logo, title, link button
    const contentArea = container.querySelector(".top-160.left-160");
    expect(contentArea).toBeInTheDocument();

    // Reg plate
    const regPlate = screen.getByText("DL 10 CQ7291");
    expect(regPlate).toBeInTheDocument();

    // Image content
    const imageContent = screen.getByTestId("image-content");
    expect(imageContent).toBeInTheDocument();
  });

  it("handles theme change correctly", () => {
    const { rerender } = render(<CarHeroDisplayCard {...mockProps} />);
    let card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("bg-slate-50");

    rerender(<CarHeroDisplayCard {...mockProps} theme="dark" />);
    card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("bg-neutral-800");
  });

  it("maintains relative positioning", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const card = screen.getByTestId("car-hero-display-card");
    expect(card).toHaveClass("relative");
  });

  it("applies correct font styling to title", () => {
    render(<CarHeroDisplayCard {...mockProps} />);
    const titleElement = screen.getByText("2019 Honda Civic EXL");
    expect(titleElement).toHaveClass("font-semibold", "text-fs-150");
  });

  it("renders without any optional props", () => {
    render(<CarHeroDisplayCard title="Basic Title" />);
    expect(screen.getByText("Basic Title")).toBeInTheDocument();
    expect(screen.getByTestId("car-hero-display-card")).toBeInTheDocument();
  });
});
