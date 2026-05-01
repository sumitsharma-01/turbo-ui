import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import VerticalStepper from "./index";
import type { StepItem } from "./types";

const mockSteps: StepItem[] = [
  { id: "s1", title: "Step One", description: "First step description" },
  { id: "s2", title: "Step Two", description: "Second step description" },
  { id: "s3", title: "Step Three" },
  { id: "s4", title: "Step Four", description: "Fourth step description" },
];

describe("VerticalStepper", () => {
  describe("Basic Rendering", () => {
    it("renders without crashing", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      expect(screen.getByTestId("vertical-stepper")).toBeInTheDocument();
    });

    it("renders all steps", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      mockSteps.forEach((step, index) => {
        expect(screen.getByTestId(`step-item-${index}`)).toBeInTheDocument();
        expect(screen.getByTestId(`step-title-${index}`)).toHaveTextContent(
          step.title,
        );
      });
    });

    it("renders descriptions when provided", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      expect(screen.getByTestId("step-description-0")).toHaveTextContent(
        "First step description",
      );
      expect(
        screen.queryByTestId("step-description-2"),
      ).not.toBeInTheDocument();
    });

    it("has correct accessibility attributes on steps list", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={1} />);
      const stepsList = screen.getByTestId("vertical-stepper-steps");
      expect(stepsList).toHaveAttribute("role", "list");
      expect(stepsList).toHaveAttribute("aria-label", "Progress steps");
    });

    it("marks active step with aria-current", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={1} />);
      expect(screen.getByTestId("step-item-1")).toHaveAttribute(
        "aria-current",
        "step",
      );
      expect(
        screen.getByTestId("step-item-0").getAttribute("aria-current"),
      ).toBeNull();
    });
  });

  describe("Card Styles", () => {
    it("applies card styles to root container", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      const root = screen.getByTestId("vertical-stepper");
      expect(root).toHaveClass("bg-white-500");
      expect(root).toHaveClass("border");
      expect(root).toHaveClass("border-slate-300");
      expect(root).toHaveClass("rounded-200");
    });
  });

  describe("Header content", () => {
    it("does not render header when not provided", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      expect(
        screen.queryByTestId("vertical-stepper-header"),
      ).not.toBeInTheDocument();
    });

    it("renders header content when provided", () => {
      render(
        <VerticalStepper
          steps={mockSteps}
          currentIndex={0}
          headerContent={<div data-testid="custom-header">Preview header</div>}
        />,
      );
      expect(screen.getByTestId("vertical-stepper-header")).toBeInTheDocument();
      expect(screen.getByTestId("custom-header")).toHaveTextContent(
        "Preview header",
      );
    });
  });

  describe("Step States", () => {
    it("applies active title color to the current step", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={2} />);
      expect(screen.getByTestId("step-title-2")).toHaveClass("text-slate-900");
    });

    it("applies inactive title color to non-current steps", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={1} />);
      expect(screen.getByTestId("step-title-0")).toHaveClass("text-slate-400");
      expect(screen.getByTestId("step-title-3")).toHaveClass("text-slate-400");
    });

    it("renders active dot as ring with inner dot", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={1} />);
      const activeStep = screen.getByTestId("step-item-1");
      const ring = activeStep.querySelector(".border-brand-blue-300");
      expect(ring).toBeInTheDocument();
      const innerDot = ring?.querySelector(".bg-white");
      expect(innerDot).toBeInTheDocument();
    });

    it("renders inactive dots as solid circles in brand-blue-200", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={1} />);
      const inactiveStep = screen.getByTestId("step-item-0");
      const inactiveDot = inactiveStep.querySelector(".bg-brand-blue-200");
      expect(inactiveDot).toBeInTheDocument();
    });
  });

  describe("Connector Lines", () => {
    it("renders connector lines between steps but not after last step", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      const allConnectors = screen
        .getByTestId("vertical-stepper-steps")
        .querySelectorAll('[class*="min-h-px"][class*="rounded-full"]');
      expect(allConnectors.length).toBe(mockSteps.length - 1);
    });

    it("active step connector uses brand-blue-300", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      const activeStep = screen.getByTestId("step-item-0");
      const connector = activeStep.querySelector(
        '[class*="min-h-px"].bg-brand-blue-300',
      );
      expect(connector).toBeInTheDocument();
    });

    it("inactive step connector uses brand-blue-200", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      const inactiveStep = screen.getByTestId("step-item-1");
      const connector = inactiveStep.querySelector(
        '[class*="min-h-px"].bg-brand-blue-200',
      );
      expect(connector).toBeInTheDocument();
    });
  });

  describe("Click Handling", () => {
    it("calls onStepClick when a step title is clicked", () => {
      const handleClick = jest.fn();
      render(
        <VerticalStepper
          steps={mockSteps}
          currentIndex={1}
          onStepClick={handleClick}
        />,
      );
      fireEvent.click(screen.getByTestId("step-title-1"));
      expect(handleClick).toHaveBeenCalledWith(1, mockSteps[1]);
    });

    it("calls onStepClick when step row button is clicked", () => {
      const handleClick = jest.fn();
      render(
        <VerticalStepper
          steps={mockSteps}
          currentIndex={1}
          onStepClick={handleClick}
        />,
      );
      const stepButton = screen.getByLabelText("Step 1: Step One - inactive");
      fireEvent.click(stepButton);
      expect(handleClick).toHaveBeenCalledWith(0, mockSteps[0]);
    });

    it("calls onStepClick for any step", () => {
      const handleClick = jest.fn();
      render(
        <VerticalStepper
          steps={mockSteps}
          currentIndex={1}
          onStepClick={handleClick}
        />,
      );

      fireEvent.click(screen.getByTestId("step-title-0"));
      expect(handleClick).toHaveBeenCalledWith(0, mockSteps[0]);

      fireEvent.click(screen.getByTestId("step-title-3"));
      expect(handleClick).toHaveBeenCalledWith(3, mockSteps[3]);
    });

    it("does not throw when no onStepClick provided", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={1} />);
      expect(() =>
        fireEvent.click(screen.getByTestId("step-title-2")),
      ).not.toThrow();
    });

    it("renders step rows as buttons when clickable", () => {
      render(
        <VerticalStepper
          steps={mockSteps}
          currentIndex={1}
          onStepClick={jest.fn()}
        />,
      );
      const stepButton = screen.getByTestId("step-item-0");
      expect(stepButton.tagName).toBe("BUTTON");
      expect(stepButton).toHaveAttribute("type", "button");
    });

    it("renders step rows as divs when not clickable", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={1} />);
      const stepRow = screen.getByTestId("step-item-0");
      expect(stepRow.tagName).toBe("DIV");
    });
  });

  describe("Custom Content", () => {
    it("renders custom content when provided", () => {
      const stepsWithContent: StepItem[] = [
        {
          id: "c1",
          title: "With Content",
          content: <div data-testid="custom-slot">Custom content here</div>,
        },
        { id: "c2", title: "Without Content" },
      ];

      render(<VerticalStepper steps={stepsWithContent} currentIndex={0} />);
      expect(screen.getByTestId("custom-slot")).toBeInTheDocument();
    });

    it("does not render content slot when not provided", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={0} />);
      expect(screen.queryByTestId("step-content-0")).not.toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles single step without connector", () => {
      render(
        <VerticalStepper
          steps={[{ id: "only", title: "Only Step" }]}
          currentIndex={0}
        />,
      );
      expect(screen.getByTestId("step-item-0")).toBeInTheDocument();
      const connectors = screen
        .getByTestId("vertical-stepper-steps")
        .querySelectorAll('[class*="min-h-px"][class*="rounded-full"]');
      expect(connectors.length).toBe(0);
    });

    it("handles empty steps array", () => {
      render(<VerticalStepper steps={[]} currentIndex={0} />);
      expect(screen.getByTestId("vertical-stepper")).toBeInTheDocument();
    });

    it("all steps inactive when currentIndex is out of range", () => {
      render(<VerticalStepper steps={mockSteps} currentIndex={99} />);
      mockSteps.forEach((_, index) => {
        expect(screen.getByTestId(`step-title-${index}`)).toHaveClass(
          "text-slate-400",
        );
      });
    });
  });
});
