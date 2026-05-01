import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TimeSlot from "./index";

describe("TimeSlot", () => {
  describe("basic rendering", () => {
    it("renders with default title", () => {
      render(<TimeSlot />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent("8 AM");
    });

    it("renders with custom title", () => {
      render(<TimeSlot title="10 PM" />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent("10 PM");
    });

    it("renders with time and period in title", () => {
      render(<TimeSlot title="9:30 AM" />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent(
        "9:30 AM",
      );
    });

    it("renders with just time in title", () => {
      render(<TimeSlot title="2" />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent("2");
    });

    it("renders with label badge", () => {
      render(<TimeSlot title="8 AM" label={{ text: "Filling fast" }} />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent("8 AM");
      expect(screen.getByTestId("time-slot-badge")).toBeInTheDocument();
      expect(screen.getByText("Filling fast")).toBeInTheDocument();
    });

    it("renders with label badge and custom variant", () => {
      render(
        <TimeSlot title="9 AM" label={{ text: "Urgent", variant: "error" }} />,
      );
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent("9 AM");
      expect(screen.getByTestId("time-slot-badge")).toBeInTheDocument();
      expect(screen.getByText("Urgent")).toBeInTheDocument();
    });

    it("renders without badge when no label provided", () => {
      render(<TimeSlot title="10 AM" />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent("10 AM");
      expect(screen.queryByTestId("time-slot-badge")).not.toBeInTheDocument();
    });
  });

  describe("state styling", () => {
    it("applies default state styling", () => {
      render(<TimeSlot title="8 AM" />);
      const element = screen.getByTestId("time-slot");
      expect(element).toHaveClass("border-slate-200", "bg-white");
      const content = screen.getByTestId("time-slot-content");
      expect(content).toHaveClass("text-slate-900");
    });

    it("applies selected state styling", () => {
      render(<TimeSlot title="9 AM" selected />);
      const element = screen.getByTestId("time-slot");
      expect(element).toHaveClass("border-brand-blue-300", "bg-brand-blue-25");
      const content = screen.getByTestId("time-slot-content");
      expect(content).toHaveClass("text-brand-blue-300");
    });

    it("applies disabled state styling", () => {
      render(<TimeSlot title="10 AM" disabled />);
      const element = screen.getByTestId("time-slot");
      expect(element).toHaveClass("bg-slate-200", "overflow-hidden");
      const content = screen.getByTestId("time-slot-content");
      expect(content).toHaveClass("text-slate-400");
    });

    it("applies correct styling when both selected and disabled", () => {
      render(<TimeSlot title="8 AM" selected disabled />);
      const element = screen.getByTestId("time-slot");
      expect(element).toHaveClass("bg-slate-200");
      const content = screen.getByTestId("time-slot-content");
      expect(content).toHaveClass("text-slate-400");
    });
  });

  describe("interaction", () => {
    it("calls onClick when clicked in default state", () => {
      const handleClick = jest.fn();
      render(<TimeSlot title="8 AM" onClick={handleClick} />);

      const element = screen.getByTestId("time-slot");
      fireEvent.click(element);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("calls onClick when clicked in selected state", () => {
      const handleClick = jest.fn();
      render(<TimeSlot title="8 AM" selected onClick={handleClick} />);

      const element = screen.getByTestId("time-slot");
      fireEvent.click(element);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when disabled", () => {
      const handleClick = jest.fn();
      render(<TimeSlot title="8 AM" disabled onClick={handleClick} />);

      const element = screen.getByTestId("time-slot");
      fireEvent.click(element);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("passes event object to onClick handler", () => {
      const handleClick = jest.fn();
      render(<TimeSlot title="8 AM" onClick={handleClick} />);

      const element = screen.getByTestId("time-slot");
      fireEvent.click(element);

      expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
      expect(handleClick.mock.calls[0][0].type).toBe("click");
    });
  });

  describe("accessibility", () => {
    it("has button role when onClick is provided and not disabled", () => {
      render(<TimeSlot title="8 AM" onClick={jest.fn()} />);
      const element = screen.getByTestId("time-slot");
      expect(element).toHaveAttribute("role", "button");
      expect(element).toHaveAttribute("tabIndex", "0");
    });

    it("does not have button role when disabled", () => {
      render(<TimeSlot title="8 AM" disabled onClick={jest.fn()} />);
      const element = screen.getByTestId("time-slot");
      expect(element).not.toHaveAttribute("role", "button");
      expect(element).not.toHaveAttribute("tabIndex", "0");
      expect(element).toHaveAttribute("aria-disabled", "true");
    });

    it("does not have button role when onClick is not provided", () => {
      render(<TimeSlot title="8 AM" />);
      const element = screen.getByTestId("time-slot");
      expect(element).not.toHaveAttribute("role", "button");
      expect(element).not.toHaveAttribute("tabIndex", "0");
    });

    it("sets aria-disabled when disabled", () => {
      render(<TimeSlot title="8 AM" disabled />);
      const element = screen.getByTestId("time-slot");
      expect(element).toHaveAttribute("aria-disabled", "true");
    });
  });

  describe("edge cases", () => {
    it("handles empty title", () => {
      render(<TimeSlot title="" />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent("");
    });

    it("handles long title text", () => {
      render(<TimeSlot title="12:30 PM" />);
      expect(screen.getByTestId("time-slot-title")).toHaveTextContent(
        "12:30 PM",
      );
    });

    it("maintains consistent width with different content", () => {
      const { rerender } = render(<TimeSlot title="1 AM" />);
      const element = screen.getByTestId("time-slot");
      expect(element).toHaveClass("min-w-780");

      rerender(<TimeSlot title="12 PM" />);
      expect(element).toHaveClass("min-w-780");
    });
  });
});
