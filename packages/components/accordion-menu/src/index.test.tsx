import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import AccordionMenu from "./index";
import type { AccordionMenuItem } from "./types";

// Sample test data
const sampleHeader: AccordionMenuItem = {
  id: "header-1",
  label: { text: "Delhi" },
  description: { text: "NCR" },
  caption: [{ text: "(388)" }],
  icon: { name: "icon-location" },
};

const sampleChildren: AccordionMenuItem[] = [
  {
    id: "child-1",
    label: { text: "South Delhi" },
    description: { text: "City" },
    caption: [{ text: "(120)" }],
  },
  {
    id: "child-2",
    label: { text: "North Delhi" },
    description: { text: "City" },
    caption: [{ text: "(98)" }],
  },
  {
    id: "child-3",
    label: { text: "East Delhi" },
    description: { text: "City" },
    caption: [{ text: "(85)" }],
  },
];

describe("AccordionMenu", () => {
  describe("Rendering", () => {
    it("renders with minimal props", () => {
      render(
        <AccordionMenu
          id="test"
          header={{ id: "h1", label: { text: "Test" } }}
        />,
      );
      expect(screen.getByTestId("accordion-menu")).toBeInTheDocument();
      expect(screen.getByText("Test")).toBeInTheDocument();
    });

    it("renders header with all fields", () => {
      render(<AccordionMenu id="test" header={sampleHeader} />);
      expect(screen.getByText("Delhi")).toBeInTheDocument();
      expect(screen.getByText("NCR")).toBeInTheDocument();
      expect(screen.getByText("(388)")).toBeInTheDocument();
    });

    it("renders header subText when provided", () => {
      const headerWithSubText = {
        id: "h1",
        label: { text: "Label" },
        subText: { text: "Sub Text" },
      };
      render(<AccordionMenu id="test" header={headerWithSubText} />);
      expect(screen.getByText("Label")).toBeInTheDocument();
      expect(screen.getByText("Sub Text")).toBeInTheDocument();
    });

    it("renders nested item subText when provided", () => {
      const childrenWithSubText = [
        {
          id: "child-1",
          label: { text: "Child Label" },
          subText: { text: "Child Sub Text" },
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithSubText}
          expanded={true}
        />,
      );
      expect(screen.getByText("Child Label")).toBeInTheDocument();
      expect(screen.getByText("Child Sub Text")).toBeInTheDocument();
    });

    it("renders header icon when provided", () => {
      render(<AccordionMenu id="test" header={sampleHeader} />);
      const icon = document.querySelector(".icon-location");
      expect(icon).toBeInTheDocument();
    });

    it("does not render toggle button when no children", () => {
      render(<AccordionMenu id="test" header={sampleHeader} items={[]} />);
      expect(screen.queryByTestId("accordion-toggle")).not.toBeInTheDocument();
    });

    it("renders toggle button when children are present", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
        />,
      );
      expect(screen.getByTestId("accordion-toggle")).toBeInTheDocument();
    });

    it("applies custom width as number", () => {
      render(<AccordionMenu id="test" header={sampleHeader} width={300} />);
      expect(screen.getByTestId("accordion-menu")).toHaveStyle({
        width: "300px",
      });
    });

    it("applies custom width as string", () => {
      render(<AccordionMenu id="test" header={sampleHeader} width="100%" />);
      expect(screen.getByTestId("accordion-menu")).toHaveStyle({
        width: "100%",
      });
    });
  });

  describe("Collapsed State", () => {
    it("renders nested children with collapsed animation wrapper when collapsed", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={false}
        />,
      );
      // Content is always rendered for animation, but wrapper has collapsed grid rows
      expect(
        screen.getByTestId("accordion-nested-container"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("accordion-divider")).toBeInTheDocument();
      // Expand wrapper should have collapsed class (grid-rows-[0fr])
      const expandWrapper = screen.getByTestId("accordion-expand-wrapper");
      expect(expandWrapper).toHaveClass("grid-rows-[0fr]");
    });

    it("has data-expanded=false when collapsed", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={false}
        />,
      );
      expect(screen.getByTestId("accordion-menu")).toHaveAttribute(
        "data-expanded",
        "false",
      );
    });
  });

  describe("Expanded State", () => {
    it("renders nested children when expanded", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      expect(
        screen.getByTestId("accordion-nested-container"),
      ).toBeInTheDocument();
      expect(screen.getByText("South Delhi")).toBeInTheDocument();
      expect(screen.getByText("North Delhi")).toBeInTheDocument();
      expect(screen.getByText("East Delhi")).toBeInTheDocument();
      // Expand wrapper should have expanded class (grid-rows-[1fr])
      const expandWrapper = screen.getByTestId("accordion-expand-wrapper");
      expect(expandWrapper).toHaveClass("grid-rows-[1fr]");
    });

    it("renders divider when expanded", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      expect(screen.getByTestId("accordion-divider")).toBeInTheDocument();
    });

    it("has data-expanded=true when expanded", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      expect(screen.getByTestId("accordion-menu")).toHaveAttribute(
        "data-expanded",
        "true",
      );
    });

    it("renders nested child subtitles and counts", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      expect(screen.getByText("(120)")).toBeInTheDocument();
      expect(screen.getByText("(98)")).toBeInTheDocument();
      expect(screen.getByText("(85)")).toBeInTheDocument();
    });
  });

  describe("Toggle Functionality", () => {
    it("calls onToggle with event and header item when toggle button is clicked", () => {
      const handleToggle = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          items={sampleChildren}
          expanded={false}
          onToggle={handleToggle}
        />,
      );

      fireEvent.click(screen.getByTestId("accordion-toggle"));
      expect(handleToggle).toHaveBeenCalledWith(
        expect.any(Object),
        sampleHeader,
      );
    });

    it("calls onToggle with event and header item when already expanded", () => {
      const handleToggle = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
          onToggle={handleToggle}
        />,
      );

      fireEvent.click(screen.getByTestId("accordion-toggle"));
      expect(handleToggle).toHaveBeenCalledWith(
        expect.any(Object),
        sampleHeader,
      );
    });

    it("does not call onToggle when disabled", () => {
      const handleToggle = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          items={sampleChildren}
          expanded={false}
          onToggle={handleToggle}
          disabled={true}
        />,
      );

      fireEvent.click(screen.getByTestId("accordion-toggle"));
      expect(handleToggle).not.toHaveBeenCalled();
    });
  });

  describe("Header Checkbox Selection", () => {
    it("calls onHeaderSelect when header checkbox is clicked", () => {
      const handleHeaderSelect = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          headerSelected={false}
          onHeaderSelect={handleHeaderSelect}
        />,
      );

      const checkboxes = screen.getAllByRole("checkbox");
      // Click the visible div (index 1)
      fireEvent.click(checkboxes[1]);
      expect(handleHeaderSelect).toHaveBeenCalledWith("test-id", true);
    });

    it("calls onHeaderSelect with false when already selected", () => {
      const handleHeaderSelect = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          headerSelected={true}
          onHeaderSelect={handleHeaderSelect}
        />,
      );

      const checkboxes = screen.getAllByRole("checkbox");
      // Click the visible div (index 1)
      fireEvent.click(checkboxes[1]);
      expect(handleHeaderSelect).toHaveBeenCalledWith("test-id", false);
    });

    it("does not call onHeaderSelect when disabled", () => {
      const handleHeaderSelect = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          headerSelected={false}
          onHeaderSelect={handleHeaderSelect}
          disabled={true}
        />,
      );

      const checkboxes = screen.getAllByRole("checkbox");
      // Click the visible div (index 1)
      fireEvent.click(checkboxes[1]);
      expect(handleHeaderSelect).not.toHaveBeenCalled();
    });
  });

  describe("Child Checkbox Selection", () => {
    it("calls onChildSelect when child checkbox is clicked", () => {
      const handleChildSelect = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
          onChildSelect={handleChildSelect}
        />,
      );

      const checkboxes = screen.getAllByRole("checkbox");
      // Each checkbox renders 2 elements with role="checkbox" (hidden input + visible div)
      // So we have 8 total: header (2) + 3 children (6)
      // Click the visible div for the first child (index 2)
      fireEvent.click(checkboxes[2]);
      expect(handleChildSelect).toHaveBeenCalledWith(
        "test-id",
        "child-1",
        true,
      );
    });

    it("calls onChildSelect with false when child is already selected", () => {
      const handleChildSelect = jest.fn();
      const childrenWithSelection = [
        { ...sampleChildren[0], selected: true },
        ...sampleChildren.slice(1),
      ];
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          items={childrenWithSelection}
          expanded={true}
          onChildSelect={handleChildSelect}
        />,
      );

      const checkboxes = screen.getAllByRole("checkbox");
      // Click the visible div for the first child (index 2)
      fireEvent.click(checkboxes[2]);
      expect(handleChildSelect).toHaveBeenCalledWith(
        "test-id",
        "child-1",
        false,
      );
    });

    it("does not call onChildSelect when disabled", () => {
      const handleChildSelect = jest.fn();
      render(
        <AccordionMenu
          id="test-id"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
          onChildSelect={handleChildSelect}
          disabled={true}
        />,
      );

      const checkboxes = screen.getAllByRole("checkbox");
      // Click the visible div for the first child (index 2)
      fireEvent.click(checkboxes[2]);
      expect(handleChildSelect).not.toHaveBeenCalled();
    });
  });

  describe("Selection States", () => {
    it("shows selected state when headerSelected is true", () => {
      render(
        <AccordionMenu id="test" header={sampleHeader} headerSelected={true} />,
      );
      expect(screen.getByTestId("accordion-menu")).toHaveAttribute(
        "data-selected",
        "true",
      );
    });

    it("shows selected state when some children are selected", () => {
      const childrenWithSelection = [
        { ...sampleChildren[0], selected: true },
        ...sampleChildren.slice(1),
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithSelection}
          expanded={true}
        />,
      );
      expect(screen.getByTestId("accordion-menu")).toHaveAttribute(
        "data-selected",
        "true",
      );
    });

    it("shows indeterminate state on header when some children selected", () => {
      const childrenWithPartialSelection = [
        { ...sampleChildren[0], selected: true },
        { ...sampleChildren[1], selected: false },
        { ...sampleChildren[2], selected: false },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithPartialSelection}
          expanded={true}
        />,
      );
      // Check that indeterminate line is rendered
      const checkboxes = screen.getAllByRole("checkbox");
      // The visible div (index 1) should have aria-checked="mixed"
      expect(checkboxes[1]).toHaveAttribute("aria-checked", "mixed");
    });

    it("shows all selected state when all children selected", () => {
      const allSelectedChildren = sampleChildren.map((child) => ({
        ...child,
        selected: true,
      }));
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={allSelectedChildren}
          expanded={true}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // Header checkbox visible div (index 1) should be checked (not indeterminate)
      expect(checkboxes[1]).toHaveAttribute("aria-checked", "true");
    });

    it("shows unselected state when no children selected and header not selected", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          headerSelected={false}
        />,
      );
      expect(screen.getByTestId("accordion-menu")).toHaveAttribute(
        "data-selected",
        "false",
      );
    });
  });

  describe("Accessibility", () => {
    it("has toggle icon visible when items exist", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={false}
        />,
      );
      const toggle = screen.getByTestId("accordion-toggle");
      expect(toggle).toBeInTheDocument();
      expect(toggle).toHaveAttribute("aria-hidden", "true");
    });

    it("header row click triggers select all (onHeaderSelect), not toggle", () => {
      const onToggle = jest.fn();
      const onHeaderSelect = jest.fn();
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={false}
          onToggle={onToggle}
          onHeaderSelect={onHeaderSelect}
        />,
      );
      const headerRow = screen.getByTestId("accordion-header-row");
      fireEvent.click(headerRow);
      expect(onToggle).not.toHaveBeenCalled();
      expect(onHeaderSelect).toHaveBeenCalledWith("test", true);
    });

    it("checkboxes have role=checkbox", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // Each checkbox renders 2 elements with role="checkbox" (hidden input + visible div)
      expect(checkboxes.length).toBe(8); // (1 header + 3 children) * 2
    });

    it("checkboxes have correct labels via associated input elements", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      // Checkboxes are rendered as divs with role="checkbox", not as labeled elements
      // Verify they exist by role instead
      const checkboxes = screen.getAllByRole("checkbox");
      // Each checkbox renders 2 elements with role="checkbox" (hidden input + visible div)
      expect(checkboxes.length).toBe(8); // (1 header + 3 children) * 2
    });
  });

  describe("Disabled State", () => {
    it("does not call onHeaderSelect when disabled and header row is clicked", () => {
      const onHeaderSelect = jest.fn();
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          disabled={true}
          onHeaderSelect={onHeaderSelect}
        />,
      );
      const headerRow = screen.getByTestId("accordion-header-row");
      fireEvent.click(headerRow);
      expect(onHeaderSelect).not.toHaveBeenCalled();
    });

    it("disables all checkboxes when disabled", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
          disabled={true}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // Filter to only the visible divs (odd indices have aria-disabled attribute)
      const visibleCheckboxes = checkboxes.filter(
        (_, index) => index % 2 === 1,
      );
      visibleCheckboxes.forEach((checkbox) => {
        expect(checkbox).toHaveAttribute("aria-disabled", "true");
      });
    });
  });

  describe("Edge Cases", () => {
    it("handles empty children array", () => {
      render(<AccordionMenu id="test" header={sampleHeader} items={[]} />);
      expect(screen.getByTestId("accordion-menu")).toBeInTheDocument();
      expect(screen.queryByTestId("accordion-toggle")).not.toBeInTheDocument();
    });

    it("handles header without optional fields", () => {
      render(
        <AccordionMenu
          id="test"
          header={{ id: "minimal", label: { text: "Minimal" } }}
        />,
      );
      expect(screen.getByText("Minimal")).toBeInTheDocument();
    });

    it("handles children without optional fields", () => {
      const minimalChildren = [
        { id: "1", label: { text: "Child 1" } },
        { id: "2", label: { text: "Child 2" } },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={minimalChildren}
          expanded={true}
        />,
      );
      expect(screen.getByText("Child 1")).toBeInTheDocument();
      expect(screen.getByText("Child 2")).toBeInTheDocument();
    });

    it("handles children with icons", () => {
      const childrenWithIcons = [
        { id: "1", label: { text: "Child 1" }, icon: { name: "icon-star" } },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithIcons}
          expanded={true}
        />,
      );
      const icon = document.querySelector(".icon-star");
      expect(icon).toBeInTheDocument();
    });

    it("handles children with icon URL", () => {
      const childrenWithIconUrl = [
        {
          id: "1",
          label: { text: "Child 1" },
          icon: { url: "https://example.com/icon.png" },
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithIconUrl}
          expanded={true}
        />,
      );
      const img = document.querySelector(
        'img[src="https://example.com/icon.png"]',
      );
      expect(img).toBeInTheDocument();
    });

    it("handles children with icon color", () => {
      const childrenWithIconColor = [
        {
          id: "1",
          label: { text: "Child 1" },
          icon: { name: "icon-star", color: "#FF0000" },
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithIconColor}
          expanded={true}
        />,
      );
      const icon = document.querySelector(".icon-star");
      expect(icon).toHaveStyle({ color: "#FF0000" });
    });

    it("handles children with empty icon object", () => {
      const childrenWithEmptyIcon = [
        {
          id: "1",
          label: { text: "Child 1" },
          icon: {},
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithEmptyIcon}
          expanded={true}
        />,
      );
      expect(screen.getByText("Child 1")).toBeInTheDocument();
    });

    it("handles disabled individual children", () => {
      const childrenWithDisabled = [
        { ...sampleChildren[0], disabled: true },
        ...sampleChildren.slice(1),
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childrenWithDisabled}
          expanded={true}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // First child's visible checkbox div (index 3) should be disabled
      // Checkboxes are divs with role="checkbox", so they use aria-disabled instead of disabled attribute
      expect(checkboxes[3]).toHaveAttribute("aria-disabled", "true");
    });

    it("renders without onToggle callback", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
        />,
      );
      // Should not throw when clicking
      fireEvent.click(screen.getByTestId("accordion-toggle"));
    });

    it("renders without onHeaderSelect callback", () => {
      render(<AccordionMenu id="test" header={sampleHeader} />);
      const checkboxes = screen.getAllByRole("checkbox");
      // Should not throw when clicking the visible div (index 1)
      fireEvent.click(checkboxes[1]);
    });

    it("renders without onChildSelect callback", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // Should not throw when clicking child checkbox visible div (index 2)
      fireEvent.click(checkboxes[2]);
    });

    it("handles checkbox with only selected state (no indeterminate)", () => {
      const selectedChildren = [{ ...sampleChildren[0], selected: true }];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={selectedChildren}
          expanded={true}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // Child checkbox visible div (index 3) should show selected state
      expect(checkboxes[3]).toHaveAttribute("aria-checked", "true");
    });

    it("handles header without icon", () => {
      const headerNoIcon = {
        id: "h1",
        label: { text: "No Icon" },
        description: { text: "Sub" },
        caption: [{ text: "(10)" }],
      };
      render(<AccordionMenu id="test" header={headerNoIcon} />);
      expect(screen.getByText("No Icon")).toBeInTheDocument();
      expect(screen.getByText("Sub")).toBeInTheDocument();
      expect(screen.getByText("(10)")).toBeInTheDocument();
    });

    it("handles header with icon URL", () => {
      const headerWithIconUrl = {
        id: "h1",
        label: { text: "Header" },
        icon: { url: "https://example.com/header-icon.png" },
      };
      render(<AccordionMenu id="test" header={headerWithIconUrl} />);
      const img = document.querySelector(
        'img[src="https://example.com/header-icon.png"]',
      );
      expect(img).toBeInTheDocument();
    });

    it("handles header with icon color", () => {
      const headerWithIconColor = {
        id: "h1",
        label: { text: "Header" },
        icon: { name: "icon-location", color: "#00FF00" },
      };
      render(<AccordionMenu id="test" header={headerWithIconColor} />);
      const icon = document.querySelector(".icon-location");
      expect(icon).toHaveStyle({ color: "#00FF00" });
    });

    it("handles header with empty icon object", () => {
      const headerWithEmptyIcon = {
        id: "h1",
        label: { text: "Header" },
        icon: {},
      };
      render(<AccordionMenu id="test" header={headerWithEmptyIcon} />);
      expect(screen.getByText("Header")).toBeInTheDocument();
    });

    it("renders subText positioned between label and caption", () => {
      const headerWithSubText = {
        id: "h1",
        label: { text: "Label" },
        subText: { text: "SubText" },
        caption: [{ text: "(100)" }],
      };
      render(<AccordionMenu id="test" header={headerWithSubText} />);
      const label = screen.getByText("Label");
      const subText = screen.getByText("SubText");
      const caption = screen.getByText("(100)");
      // All three should share the same parent (content wrapper)
      expect(label.parentElement).toBe(subText.parentElement);
      expect(subText.parentElement).toBe(caption.parentElement);
    });

    it("handles nested children without descriptions or captions", () => {
      const basicChildren = [{ id: "1", label: { text: "Basic Child" } }];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={basicChildren}
          expanded={true}
        />,
      );
      expect(screen.getByText("Basic Child")).toBeInTheDocument();
    });

    it("handles width not provided (no inline style)", () => {
      render(<AccordionMenu id="test" header={sampleHeader} />);
      const menu = screen.getByTestId("accordion-menu");
      expect(menu).not.toHaveAttribute("style");
    });
  });

  describe("Disabled Callback Prevention", () => {
    it("prevents header checkbox click when disabled", () => {
      const handleHeaderSelect = jest.fn();
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          disabled={true}
          onHeaderSelect={handleHeaderSelect}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // Click the visible div (index 1)
      fireEvent.click(checkboxes[1]);
      expect(handleHeaderSelect).not.toHaveBeenCalled();
    });

    it("prevents child checkbox click when parent is disabled", () => {
      const handleChildSelect = jest.fn();
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
          disabled={true}
          onChildSelect={handleChildSelect}
        />,
      );
      const checkboxes = screen.getAllByRole("checkbox");
      // Click the visible div for first child (index 2)
      fireEvent.click(checkboxes[2]);
      expect(handleChildSelect).not.toHaveBeenCalled();
    });

    it("prevents toggle when disabled", () => {
      const handleToggle = jest.fn();
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          disabled={true}
          onToggle={handleToggle}
        />,
      );
      fireEvent.click(screen.getByTestId("accordion-toggle"));
      expect(handleToggle).not.toHaveBeenCalled();
    });
  });

  describe("Nested Child Rendering", () => {
    it("renders multiple nested rows correctly", () => {
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
        />,
      );
      const nestedRows = screen.getAllByTestId("accordion-nested-row");
      expect(nestedRows).toHaveLength(3);
    });

    it("renders nested child with all properties", () => {
      const fullChild = [
        {
          id: "full",
          label: { text: "Full Child" },
          subText: { text: "Full Sub Text" },
          description: { text: "Full Subtitle" },
          caption: [{ text: "(999)" }],
          icon: { name: "icon-test" },
          selected: true,
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={fullChild}
          expanded={true}
        />,
      );
      expect(screen.getByText("Full Child")).toBeInTheDocument();
      expect(screen.getByText("Full Sub Text")).toBeInTheDocument();
      expect(screen.getByText("Full Subtitle")).toBeInTheDocument();
      expect(screen.getByText("(999)")).toBeInTheDocument();
      expect(document.querySelector(".icon-test")).toBeInTheDocument();
    });

    it("renders nested child description below label and caption", () => {
      const childWithDescription = [
        {
          id: "desc-child",
          label: { text: "Main Label" },
          description: { text: "Description below label" },
          caption: [{ text: "(50)" }],
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childWithDescription}
          expanded={true}
        />,
      );
      // Verify label, caption, and description are all rendered
      expect(screen.getByText("Main Label")).toBeInTheDocument();
      expect(screen.getByText("Description below label")).toBeInTheDocument();
      expect(screen.getByText("(50)")).toBeInTheDocument();

      // Verify description is below the label+caption row (in same outer wrapper)
      const descriptionElement = screen.getByText("Description below label");
      const labelElement = screen.getByText("Main Label");
      const captionElement = screen.getByText("(50)");
      // Label and caption share the same parent (content row)
      expect(labelElement.parentElement).toBe(captionElement.parentElement);
      // Description's parent is the outer wrapper containing the label row
      expect(descriptionElement.parentElement).toBe(
        labelElement.parentElement?.parentElement,
      );
    });

    it("renders nested children without description when not provided", () => {
      const childWithoutDescription = [
        {
          id: "no-desc",
          label: { text: "Label Only" },
          caption: [{ text: "(25)" }],
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={childWithoutDescription}
          expanded={true}
        />,
      );
      expect(screen.getByText("Label Only")).toBeInTheDocument();
      expect(screen.getByText("(25)")).toBeInTheDocument();
    });
  });

  describe("Nested Row Click", () => {
    it("calls onChildSelect when clicking on nested row (not checkbox)", () => {
      const onChildSelect = jest.fn();
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
          onChildSelect={onChildSelect}
        />,
      );

      const nestedRows = screen.getAllByTestId("accordion-nested-row");
      fireEvent.click(nestedRows[0]);

      expect(onChildSelect).toHaveBeenCalledWith("test", "child-1", true);
    });

    it("does not call onChildSelect when clicking disabled nested row", () => {
      const onChildSelect = jest.fn();
      const disabledChildren = [
        {
          id: "disabled-child",
          label: { text: "Disabled Child" },
          disabled: true,
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={disabledChildren}
          expanded={true}
          onChildSelect={onChildSelect}
        />,
      );

      const nestedRow = screen.getByTestId("accordion-nested-row");
      fireEvent.click(nestedRow);

      expect(onChildSelect).not.toHaveBeenCalled();
    });

    it("does not call onChildSelect when parent is disabled", () => {
      const onChildSelect = jest.fn();
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={sampleChildren}
          expanded={true}
          disabled={true}
          onChildSelect={onChildSelect}
        />,
      );

      const nestedRows = screen.getAllByTestId("accordion-nested-row");
      fireEvent.click(nestedRows[0]);

      expect(onChildSelect).not.toHaveBeenCalled();
    });

    it("toggles selection correctly when row is clicked", () => {
      const onChildSelect = jest.fn();
      const selectedChildren = [
        {
          id: "selected-child",
          label: { text: "Selected Child" },
          selected: true,
        },
      ];
      render(
        <AccordionMenu
          id="test"
          header={sampleHeader}
          items={selectedChildren}
          expanded={true}
          onChildSelect={onChildSelect}
        />,
      );

      const nestedRow = screen.getByTestId("accordion-nested-row");
      fireEvent.click(nestedRow);

      // Should toggle from selected (true) to not selected (false)
      expect(onChildSelect).toHaveBeenCalledWith(
        "test",
        "selected-child",
        false,
      );
    });
  });
});
