import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import "jest";
import AddonCard from ".";
import type { AddonLineItem } from "./types";

const items: AddonLineItem[] = [
  {
    settlementType: "STANDARD",
    isSelected: false,
    label: { text: "Standard" },
    amount: { text: "₹0" },
    badge: { text: "Settled in 30 days", variant: "NEUTRAL" },
    action: "TOGGLE_SETTLEMENT_TYPE",
  },
  {
    settlementType: "EXPRESS",
    isSelected: true,
    label: { text: "Express" },
    amount: { text: "₹1,500" },
    badge: {
      text: "Settled in 24 hrs",
      icon: "zap-filled",
      variant: "FEATURE",
    },
    action: "TOGGLE_SETTLEMENT_TYPE",
  },
];

describe("AddonCard", () => {
  it("renders without crashing", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-card")).toBeInTheDocument();
  });

  it("renders all line items", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-line-item-0")).toBeInTheDocument();
    expect(screen.getByTestId("addon-line-item-1")).toBeInTheDocument();
  });

  it("renders item labels", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-label-0")).toHaveTextContent("Standard");
    expect(screen.getByTestId("addon-label-1")).toHaveTextContent("Express");
  });

  it("renders item prices", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-price-0")).toHaveTextContent("₹0");
    expect(screen.getByTestId("addon-price-1")).toHaveTextContent("₹1,500");
  });

  it("applies selected color class to selected item label using isSelected", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-label-1")).toHaveClass(
      "text-brand-blue-300",
    );
  });

  it("applies unselected color class to non-selected item label", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-label-0")).toHaveClass("text-slate-950");
  });

  it("applies selected color class to selected item price using isSelected", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-price-1")).toHaveClass(
      "text-brand-blue-300",
    );
  });

  it("applies unselected color class to non-selected item price", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByTestId("addon-price-0")).toHaveClass("text-slate-950");
  });

  it("renders badge text for items with badges", () => {
    render(<AddonCard items={items} />);
    expect(screen.getByText("Settled in 30 days")).toBeInTheDocument();
    expect(screen.getByText("Settled in 24 hrs")).toBeInTheDocument();
  });

  it("calls onSelect with the full item and undefined type when type is not provided", () => {
    const onSelect = jest.fn();
    render(<AddonCard items={items} onSelect={onSelect} />);
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(onSelect).toHaveBeenCalledWith(items[0], undefined);
  });

  it("calls onSelect with the full item and type when type is provided", () => {
    const onSelect = jest.fn();
    render(
      <AddonCard items={items} onSelect={onSelect} type="COURT_CHALLAN" />,
    );
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(onSelect).toHaveBeenCalledWith(items[0], "COURT_CHALLAN");
  });

  it("renders leading icon in badge when badge.icon is a non-empty string", () => {
    const { container } = render(<AddonCard items={[items[1]]} />);
    expect(container.querySelector("i")).toBeInTheDocument();
  });

  it("does not render leading icon in badge when badge.icon is an empty string", () => {
    const { container } = render(<AddonCard items={[items[0]]} />);
    expect(container.querySelector("i")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<AddonCard items={items} className="custom-class" />);
    expect(screen.getByTestId("addon-card")).toHaveClass("custom-class");
  });

  it("renders without badges when badge is not provided", () => {
    const noBadgeItems: AddonLineItem[] = [
      {
        settlementType: "A",
        isSelected: true,
        label: { text: "Option A" },
        amount: { text: "₹0" },
        action: "TOGGLE",
      },
      {
        settlementType: "B",
        isSelected: false,
        label: { text: "Option B" },
        amount: { text: "₹500" },
        action: "TOGGLE",
      },
    ];
    render(<AddonCard items={noBadgeItems} />);
    expect(screen.getByTestId("addon-label-0")).toHaveTextContent("Option A");
    expect(screen.getByTestId("addon-label-1")).toHaveTextContent("Option B");
  });

  it("renders single item without divider", () => {
    render(<AddonCard items={[items[0]]} />);
    expect(screen.getByTestId("addon-line-item-0")).toBeInTheDocument();
    expect(screen.queryByTestId("addon-line-item-1")).not.toBeInTheDocument();
  });
});
