import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarPreview, {
  carPreviewContainerClass,
  carPreviewImageClass,
  carPreviewRootClass,
  carPreviewTitleClass,
  carPreviewWrapperClass,
} from "./index";

describe("CarPreview", () => {
  it("renders image and alt", () => {
    render(
      <CarPreview
        url="https://example.com/car.jpg"
        alt="Test car"
        title="My Car"
      />,
    );
    const img = screen.getByAltText("Test car");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  it("renders title when provided", () => {
    render(
      <CarPreview
        url="https://example.com/car.jpg"
        alt="Car"
        title="2021 Maruti Suzuki Swift"
      />,
    );
    expect(screen.getByTestId("car-preview-title")).toHaveTextContent(
      "2021 Maruti Suzuki Swift",
    );
  });

  it("does not render title when omitted", () => {
    render(<CarPreview url="https://example.com/car.jpg" alt="Car" />);
    expect(screen.queryByTestId("car-preview-title")).not.toBeInTheDocument();
  });

  it("renders RegPlate when regNumber is provided", () => {
    render(
      <CarPreview
        url="https://example.com/car.jpg"
        alt="Car"
        regNumber="DL10CQ7291"
      />,
    );
    expect(screen.getByTestId("car-preview-reg-plate")).toBeInTheDocument();
    expect(screen.getByText("DL10CQ7291")).toBeInTheDocument();
  });

  it("does not render RegPlate when regNumber is omitted", () => {
    render(<CarPreview url="https://example.com/car.jpg" alt="Car" />);
    expect(
      screen.queryByTestId("car-preview-reg-plate"),
    ).not.toBeInTheDocument();
  });

  it("applies background image when provided", () => {
    render(
      <CarPreview
        url="https://example.com/car.jpg"
        alt="Car"
        backgroundImage="https://example.com/bg.png"
      />,
    );
    const root = screen.getByTestId("car-preview-root");
    expect(root).toHaveStyle(
      "background-image: url(https://example.com/bg.png)",
    );
  });

  it("uses ImageLoader when provided", () => {
    const MockLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        data-testid="custom-loader"
      />
    );

    render(
      <CarPreview
        url="https://example.com/car.jpg"
        alt="Car"
        ImageLoader={MockLoader}
      />,
    );
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });

  it("merges className on root", () => {
    render(
      <CarPreview
        url="https://example.com/car.jpg"
        alt="Car"
        className="extra-root"
      />,
    );
    expect(screen.getByTestId("car-preview-root")).toHaveClass("extra-root");
  });

  it("exposes CVA class helpers for composition", () => {
    expect(carPreviewRootClass()).toBeTruthy();
    expect(carPreviewContainerClass()).toBeTruthy();
    expect(carPreviewWrapperClass()).toBeTruthy();
    expect(carPreviewImageClass()).toBeTruthy();
    expect(carPreviewTitleClass()).toBeTruthy();
  });
});
