import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import LocationDisplayCard from "./index";

describe("LocationDisplayCard", () => {
  const mockProps = {
    title: "CARS24 Hub, Test Location",
    subtitle: "Test Address, Test City 123456",
    distanceText: "2.5 Km from your location",
  };

  it("renders title correctly", () => {
    render(<LocationDisplayCard {...mockProps} />);
    expect(screen.getByText("CARS24 Hub, Test Location")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<LocationDisplayCard {...mockProps} />);
    expect(
      screen.getByText("Test Address, Test City 123456"),
    ).toBeInTheDocument();
  });

  it("renders distance text when provided", () => {
    render(<LocationDisplayCard {...mockProps} />);
    expect(screen.getByText("2.5 Km from your location")).toBeInTheDocument();
  });

  it("renders showroom status with status color", () => {
    render(
      <LocationDisplayCard
        {...mockProps}
        showroomStatus={{
          leftText: "Open",
          rightText: "Closes at 8:00 PM",
          statusColor: "#22c55e",
        }}
      />,
    );
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("Closes at 8:00 PM")).toBeInTheDocument();
  });

  it("renders status without rightText", () => {
    render(
      <LocationDisplayCard
        {...mockProps}
        showroomStatus={{
          leftText: "Closed",
          statusColor: "#ef4444",
        }}
      />,
    );
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });

  it("renders rating when provided", () => {
    render(
      <LocationDisplayCard
        {...mockProps}
        ratingData={{
          icon: "https://www.google.com/favicon.ico",
          rating: "4.5",
        }}
      />,
    );
    expect(screen.getByText("4.5")).toBeInTheDocument();
    // Check for the rating icon img element
    const ratingIcon = screen.getByAltText("rating");
    expect(ratingIcon).toBeInTheDocument();
    expect(ratingIcon).toHaveAttribute(
      "src",
      "https://www.google.com/favicon.ico",
    );
  });

  it("renders primary CTA with icon", () => {
    render(
      <LocationDisplayCard
        {...mockProps}
        primaryCta={{
          text: "Call now",
          leftIcon: "call-outline",
        }}
      />,
    );
    expect(screen.getByText("Call now")).toBeInTheDocument();
  });

  it("renders secondary CTA with icon", () => {
    render(
      <LocationDisplayCard
        {...mockProps}
        secondaryCta={{
          text: "Directions",
          leftIcon: "location-outline",
        }}
      />,
    );
    expect(screen.getByText("Directions")).toBeInTheDocument();
  });

  it("calls onPrimaryCtaClick when primary button is clicked", () => {
    const handleClick = jest.fn();
    render(
      <LocationDisplayCard
        {...mockProps}
        primaryCta={{
          text: "Call now",
        }}
        onPrimaryCtaClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByText("Call now"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onSecondaryCtaClick when secondary button is clicked", () => {
    const handleClick = jest.fn();
    render(
      <LocationDisplayCard
        {...mockProps}
        secondaryCta={{
          text: "Directions",
        }}
        onSecondaryCtaClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByText("Directions"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders complete card with all props", () => {
    render(
      <LocationDisplayCard
        title="CARS24 Hub"
        subtitle="Test Address"
        distanceText="5 Km away"
        showroomStatus={{
          leftText: "Open",
          rightText: "Closes at 8:00 PM",
          statusColor: "#22c55e",
        }}
        primaryCta={{
          text: "Call now",
          leftIcon: "call-outline",
        }}
        secondaryCta={{
          text: "Directions",
          leftIcon: "location-outline",
        }}
        ratingData={{
          icon: "https://www.google.com/favicon.ico",
          rating: "4.5",
        }}
      />,
    );

    expect(screen.getByText("CARS24 Hub")).toBeInTheDocument();
    expect(screen.getByText("Test Address")).toBeInTheDocument();
    expect(screen.getByText("5 Km away")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("Closes at 8:00 PM")).toBeInTheDocument();
    expect(screen.getByText("Call now")).toBeInTheDocument();
    expect(screen.getByText("Directions")).toBeInTheDocument();
    expect(screen.getByText("4.5")).toBeInTheDocument();
  });
});
