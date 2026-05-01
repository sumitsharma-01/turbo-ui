import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilterDropdown from "./index";

describe("FilterDropdown", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders with default label", () => {
      render(<FilterDropdown />);
      expect(screen.getByText("T1 H6 med")).toBeInTheDocument();
    });

    it("renders custom label", () => {
      render(<FilterDropdown label="Custom Label" />);
      expect(screen.getByText("Custom Label")).toBeInTheDocument();
    });

    it("renders caption", () => {
      render(<FilterDropdown caption="(Test)" />);
      expect(screen.getByText("(Test)")).toBeInTheDocument();
    });

    it("renders as a button element", () => {
      render(<FilterDropdown label="Test" />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement.tagName).toBe("BUTTON");
    });

    it("renders with custom id", () => {
      render(<FilterDropdown id="test-dropdown" label="Test" />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveAttribute("id", "test-dropdown");
    });

    it("renders chevron icon", () => {
      const { container } = render(<FilterDropdown />);
      const chevron = container.querySelector("svg");
      expect(chevron).toBeInTheDocument();
    });
  });

  describe("states", () => {
    it("applies selected state styling", () => {
      render(<FilterDropdown label="Selected Dropdown" selected />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("bg-brand-blue-25");
    });

    it("applies unselected state styling", () => {
      render(<FilterDropdown label="Unselected Dropdown" selected={false} />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("bg-white-500");
    });

    it("disables interaction when disabled", () => {
      render(<FilterDropdown label="Disabled Dropdown" disabled />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toBeDisabled();
    });

    it("applies disabled styling", () => {
      render(<FilterDropdown label="Disabled Dropdown" disabled />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("cursor-not-allowed");
    });
  });

  describe("inverse theme", () => {
    it("applies inverse styling when inverse is true", () => {
      render(<FilterDropdown label="Inverse Dropdown" inverse />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("border-brand-blue-300");
    });

    it("applies inverse selected styling", () => {
      render(<FilterDropdown label="Inverse Selected" inverse selected />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("bg-white-alpha-10");
    });
  });

  describe("icon rendering", () => {
    it("renders icon when provided", () => {
      const { container } = render(<FilterDropdown icon="car-filled" />);
      const iconElement = container.querySelector(".icon-car-filled");
      expect(iconElement).toBeInTheDocument();
    });

    it("does not render icon when not provided", () => {
      const { container } = render(<FilterDropdown />);
      const iconElement = container.querySelector('[class*="icon-"]');
      expect(iconElement).not.toBeInTheDocument();
    });

    it("applies icon background when showIconBg is true", () => {
      const { container } = render(
        <FilterDropdown icon="car-filled" showIconBg={true} />,
      );
      const iconContainer = container.querySelector(".bg-brand-blue-300");
      expect(iconContainer).toBeInTheDocument();
    });

    it("does not apply icon background when showIconBg is false", () => {
      const { container } = render(
        <FilterDropdown icon="car-filled" showIconBg={false} />,
      );
      const iconContainer = container.querySelector(".bg-transparent");
      expect(iconContainer).toBeInTheDocument();
    });
  });

  describe("click interactions", () => {
    it("handles click events when interactive", () => {
      const handleClick = jest.fn();
      render(<FilterDropdown label="Clickable" onClick={handleClick} />);
      const dropdownElement = screen.getByRole("button");

      fireEvent.click(dropdownElement);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not trigger click when disabled", () => {
      const handleClick = jest.fn();
      render(
        <FilterDropdown label="Disabled" disabled onClick={handleClick} />,
      );
      const dropdownElement = screen.getByRole("button");

      fireEvent.click(dropdownElement);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("passes event to click handler", () => {
      const handleClick = jest.fn();
      render(<FilterDropdown label="Test" onClick={handleClick} />);
      const dropdownElement = screen.getByRole("button");

      fireEvent.click(dropdownElement);
      expect(handleClick).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "click",
        }),
      );
    });
  });

  describe("accessibility", () => {
    it("has button role", () => {
      render(<FilterDropdown label="Test" />);
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("has correct button type", () => {
      render(<FilterDropdown label="Test" />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveAttribute("type", "button");
    });

    it("is keyboard accessible when not disabled", () => {
      render(<FilterDropdown label="Test" />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).not.toHaveAttribute("disabled");
    });

    it("is not keyboard accessible when disabled", () => {
      render(<FilterDropdown label="Test" disabled />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveAttribute("disabled");
    });
  });

  describe("compound variants", () => {
    it("applies correct styles for selected + inverse", () => {
      render(<FilterDropdown selected inverse />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("bg-white-alpha-10");
      expect(dropdownElement).toHaveClass("border-hairline");
    });

    it("applies correct styles for not selected + inverse", () => {
      render(<FilterDropdown selected={false} inverse />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("border-brand-blue-300");
    });

    it("applies correct styles for selected + not inverse", () => {
      render(<FilterDropdown selected inverse={false} />);
      const dropdownElement = screen.getByRole("button");
      expect(dropdownElement).toHaveClass("bg-brand-blue-25");
      expect(dropdownElement).toHaveClass("border-brand-blue-300");
    });
  });

  describe("chevron icon", () => {
    it("renders chevron with correct color for default theme", () => {
      const { container } = render(<FilterDropdown inverse={false} />);
      const chevron = container.querySelector("svg");
      expect(chevron).toHaveClass("text-slate-900");
    });

    it("renders chevron with correct color for inverse theme", () => {
      const { container } = render(<FilterDropdown inverse={true} />);
      const chevron = container.querySelector("svg");
      expect(chevron).toHaveClass("text-white-500");
    });
  });
});
