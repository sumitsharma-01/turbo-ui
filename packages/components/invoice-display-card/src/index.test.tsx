import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import InvoiceDisplayCard from "./index";
import type { InvoiceItem, InvoiceTotal } from "./types";

describe("InvoiceDisplayCard", () => {
  const mockItems: InvoiceItem[] = [
    {
      title: "Item Title",
      description: "Item description",
      value: "₹9999",
      showInfoIcon: true,
    },
  ];

  const mockTotal: InvoiceTotal = {
    label: "Title final",
    value: "₹4,11,202",
  };

  it("renders without crashing", () => {
    render(<InvoiceDisplayCard items={mockItems} />);
    expect(screen.getByTestId("invoice-display-card")).toBeInTheDocument();
  });

  it("renders all items correctly", () => {
    const items: InvoiceItem[] = [
      { title: "Item 1", description: "Desc 1", value: "₹1000" },
      { title: "Item 2", description: "Desc 2", value: "₹2000" },
      { title: "Item 3", description: "Desc 3", value: "₹3000" },
    ];

    render(<InvoiceDisplayCard items={items} />);

    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
    expect(screen.getByText("Item 3")).toBeInTheDocument();
    expect(screen.getByText("Desc 1")).toBeInTheDocument();
    expect(screen.getByText("Desc 2")).toBeInTheDocument();
    expect(screen.getByText("Desc 3")).toBeInTheDocument();
    expect(screen.getByText("₹1000")).toBeInTheDocument();
    expect(screen.getByText("₹2000")).toBeInTheDocument();
    expect(screen.getByText("₹3000")).toBeInTheDocument();
  });

  it("renders item without description when not provided", () => {
    const items: InvoiceItem[] = [
      { title: "Item Title", value: "₹9999", showInfoIcon: false },
    ];

    render(<InvoiceDisplayCard items={items} />);

    expect(screen.getByText("Item Title")).toBeInTheDocument();
    expect(screen.getByText("₹9999")).toBeInTheDocument();
    expect(screen.queryByText("Item description")).not.toBeInTheDocument();
  });

  it("renders total row when provided", () => {
    render(<InvoiceDisplayCard items={mockItems} total={mockTotal} />);

    expect(screen.getByText("Title final")).toBeInTheDocument();
    expect(screen.getByText("₹4,11,202")).toBeInTheDocument();
  });

  it("does not render total row when not provided", () => {
    render(<InvoiceDisplayCard items={mockItems} />);

    expect(screen.queryByText("Title final")).not.toBeInTheDocument();
    expect(screen.queryByText("₹4,11,202")).not.toBeInTheDocument();
  });

  it("renders info icon when showInfoIcon is true", () => {
    const items: InvoiceItem[] = [
      { title: "Item Title", value: "₹9999", showInfoIcon: true },
    ];

    render(<InvoiceDisplayCard items={items} />);

    const infoButton = screen.getByLabelText("More information");
    expect(infoButton).toBeInTheDocument();
  });

  it("does not render info icon when showInfoIcon is false", () => {
    const items: InvoiceItem[] = [
      { title: "Item Title", value: "₹9999", showInfoIcon: false },
    ];

    render(<InvoiceDisplayCard items={items} />);

    expect(screen.queryByLabelText("More information")).not.toBeInTheDocument();
  });

  it("calls onInfoClick when info icon is clicked", () => {
    const mockOnInfoClick = jest.fn();
    const items: InvoiceItem[] = [
      {
        title: "Item Title",
        value: "₹9999",
        showInfoIcon: true,
        onInfoClick: mockOnInfoClick,
      },
    ];

    render(<InvoiceDisplayCard items={items} />);

    const infoButton = screen.getByLabelText("More information");
    fireEvent.click(infoButton);

    expect(mockOnInfoClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    render(<InvoiceDisplayCard items={mockItems} className="custom-class" />);

    const card = screen.getByTestId("invoice-display-card");
    expect(card).toHaveClass("custom-class");
  });

  it("uses custom testId when provided", () => {
    render(<InvoiceDisplayCard items={mockItems} testId="custom-test-id" />);

    expect(screen.getByTestId("custom-test-id")).toBeInTheDocument();
  });

  it("handles empty items array", () => {
    render(<InvoiceDisplayCard items={[]} />);

    const card = screen.getByTestId("invoice-display-card");
    expect(card).toBeInTheDocument();
  });

  it("renders with default showInfoIcon value (true)", () => {
    const items: InvoiceItem[] = [{ title: "Item Title", value: "₹9999" }];

    render(<InvoiceDisplayCard items={items} />);

    const infoButton = screen.getByLabelText("More information");
    expect(infoButton).toBeInTheDocument();
  });

  it("renders multiple items with total correctly", () => {
    const items: InvoiceItem[] = [
      {
        title: "Ex-Showroom Price",
        description: "Base price",
        value: "₹12,50,000",
      },
      { title: "Insurance", description: "3 years", value: "₹85,000" },
    ];
    const total: InvoiceTotal = { label: "On-Road Price", value: "₹14,85,000" };

    render(<InvoiceDisplayCard items={items} total={total} />);

    expect(screen.getByText("Ex-Showroom Price")).toBeInTheDocument();
    expect(screen.getByText("Insurance")).toBeInTheDocument();
    expect(screen.getByText("On-Road Price")).toBeInTheDocument();
    expect(screen.getByText("₹14,85,000")).toBeInTheDocument();
  });

  it("applies correct container classes for glass effect", () => {
    render(<InvoiceDisplayCard items={mockItems} />);

    const card = screen.getByTestId("invoice-display-card");
    expect(card).toHaveClass("rounded-120");
    expect(card).toHaveClass("pt-160", "px-160", "pb-160");
  });
});
