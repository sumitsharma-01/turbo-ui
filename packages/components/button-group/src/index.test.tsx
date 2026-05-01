import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import ButtonGroup from ".";

const primaryCta = { text: "Continue" };
const secondaryCta = { text: "Cancel" };
const linkCta = { text: "Learn more" };

describe("ButtonGroup", () => {
  it("renders nothing without primary CTA text", () => {
    const { container } = render(
      <ButtonGroup primaryCta={{ text: "" }} secondaryCta={secondaryCta} />,
    );

    expect(container.firstChild).toBeNull();
  });

  it("renders primary and secondary buttons", () => {
    render(<ButtonGroup primaryCta={primaryCta} secondaryCta={secondaryCta} />);

    expect(screen.getByText("Continue")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("renders only the primary button when secondary CTA text is missing", () => {
    render(<ButtonGroup primaryCta={primaryCta} secondaryCta={{ text: "" }} />);

    expect(screen.getByText("Continue")).toBeInTheDocument();
    expect(screen.queryByText("Cancel")).not.toBeInTheDocument();
  });

  it("uses vertical direction by default", () => {
    const { container } = render(
      <ButtonGroup primaryCta={primaryCta} secondaryCta={secondaryCta} />,
    );

    expect(container.firstChild).toHaveClass("flex-col", "gap-8");
  });

  it("supports horizontal direction", () => {
    const { container } = render(
      <ButtonGroup
        direction="horizontal"
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
      />,
    );

    expect(container.firstChild).toHaveClass("flex-row", "items-center");
  });

  it("maps group size to child button size", () => {
    render(
      <ButtonGroup
        size="small"
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
      />,
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveClass("h-320");
    expect(buttons[1]).toHaveClass("h-320");
  });

  it("renders primary plus link combination", () => {
    render(
      <ButtonGroup
        combination="primary-link"
        primaryCta={primaryCta}
        linkCta={linkCta}
        contextualLabel="or"
      />,
    );

    expect(screen.getByText("Continue")).toBeInTheDocument();
    expect(screen.getByText("or")).toHaveClass("text-secondary");
    expect(screen.getByText("Learn more")).toBeInTheDocument();
  });

  it("renders primary-link combination without optional link CTA text", () => {
    render(
      <ButtonGroup
        combination="primary-link"
        primaryCta={primaryCta}
        linkCta={{ text: "" }}
      />,
    );

    expect(screen.getByText("Continue")).toBeInTheDocument();
    expect(screen.queryByText("Learn more")).not.toBeInTheDocument();
  });

  it("supports horizontal primary-link layout", () => {
    const { container } = render(
      <ButtonGroup
        combination="primary-link"
        direction="horizontal"
        primaryCta={primaryCta}
        linkCta={linkCta}
      />,
    );

    expect(container.firstChild).toHaveClass(
      "flex-row",
      "items-center",
      "gap-8",
    );
  });

  it("calls click handlers", () => {
    const primaryCtaClick = jest.fn();
    const secondaryCtaClick = jest.fn();

    render(
      <ButtonGroup
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
        primaryCtaClick={primaryCtaClick}
        secondaryCtaClick={secondaryCtaClick}
      />,
    );

    fireEvent.click(screen.getByText("Continue"));
    fireEvent.click(screen.getByText("Cancel"));

    expect(primaryCtaClick).toHaveBeenCalledTimes(1);
    expect(secondaryCtaClick).toHaveBeenCalledTimes(1);
  });
});
