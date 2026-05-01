/// <reference types="@testing-library/jest-dom" />

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DateSlot from "./index";
import { dateSlotVariants, labelVariants, dateVariants } from "./styles";

describe("DateSlot", () => {
  it("renders title and subTitle correctly", () => {
    render(<DateSlot title="Tomorrow" subTitle="20 Aug" />);
    expect(screen.getByText("Tomorrow")).toBeInTheDocument();
    expect(screen.getByText("20 Aug")).toBeInTheDocument();
  });

  it("applies default variant styling", () => {
    const { container } = render(
      <DateSlot title="Tomorrow" subTitle="20 Aug" variant="default" />,
    );
    const element = container.firstChild;
    expect(element).toHaveClass("border-slate-200", "bg-white");
    expect(screen.getByText("Tomorrow")).toHaveClass("text-slate-900");
    expect(screen.getByText("20 Aug")).toHaveClass("text-slate-900");
  });

  it("applies selected state styling", () => {
    const { container } = render(
      <DateSlot title="Tomorrow" subTitle="20 Aug" selected />,
    );
    const element = container.firstChild;
    expect(element).toHaveClass("border-brand-blue-300", "bg-brand-blue-25");
    expect(screen.getByText("Tomorrow")).toHaveClass("text-brand-blue-300");
    expect(screen.getByText("20 Aug")).toHaveClass("text-brand-blue-300");
  });

  it("applies disabled state styling", () => {
    const { container } = render(
      <DateSlot title="Tomorrow" subTitle="20 Aug" isDisabled />,
    );
    const element = container.firstChild;
    expect(element).toHaveClass("bg-slate-200");
    expect(screen.getByText("Tomorrow")).toHaveClass("text-slate-400");
    expect(screen.getByText("20 Aug")).toHaveClass("text-slate-400");
  });

  it("renders view-all variant correctly", () => {
    render(<DateSlot variant="view-all" />);
    expect(screen.getByText("All dates")).toBeInTheDocument();
    expect(screen.getByText("All dates")).toHaveClass("text-brand-blue-300");
  });

  it("has fixed width and cursor pointer", () => {
    const { container } = render(<DateSlot title="Test" subTitle="01 Jan" />);
    const element = container.firstChild;
    expect(element).toHaveClass("w-860", "min-w-860", "cursor-pointer");
  });

  it("handles onClick when provided", () => {
    const handleClick = jest.fn();
    const { container } = render(
      <DateSlot onClick={handleClick} title="Clickable" subTitle="01 Jan" />,
    );
    const element = container.firstChild as HTMLElement;

    fireEvent.click(element);
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "click",
      }),
    );
    expect(element).toHaveAttribute("role", "button");
    expect(element).toHaveAttribute("tabIndex", "0");
  });

  it("does not fire onClick when disabled", () => {
    const handleClick = jest.fn();
    const { container } = render(
      <DateSlot
        onClick={handleClick}
        isDisabled
        title="Disabled Click"
        subTitle="01 Jan"
      />,
    );
    const element = container.firstChild as HTMLElement;

    fireEvent.click(element);
    expect(handleClick).not.toHaveBeenCalled();
    expect(element).not.toHaveAttribute("role");
    expect(element).not.toHaveAttribute("tabIndex");
  });

  it("does not have button role when onClick is not provided", () => {
    const { container } = render(
      <DateSlot title="Not Clickable" subTitle="01 Jan" />,
    );
    const element = container.firstChild as HTMLElement;

    expect(element).not.toHaveAttribute("role");
    expect(element).not.toHaveAttribute("tabIndex");
  });

  it("uses default values when label and date are not provided", () => {
    render(<DateSlot />);
    expect(screen.getByText("Tomorrow")).toBeInTheDocument();
    expect(screen.getByText("20 Aug")).toBeInTheDocument();
  });
});

describe("Variant functions", () => {
  describe("dateSlotVariants", () => {
    it("generates correct classes for default variant", () => {
      expect(dateSlotVariants({ variant: "default" })).toContain("p-2.5");
      expect(dateSlotVariants({ variant: "default" })).toContain("w-860");
      expect(dateSlotVariants({ variant: "default" })).toContain(
        "cursor-pointer",
      );
      expect(
        dateSlotVariants({
          variant: "default",
          selected: false,
          disabled: false,
        }),
      ).toContain("border-slate-200");
      expect(
        dateSlotVariants({
          variant: "default",
          selected: false,
          disabled: false,
        }),
      ).toContain("bg-white");
    });

    it("generates correct classes for view-all variant", () => {
      expect(dateSlotVariants({ variant: "view-all" })).toContain("gap-0.5");
      expect(dateSlotVariants({ variant: "view-all" })).toContain(
        "border-slate-200",
      );
    });

    it("generates correct classes for selected state", () => {
      expect(dateSlotVariants({ selected: true })).toContain(
        "border-brand-blue-300",
      );
      expect(dateSlotVariants({ selected: true })).toContain(
        "bg-brand-blue-25",
      );
    });

    it("generates correct classes for disabled state", () => {
      expect(dateSlotVariants({ disabled: true })).toContain("bg-slate-200");
    });
  });

  describe("labelVariants", () => {
    it("generates correct text color classes for different states", () => {
      expect(labelVariants({ selected: false, disabled: false })).toContain(
        "text-slate-900",
      );
      expect(labelVariants({ selected: true })).toContain(
        "text-brand-blue-300",
      );
      expect(labelVariants({ disabled: true })).toContain("text-slate-400");
    });
  });

  describe("dateVariants", () => {
    it("generates correct text color classes for different states", () => {
      expect(dateVariants({ selected: false, disabled: false })).toContain(
        "text-slate-900",
      );
      expect(dateVariants({ selected: true })).toContain("text-brand-blue-300");
      expect(dateVariants({ disabled: true })).toContain("text-slate-400");
    });
  });
});
