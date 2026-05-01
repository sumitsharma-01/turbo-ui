import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import CardPill from "./index";
import { cardPillClass } from "./styles";

describe("CardPill", () => {
  it("renders children correctly", () => {
    render(<CardPill>Test Content</CardPill>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies default tone styling (purple)", () => {
    render(<CardPill>Default</CardPill>);
    const element = screen.getByText("Default");
    expect(element).toHaveClass("bg-pop-purple-900", "text-white-500");
  });

  it("applies tone classes correctly", () => {
    render(
      <div>
        <CardPill tone="purple">Purple</CardPill>
        <CardPill tone="yellow">Yellow</CardPill>
        <CardPill tone="red">Red</CardPill>
        <CardPill tone="gray">Gray</CardPill>
        <CardPill tone="black">Black</CardPill>
        <CardPill tone="green">Green</CardPill>
      </div>,
    );
    expect(screen.getByText("Purple")).toHaveClass(
      "bg-pop-purple-900",
      "text-white-500",
    );
    expect(screen.getByText("Yellow")).toHaveClass(
      "bg-amber-700",
      "text-white-500",
    );
    expect(screen.getByText("Red")).toHaveClass("bg-red-500", "text-white-500");
    expect(screen.getByText("Gray")).toHaveClass(
      "bg-slate-300",
      "text-slate-900",
    );
    expect(screen.getByText("Black")).toHaveClass(
      "bg-slate-900",
      "text-white-500",
    );
    expect(screen.getByText("Green")).toHaveClass(
      "bg-mint-green-900",
      "text-white-500",
    );
  });

  // className prop removed: no longer testing custom className merges
});

describe("cardPillClass", () => {
  it("generates correct classes for different tones", () => {
    expect(cardPillClass({ tone: "purple" })).toContain("bg-pop-purple-900");
    expect(cardPillClass({ tone: "yellow" })).toContain("bg-amber-700");
    expect(cardPillClass({ tone: "red" })).toContain("bg-red-500");
    expect(cardPillClass({ tone: "gray" })).toContain("bg-slate-300");
    expect(cardPillClass({ tone: "black" })).toContain("bg-slate-900");
    expect(cardPillClass({ tone: "green" })).toContain("bg-mint-green-900");
  });
});
