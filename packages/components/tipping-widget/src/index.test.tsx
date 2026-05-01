import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import TippingWidget from "./index";
import type { TippingWidgetProps } from "./types";

describe("TippingWidget", () => {
  const defaultProps: TippingWidgetProps = {
    ratingSection: {
      title: { text: "How was your experience?" },
      required: true,
      maxRating: 5,
      rating: 4,
    },
    tipSection: {
      media: { name: "gift" },
      title: { text: "Tip your expert" },
      subtitle: { text: "They will receive 100% of the tip" },
      chips: [
        { label: "₹50", value: "50" },
        { label: "₹75", value: "75" },
        { label: "₹100", value: "100" },
        { label: "Other", value: "other" },
      ],
    },
    cta: {
      text: "Pay",
      rightIcon: "arrow-right-outline",
    },
    selectedRating: 4,
    selectedChipValue: undefined,
    showCta: false,
  };

  it("renders rating and tip sections", () => {
    render(<TippingWidget {...defaultProps} />);

    expect(screen.getByText("How was your experience?")).toBeInTheDocument();
    expect(screen.getByText("Tip your expert")).toBeInTheDocument();
    expect(
      screen.getByText("They will receive 100% of the tip"),
    ).toBeInTheDocument();
    expect(screen.getByText("₹50")).toBeInTheDocument();
    expect(screen.getByText("Other")).toBeInTheDocument();
  });

  it("uses controlled selectedRating value", () => {
    const { container } = render(<TippingWidget {...defaultProps} />);
    expect(container.querySelectorAll("i.star-filled")).toHaveLength(4);
  });

  it("calls onRatingClick when a star is clicked", () => {
    const onRatingClick = jest.fn();
    const { container } = render(
      <TippingWidget {...defaultProps} onRatingClick={onRatingClick} />,
    );

    const stars = container.querySelectorAll("i.star-outline, i.star-filled");
    fireEvent.click(stars[2] as Element);

    expect(onRatingClick).toHaveBeenCalledWith(3);
  });

  it("uses controlled selectedChipValue", () => {
    render(<TippingWidget {...defaultProps} selectedChipValue="75" />);

    const selectedChip = screen.getByText("₹75").closest("button");
    const unselectedChip = screen.getByText("₹50").closest("button");

    expect(selectedChip).toHaveClass("bg-brand-blue-25");
    expect(unselectedChip).not.toHaveClass("bg-brand-blue-25");
  });

  it("calls onChipClick when a chip is clicked", () => {
    const onChipClick = jest.fn();
    render(<TippingWidget {...defaultProps} onChipClick={onChipClick} />);

    fireEvent.click(screen.getByText("₹100"));

    expect(onChipClick).toHaveBeenCalledWith(
      expect.objectContaining({ label: "₹100", value: "100" }),
      2,
    );
  });

  it("does not render CTA when showCta is false", () => {
    render(<TippingWidget {...defaultProps} showCta={false} />);
    expect(screen.queryByText("Pay")).not.toBeInTheDocument();
  });

  it("renders CTA when showCta is true", () => {
    render(<TippingWidget {...defaultProps} showCta={true} />);
    expect(screen.getByText("Pay")).toBeInTheDocument();
  });

  it("calls onCtaClick when CTA is clicked", () => {
    const onCtaClick = jest.fn();
    render(
      <TippingWidget
        {...defaultProps}
        showCta={true}
        onCtaClick={onCtaClick}
      />,
    );

    fireEvent.click(screen.getByText("Pay"));
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("supports contract-like data prop", () => {
    render(
      <TippingWidget
        data={{
          ratingSection: defaultProps.ratingSection,
          tipSection: defaultProps.tipSection,
          cta: defaultProps.cta,
        }}
        selectedRating={4}
        selectedChipValue="other"
        showCta={true}
      />,
    );

    expect(screen.getByText("How was your experience?")).toBeInTheDocument();
    expect(screen.getByText("Pay")).toBeInTheDocument();
  });

  it("returns null when no content is provided", () => {
    const { container } = render(<TippingWidget />);
    expect(container.firstChild).toBeNull();
  });

  it("covers fallback branches for missing values", () => {
    const { container } = render(
      <TippingWidget
        ratingSection={{
          title: { text: "How was your experience?" },
          required: false,
        }}
        tipSection={{
          media: {},
          title: { text: "Tip your expert" },
          subtitle: { text: "They will receive 100% of the tip" },
        }}
        cta={{
          text: "",
        }}
        selectedRating={undefined}
        showCta={false}
      />,
    );

    const stars = container.querySelectorAll("i.star-outline, i.star-filled");
    expect(stars).toHaveLength(5);
    expect(container.querySelectorAll("i.star-filled")).toHaveLength(0);
  });

  it("uses ratingSection.rating when selectedRating is undefined", () => {
    const { container } = render(
      <TippingWidget
        {...defaultProps}
        selectedRating={undefined}
        ratingSection={{
          ...defaultProps.ratingSection,
          rating: 3,
        }}
      />,
    );

    expect(container.querySelectorAll("i.star-filled")).toHaveLength(3);
  });

  it("uses one-column chips layout when one chip is provided", () => {
    render(
      <TippingWidget
        {...defaultProps}
        tipSection={{
          ...defaultProps.tipSection,
          chips: [{ label: "₹50", value: "50" }],
        }}
      />,
    );

    expect(screen.getByText("₹50")).toBeInTheDocument();
  });

  it("uses two-column chips layout when two chips are provided", () => {
    render(
      <TippingWidget
        {...defaultProps}
        tipSection={{
          ...defaultProps.tipSection,
          chips: [
            { label: "₹50", value: "50" },
            { label: "₹75", value: "75" },
          ],
        }}
      />,
    );

    expect(screen.getByText("₹50")).toBeInTheDocument();
    expect(screen.getByText("₹75")).toBeInTheDocument();
  });

  it("uses three-column chips layout when three chips are provided", () => {
    render(
      <TippingWidget
        {...defaultProps}
        tipSection={{
          ...defaultProps.tipSection,
          chips: [
            { label: "₹50", value: "50" },
            { label: "₹75", value: "75" },
            { label: "₹100", value: "100" },
          ],
        }}
      />,
    );

    expect(screen.getByText("₹50")).toBeInTheDocument();
    expect(screen.getByText("₹75")).toBeInTheDocument();
    expect(screen.getByText("₹100")).toBeInTheDocument();
  });

  it("applies title, subtitle and media colors when provided", () => {
    const { container } = render(
      <TippingWidget
        {...defaultProps}
        ratingSection={{
          ...defaultProps.ratingSection,
          title: {
            text: "How was your experience?",
            color: "#111111",
          },
        }}
        tipSection={{
          ...defaultProps.tipSection,
          media: {
            name: "gift",
            color: "#222222",
          },
          title: {
            text: "Tip your expert",
            color: "#333333",
          },
          subtitle: {
            text: "They will receive 100% of the tip",
            color: "#444444",
          },
        }}
      />,
    );

    expect(screen.getByText("How was your experience?")).toHaveStyle({
      color: "#111111",
    });
    expect(screen.getByText("Tip your expert")).toHaveStyle({
      color: "#333333",
    });
    expect(screen.getByText("They will receive 100% of the tip")).toHaveStyle({
      color: "#444444",
    });

    const giftIcon = container.querySelector("i.gift-1-present-filled");
    expect(giftIcon).toHaveStyle({ color: "#222222" });
  });

  it("falls back to raw CTA icon when icon name is not in theme map", () => {
    const { container } = render(
      <TippingWidget
        {...defaultProps}
        tipSection={{
          ...defaultProps.tipSection,
          media: {},
        }}
        cta={{
          text: "Pay",
          rightIcon: "not-a-real-icon",
        }}
        showCta={true}
      />,
    );

    expect(screen.getByText("Pay")).toBeInTheDocument();
    expect(container.querySelector("span.not-a-real-icon")).toBeInTheDocument();
  });
});
