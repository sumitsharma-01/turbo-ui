import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ChallanCartList from "./index";

const sheetDetails = { title: { text: "Convenience fee details" } };

const item1 = {
  id: "UP41097522312121213",
  header: {
    label: "Challan #",
    value: "UP41097522312121213",
    cta: {
      text: "Remove",
      action: "REMOVE_CHALLAN_BOTTOM_SHEET",
    },
  },
  title: { text: "Violation of road marking" },
  amount: { text: "₹6,000", value: 6000 },
  extraItems: [
    { label: { text: "Fine:" }, value: { text: "₹6,000", color: "#c10007" } },
    {
      label: { text: "Convenience fee:" },
      value: { text: "₹6,000" },
      icon: { name: "info-outline", action: "LEGAL_FEES_BOTTOM_SHEET" },
      sheetDetails,
    },
  ],
};

const item2 = {
  id: "challan-456",
  header: { label: "Challan #", value: "DL9876543" },
  title: { text: "Jumping red light" },
  amount: { text: "₹3,000", value: 3000 },
};

describe("ChallanCartList", () => {
  it("renders without crashing", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByTestId("challan-cart-list")).toBeInTheDocument();
  });

  it("renders items container", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(
      screen.getByTestId("challan-cart-items-container"),
    ).toBeInTheDocument();
  });

  it("renders correct number of items", () => {
    render(<ChallanCartList items={[item1, item2]} />);
    expect(screen.getAllByTestId("challan-cart-item")).toHaveLength(2);
  });

  it("renders a divider between items", () => {
    render(<ChallanCartList items={[item1, item2]} />);
    expect(screen.getAllByTestId("challan-cart-divider")).toHaveLength(1);
  });

  it("does not render a divider for a single item", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(
      screen.queryByTestId("challan-cart-divider"),
    ).not.toBeInTheDocument();
  });

  it("displays the challan label from header.label", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByTestId("challan-cart-label")).toHaveTextContent(
      "Challan #",
    );
  });

  it("displays the challan number from header.value", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByTestId("challan-cart-number")).toHaveTextContent(
      "UP41097522312121213",
    );
  });

  it("displays the violation title from title.text", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByTestId("challan-cart-title")).toHaveTextContent(
      "Violation of road marking",
    );
  });

  it("displays the total amount from amount.text", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByTestId("challan-cart-total-amount")).toHaveTextContent(
      "₹6,000",
    );
  });

  it("renders extra items", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(
      screen.getByTestId("challan-cart-extra-item-value-0"),
    ).toHaveTextContent("₹6,000");
    expect(
      screen.getByTestId("challan-cart-extra-item-value-1"),
    ).toHaveTextContent("₹6,000");
  });

  it("applies color from BFF on extra item value", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByTestId("challan-cart-extra-item-value-0")).toHaveStyle(
      "color: #c10007",
    );
  });

  it("does not apply inline color when value.color is absent", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(
      screen.getByTestId("challan-cart-extra-item-value-1"),
    ).not.toHaveAttribute("style");
  });

  it("renders icon for extra item when icon is provided", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(
      screen.getByTestId("challan-cart-extra-item-icon-1"),
    ).toBeInTheDocument();
  });

  it("calls onIconClick with action, sheetDetails and challanType when icon is clicked", () => {
    const onIconClick = jest.fn();
    render(
      <ChallanCartList
        items={[item1]}
        onIconClick={onIconClick}
        challanType="COURT_CHALLAN"
      />,
    );
    fireEvent.click(screen.getByTestId("challan-cart-extra-item-icon-1"));
    expect(onIconClick).toHaveBeenCalledWith(
      "LEGAL_FEES_BOTTOM_SHEET",
      sheetDetails,
      "COURT_CHALLAN",
    );
  });

  it("calls onIconClick with undefined challanType when challanType is not provided", () => {
    const onIconClick = jest.fn();
    render(<ChallanCartList items={[item1]} onIconClick={onIconClick} />);
    fireEvent.click(screen.getByTestId("challan-cart-extra-item-icon-1"));
    expect(onIconClick).toHaveBeenCalledWith(
      "LEGAL_FEES_BOTTOM_SHEET",
      sheetDetails,
      undefined,
    );
  });

  it("does not render fee row when extraItems is empty", () => {
    render(<ChallanCartList items={[{ ...item1, extraItems: [] }]} />);
    expect(
      screen.queryByTestId("challan-cart-fee-row"),
    ).not.toBeInTheDocument();
  });

  it("does not render fee row when extraItems is not provided", () => {
    render(<ChallanCartList items={[item2]} />);
    expect(
      screen.queryByTestId("challan-cart-fee-row"),
    ).not.toBeInTheDocument();
  });

  it("renders remove CTA when header.cta is provided", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByText("Remove")).toBeInTheDocument();
  });

  it("hides remove CTA when header.cta is not provided", () => {
    render(<ChallanCartList items={[item2]} />);
    expect(screen.queryByText("Remove")).not.toBeInTheDocument();
  });

  it("calls onRemoveChallan with id, undefined sheetDetails, item and undefined challanType when not provided", () => {
    const onRemoveChallan = jest.fn();
    render(
      <ChallanCartList items={[item1]} onRemoveChallan={onRemoveChallan} />,
    );
    fireEvent.click(screen.getByText("Remove"));
    expect(onRemoveChallan).toHaveBeenCalledWith(
      "UP41097522312121213",
      undefined,
      item1,
      undefined,
    );
  });

  it("calls onRemoveChallan with id, sheetDetails, item and challanType when provided", () => {
    const onRemoveChallan = jest.fn();
    const listSheetDetails = { source: "cart" };
    render(
      <ChallanCartList
        items={[item1]}
        onRemoveChallan={onRemoveChallan}
        sheetDetails={listSheetDetails}
        challanType="COURT_CHALLAN"
      />,
    );
    fireEvent.click(screen.getByText("Remove"));
    expect(onRemoveChallan).toHaveBeenCalledWith(
      "UP41097522312121213",
      listSheetDetails,
      item1,
      "COURT_CHALLAN",
    );
  });

  it("applies custom className to the wrapper", () => {
    render(<ChallanCartList items={[item1]} className="custom-class" />);
    expect(screen.getByTestId("challan-cart-list")).toHaveClass("custom-class");
  });

  it("renders infoStrip when provided", () => {
    render(
      <ChallanCartList
        items={[item1]}
        infoStrip={{ label: { text: "2 challans are auto-paid via eNACH" } }}
      />,
    );
    expect(screen.getByTestId("challan-cart-infostrip")).toHaveTextContent(
      "2 challans are auto-paid via eNACH",
    );
  });

  it("does not render infoStrip when not provided", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(
      screen.queryByTestId("challan-cart-infostrip"),
    ).not.toBeInTheDocument();
  });

  it("does not render infoStrip when text is empty", () => {
    render(
      <ChallanCartList items={[item1]} infoStrip={{ label: { text: "" } }} />,
    );
    expect(
      screen.queryByTestId("challan-cart-infostrip"),
    ).not.toBeInTheDocument();
  });

  it("adds negative margin to items container when infoStrip is present", () => {
    render(
      <ChallanCartList
        items={[item1]}
        infoStrip={{ label: { text: "Auto-paid via eNACH" } }}
      />,
    );
    expect(screen.getByTestId("challan-cart-items-container")).toHaveClass(
      "-mb-120",
    );
  });

  it("does not add negative margin when infoStrip is absent", () => {
    render(<ChallanCartList items={[item1]} />);
    expect(screen.getByTestId("challan-cart-items-container")).not.toHaveClass(
      "-mb-120",
    );
  });

  it("does not add negative margin when infoStrip text is empty", () => {
    render(
      <ChallanCartList
        items={[item1]}
        infoStrip={{ label: { text: "   " } }}
      />,
    );
    expect(screen.getByTestId("challan-cart-items-container")).not.toHaveClass(
      "-mb-120",
    );
  });

  describe("skeleton", () => {
    it("renders skeleton for a pending removal item", () => {
      render(
        <ChallanCartList items={[item1]} pendingRemovalIds={[item1.id]} />,
      );
      expect(
        screen.getByTestId("challan-cart-item-skeleton"),
      ).toBeInTheDocument();
    });

    it("does not render real item content for a pending removal item", () => {
      render(
        <ChallanCartList items={[item1]} pendingRemovalIds={[item1.id]} />,
      );
      expect(screen.queryByTestId("challan-cart-item")).not.toBeInTheDocument();
    });

    it("renders skeleton for every item when all ids are pending", () => {
      render(
        <ChallanCartList
          items={[item1, item2]}
          pendingRemovalIds={[item1.id, item2.id]}
        />,
      );
      expect(screen.getAllByTestId("challan-cart-item-skeleton")).toHaveLength(
        2,
      );
    });

    it("renders all items normally when pendingRemovalIds is empty", () => {
      render(<ChallanCartList items={[item1, item2]} pendingRemovalIds={[]} />);
      expect(screen.getAllByTestId("challan-cart-item")).toHaveLength(2);
      expect(
        screen.queryByTestId("challan-cart-item-skeleton"),
      ).not.toBeInTheDocument();
    });

    it("renders skeleton only for matching pending removal id", () => {
      render(
        <ChallanCartList
          items={[item1, item2]}
          pendingRemovalIds={[item2.id]}
        />,
      );
      expect(screen.getAllByTestId("challan-cart-item-skeleton")).toHaveLength(
        1,
      );
      expect(screen.getByTestId("challan-cart-number")).toHaveTextContent(
        "UP41097522312121213",
      );
      expect(screen.queryByText("DL9876543")).not.toBeInTheDocument();
    });

    it("still calls onRemoveChallan for non-pending items when another item is pending", () => {
      const onRemoveChallan = jest.fn();

      render(
        <ChallanCartList
          items={[item1, item2]}
          pendingRemovalIds={[item2.id]}
          onRemoveChallan={onRemoveChallan}
        />,
      );

      fireEvent.click(screen.getByText("Remove"));

      expect(onRemoveChallan).toHaveBeenCalledWith(
        "UP41097522312121213",
        undefined,
        item1,
        undefined,
      );
    });

    it("skeleton has aria-busy and aria-label for accessibility", () => {
      render(
        <ChallanCartList items={[item1]} pendingRemovalIds={[item1.id]} />,
      );
      const skeleton = screen.getByTestId("challan-cart-item-skeleton");
      expect(skeleton).toHaveAttribute("aria-busy", "true");
      expect(skeleton).toHaveAttribute("aria-label", "Loading challan");
    });
  });
});
