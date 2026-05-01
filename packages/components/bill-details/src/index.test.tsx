import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import React from "react";
import BillDetails from "./index";

const mockLineItems = [
  {
    label: "FASTag amount",
    value: "₹500",
  },
  {
    label: "Convenience fee",
    value: "₹2",
  },
  {
    label: "Discount",
    value: "-₹50",
    state: "success" as const,
  },
  {
    label: "Total",
    value: "₹452",
    showTopDivider: true,
  },
];

const defaultProps = {
  lineItems: mockLineItems,
};

describe("BillDetails", () => {
  it("renders title correctly", () => {
    render(<BillDetails {...defaultProps} />);
    expect(screen.getByText("Bill details")).toBeInTheDocument();
  });

  it("renders custom title when provided", () => {
    render(<BillDetails {...defaultProps} title="Order Summary" />);
    expect(screen.getByText("Order Summary")).toBeInTheDocument();
  });

  it("renders all line items", () => {
    render(<BillDetails {...defaultProps} />);
    expect(screen.getByText("FASTag amount")).toBeInTheDocument();
    expect(screen.getByText("Convenience fee")).toBeInTheDocument();
    expect(screen.getByText("Discount")).toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
  });

  it("renders values correctly", () => {
    render(<BillDetails {...defaultProps} />);
    expect(screen.getByText("₹500")).toBeInTheDocument();
    expect(screen.getByText("₹2")).toBeInTheDocument();
    expect(screen.getByText("-₹50")).toBeInTheDocument();
    expect(screen.getByText("₹452")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <BillDetails {...defaultProps} className="custom-class" />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("applies custom backgroundColor from configuration", () => {
    const { container } = render(
      <BillDetails
        {...defaultProps}
        configuration={{ backgroundColor: "#f0f0f0" }}
      />,
    );
    expect(container.firstChild).toHaveStyle({ backgroundColor: "#f0f0f0" });
  });
});
