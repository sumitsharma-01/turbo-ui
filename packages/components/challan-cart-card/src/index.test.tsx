import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ChallanCartCard from ".";
import type { ChallanCartCardItem } from "./types";

const defaultItem: ChallanCartCardItem = {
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
};

describe("ChallanCartCard", () => {
  it("renders without crashing", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(screen.getByTestId("challan-cart-card")).toBeInTheDocument();
  });

  it("renders challan ID value", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(screen.getByTestId("challan-id")).toHaveTextContent(
      "UP4109752230801104312",
    );
  });

  it("renders issued date from header subTitle", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(screen.getByTestId("challan-issued-date")).toHaveTextContent(
      "Issued on 15 May, 2025",
    );
  });

  it("renders challan title", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(screen.getByTestId("challan-title")).toHaveTextContent(
      "Wrong side driving",
    );
  });

  it("renders price from subTitle", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(screen.getByTestId("challan-price")).toHaveTextContent("₹9,999");
  });

  it("renders add button with cta text when cta is provided", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(screen.getByTestId("challan-add-button")).toBeInTheDocument();
    expect(screen.getByTestId("challan-add-button")).toHaveTextContent("+ Add");
  });

  it("does not render add button when cta is absent", () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { cta, ...headerWithoutCta } = defaultItem.header;
    render(
      <ChallanCartCard item={{ ...defaultItem, header: headerWithoutCta }} />,
    );
    expect(screen.queryByTestId("challan-add-button")).not.toBeInTheDocument();
  });

  it("calls onAdd with the full item when add button is clicked", () => {
    const onAdd = jest.fn();
    render(<ChallanCartCard item={defaultItem} onAdd={onAdd} />);
    fireEvent.click(screen.getByTestId("challan-add-button"));
    expect(onAdd).toHaveBeenCalledWith(defaultItem);
  });

  it("calls onCopyId with the full item when copy icon button is clicked", () => {
    const onCopyId = jest.fn();
    render(<ChallanCartCard item={defaultItem} onCopyId={onCopyId} />);
    fireEvent.click(screen.getByRole("button", { name: /copy challan id/i }));
    expect(onCopyId).toHaveBeenCalledWith(defaultItem);
  });

  it("does not throw when copy button is clicked without onCopyId", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(() => {
      fireEvent.click(screen.getByRole("button", { name: /copy challan id/i }));
    }).not.toThrow();
  });

  it("applies custom className", () => {
    render(<ChallanCartCard item={defaultItem} className="custom-class" />);
    expect(screen.getByTestId("challan-cart-card")).toHaveClass("custom-class");
  });

  it("renders with accessible article role derived from title", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(
      screen.getByRole("article", {
        name: /challan card: wrong side driving/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders header label text", () => {
    render(<ChallanCartCard item={defaultItem} />);
    expect(screen.getByText("Challan #")).toBeInTheDocument();
  });
});
