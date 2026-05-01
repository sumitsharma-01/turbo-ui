import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ChallanCardSlider from ".";
import type { ChallanCardSliderItem } from "./types";
import "@testing-library/jest-dom";

const mockItems: ChallanCardSliderItem[] = [
  {
    id: "1",
    header: {
      label: { text: "Challan #" },
      value: { text: "UP4109752230801104312" },
      subTitle: { text: "Issued on 15 May, 2025" },
      icon: { name: "copy", action: "COPY" },
      cta: { text: "+ Add", action: "ADD_CHALLAN" },
    },
    title: { text: "Wrong side driving" },
    subTitle: { text: "₹9,999" },
  },
  {
    id: "2",
    header: {
      label: { text: "Challan #" },
      value: { text: "MH12AB1234567890" },
      subTitle: { text: "Issued on 01 Jan, 2025" },
      icon: { name: "copy", action: "COPY" },
      cta: { text: "+ Add", action: "ADD_CHALLAN" },
    },
    title: { text: "Overspeeding" },
    subTitle: { text: "₹2,000" },
  },
];

const defaultProps = { items: mockItems };

describe("ChallanCardSlider", () => {
  it("renders without crashing", () => {
    render(<ChallanCardSlider {...defaultProps} />);
    expect(screen.getByTestId("challan-card-slider")).toBeInTheDocument();
  });

  it("renders all challan cards", () => {
    render(<ChallanCardSlider {...defaultProps} />);
    expect(screen.getAllByTestId("challan-cart-card")).toHaveLength(2);
  });

  it("calls onAdd with the full item when add button is clicked", () => {
    const onAdd = jest.fn();
    render(<ChallanCardSlider {...defaultProps} onAdd={onAdd} />);
    fireEvent.click(screen.getAllByTestId("challan-add-button")[0]);
    expect(onAdd).toHaveBeenCalledWith(mockItems[0]);
  });

  it("calls onCopyId with the full item when copy button is clicked", () => {
    const onCopyId = jest.fn();
    render(<ChallanCardSlider {...defaultProps} onCopyId={onCopyId} />);
    fireEvent.click(
      screen.getAllByRole("button", { name: /copy challan id/i })[0],
    );
    expect(onCopyId).toHaveBeenCalledWith(mockItems[0]);
  });

  it("applies custom className", () => {
    render(<ChallanCardSlider {...defaultProps} className="custom-class" />);
    expect(screen.getByTestId("challan-card-slider")).toHaveClass(
      "custom-class",
    );
  });

  it("renders with a single item", () => {
    render(<ChallanCardSlider items={[mockItems[0]]} />);
    expect(screen.getAllByTestId("challan-cart-card")).toHaveLength(1);
  });
});
