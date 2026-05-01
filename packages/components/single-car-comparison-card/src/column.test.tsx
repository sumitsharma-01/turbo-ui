import React from "react";
import { render, screen } from "@testing-library/react";
import { Column } from "./column";
import type { CardContentData } from "./types";

const sampleColumnData: CardContentData = {
  title: "New Car",
  finalPrice: {
    icon: "",
    color: "#FF6467",
    value: "₹6.7 Cr",
  },
  values: [
    {
      title: "On road price",
      value: "₹53.7 Lakh",
    },
    {
      title: "Insurance",
      value: "₹1.8L",
    },
    {
      title: "Maintenance",
      value: "₹1.2L",
    },
  ],
  type: "bad",
};

describe("Column", () => {
  it("renders with all required data", () => {
    render(<Column {...sampleColumnData} />);

    expect(screen.getByText("New Car")).toBeInTheDocument();
    expect(screen.getByText("On road price")).toBeInTheDocument();
    expect(screen.getByText("₹53.7 Lakh")).toBeInTheDocument();
    expect(screen.getByText("Insurance")).toBeInTheDocument();
    expect(screen.getByText("₹1.8L")).toBeInTheDocument();
    expect(screen.getByText("Maintenance")).toBeInTheDocument();
    expect(screen.getByText("₹1.2L")).toBeInTheDocument();
    expect(screen.getByText("₹6.7 Cr")).toBeInTheDocument();
  });

  it("applies correct base classes", () => {
    const { container } = render(<Column {...sampleColumnData} />);

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass(
      "flex",
      "flex-col",
      "w-[8.0625rem]",
      "h-[13.625rem]",
      "items-center",
      "relative",
      "rounded-2xl",
      "overflow-hidden",
      "border-t",
      "border-gray-300",
    );
  });

  it("applies bad type styling", () => {
    const { container } = render(<Column {...sampleColumnData} type="bad" />);

    const mainDiv = container.firstChild as HTMLElement;
    // Bad type uses gradient borders via inline styles
    expect(mainDiv.style.backgroundImage).toContain("linear-gradient");
    expect(mainDiv.style.backgroundSize).toContain("1px 70%");
  });

  it("applies good type styling (default)", () => {
    const goodData = { ...sampleColumnData, type: "good" as const };
    const { container } = render(<Column {...goodData} />);

    const mainDiv = container.firstChild as HTMLElement;
    // Good type has gradient borders via inline styles
    expect(mainDiv.style.backgroundImage).toContain("linear-gradient");
    expect(mainDiv.style.backgroundSize).toContain("1px 70%");
  });

  it("applies custom className", () => {
    const { container } = render(
      <Column {...sampleColumnData} className="custom-class" />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("custom-class");
  });

  it("renders all sections with correct structure", () => {
    const { container } = render(<Column {...sampleColumnData} />);

    // Check heading section
    const headingSection = container.querySelector(
      ".flex.items-center.justify-center.gap-2\\.5",
    );
    expect(headingSection).toBeInTheDocument();
    expect(headingSection).toHaveTextContent("New Car");

    // Check sections (values array)
    const sections = container.querySelectorAll(
      ".flex.flex-col.items-center.justify-center",
    );
    expect(sections.length).toBeGreaterThan(0);
    expect(sections[0]).toHaveTextContent("On road price");
    expect(sections[0]).toHaveTextContent("₹53.7 Lakh");
    if (sections[1]) {
      expect(sections[1]).toHaveTextContent("Insurance");
      expect(sections[1]).toHaveTextContent("₹1.8L");
    }
    if (sections[2]) {
      expect(sections[2]).toHaveTextContent("Maintenance");
      expect(sections[2]).toHaveTextContent("₹1.2L");
    }

    // Check conclusion section
    const conclusionSection = container.querySelector(
      ".flex.flex-col.min-h-\\[2\\.375rem\\]",
    );
    expect(conclusionSection).toBeInTheDocument();
    expect(conclusionSection).toHaveTextContent("₹6.7 Cr");
  });

  it("applies correct conclusion section styling", () => {
    const { container } = render(<Column {...sampleColumnData} />);

    const conclusionSection = container.querySelector(
      ".flex.flex-col.min-h-\\[2\\.375rem\\]",
    );
    expect(conclusionSection).toHaveClass(
      "flex",
      "flex-col",
      "min-h-[2.375rem]",
      "items-center",
      "justify-center",
      "gap-0.5",
      "px-[1.0625rem]",
      "py-1.5",
      "pb-2",
      "relative",
      "self-stretch",
      "w-full",
      "rounded-lg",
    );
  });

  it("handles different column types correctly", () => {
    const goodColumn = { ...sampleColumnData, type: "good" as const };
    const badColumn = { ...sampleColumnData, type: "bad" as const };

    const { container: goodContainer } = render(<Column {...goodColumn} />);
    const { container: badContainer } = render(<Column {...badColumn} />);

    const goodDiv = goodContainer.firstChild as HTMLElement;
    const badDiv = badContainer.firstChild as HTMLElement;

    // Both types use gradient backgrounds for borders via inline styles
    expect(goodDiv.style.backgroundImage).toContain("linear-gradient");
    expect(badDiv.style.backgroundImage).toContain("linear-gradient");

    // Both should have backgroundSize set for borders
    expect(goodDiv.style.backgroundSize).toContain("1px 70%");
    expect(badDiv.style.backgroundSize).toContain("1px 70%");
  });

  it("renders with default type when not specified", () => {
    const goodData = { ...sampleColumnData, type: "good" as const };
    const { container } = render(<Column {...goodData} />);

    const mainDiv = container.firstChild as HTMLElement;
    // The "good" type has gradient borders via inline styles
    expect(mainDiv.style.backgroundImage).toContain("linear-gradient");
    expect(mainDiv.style.backgroundSize).toContain("1px 70%");
  });

  it("handles long text content correctly", () => {
    const longTextData: CardContentData = {
      ...sampleColumnData,
      title: "Very Long Car Model Name That Should Be Truncated",
      finalPrice: {
        icon: "",
        color: "#FF6467",
        value: "Very Long Conclusion Text That Should Be Truncated",
      },
    };

    render(<Column {...longTextData} />);

    expect(
      screen.getByText("Very Long Car Model Name That Should Be Truncated"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Very Long Conclusion Text That Should Be Truncated"),
    ).toBeInTheDocument();
  });

  it("applies correct text styling classes", () => {
    const { container } = render(<Column {...sampleColumnData} />);

    // Check heading text styling
    const headingText = container.querySelector(".font-semibold.text-fs-110");
    expect(headingText).toHaveClass("text-white", "text-center");

    // Check subheading text styling
    const subheadings = container.querySelectorAll(".font-medium.text-fs-110");
    subheadings.forEach((subheading) => {
      expect(subheading).toHaveClass("text-white-alpha-60", "text-center");
    });

    // Check value text styling - more specific selector to avoid conclusion
    const valueElements = container.querySelectorAll(
      ".self-stretch.font-semibold.text-fs-130",
    );
    valueElements.forEach((value) => {
      expect(value).toHaveClass("text-slate-200", "text-center");
    });

    // Check conclusion text styling
    const conclusionText = container.querySelector(
      ".w-fit.font-semibold.text-fs-130",
    );
    expect(conclusionText).toHaveClass("text-red-400");
  });

  it("handles empty values array", () => {
    const emptyValuesData: CardContentData = {
      ...sampleColumnData,
      values: [],
    };

    render(<Column {...emptyValuesData} />);

    expect(screen.getByText("New Car")).toBeInTheDocument();
    expect(screen.getByText("₹6.7 Cr")).toBeInTheDocument();
  });

  it("handles undefined finalPrice", () => {
    const noFinalPriceData = {
      ...sampleColumnData,
      finalPrice: undefined as unknown as { value: string },
    };

    const { container } = render(<Column {...noFinalPriceData} />);

    expect(screen.getByText("New Car")).toBeInTheDocument();
    const conclusionSection = container.querySelector(
      ".flex.flex-col.min-h-\\[2\\.375rem\\]",
    );
    expect(conclusionSection).toBeInTheDocument();
    // When finalPrice is undefined, finalValue should be undefined and render empty
    expect(conclusionSection?.textContent).toBe("");
  });

  it("handles single value in values array", () => {
    const singleValueData: CardContentData = {
      ...sampleColumnData,
      values: [
        {
          title: "Single Value",
          value: "₹10L",
        },
      ],
    };

    render(<Column {...singleValueData} />);

    expect(screen.getByText("Single Value")).toBeInTheDocument();
    expect(screen.getByText("₹10L")).toBeInTheDocument();
  });

  it("renders with default type when type is not provided", () => {
    const noTypeData = {
      ...sampleColumnData,
      type: undefined,
    };
    const { container } = render(<Column {...noTypeData} />);

    const mainDiv = container.firstChild as HTMLElement;
    // Should default to "good" type which has gradient borders via inline styles
    expect(mainDiv.style.backgroundImage).toContain("linear-gradient");
    expect(mainDiv.style.backgroundSize).toContain("1px 70%");
  });

  it("handles multiple values correctly", () => {
    const multipleValuesData: CardContentData = {
      ...sampleColumnData,
      values: [
        {
          title: "Value 1",
          value: "₹10L",
        },
        {
          title: "Value 2",
          value: "₹20L",
        },
        {
          title: "Value 3",
          value: "₹30L",
        },
        {
          title: "Value 4",
          value: "₹40L",
        },
      ],
    };

    render(<Column {...multipleValuesData} />);

    expect(screen.getByText("Value 1")).toBeInTheDocument();
    expect(screen.getByText("Value 2")).toBeInTheDocument();
    expect(screen.getByText("Value 3")).toBeInTheDocument();
    expect(screen.getByText("Value 4")).toBeInTheDocument();
  });

  it("renders icon in finalPrice when provided", () => {
    const dataWithIcon: CardContentData = {
      ...sampleColumnData,
      finalPrice: {
        icon: "icon-arrow-up",
        color: "#00FF00",
        value: "₹5.5 Cr",
      },
    };

    const { container } = render(<Column {...dataWithIcon} />);

    // Check that icon is rendered
    const iconElement = container.querySelector(".icon-arrow-up");
    expect(iconElement).toBeInTheDocument();
    expect(iconElement).toHaveAttribute("aria-hidden");

    // Check that finalPrice value is still rendered
    expect(screen.getByText("₹5.5 Cr")).toBeInTheDocument();
  });

  it("does not render icon when not provided in finalPrice", () => {
    const dataWithoutIcon: CardContentData = {
      ...sampleColumnData,
      finalPrice: {
        color: "#FF0000",
        value: "₹6.7 Cr",
      },
    };

    const { container } = render(<Column {...dataWithoutIcon} />);

    // Check that no icon is rendered
    const iconElement = container.querySelector('[aria-hidden="true"]');
    expect(iconElement).not.toBeInTheDocument();

    // Check that finalPrice value is still rendered
    expect(screen.getByText("₹6.7 Cr")).toBeInTheDocument();
  });
});
