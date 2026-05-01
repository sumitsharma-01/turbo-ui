import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ChipSlider from "./index";
import type { ChipSliderItem } from "./index";

const singleRowItems: ChipSliderItem[][] = [
  [
    {
      id: "challan",
      label: "Challan",
      leadingIcon: "receipt",
      trailingIcon: "close",
    },
    { id: "all", label: "All" },
    { id: "pdi", label: "Pre-delivery inspection", leadingIcon: "wrench" },
  ],
];

const twoRowItems: ChipSliderItem[][] = [
  [
    {
      id: "challan",
      label: "Challan",
      leadingIcon: "receipt",
      trailingIcon: "close",
    },
    { id: "all", label: "All" },
  ],
  [
    { id: "insurance", label: "Insurance", leadingIcon: "umbrella" },
    { id: "vhr", label: "Vehicle history report", leadingIcon: "document" },
  ],
];

describe("ChipSlider", () => {
  it("renders all chip labels in a single row", () => {
    render(<ChipSlider items={singleRowItems} />);
    expect(screen.getByText("Challan")).toBeInTheDocument();
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Pre-delivery inspection")).toBeInTheDocument();
  });

  it("renders chips across two rows", () => {
    render(<ChipSlider items={twoRowItems} />);
    expect(screen.getByText("Challan")).toBeInTheDocument();
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Insurance")).toBeInTheDocument();
    expect(screen.getByText("Vehicle history report")).toBeInTheDocument();
  });

  it("marks selected chips as active", () => {
    render(<ChipSlider items={singleRowItems} selectedIds={["challan"]} />);
    const challanButton = screen.getByText("Challan").closest("button");
    expect(challanButton).toHaveClass("bg-brand-blue-25");
  });

  it("does not mark unselected chips as active", () => {
    render(<ChipSlider items={singleRowItems} selectedIds={["challan"]} />);
    const allButton = screen.getByText("All").closest("button");
    expect(allButton).not.toHaveClass("bg-brand-blue-25");
  });

  it("supports multi-select — multiple chips can be active", () => {
    render(
      <ChipSlider items={twoRowItems} selectedIds={["challan", "insurance"]} />,
    );
    const challanButton = screen.getByText("Challan").closest("button");
    const insuranceButton = screen.getByText("Insurance").closest("button");
    expect(challanButton).toHaveClass("bg-brand-blue-25");
    expect(insuranceButton).toHaveClass("bg-brand-blue-25");
  });

  it("calls onChipClick with the chip id when clicked", () => {
    const handleClick = jest.fn();
    render(<ChipSlider items={singleRowItems} onChipClick={handleClick} />);
    fireEvent.click(screen.getByText("All"));
    expect(handleClick).toHaveBeenCalledWith("all");
  });

  it("calls onChipClick when a selected chip is clicked (deselect)", () => {
    const handleClick = jest.fn();
    render(
      <ChipSlider
        items={singleRowItems}
        selectedIds={["challan"]}
        onChipClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByText("Challan"));
    expect(handleClick).toHaveBeenCalledWith("challan");
  });

  it("renders trailing icon when provided in item data", () => {
    const { container } = render(<ChipSlider items={singleRowItems} />);
    const closeIcon = container.querySelector(".icon-close");
    expect(closeIcon).toBeInTheDocument();
  });

  it("does not render trailing icon when not provided in item data", () => {
    const itemsWithoutTrailing: ChipSliderItem[][] = [
      [
        { id: "all", label: "All" },
        { id: "pdi", label: "PDI" },
      ],
    ];
    const { container } = render(<ChipSlider items={itemsWithoutTrailing} />);
    const trailingIcons = container.querySelectorAll(".icon-close");
    expect(trailingIcons).toHaveLength(0);
  });

  it("renders different trailing icons per item", () => {
    const items: ChipSliderItem[][] = [
      [
        { id: "a", label: "A", trailingIcon: "close" },
        { id: "b", label: "B", trailingIcon: "chevron-down" },
      ],
    ];
    const { container } = render(<ChipSlider items={items} />);
    expect(container.querySelector(".icon-close")).toBeInTheDocument();
    expect(container.querySelector(".icon-chevron-down")).toBeInTheDocument();
  });

  it("applies custom className to the container", () => {
    const { container } = render(
      <ChipSlider items={singleRowItems} className="custom-class" />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("renders empty when items is an empty array", () => {
    const { container } = render(<ChipSlider items={[]} />);
    expect(container.querySelector("button")).not.toBeInTheDocument();
  });

  it("renders empty when a row is empty", () => {
    render(<ChipSlider items={[[]]} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("defaults selectedIds to empty array", () => {
    const { container } = render(<ChipSlider items={singleRowItems} />);
    const activeChips = container.querySelectorAll(".bg-brand-blue-25");
    expect(activeChips).toHaveLength(0);
  });

  it("handles disabled chips", () => {
    const disabledItems: ChipSliderItem[][] = [
      [{ id: "disabled-chip", label: "Disabled", disabled: true }],
    ];
    render(<ChipSlider items={disabledItems} />);
    const button = screen.getByText("Disabled").closest("button");
    expect(button).toBeDisabled();
  });
});
