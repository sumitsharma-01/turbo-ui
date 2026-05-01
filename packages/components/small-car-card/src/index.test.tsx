import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SmallCarCard from "./index";

const CustomImageLoader = (
  props: React.ImgHTMLAttributes<HTMLImageElement>,
) => <img data-testid="custom-image" {...props} />;

describe("SmallCarCard", () => {
  const defaultCarDetails = {
    media: { url: "https://example.com/car.jpg", alt: "Test Car" },
    title: { text: "Hyundai Creta" },
    subTitle: { text: "SX (O) Diesel" },
    price: {
      current: { text: "₹12.5 Lakh" },
      original: "₹14 Lakh",
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders without crashing", () => {
    render(<SmallCarCard />);
    expect(screen.getByTestId("small-car-card")).toBeInTheDocument();
  });

  it("renders car title when provided", () => {
    render(<SmallCarCard data={defaultCarDetails} />);
    expect(screen.getByTestId("car-title")).toHaveTextContent("Hyundai Creta");
  });

  it("renders car subtitle when provided", () => {
    render(<SmallCarCard data={defaultCarDetails} />);
    expect(screen.getByTestId("car-subtitle")).toHaveTextContent(
      "SX (O) Diesel",
    );
  });

  it("renders current price when provided", () => {
    render(<SmallCarCard data={defaultCarDetails} />);
    expect(screen.getByTestId("current-price")).toHaveTextContent("₹12.5 Lakh");
  });

  it("renders original price when provided", () => {
    render(<SmallCarCard data={defaultCarDetails} />);
    expect(screen.getByTestId("original-price")).toHaveTextContent("₹14 Lakh");
  });

  it("renders car image with native img when ImageLoader is not provided", () => {
    render(<SmallCarCard data={defaultCarDetails} />);
    const img = screen.getByTestId("car-image");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  it("renders car image with ImageLoader when provided", () => {
    render(
      <SmallCarCard data={defaultCarDetails} ImageLoader={CustomImageLoader} />,
    );
    expect(screen.getByTestId("custom-image")).toBeInTheDocument();
  });

  it("renders corner badge when badgeUrl is provided", () => {
    const carWithBadge = {
      ...defaultCarDetails,
      cornerBadge: { badgeUrl: "https://example.com/badge.png" },
    };
    render(<SmallCarCard data={carWithBadge} />);
    expect(screen.getByTestId("corner-badge")).toBeInTheDocument();
  });

  it("does not render corner badge when badgeUrl is not provided", () => {
    render(<SmallCarCard data={defaultCarDetails} />);
    expect(screen.queryByTestId("corner-badge")).not.toBeInTheDocument();
  });

  it("renders delete button when rightIcon and onDelete are provided", () => {
    const carWithDelete = {
      ...defaultCarDetails,
      rightIcon: { icon: "delete" },
    };
    const handleDelete = jest.fn();
    render(<SmallCarCard data={carWithDelete} onDelete={handleDelete} />);
    expect(screen.getByTestId("delete-button")).toBeInTheDocument();
  });

  it("does not render delete button when rightIcon is not provided", () => {
    const handleDelete = jest.fn();
    render(<SmallCarCard data={defaultCarDetails} onDelete={handleDelete} />);
    expect(screen.queryByTestId("delete-button")).not.toBeInTheDocument();
  });

  it("does not render delete button when onDelete is not provided", () => {
    const carWithDelete = {
      ...defaultCarDetails,
      rightIcon: { icon: "delete" },
    };
    render(<SmallCarCard data={carWithDelete} />);
    expect(screen.queryByTestId("delete-button")).not.toBeInTheDocument();
  });

  it("calls onDelete with data when delete button is clicked", () => {
    const carWithDelete = {
      ...defaultCarDetails,
      rightIcon: { icon: "delete" },
    };
    const handleDelete = jest.fn();
    render(<SmallCarCard data={carWithDelete} onDelete={handleDelete} />);
    fireEvent.click(screen.getByTestId("delete-button"));
    expect(handleDelete).toHaveBeenCalledTimes(1);
    expect(handleDelete).toHaveBeenCalledWith(carWithDelete);
  });

  it("stops propagation when delete button is clicked", () => {
    const carWithDelete = {
      ...defaultCarDetails,
      rightIcon: { icon: "delete" },
    };
    const handleDelete = jest.fn();
    const handleClick = jest.fn();
    render(
      <SmallCarCard
        data={carWithDelete}
        onDelete={handleDelete}
        onClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByTestId("delete-button"));
    expect(handleDelete).toHaveBeenCalledTimes(1);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("calls onClick when card is clicked", () => {
    const handleClick = jest.fn();
    render(<SmallCarCard data={defaultCarDetails} onClick={handleClick} />);
    fireEvent.click(screen.getByTestId("small-car-card"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when card is disabled", () => {
    const disabledCar = {
      ...defaultCarDetails,
      isDisabled: true,
    };
    const handleClick = jest.fn();
    render(<SmallCarCard data={disabledCar} onClick={handleClick} />);
    fireEvent.click(screen.getByTestId("small-car-card"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("applies disabled styles when isDisabled is true", () => {
    const disabledCar = {
      ...defaultCarDetails,
      isDisabled: true,
    };
    render(<SmallCarCard data={disabledCar} />);
    const card = screen.getByTestId("small-car-card");
    expect(card).toHaveClass("pointer-events-none");
  });

  it("applies enabled styles when isDisabled is false", () => {
    render(<SmallCarCard data={defaultCarDetails} />);
    const card = screen.getByTestId("small-car-card");
    expect(card).toHaveClass("cursor-pointer");
  });

  it("applies opacity to image when disabled", () => {
    const disabledCar = {
      ...defaultCarDetails,
      isDisabled: true,
    };
    const { container } = render(<SmallCarCard data={disabledCar} />);
    const imageWrapper = container.querySelector(".opacity-40");
    expect(imageWrapper).toBeInTheDocument();
  });

  it("does not render title when not provided", () => {
    const carWithoutTitle = {
      media: defaultCarDetails.media,
      subTitle: defaultCarDetails.subTitle,
    };
    render(<SmallCarCard data={carWithoutTitle} />);
    expect(screen.queryByTestId("car-title")).not.toBeInTheDocument();
  });

  it("does not render subtitle when not provided", () => {
    const carWithoutSubtitle = {
      media: defaultCarDetails.media,
      title: defaultCarDetails.title,
    };
    render(<SmallCarCard data={carWithoutSubtitle} />);
    expect(screen.queryByTestId("car-subtitle")).not.toBeInTheDocument();
  });

  it("does not render price section when not provided", () => {
    const carWithoutPrice = {
      media: defaultCarDetails.media,
      title: defaultCarDetails.title,
    };
    render(<SmallCarCard data={carWithoutPrice} />);
    expect(screen.queryByTestId("current-price")).not.toBeInTheDocument();
    expect(screen.queryByTestId("original-price")).not.toBeInTheDocument();
  });

  it("renders only current price when original is not provided", () => {
    const carWithCurrentPriceOnly = {
      ...defaultCarDetails,
      price: { current: { text: "₹12.5 Lakh" } },
    };
    render(<SmallCarCard data={carWithCurrentPriceOnly} />);
    expect(screen.getByTestId("current-price")).toBeInTheDocument();
    expect(screen.queryByTestId("original-price")).not.toBeInTheDocument();
  });

  it("does not render image when media.url is not provided", () => {
    const carWithoutImage = {
      title: defaultCarDetails.title,
      subTitle: defaultCarDetails.subTitle,
    };
    render(<SmallCarCard data={carWithoutImage} />);
    expect(screen.queryByTestId("car-image")).not.toBeInTheDocument();
  });

  it("uses title.text as alt fallback when media.alt is not provided", () => {
    const carWithoutAlt = {
      media: { url: "https://example.com/car.jpg" },
      title: { text: "Hyundai Creta" },
    };
    render(<SmallCarCard data={carWithoutAlt} />);
    const img = screen.getByTestId("car-image");
    expect(img).toHaveAttribute("alt", "Hyundai Creta");
  });

  it("uses 'Car' as alt fallback when neither media.alt nor title.text is provided", () => {
    const carWithoutAltAndTitle = {
      media: { url: "https://example.com/car.jpg" },
    };
    render(<SmallCarCard data={carWithoutAltAndTitle} />);
    const img = screen.getByTestId("car-image");
    expect(img).toHaveAttribute("alt", "Car");
  });

  it("handles empty data gracefully", () => {
    render(<SmallCarCard data={{}} />);
    expect(screen.getByTestId("small-car-card")).toBeInTheDocument();
    expect(screen.queryByTestId("car-title")).not.toBeInTheDocument();
    expect(screen.queryByTestId("car-subtitle")).not.toBeInTheDocument();
  });

  it("handles undefined data gracefully", () => {
    render(<SmallCarCard data={undefined} />);
    expect(screen.getByTestId("small-car-card")).toBeInTheDocument();
  });

  it("handles null data gracefully", () => {
    render(<SmallCarCard data={null as unknown as undefined} />);
    expect(screen.getByTestId("small-car-card")).toBeInTheDocument();
    expect(screen.queryByTestId("car-title")).not.toBeInTheDocument();
  });
});
