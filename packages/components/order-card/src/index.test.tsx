import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import OrderCard from "./index";

const defaultProps = {
  orderId: "Order #24324122",
  category: { text: "Challan" },
  carDetails: {
    name: "Skoda Slavia Ambition 1.0 TSI",
    registrationNumber: "DL2CBF2212",
    image: { url: "https://example.com/car.png", alt: "Skoda Slavia" },
  },
  itemText: "1x Item",
  status: { text: "In progress" },
  amountLabel: "Total Amount paid",
  amount: "₹4,300",
  cta: { text: "View order details" },
};

describe("OrderCard", () => {
  it("renders the order ID", () => {
    render(<OrderCard {...defaultProps} />);
    expect(screen.getByTestId("order-card-order-id")).toHaveTextContent(
      "Order #24324122",
    );
  });

  it("renders the category badge", () => {
    render(<OrderCard {...defaultProps} />);
    expect(screen.getByText("Challan")).toBeInTheDocument();
  });

  it("renders car details when provided", () => {
    render(<OrderCard {...defaultProps} />);
    expect(screen.getByTestId("order-card-car-details")).toBeInTheDocument();
    expect(
      screen.getByText("Skoda Slavia Ambition 1.0 TSI"),
    ).toBeInTheDocument();
    expect(screen.getByText("DL2CBF2212")).toBeInTheDocument();
  });

  it("renders car image when provided", () => {
    render(<OrderCard {...defaultProps} />);
    const img = screen.getByAltText("Skoda Slavia");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/car.png");
  });

  it("uses ImageLoader when provided", () => {
    const ImageLoader = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img {...props} data-testid="custom-loader" />
    );
    render(<OrderCard {...defaultProps} ImageLoader={ImageLoader} />);
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });

  it("hides car details when carDetailsVisible is false", () => {
    render(<OrderCard {...defaultProps} carDetailsVisible={false} />);
    expect(
      screen.queryByTestId("order-card-car-details"),
    ).not.toBeInTheDocument();
  });

  it("renders item text and status badge", () => {
    render(<OrderCard {...defaultProps} />);
    expect(screen.getByText("1x Item")).toBeInTheDocument();
    expect(screen.getByText("In progress")).toBeInTheDocument();
  });

  it("renders the dashed divider and amount section", () => {
    render(<OrderCard {...defaultProps} />);
    expect(screen.getByTestId("order-card-divider")).toBeInTheDocument();
    expect(screen.getByTestId("order-card-amount")).toHaveTextContent("₹4,300");
    expect(screen.getByText("Total Amount paid")).toBeInTheDocument();
  });

  it("renders the CTA button", () => {
    render(<OrderCard {...defaultProps} />);
    expect(screen.getByText("View order details")).toBeInTheDocument();
  });

  it("calls onCtaClick when CTA is clicked", () => {
    const onCtaClick = jest.fn();
    render(<OrderCard {...defaultProps} onCtaClick={onCtaClick} />);
    fireEvent.click(screen.getByText("View order details"));
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick when card is clicked", () => {
    const onClick = jest.fn();
    render(<OrderCard {...defaultProps} onClick={onClick} />);
    fireEvent.click(screen.getByTestId("order-card"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies clickable styles when onClick is provided", () => {
    const onClick = jest.fn();
    render(<OrderCard {...defaultProps} onClick={onClick} />);
    const card = screen.getByTestId("order-card");
    expect(card.className).toContain("cursor-pointer");
  });

  it("renders without optional props", () => {
    render(<OrderCard orderId="Order #100" />);
    expect(screen.getByTestId("order-card-order-id")).toHaveTextContent(
      "Order #100",
    );
    expect(
      screen.queryByTestId("order-card-car-details"),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("order-card-item-row")).not.toBeInTheDocument();
    expect(screen.queryByTestId("order-card-divider")).not.toBeInTheDocument();
    expect(screen.queryByTestId("order-card-amount")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<OrderCard {...defaultProps} className="my-custom-class" />);
    const card = screen.getByTestId("order-card");
    expect(card.className).toContain("my-custom-class");
  });

  it("renders without car image when not provided", () => {
    const props = {
      ...defaultProps,
      carDetails: { name: "Skoda Slavia", registrationNumber: "DL2CBF2212" },
    };
    render(<OrderCard {...props} />);
    expect(screen.getByTestId("order-card-car-details")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders without registration number", () => {
    const props = {
      ...defaultProps,
      carDetails: { name: "Skoda Slavia" },
    };
    render(<OrderCard {...props} />);
    expect(screen.getByText("Skoda Slavia")).toBeInTheDocument();
    expect(screen.queryByText("DL2CBF2212")).not.toBeInTheDocument();
  });

  it("renders category with leading icon", () => {
    const icon = <span data-testid="leading-icon">icon</span>;
    render(
      <OrderCard
        {...defaultProps}
        category={{ text: "Challan", leadingIcon: icon }}
      />,
    );
    expect(screen.getByTestId("leading-icon")).toBeInTheDocument();
  });

  it("falls back to car name when image alt is not provided", () => {
    const props = {
      ...defaultProps,
      carDetails: {
        name: "Skoda Slavia",
        registrationNumber: "DL2CBF2212",
        image: { url: "https://example.com/car.png" },
      },
    };
    render(<OrderCard {...props} />);
    const img = screen.getByAltText("Skoda Slavia");
    expect(img).toBeInTheDocument();
  });

  it("falls back to car name when ImageLoader image alt is not provided", () => {
    const ImageLoader = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img {...props} data-testid="custom-loader" />
    );
    const props = {
      ...defaultProps,
      carDetails: {
        name: "Skoda Slavia",
        registrationNumber: "DL2CBF2212",
        image: { url: "https://example.com/car.png" },
      },
    };
    render(<OrderCard {...props} ImageLoader={ImageLoader} />);
    const img = screen.getByTestId("custom-loader");
    expect(img).toHaveAttribute("alt", "Skoda Slavia");
  });
});
