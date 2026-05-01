import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import HeaderLayout from "./index";

// Mock components for testing
const LeftAction = ({ children }: { children: React.ReactNode }) => (
  <button data-testid="left-action">{children}</button>
);

const CenterContent = ({ children }: { children: React.ReactNode }) => (
  <div data-testid="center-content">{children}</div>
);

const RightAction = ({ children }: { children: React.ReactNode }) => (
  <button data-testid="right-action">{children}</button>
);

describe("HeaderLayout", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Basic Rendering", () => {
    it("renders with required leftAction", () => {
      render(<HeaderLayout leftAction={<LeftAction>Back</LeftAction>} />);

      expect(screen.getByRole("banner")).toBeInTheDocument();
      expect(screen.getByTestId("left-action")).toBeInTheDocument();
      expect(screen.getByText("Back")).toBeInTheDocument();
    });

    it("renders with all sections when provided", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          centerContent={<CenterContent>Title</CenterContent>}
          rightActions={[
            <RightAction key="1">Save</RightAction>,
            <RightAction key="2">Share</RightAction>,
          ]}
        />,
      );

      expect(screen.getByTestId("left-action")).toBeInTheDocument();
      expect(screen.getByTestId("center-content")).toBeInTheDocument();
      expect(screen.getAllByTestId("right-action")).toHaveLength(2);
      expect(screen.getByText("Back")).toBeInTheDocument();
      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Save")).toBeInTheDocument();
      expect(screen.getByText("Share")).toBeInTheDocument();
    });

    it("renders without centerContent when not provided", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[<RightAction key="1">Save</RightAction>]}
        />,
      );

      expect(screen.getByTestId("left-action")).toBeInTheDocument();
      expect(screen.queryByTestId("center-content")).not.toBeInTheDocument();
      expect(screen.getByTestId("right-action")).toBeInTheDocument();
    });

    it("renders without rightActions when not provided", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          centerContent={<CenterContent>Title</CenterContent>}
        />,
      );

      expect(screen.getByTestId("left-action")).toBeInTheDocument();
      expect(screen.getByTestId("center-content")).toBeInTheDocument();
      expect(screen.queryByTestId("right-action")).not.toBeInTheDocument();
    });
  });

  describe("Right Actions Handling", () => {
    it("displays all provided right actions", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[
            <RightAction key="1">Action 1</RightAction>,
            <RightAction key="2">Action 2</RightAction>,
            <RightAction key="3">Action 3</RightAction>,
            <RightAction key="4">Action 4</RightAction>,
            <RightAction key="5">Action 5</RightAction>,
          ]}
        />,
      );

      // Should show all 5 actions
      expect(screen.getAllByTestId("right-action")).toHaveLength(5);
      expect(screen.getByText("Action 1")).toBeInTheDocument();
      expect(screen.getByText("Action 2")).toBeInTheDocument();
      expect(screen.getByText("Action 3")).toBeInTheDocument();
      expect(screen.getByText("Action 4")).toBeInTheDocument();
      expect(screen.getByText("Action 5")).toBeInTheDocument();
    });

    it("handles empty rightActions array", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[]}
        />,
      );

      expect(screen.queryByTestId("right-action")).not.toBeInTheDocument();
    });

    it("handles null and undefined in rightActions", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[
            <RightAction key="1">Action 1</RightAction>,
            null as React.ReactNode,
            <RightAction key="3">Action 3</RightAction>,
            undefined as React.ReactNode,
          ]}
        />,
      );

      const rightSection = screen.getByLabelText("4 header actions");
      expect(rightSection).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("applies default aria-label", () => {
      render(<HeaderLayout leftAction={<LeftAction>Back</LeftAction>} />);

      const header = screen.getByRole("banner");
      expect(header).toHaveAttribute("aria-label", "Header");
    });

    it("applies custom aria-label", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          ariaLabel="Custom Header"
        />,
      );

      const header = screen.getByRole("banner");
      expect(header).toHaveAttribute("aria-label", "Custom Header");
    });

    it("applies correct role and aria-label to sections", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          centerContent={<CenterContent>Title</CenterContent>}
          rightActions={[<RightAction key="1">Save</RightAction>]}
        />,
      );

      // Check left section
      const leftSection = screen.getByLabelText("Primary action");
      expect(leftSection).toHaveAttribute("role", "group");

      // Check center section
      const centerSection = screen.getByLabelText("Header content");
      expect(centerSection).toHaveAttribute("role", "group");

      // Check right section
      const rightSection = screen.getByLabelText("1 header actions");
      expect(rightSection).toHaveAttribute("role", "group");
    });

    it("includes correct count in right section aria-label", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[
            <RightAction key="1">Action 1</RightAction>,
            <RightAction key="2">Action 2</RightAction>,
            <RightAction key="3">Action 3</RightAction>,
            <RightAction key="4">Action 4</RightAction>,
          ]}
        />,
      );

      const rightSection = screen.getByLabelText("4 header actions");
      expect(rightSection).toBeInTheDocument();
    });
  });

  describe("Styling and Layout", () => {
    it("applies default className", () => {
      render(<HeaderLayout leftAction={<LeftAction>Back</LeftAction>} />);

      const header = screen.getByRole("banner");
      expect(header).toHaveClass("header-layout-container");
    });

    it("combines custom className with default", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          className="custom-header border-b"
        />,
      );

      const header = screen.getByRole("banner");
      expect(header).toHaveClass(
        "header-layout-container",
        "custom-header",
        "border-b",
      );
    });

    it("applies custom headerProps", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          headerProps={{
            "data-testid": "custom-header",
            id: "header-id",
          }}
        />,
      );

      const header = screen.getByTestId("custom-header");
      expect(header).toHaveAttribute("id", "header-id");
    });

    it("applies correct grid layout styles", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          centerContent={<CenterContent>Title</CenterContent>}
          rightActions={[<RightAction key="1">Save</RightAction>]}
          gap={16}
        />,
      );

      const header = screen.getByRole("banner");
      expect(header).toHaveClass(
        "header-layout-container",
        "grid",
        "items-center",
        "gap-4",
        "grid-cols-[auto_1fr_auto]",
      );
      expect(header).toHaveStyle('grid-template-areas: "left center right"');
    });

    it("applies CSS truncation styles to center content", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          centerContent={
            <CenterContent>Long Title That May Truncate</CenterContent>
          }
          rightActions={[<RightAction key="1">Save</RightAction>]}
        />,
      );

      const centerSection = screen.getByLabelText("Header content");
      expect(centerSection).toHaveClass(
        "flex",
        "items-center",
        "justify-center",
        "min-w-0",
        "overflow-hidden",
        "text-ellipsis",
        "whitespace-nowrap",
      );
    });
  });

  describe("Custom Configuration", () => {
    it("accepts custom gap value", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[
            <RightAction key="1">Action 1</RightAction>,
            <RightAction key="2">Action 2</RightAction>,
          ]}
          gap={20}
        />,
      );

      // Gap 20 should map to gap-5 (20px) in Tailwind
      const header = screen.getByRole("banner");
      expect(header).toHaveClass("gap-5");

      const rightSection = screen.getByLabelText("2 header actions");
      expect(rightSection).toHaveClass("gap-5");
    });

    it("maps gap values to correct Tailwind classes", () => {
      const { rerender } = render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[<RightAction key="1">Action</RightAction>]}
          gap={4}
        />,
      );

      // Test different gap values and their mappings
      let header = screen.getByRole("banner");
      expect(header).toHaveClass("gap-1"); // gap <= 4 maps to gap-1

      rerender(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[<RightAction key="1">Action</RightAction>]}
          gap={12}
        />,
      );
      header = screen.getByRole("banner");
      expect(header).toHaveClass("gap-3"); // gap <= 12 maps to gap-3

      rerender(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[<RightAction key="1">Action</RightAction>]}
          gap={30}
        />,
      );
      header = screen.getByRole("banner");
      expect(header).toHaveClass("gap-6"); // gap > 20 maps to gap-6
    });
  });

  describe("Edge Cases", () => {
    it("handles empty rightActions array", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[]}
        />,
      );

      expect(screen.queryByTestId("right-action")).not.toBeInTheDocument();
    });

    it("handles null and undefined in rightActions", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[
            <RightAction key="1">Action 1</RightAction>,
            null as React.ReactNode,
            <RightAction key="3">Action 3</RightAction>,
            undefined as React.ReactNode,
          ]}
        />,
      );

      const rightSection = screen.getByLabelText("4 header actions");
      expect(rightSection).toBeInTheDocument();
    });

    it("handles component re-renders with changing props", () => {
      const { rerender } = render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={[<RightAction key="1">Save</RightAction>]}
        />,
      );

      expect(screen.getByText("Save")).toBeInTheDocument();

      rerender(
        <HeaderLayout
          leftAction={<LeftAction>Menu</LeftAction>}
          rightActions={[
            <RightAction key="1">Edit</RightAction>,
            <RightAction key="2">Delete</RightAction>,
          ]}
        />,
      );

      expect(screen.getByText("Menu")).toBeInTheDocument();
      expect(screen.getByText("Edit")).toBeInTheDocument();
      expect(screen.getByText("Delete")).toBeInTheDocument();
      expect(screen.queryByText("Save")).not.toBeInTheDocument();
    });

    it("maintains functionality with complex nested components", () => {
      const ComplexLeftAction = () => (
        <div>
          <button data-testid="menu-button">☰</button>
          <span>Complex App</span>
        </div>
      );

      const ComplexCenterContent = () => (
        <div>
          <h1>Page Title</h1>
          <p>Subtitle</p>
        </div>
      );

      render(
        <HeaderLayout
          leftAction={<ComplexLeftAction />}
          centerContent={<ComplexCenterContent />}
          rightActions={[
            <div key="1">
              <button>🔔</button>
              <span>3</span>
            </div>,
            <button key="2">👤</button>,
          ]}
        />,
      );

      expect(screen.getByTestId("menu-button")).toBeInTheDocument();
      expect(screen.getByText("Complex App")).toBeInTheDocument();
      expect(screen.getByText("Page Title")).toBeInTheDocument();
      expect(screen.getByText("Subtitle")).toBeInTheDocument();
      expect(screen.getByText("🔔")).toBeInTheDocument();
      expect(screen.getByText("👤")).toBeInTheDocument();
    });
  });

  describe("Default Props", () => {
    it("uses default values when props are not provided", () => {
      render(<HeaderLayout leftAction={<LeftAction>Back</LeftAction>} />);

      const header = screen.getByRole("banner");
      expect(header).toHaveAttribute("aria-label", "Header");
      expect(header).toHaveClass("header-layout-container");
      // Gap 8 should map to gap-2 (8px) in Tailwind
      expect(header).toHaveClass("gap-2");
    });

    it("handles undefined rightActions gracefully", () => {
      render(
        <HeaderLayout
          leftAction={<LeftAction>Back</LeftAction>}
          rightActions={undefined}
        />,
      );

      expect(screen.queryByTestId("right-action")).not.toBeInTheDocument();
    });
  });
});
