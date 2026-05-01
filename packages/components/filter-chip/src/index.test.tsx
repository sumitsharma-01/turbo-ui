import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilterChip from "./index";

describe("FilterChip", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders with default label", () => {
      render(<FilterChip />);
      expect(screen.getByText("T1 H6 med")).toBeInTheDocument();
    });

    it("renders custom label", () => {
      render(<FilterChip label="Custom Label" />);
      expect(screen.getByText("Custom Label")).toBeInTheDocument();
    });

    it("renders caption", () => {
      render(<FilterChip caption="(Test)" />);
      expect(screen.getByText("(Test)")).toBeInTheDocument();
    });

    it("renders as a button element", () => {
      render(<FilterChip label="Test" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement.tagName).toBe("BUTTON");
    });

    it("renders with custom id", () => {
      render(<FilterChip id="test-chip" label="Test" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveAttribute("id", "test-chip");
    });
  });

  describe("states", () => {
    it("applies selected state styling", () => {
      render(<FilterChip label="Selected Chip" selected />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-brand-blue-25");
    });

    it("applies unselected state styling", () => {
      render(<FilterChip label="Unselected Chip" selected={false} />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-white-500");
    });

    it("disables interaction when disabled", () => {
      render(<FilterChip label="Disabled Chip" disabled />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toBeDisabled();
    });

    it("applies disabled styling", () => {
      render(<FilterChip label="Disabled Chip" disabled />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("cursor-not-allowed");
    });
  });

  describe("inverse theme", () => {
    it("applies inverse styling when inverse is true", () => {
      render(<FilterChip label="Inverse Chip" inverse />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("border-slate-400");
    });

    it("applies inverse selected styling", () => {
      render(<FilterChip label="Inverse Selected" inverse selected />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-white-alpha-10");
    });
  });

  describe("icon rendering", () => {
    it("renders icon when provided", () => {
      const { container } = render(<FilterChip icon="car-filled" />);
      const iconElement = container.querySelector(".car-filled");
      expect(iconElement).toBeInTheDocument();
    });

    it("does not render icon when not provided", () => {
      const { container } = render(<FilterChip />);
      const iconElement = container.querySelector("i");
      expect(iconElement).not.toBeInTheDocument();
    });

    it("applies icon background when showIconBg is true", () => {
      const { container } = render(
        <FilterChip icon="car-filled" showIconBg={true} />,
      );
      const iconContainer = container.querySelector(".bg-brand-blue-300");
      expect(iconContainer).toBeInTheDocument();
    });

    it("does not apply icon background when showIconBg is false", () => {
      const { container } = render(
        <FilterChip icon="car-filled" showIconBg={false} />,
      );
      const iconContainer = container.querySelector(".bg-transparent");
      expect(iconContainer).toBeInTheDocument();
    });
  });

  describe("selected indicator", () => {
    it("shows selected indicator when selected", () => {
      const { container } = render(<FilterChip selected />);
      const indicator = container.querySelector(".cross-large-filled");
      expect(indicator).toBeInTheDocument();
    });

    it("does not show selected indicator when not selected", () => {
      const { container } = render(<FilterChip selected={false} />);
      const indicator = container.querySelector(".cross-large-filled");
      expect(indicator).not.toBeInTheDocument();
    });
  });

  describe("click interactions", () => {
    it("handles click events when interactive", () => {
      const handleClick = jest.fn();
      render(<FilterChip label="Clickable" onClick={handleClick} />);
      const chipElement = screen.getByRole("button");

      fireEvent.click(chipElement);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not trigger click when disabled", () => {
      const handleClick = jest.fn();
      render(<FilterChip label="Disabled" disabled onClick={handleClick} />);
      const chipElement = screen.getByRole("button");

      fireEvent.click(chipElement);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("passes event to click handler", () => {
      const handleClick = jest.fn();
      render(<FilterChip label="Test" onClick={handleClick} />);
      const chipElement = screen.getByRole("button");

      fireEvent.click(chipElement);
      expect(handleClick).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "click",
        }),
      );
    });
  });

  describe("accessibility", () => {
    it("has button role", () => {
      render(<FilterChip label="Test" />);
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("has correct button type", () => {
      render(<FilterChip label="Test" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveAttribute("type", "button");
    });

    it("is keyboard accessible when not disabled", () => {
      render(<FilterChip label="Test" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).not.toHaveAttribute("disabled");
    });

    it("is not keyboard accessible when disabled", () => {
      render(<FilterChip label="Test" disabled />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveAttribute("disabled");
    });
  });

  describe("compound variants", () => {
    it("applies correct styles for selected + inverse", () => {
      render(<FilterChip selected inverse />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-white-alpha-10");
      expect(chipElement).toHaveClass("ring-white-500");
    });

    it("applies correct styles for not selected + inverse", () => {
      render(<FilterChip selected={false} inverse />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("border-slate-400");
    });

    it("applies correct styles for selected + not inverse", () => {
      render(<FilterChip selected inverse={false} />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-brand-blue-25");
      expect(chipElement).toHaveClass("ring-brand-blue-300");
    });
  });
});
