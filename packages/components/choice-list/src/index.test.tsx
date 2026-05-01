import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ChoiceList from "./index";

describe("ChoiceList", () => {
  const defaultItems = [
    {
      id: "1",
      label: "First option",
      checked: false,
    },
    {
      id: "2",
      label: "Second option",
      checked: false,
    },
  ];

  it("renders title correctly using FieldLabel", () => {
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
      />,
    );
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("shows required asterisk when isRequired is true", () => {
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", isRequired: true }}
        items={defaultItems}
      />,
    );
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("renders all items correctly", () => {
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
      />,
    );
    expect(screen.getByText("First option")).toBeInTheDocument();
    expect(screen.getByText("Second option")).toBeInTheDocument();
  });

  it("renders helper text when provided", () => {
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
        helperText="Helper text"
      />,
    );
    expect(screen.getByText("Helper text")).toBeInTheDocument();
  });

  it("renders checkboxes when selectionType is CHECKBOX", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", selectionType: "CHECKBOX" }}
        items={defaultItems}
      />,
    );
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    expect(checkboxes).toHaveLength(2);
  });

  it("renders radio buttons when selectionType is RADIO", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", selectionType: "RADIO" }}
        items={defaultItems}
      />,
    );
    const radios = container.querySelectorAll('input[type="radio"]');
    expect(radios).toHaveLength(2);
  });

  it("calls onItemChange when item is clicked", () => {
    const handleItemChange = jest.fn();
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
        onItemChange={handleItemChange}
      />,
    );

    const firstItem = screen.getByText("First option").closest("div");
    if (firstItem) {
      fireEvent.click(firstItem);
      expect(handleItemChange).toHaveBeenCalledWith("1", true);
    }
  });

  it("applies light theme styles", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
      />,
    );
    const rootElement = container.firstElementChild as HTMLElement;
    expect(rootElement).toHaveClass("bg-white");
  });

  it("applies dark theme styles", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "DARK" }}
        items={defaultItems}
      />,
    );
    const rootElement = container.firstElementChild as HTMLElement;
    expect(rootElement).toHaveClass("bg-transparent");
  });

  it("applies dark theme styles to items", () => {
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "DARK" }}
        items={defaultItems}
      />,
    );
    const item = screen.getByText("First option").closest("div");
    expect(item).toHaveClass("bg-white");
    expect(item).toHaveClass("border-white/20");
  });

  it("applies correct styles to checked items in dark mode", () => {
    const itemsWithSelection = [
      { ...defaultItems[0], checked: true },
      defaultItems[1],
    ];
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "DARK", selectionType: "CHECKBOX" }}
        items={itemsWithSelection}
      />,
    );

    const visualCheckboxes = container.querySelectorAll(
      ".inline-flex.items-center.justify-center",
    );

    const checkedCheckbox = visualCheckboxes[0];
    const uncheckedCheckbox = visualCheckboxes[1];

    expect(checkedCheckbox).not.toHaveClass("bg-transparent");

    expect(uncheckedCheckbox).toHaveClass("bg-transparent");
  });

  it("applies extra padding when addExtraPadding is true", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", addExtraPadding: true }}
        items={defaultItems}
      />,
    );
    const rootElement = container.firstElementChild as HTMLElement;
    expect(rootElement).toHaveClass("pt-240", "pb-240");
  });

  it("applies custom backgroundColor", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{
          theme: "LIGHT",
          backgroundColor: "#ff0000",
        }}
        items={defaultItems}
      />,
    );
    const rootElement = container.firstElementChild as HTMLElement;
    expect(rootElement).toHaveStyle({ backgroundColor: "#ff0000" });
  });

  it("renders CTA button when cta.text is provided", () => {
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
        cta={{
          type: "PRIMARY",
          text: "Submit",
          redirection: {
            action: "API_SUBMIT",
            data: { endpoint: "/ratings/submit" },
          },
        }}
      />,
    );
    expect(screen.getByText("Submit")).toBeInTheDocument();
  });

  it("calls onPrimaryCtaClick when CTA button is clicked", () => {
    const handleCtaClick = jest.fn();
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
        cta={{
          type: "PRIMARY",
          text: "Submit",
        }}
        onPrimaryCtaClick={handleCtaClick}
      />,
    );

    const button = screen.getByText("Submit");
    fireEvent.click(button);
    expect(handleCtaClick).toHaveBeenCalled();
  });

  it("handles empty items array", () => {
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={[]}
      />,
    );
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();
  });

  it("handles missing widgetHeader gracefully", () => {
    render(
      <ChoiceList configuration={{ theme: "LIGHT" }} items={defaultItems} />,
    );
    expect(screen.getByText("First option")).toBeInTheDocument();
  });

  it("handles lowercase theme values", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "light" }}
        items={defaultItems}
      />,
    );
    const rootElement = container.firstElementChild as HTMLElement;
    expect(rootElement).toHaveClass("bg-white");
  });

  it("handles lowercase selectionType values", () => {
    const { container } = render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", selectionType: "radio" }}
        items={defaultItems}
      />,
    );
    const radios = container.querySelectorAll('input[type="radio"]');
    expect(radios).toHaveLength(2);
  });

  it("does not call onItemChange when disabled item is clicked", () => {
    const handleItemChange = jest.fn();
    const itemsWithDisabled = [
      { ...defaultItems[0], disabled: true },
      defaultItems[1],
    ];
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={itemsWithDisabled}
        onItemChange={handleItemChange}
      />,
    );

    const disabledItem = screen.getByText("First option").closest("div");
    if (disabledItem) {
      fireEvent.click(disabledItem);
      expect(handleItemChange).not.toHaveBeenCalled();
    }
  });

  it("applies disabled styling to disabled items", () => {
    const itemsWithDisabled = [
      { ...defaultItems[0], disabled: true },
      defaultItems[1],
    ];
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={itemsWithDisabled}
      />,
    );
    const disabledItem = screen.getByText("First option").closest("div");
    expect(disabledItem).toHaveAttribute("aria-disabled", "true");
    expect(disabledItem).toHaveAttribute("tabIndex", "-1");
  });

  it("unchecks other radio buttons when a radio is checked", () => {
    const handleItemChange = jest.fn();
    const itemsWithSelection = [
      { ...defaultItems[0], checked: true },
      defaultItems[1],
    ];
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", selectionType: "RADIO" }}
        items={itemsWithSelection}
        onItemChange={handleItemChange}
      />,
    );

    const secondItem = screen.getByText("Second option").closest("div");
    if (secondItem) {
      fireEvent.click(secondItem);
      expect(handleItemChange).toHaveBeenCalledWith("1", false);
      expect(handleItemChange).toHaveBeenCalledWith("2", true);
    }
  });

  it("allows unchecking a radio button by clicking it again", () => {
    const handleItemChange = jest.fn();
    const itemsWithSelection = [
      { ...defaultItems[0], checked: true },
      defaultItems[1],
    ];
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", selectionType: "RADIO" }}
        items={itemsWithSelection}
        onItemChange={handleItemChange}
      />,
    );

    const firstItem = screen.getByText("First option").closest("div");
    if (firstItem) {
      fireEvent.click(firstItem);
      expect(handleItemChange).toHaveBeenCalledWith("1", false);
    }
  });

  it("toggles checkbox from checked to unchecked", () => {
    const handleItemChange = jest.fn();
    const itemsWithSelection = [
      { ...defaultItems[0], checked: true },
      defaultItems[1],
    ];
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", selectionType: "CHECKBOX" }}
        items={itemsWithSelection}
        onItemChange={handleItemChange}
      />,
    );

    const firstItem = screen.getByText("First option").closest("div");
    if (firstItem) {
      fireEvent.click(firstItem);
      expect(handleItemChange).toHaveBeenCalledWith("1", false);
    }
  });

  it("handles keyboard navigation with Enter key", () => {
    const handleItemChange = jest.fn();
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
        onItemChange={handleItemChange}
      />,
    );

    const firstItem = screen.getByText("First option").closest("div");
    if (firstItem) {
      fireEvent.keyDown(firstItem, { key: "Enter" });
      expect(handleItemChange).toHaveBeenCalledWith("1", true);
    }
  });

  it("handles keyboard navigation with Space key", () => {
    const handleItemChange = jest.fn();
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
        onItemChange={handleItemChange}
      />,
    );

    const firstItem = screen.getByText("First option").closest("div");
    if (firstItem) {
      fireEvent.keyDown(firstItem, { key: " " });
      expect(handleItemChange).toHaveBeenCalledWith("1", true);
    }
  });

  it("does not trigger on keyboard navigation with other keys", () => {
    const handleItemChange = jest.fn();
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={defaultItems}
        onItemChange={handleItemChange}
      />,
    );

    const firstItem = screen.getByText("First option").closest("div");
    if (firstItem) {
      fireEvent.keyDown(firstItem, { key: "Tab" });
      expect(handleItemChange).not.toHaveBeenCalled();
    }
  });

  it("handles items with undefined checked state", () => {
    const itemsWithUndefined = [
      { id: "1", label: "First option" },
      { id: "2", label: "Second option", checked: false },
    ];
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT" }}
        items={itemsWithUndefined}
      />,
    );
    expect(screen.getByText("First option")).toBeInTheDocument();
    expect(screen.getByText("Second option")).toBeInTheDocument();
  });

  it("handles multiple radio selections correctly", () => {
    const handleItemChange = jest.fn();
    const itemsWithMultiple = [
      { id: "1", label: "Option 1", checked: false },
      { id: "2", label: "Option 2", checked: true },
      { id: "3", label: "Option 3", checked: false },
    ];
    render(
      <ChoiceList
        widgetHeader={{ title: "Test Title" }}
        configuration={{ theme: "LIGHT", selectionType: "RADIO" }}
        items={itemsWithMultiple}
        onItemChange={handleItemChange}
      />,
    );

    const firstItem = screen.getByText("Option 1").closest("div");
    if (firstItem) {
      fireEvent.click(firstItem);
      expect(handleItemChange).toHaveBeenCalledWith("2", false);
      expect(handleItemChange).toHaveBeenCalledWith("1", true);
    }
  });
});
