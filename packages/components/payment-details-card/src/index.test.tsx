import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import PaymentDetailsCard from "./index";

jest.mock("../../line-title/src", () => () => (
  <div data-testid="line-title">LineTitle</div>
));

describe("PaymentDetailsCard", () => {
  it("renders heading and breakup sections; item shows badge OR value (not both)", () => {
    const { container } = render(
      <PaymentDetailsCard
        heading="Payment Details"
        breakupSection={[
          {
            key: "charges",
            list: [
              { label: "Base price", value: "₹10,000" },
              {
                label: "Convenience fee",
                value: "₹499",
                badge: { text: "waived", size: "xs" },
              },
            ],
          },
          {
            key: "taxes",
            list: [{ label: "GST", value: "₹2,000" }],
          },
        ]}
      />,
    );

    const heading = screen.getByRole("heading", {
      level: 5,
      name: "Payment Details",
    });
    expect(heading).toBeInTheDocument();
    // class hook added in index.tsx
    expect(heading).toHaveClass(
      "text-fs-130",
      "font-semibold",
      "border-b-[0.5px]",
      "border-slate-200",
      "pb-80",
    );

    expect(screen.getByText("Base price")).toBeInTheDocument();
    expect(screen.getByText("₹10,000")).toHaveClass("text-slate-900");

    expect(screen.getByText("Convenience fee")).toBeInTheDocument();
    expect(screen.getByText("waived")).toBeInTheDocument();
    // when badge exists, value should not render for that item
    expect(screen.queryByText("₹499")).not.toBeInTheDocument();

    expect(screen.getByText("GST")).toBeInTheDocument();
    expect(screen.getByText("₹2,000")).toHaveClass("text-slate-900");

    // quick sanity check: itemClass hook adds flex/justify-between somewhere
    expect(container.querySelector(".justify-between")).toBeTruthy();
    // separator is rendered after each section list
    expect(
      container.querySelectorAll(".h-0\\.5").length,
    ).toBeGreaterThanOrEqual(1);
  });

  it("renders breakupTotal with label + badge + value", () => {
    render(
      <PaymentDetailsCard
        heading="Payment Summary"
        breakupTotal={{
          label: "Total",
          value: "₹12,499",
          badge: { text: "Paid" },
        }}
      />,
    );
    expect(screen.getByText("Payment Summary")).toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
    expect(screen.getByText("₹12,499")).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
  });

  it("renders breakupTotal with label + badge when value is missing", () => {
    render(
      <PaymentDetailsCard
        breakupTotal={{
          label: "Total",
          badge: { text: "Paid" },
        }}
      />,
    );
    expect(screen.getByText("Total")).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    // value should not render
    expect(screen.queryByText("₹12,499")).not.toBeInTheDocument();
  });

  it("renders widget header wrapper when widgetHeader is provided", () => {
    const { container } = render(
      <PaymentDetailsCard widgetHeader={{ title: "Header Title" }} />,
    );
    const headerWrapper = container.querySelector(".mb-160");
    expect(headerWrapper).toBeInTheDocument();
    expect(screen.getByTestId("line-title")).toBeInTheDocument();
  });

  it("applies custom borderColor when provided", () => {
    const { container } = render(<PaymentDetailsCard borderColor="#ff0000" />);
    const card = container.querySelector(".bg-white-500") as HTMLElement;
    expect(card).toBeInTheDocument();
    expect(card).toHaveStyle({ borderColor: "#ff0000" });
  });

  it("renders strip highlight row when strip.text is provided", () => {
    const { getByTestId } = render(
      <PaymentDetailsCard
        strip={{
          text: "You saved ₹499 on convenience fee",
          icon: "info-outline",
          color: "text-brand-blue-300",
          background: "#EEF2FF",
        }}
      />,
    );
    const strip = getByTestId("highlight-row");
    expect(strip).toBeInTheDocument();
    expect(strip).toHaveTextContent("You saved ₹499 on convenience fee");
    expect(strip).toHaveStyle({ backgroundColor: "#EEF2FF" });
    // icon should render with both base icon class and "icon-" prefixed class
    expect(
      document.querySelector(".info-outline.icon-info-outline"),
    ).toBeTruthy();
  });

  it("renders strip with default background + default color when not provided (and no icon)", () => {
    const { getByTestId, container } = render(
      <PaymentDetailsCard
        strip={{
          text: "Default strip",
        }}
      />,
    );

    const strip = getByTestId("highlight-row");
    expect(strip).toBeInTheDocument();
    expect(strip).toHaveTextContent("Default strip");
    // default background should be applied inline
    expect(strip).toHaveStyle({
      backgroundColor: "var(--color-brand-blue-25)",
    });
    // no icon span should be rendered
    expect(
      container.querySelector('span[aria-hidden="true"]'),
    ).not.toBeInTheDocument();

    const textSpan = screen.getByText("Default strip");
    expect(textSpan).toHaveClass("text-brand-blue-300");
  });

  it("renders strip icon with default color when color is not provided", () => {
    const { getByTestId } = render(
      <PaymentDetailsCard
        strip={{
          text: "Icon default color",
          icon: "info-outline",
        }}
      />,
    );
    const strip = getByTestId("highlight-row");
    expect(strip).toHaveStyle({
      backgroundColor: "var(--color-brand-blue-25)",
    });
    // icon should exist, and default text color should be applied
    const iconEl = document.querySelector(
      ".info-outline.icon-info-outline",
    ) as HTMLElement;
    expect(iconEl).toBeTruthy();
    expect(iconEl).toHaveClass("text-brand-blue-300");
    expect(screen.getByText("Icon default color")).toHaveClass(
      "text-brand-blue-300",
    );
  });

  it("does not render strip highlight row when strip.text is empty", () => {
    const { queryByTestId } = render(
      <PaymentDetailsCard strip={{ text: "" } as unknown as never} />,
    );
    expect(queryByTestId("highlight-row")).not.toBeInTheDocument();
  });

  it("does not render section when breakupSection is an empty array", () => {
    const { container } = render(
      <PaymentDetailsCard heading="Payment Details" breakupSection={[]} />,
    );
    expect(screen.getByText("Payment Details")).toBeInTheDocument();
    // No items should be rendered
    const items = container.querySelectorAll("p");
    // Only heading exists as <h5>, so there should be 0 <p> tags
    expect(items.length).toBe(0);
  });

  it("handles breakupSection=null (optional-chain path) without rendering any items", () => {
    const { container } = render(
      <PaymentDetailsCard breakupSection={null as unknown as never} />,
    );
    const items = container.querySelectorAll("p");
    expect(items.length).toBe(0);
  });

  it("does not render list when section.list is empty", () => {
    const { container } = render(
      <PaymentDetailsCard
        breakupSection={[
          {
            key: "empty-list",
            list: [],
          },
        ]}
      />,
    );
    // No list items should be rendered
    const items = container.querySelectorAll("p");
    expect(items.length).toBe(0);
  });

  it("does not render list when section.list is null (optional-chain path)", () => {
    const { container } = render(
      <PaymentDetailsCard
        breakupSection={[
          {
            key: "null-list",
            list: null as unknown as never,
          },
        ]}
      />,
    );
    const items = container.querySelectorAll("p");
    expect(items.length).toBe(0);
  });
});
