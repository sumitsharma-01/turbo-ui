import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FetchedInfoCard from "./index";
import type { InfoItem } from "./types";

describe("FetchedInfoCard", () => {
  const mockItems: InfoItem[] = [
    {
      description: "Description 1",
      label: "Label 1",
    },
    {
      description: "Description 2",
      label: "Label 2",
    },
  ];

  const mockOnClick = jest.fn();

  describe("Basic Rendering", () => {
    it("renders title correctly with string (backward compatibility)", () => {
      render(<FetchedInfoCard title="Test Title" items={mockItems} />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
    });

    it("renders title with description only", () => {
      render(
        <FetchedInfoCard
          title={{ description: "Card Description" }}
          items={mockItems}
        />,
      );
      expect(screen.getByText("Card Description")).toBeInTheDocument();
    });

    it("renders title with label only", () => {
      render(
        <FetchedInfoCard title={{ label: "Card Label" }} items={mockItems} />,
      );
      expect(screen.getByText("Card Label")).toBeInTheDocument();
    });

    it("renders title with both description and label", () => {
      render(
        <FetchedInfoCard
          title={{ description: "Card Description", label: "Card Label" }}
          items={mockItems}
        />,
      );
      expect(screen.getByText("Card Description")).toBeInTheDocument();
      expect(screen.getByText("Card Label")).toBeInTheDocument();
    });

    it("does not render header when title is empty", () => {
      render(<FetchedInfoCard items={mockItems} />);
      expect(screen.queryByText("Card Description")).not.toBeInTheDocument();
      expect(screen.queryByText("Card Label")).not.toBeInTheDocument();
    });

    it("does not render header when title config is empty", () => {
      render(<FetchedInfoCard title={{}} items={mockItems} />);
      expect(screen.queryByText("Card Description")).not.toBeInTheDocument();
      expect(screen.queryByText("Card Label")).not.toBeInTheDocument();
    });

    it("applies custom CSS classes to title container", () => {
      render(
        <FetchedInfoCard
          title={{ label: "Card Label", className: "custom-title-class" }}
          items={mockItems}
        />,
      );
      const titleContainer = screen.getByText("Card Label").parentElement;
      expect(titleContainer).toHaveClass("custom-title-class");
    });

    it("applies custom CSS classes to description", () => {
      render(
        <FetchedInfoCard
          title={{
            description: "Card Description",
            descriptionClassName: "custom-desc-class",
          }}
          items={mockItems}
        />,
      );
      expect(screen.getByText("Card Description")).toHaveClass(
        "custom-desc-class",
      );
    });

    it("applies custom CSS classes to label", () => {
      render(
        <FetchedInfoCard
          title={{ label: "Card Label", labelClassName: "custom-label-class" }}
          items={mockItems}
        />,
      );
      expect(screen.getByText("Card Label")).toHaveClass("custom-label-class");
    });

    it("applies multiple custom CSS classes", () => {
      render(
        <FetchedInfoCard
          title={{
            description: "Card Description",
            label: "Card Label",
            className: "custom-title-class",
            descriptionClassName: "custom-desc-class",
            labelClassName: "custom-label-class",
          }}
          items={mockItems}
        />,
      );
      const titleContainer = screen.getByText("Card Description").parentElement;
      expect(titleContainer).toHaveClass("custom-title-class");
      expect(screen.getByText("Card Description")).toHaveClass(
        "custom-desc-class",
      );
      expect(screen.getByText("Card Label")).toHaveClass("custom-label-class");
    });

    it("applies truncation to string title", () => {
      render(
        <FetchedInfoCard
          title="Very Long Title That Should Truncate"
          items={mockItems}
        />,
      );
      expect(
        screen.getByText("Very Long Title That Should Truncate"),
      ).toHaveClass("truncate");
    });

    it("applies truncation to title description", () => {
      render(
        <FetchedInfoCard
          title={{ description: "Very Long Description That Should Truncate" }}
          items={mockItems}
        />,
      );
      expect(
        screen.getByText("Very Long Description That Should Truncate"),
      ).toHaveClass("truncate");
    });

    it("applies truncation to title label", () => {
      render(
        <FetchedInfoCard
          title={{ label: "Very Long Label That Should Truncate" }}
          items={mockItems}
        />,
      );
      expect(
        screen.getByText("Very Long Label That Should Truncate"),
      ).toHaveClass("truncate");
    });

    it("applies truncation to item descriptions", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={[
            {
              description: "Very Long Description That Should Truncate",
              label: "Label",
            },
          ]}
        />,
      );
      expect(
        screen.getByText("Very Long Description That Should Truncate"),
      ).toHaveClass("truncate");
    });

    it("applies truncation to item labels", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={[
            {
              description: "Description",
              label: "Very Long Label That Should Truncate",
            },
          ]}
        />,
      );
      expect(
        screen.getByText("Very Long Label That Should Truncate"),
      ).toHaveClass("truncate");
    });

    it("applies single-line truncation to first item label", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={[
            { description: "Desc 1", label: "Label 1" },
            { description: "Desc 2", label: "Label 2" },
            { description: "Desc 3", label: "Label 3" },
          ]}
        />,
      );
      expect(screen.getByText("Label 1")).toHaveClass("truncate");
      expect(screen.getByText("Label 1")).not.toHaveClass("line-clamp-2");
    });

    it("applies single-line truncation to second item label", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={[
            { description: "Desc 1", label: "Label 1" },
            { description: "Desc 2", label: "Label 2" },
            { description: "Desc 3", label: "Label 3" },
          ]}
        />,
      );
      expect(screen.getByText("Label 2")).toHaveClass("truncate");
      expect(screen.getByText("Label 2")).not.toHaveClass("line-clamp-2");
    });

    it("applies two-line truncation to third item label", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={[
            { description: "Desc 1", label: "Label 1" },
            { description: "Desc 2", label: "Label 2" },
            { description: "Desc 3", label: "Label 3" },
          ]}
        />,
      );
      expect(screen.getByText("Label 3")).toHaveClass("line-clamp-2");
      expect(screen.getByText("Label 3")).not.toHaveClass("truncate");
    });

    it("applies two-line truncation to fourth and subsequent item labels", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={[
            { description: "Desc 1", label: "Label 1" },
            { description: "Desc 2", label: "Label 2" },
            { description: "Desc 3", label: "Label 3" },
            { description: "Desc 4", label: "Label 4" },
            { description: "Desc 5", label: "Label 5" },
          ]}
        />,
      );
      expect(screen.getByText("Label 4")).toHaveClass("line-clamp-2");
      expect(screen.getByText("Label 5")).toHaveClass("line-clamp-2");
    });

    it("renders all items correctly", () => {
      render(<FetchedInfoCard title="Test" items={mockItems} />);
      expect(screen.getByText("Description 1")).toBeInTheDocument();
      expect(screen.getByText("Label 1")).toBeInTheDocument();
      expect(screen.getByText("Description 2")).toBeInTheDocument();
      expect(screen.getByText("Label 2")).toBeInTheDocument();
    });

    it("renders single item correctly", () => {
      const singleItem: InfoItem[] = [
        {
          description: "Single Description",
          label: "Single Label",
        },
      ];
      render(<FetchedInfoCard title="Test" items={singleItem} />);
      expect(screen.getByText("Single Description")).toBeInTheDocument();
      expect(screen.getByText("Single Label")).toBeInTheDocument();
    });

    it("renders multiple items correctly", () => {
      const multipleItems: InfoItem[] = [
        { description: "Desc 1", label: "Label 1" },
        { description: "Desc 2", label: "Label 2" },
        { description: "Desc 3", label: "Label 3" },
      ];
      render(<FetchedInfoCard title="Test" items={multipleItems} />);
      expect(screen.getByText("Desc 1")).toBeInTheDocument();
      expect(screen.getByText("Desc 2")).toBeInTheDocument();
      expect(screen.getByText("Desc 3")).toBeInTheDocument();
    });
  });

  describe("Header Row", () => {
    it("shows header by default", () => {
      render(<FetchedInfoCard title="Test Title" items={mockItems} />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
    });

    it("hides header when showHeader is false", () => {
      render(
        <FetchedInfoCard
          title="Test Title"
          items={mockItems}
          showHeader={false}
        />,
      );
      expect(screen.queryByText("Test Title")).not.toBeInTheDocument();
    });

    it("shows header when showHeader is true", () => {
      render(
        <FetchedInfoCard
          title="Test Title"
          items={mockItems}
          showHeader={true}
        />,
      );
      expect(screen.getByText("Test Title")).toBeInTheDocument();
    });
  });

  describe("Link Button", () => {
    beforeEach(() => {
      mockOnClick.mockClear();
    });

    it("renders link button when provided", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={mockItems}
          linkButton={{
            widgetHeader: {
              cta: { text: "Click Me", leadingIcon: "sparkle-filled" },
            },
            onLinkClick: mockOnClick,
          }}
        />,
      );
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("does not render link button when not provided", () => {
      const { container } = render(
        <FetchedInfoCard title="Test" items={mockItems} />,
      );
      expect(container.querySelector("a")).not.toBeInTheDocument();
    });

    it("calls onClick when link button is clicked", () => {
      const handleClick = jest.fn();
      render(
        <FetchedInfoCard
          title="Test"
          items={mockItems}
          linkButton={{
            widgetHeader: {
              cta: { text: "Click Me", leadingIcon: "sparkle-filled" },
            },
            onLinkClick: handleClick,
          }}
        />,
      );
      fireEvent.click(screen.getByText("Click Me"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("renders leading icon when provided", () => {
      const { container } = render(
        <FetchedInfoCard
          title="Test"
          items={mockItems}
          linkButton={{
            widgetHeader: {
              cta: { text: "Click Me", leadingIcon: "sparkle-filled" },
            },
            onLinkClick: mockOnClick,
          }}
        />,
      );
      const sparkleIcon = container.querySelector(".icon-sparkle-filled");
      expect(sparkleIcon).toBeInTheDocument();
      expect(sparkleIcon).toHaveClass(
        "icon",
        "icon-sparkle-filled",
        "sparkle-filled",
      );
    });

    it("renders trailing icon when provided", () => {
      const { container } = render(
        <FetchedInfoCard
          title="Test"
          items={mockItems}
          linkButton={{
            widgetHeader: {
              cta: {
                text: "Click Me",
                leadingIcon: "sparkle-filled",
                trailingIcon: "arrow-right-outline",
              },
            },
            onLinkClick: mockOnClick,
          }}
        />,
      );
      const customIcon = container.querySelector(".icon-arrow-right-outline");
      expect(customIcon).toBeInTheDocument();
      expect(customIcon).toHaveClass(
        "icon",
        "icon-arrow-right-outline",
        "arrow-right-outline",
      );
    });
  });

  describe("Custom Styling", () => {
    it("applies custom className to container", () => {
      const { container } = render(
        <FetchedInfoCard
          title="Test"
          items={mockItems}
          className="custom-class"
        />,
      );
      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("custom-class");
    });

    it("maintains base styles with custom className", () => {
      const { container } = render(
        <FetchedInfoCard
          title="Test"
          items={mockItems}
          className="custom-class"
        />,
      );
      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("flex", "flex-col", "custom-class");
    });
  });

  describe("Edge Cases", () => {
    it("renders with empty items array", () => {
      render(<FetchedInfoCard title="Test" items={[]} />);
      expect(screen.getByText("Test")).toBeInTheDocument();
    });

    it("renders with long label text", () => {
      const longLabelItems: InfoItem[] = [
        {
          description: "Description",
          label: "This is a very long label that can go up to 2 lines",
        },
      ];
      render(<FetchedInfoCard title="Test" items={longLabelItems} />);
      expect(
        screen.getByText("This is a very long label that can go up to 2 lines"),
      ).toBeInTheDocument();
    });

    it("renders all combinations of props", () => {
      const complexItems: InfoItem[] = [
        {
          description: "Desc 1",
          label: "Label 1",
        },
        {
          description: "Desc 2",
          label: "Label 2",
        },
      ];
      render(
        <FetchedInfoCard
          title="Complex Test"
          items={complexItems}
          linkButton={{
            widgetHeader: {
              cta: {
                text: "Link",
                leadingIcon: "sparkle-filled",
                trailingIcon: "arrow-right-outline",
              },
            },
            onLinkClick: jest.fn(),
          }}
          showHeader={true}
          className="custom-class"
        />,
      );
      expect(screen.getByText("Complex Test")).toBeInTheDocument();
      expect(screen.getByText("Desc 1")).toBeInTheDocument();
      expect(screen.getByText("Link")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("renders link element when linkButton is provided", () => {
      render(
        <FetchedInfoCard
          title="Test"
          items={mockItems}
          linkButton={{
            widgetHeader: {
              cta: { text: "Click Me", leadingIcon: "sparkle-filled" },
            },
            onLinkClick: mockOnClick,
          }}
        />,
      );
      const anchor = screen.getByText("Click Me").closest("a");
      expect(anchor).toBeInTheDocument();
    });

    it("renders semantic HTML structure", () => {
      const { container } = render(
        <FetchedInfoCard title="Test" items={mockItems} />,
      );
      expect(container.querySelector("div")).toBeInTheDocument();
      expect(container.querySelector("p")).toBeInTheDocument();
    });
  });
});
