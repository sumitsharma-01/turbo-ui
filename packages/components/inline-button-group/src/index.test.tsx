import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import InlineButtonGroup from "./index";
import type { CTAProps } from "./types";

const defaultButtons: CTAProps[] = [
  { text: "Call", icon: "phone", theme: "gray-secondary" },
  { text: "Chat", icon: "chat", theme: "brand-secondary" },
];

describe("InlineButtonGroup", () => {
  it("renders nothing when no buttons provided", () => {
    const { container } = render(<InlineButtonGroup buttons={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("uses default props when no props passed", () => {
    const { container } = render(<InlineButtonGroup />);
    expect(container.firstChild).toBeNull();
  });

  it("renders all provided buttons", () => {
    render(<InlineButtonGroup buttons={defaultButtons} />);
    expect(screen.getByText("Call")).toBeInTheDocument();
    expect(screen.getByText("Chat")).toBeInTheDocument();
  });

  it("invokes onClick with item", () => {
    const clickHandler = jest.fn();
    render(
      <InlineButtonGroup buttons={defaultButtons} onClick={clickHandler} />,
    );
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[1]);
    expect(clickHandler).toHaveBeenCalledTimes(1);
    const [eventArg, itemArg] = clickHandler.mock.calls[0];
    expect(itemArg.text).toBe("Chat");
    expect(eventArg).toBeTruthy();
  });

  it("renders with provided size affecting icon class", () => {
    const { container, rerender } = render(
      <InlineButtonGroup buttons={defaultButtons} size="xl" />,
    );
    // icon span should contain class 'text-xl' or 'icon-xl'
    const firstIconSpan = container.querySelector("span.icon") as HTMLElement;
    expect(firstIconSpan?.className).toMatch(/(text-xl|icon-xl)/);

    rerender(<InlineButtonGroup buttons={defaultButtons} size="sm" />);
    const updatedIconSpan = container.querySelector("span.icon") as HTMLElement;
    expect(updatedIconSpan?.className).toMatch(/(text-sm|icon-sm)/);
  });

  it("applies basic layout classes on wrapper", () => {
    const { container } = render(
      <InlineButtonGroup buttons={defaultButtons} />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("flex");
  });

  it("uses justify-evenly when fewer than 3 buttons", () => {
    const { container } = render(
      <InlineButtonGroup buttons={defaultButtons} />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("justify-evenly");
  });

  it("uses justify-between when 3 or more buttons", () => {
    const threeButtons: CTAProps[] = [
      ...defaultButtons,
      { text: "Directions", icon: "navigation", theme: "gray-secondary" },
    ];
    const { container } = render(<InlineButtonGroup buttons={threeButtons} />);
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("justify-between");
  });

  it("applies two-line clamp on labels", () => {
    render(<InlineButtonGroup buttons={defaultButtons} />);
    const label = screen.getByText("Call");
    expect(label).toHaveClass("line-clamp-2");
  });

  it("renders item with only text (no icon)", () => {
    render(
      <InlineButtonGroup
        buttons={[{ text: "OnlyText", icon: "" } as CTAProps]}
      />,
    );
    expect(screen.getByText("OnlyText")).toBeInTheDocument();
    // no icon span should be present
    expect(document.querySelector("span.icon")).toBeNull();
  });

  it("renders item with only icon (no text)", () => {
    const { container } = render(
      <InlineButtonGroup buttons={[{ text: "", icon: "phone" } as CTAProps]} />,
    );
    // label should not render
    expect(container.querySelector("p")).toBeNull();
    // icon span should exist
    expect(document.querySelector("span.icon")).toBeInTheDocument();
  });

  it("uses gray-secondary theme by default when theme is not provided", () => {
    render(
      <InlineButtonGroup
        buttons={[{ text: "NoTheme", icon: "phone" } as CTAProps]}
      />,
    );
    const btn = screen.getByRole("button");
    expect(btn).toHaveClass("bg-brand-blue-25");
  });

  it("clicks without onClick prop using default handler", () => {
    render(
      <InlineButtonGroup
        buttons={[{ text: "NoHandler", icon: "phone" } as CTAProps]}
      />,
    );
    const btn = screen.getByRole("button");
    expect(() => {
      fireEvent.click(btn);
    }).not.toThrow();
  });
});
