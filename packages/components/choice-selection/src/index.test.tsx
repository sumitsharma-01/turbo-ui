import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ChoiceSelection from "./index";
import type { ChoiceSelectionProps, ChoiceSelectionData } from "./types";
import "@testing-library/jest-dom";

const defaultProps: ChoiceSelectionProps = {
  type: "CHOICE_SELECTION",
  data: {
    widgetHeader: {
      title: "How was your experience?",
      description: "Please select one or more options",
    },
    configuration: {
      theme: "LIGHT",
      backgroundColor: "#FFFFFF",
      addExtraPadding: true,
      isRequired: true,
    },
    isMultiple: true,
    items: [
      { id: "1", label: "Excellent" },
      { id: "2", label: "Good" },
      { id: "3", label: "Average" },
    ],
    helperText: "Your feedback is valuable to us",
    cta: {
      type: "PRIMARY",
      text: "Submit",
      leadingIcon: "sparkle-filled",
      trailingIcon: "home-round-door-outline",
    },
  },
  onCtaClick: jest.fn(),
};

describe("ChoiceSelection", () => {
  it("renders correctly with provided props", () => {
    render(<ChoiceSelection {...defaultProps} />);

    expect(screen.getByText("How was your experience?")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
    expect(screen.getByText("Excellent")).toBeInTheDocument();
    expect(screen.getByText("Good")).toBeInTheDocument();
    expect(screen.getByText("Average")).toBeInTheDocument();
    expect(
      screen.getByText("Your feedback is valuable to us"),
    ).toBeInTheDocument();
    expect(screen.getByText("Submit")).toBeInTheDocument();
  });

  it("handles single selection correctly", () => {
    const singleSelectProps: ChoiceSelectionProps = {
      ...defaultProps,
      data: { ...defaultProps.data, isMultiple: false },
    };
    render(<ChoiceSelection {...singleSelectProps} />);

    const option1 = screen.getByText("Excellent");
    const option2 = screen.getByText("Good");

    fireEvent.click(option1);
    expect(option1.closest("button")).toHaveClass("bg-brand-blue-25");

    fireEvent.click(option2);
    expect(option2.closest("button")).toHaveClass("bg-brand-blue-25");
    expect(option1.closest("button")).not.toHaveClass("bg-brand-blue-25");
  });

  it("handles multiple selection correctly", () => {
    render(<ChoiceSelection {...defaultProps} />);

    const option1 = screen.getByText("Excellent");
    const option2 = screen.getByText("Good");

    fireEvent.click(option1);
    fireEvent.click(option2);

    expect(option1.closest("button")).toHaveClass("bg-brand-blue-25");
    expect(option2.closest("button")).toHaveClass("bg-brand-blue-25");
  });

  it("calls onCtaClick with selected IDs", () => {
    const onCtaClick = jest.fn();
    render(<ChoiceSelection {...defaultProps} onCtaClick={onCtaClick} />);

    fireEvent.click(screen.getByText("Excellent"));
    fireEvent.click(screen.getByText("Good"));
    fireEvent.click(screen.getByText("Submit"));

    expect(onCtaClick).toHaveBeenCalledWith(["1", "2"]);
  });

  it("returns null if type is not CHOICE_SELECTION", () => {
    const invalidProps = {
      ...defaultProps,
      type: "INVALID" as unknown as ChoiceSelectionProps["type"],
    };
    const { container } = render(<ChoiceSelection {...invalidProps} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly with minimal props", () => {
    const minimalProps: ChoiceSelectionProps = {
      type: "CHOICE_SELECTION",
      data: {
        items: [],
      },
    };
    render(<ChoiceSelection {...minimalProps} />);
    // Should not crash
  });

  it("renders with dark theme and background color", () => {
    const darkProps: ChoiceSelectionProps = {
      ...defaultProps,
      data: {
        ...defaultProps.data,
        configuration: {
          ...defaultProps.data.configuration,
          theme: "DARK",
          backgroundColor: "#000000",
        },
      },
    };
    const { container } = render(<ChoiceSelection {...darkProps} />);
    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("bg-slate-900");
    expect(mainDiv).toHaveStyle({ backgroundColor: "#000000" });
  });

  it("handles selection toggle in multiple mode", () => {
    render(<ChoiceSelection {...defaultProps} />);
    const option1 = screen.getByText("Excellent");

    fireEvent.click(option1);
    expect(option1.closest("button")).toHaveClass("bg-brand-blue-25");

    fireEvent.click(option1);
    expect(option1.closest("button")).not.toHaveClass("bg-brand-blue-25");
  });

  it("does not disable CTA when isRequired is false", () => {
    const optionalProps: ChoiceSelectionProps = {
      ...defaultProps,
      data: {
        ...defaultProps.data,
        configuration: {
          ...defaultProps.data.configuration,
          isRequired: false,
        },
      },
    };
    render(<ChoiceSelection {...optionalProps} />);
    const submitBtn = screen.getByText("Submit").closest("button");
    expect(submitBtn).not.toBeDisabled();
  });

  it("renders correctly when items is missing", () => {
    const noItemsProps: ChoiceSelectionProps = {
      type: "CHOICE_SELECTION",
      data: { items: [] } as ChoiceSelectionData,
    };
    render(<ChoiceSelection {...noItemsProps} />);
    // Should not crash
  });

  it("renders correctly when items is undefined", () => {
    const undefinedItemsProps: ChoiceSelectionProps = {
      type: "CHOICE_SELECTION",
      data: { items: undefined } as unknown as ChoiceSelectionData,
    };
    render(<ChoiceSelection {...undefinedItemsProps} />);
    // Should not crash and use default empty array
  });

  it("renders correctly when items property is omitted", () => {
    const omittedItemsProps: ChoiceSelectionProps = {
      type: "CHOICE_SELECTION",
      data: {} as unknown as ChoiceSelectionData,
    };
    render(<ChoiceSelection {...omittedItemsProps} />);
    // Should not crash and use default empty array
  });

  it("truncates chip labels to 23 characters", () => {
    const longLabel =
      "This is a very long chip label that exceeds 23 characters";
    const longLabelProps: ChoiceSelectionProps = {
      type: "CHOICE_SELECTION",
      data: {
        items: [{ id: "1", label: longLabel }],
      },
    };
    render(<ChoiceSelection {...longLabelProps} />);
    const truncatedLabel = longLabel.slice(0, 23);
    const chip = screen.getByText(truncatedLabel);
    expect(chip).toBeInTheDocument();
    expect(chip.textContent?.length).toBeLessThanOrEqual(23);
  });

  it("truncates helper text to 100 characters", () => {
    const longHelperTextProps: ChoiceSelectionProps = {
      type: "CHOICE_SELECTION",
      data: {
        items: [{ id: "1", label: "Option 1" }],
        helperText: "A".repeat(150), // 150 characters
      },
    };
    render(<ChoiceSelection {...longHelperTextProps} />);
    const helperText = screen.getByText(/^A+$/);
    expect(helperText.textContent?.length).toBe(100);
  });

  it("limits chips to maximum 10 items", () => {
    const manyItemsProps: ChoiceSelectionProps = {
      type: "CHOICE_SELECTION",
      data: {
        items: Array.from({ length: 15 }, (_, i) => ({
          id: `${i + 1}`,
          label: `Option ${i + 1}`,
        })),
      },
    };
    render(<ChoiceSelection {...manyItemsProps} />);
    // Should only render first 10 items
    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 10")).toBeInTheDocument();
    expect(screen.queryByText("Option 11")).not.toBeInTheDocument();
  });

  it("calls onChipSelection with selected choice and all selected IDs in multiple mode", () => {
    const onChipSelection = jest.fn();
    render(
      <ChoiceSelection {...defaultProps} onChipSelection={onChipSelection} />,
    );

    fireEvent.click(screen.getByText("Excellent"));
    expect(onChipSelection).toHaveBeenCalledWith(
      { id: "1", label: "Excellent" },
      ["1"],
    );

    fireEvent.click(screen.getByText("Good"));
    expect(onChipSelection).toHaveBeenCalledWith({ id: "2", label: "Good" }, [
      "1",
      "2",
    ]);
  });

  it("calls onChipSelection with selected choice and all selected IDs in single mode", () => {
    const onChipSelection = jest.fn();
    const singleSelectProps: ChoiceSelectionProps = {
      ...defaultProps,
      data: { ...defaultProps.data, isMultiple: false },
    };
    render(
      <ChoiceSelection
        {...singleSelectProps}
        onChipSelection={onChipSelection}
      />,
    );

    fireEvent.click(screen.getByText("Excellent"));
    expect(onChipSelection).toHaveBeenCalledWith(
      { id: "1", label: "Excellent" },
      ["1"],
    );

    fireEvent.click(screen.getByText("Good"));
    expect(onChipSelection).toHaveBeenCalledWith({ id: "2", label: "Good" }, [
      "2",
    ]);
  });

  it("calls onChipSelection when deselecting in multiple mode", () => {
    const onChipSelection = jest.fn();
    render(
      <ChoiceSelection {...defaultProps} onChipSelection={onChipSelection} />,
    );

    const option1 = screen.getByText("Excellent");
    fireEvent.click(option1);
    expect(onChipSelection).toHaveBeenCalledWith(
      { id: "1", label: "Excellent" },
      ["1"],
    );

    // Deselect
    fireEvent.click(option1);
    expect(onChipSelection).toHaveBeenCalledWith(
      { id: "1", label: "Excellent" },
      [],
    );
  });

  it("does not call onChipSelection when callback is not provided", () => {
    const onChipSelection = jest.fn();
    render(<ChoiceSelection {...defaultProps} />);

    fireEvent.click(screen.getByText("Excellent"));
    expect(onChipSelection).not.toHaveBeenCalled();
  });
});
