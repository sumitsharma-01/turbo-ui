import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Drawer from "./index";
import type { DrawerProps } from "./types";

const defaultProps: DrawerProps = {
  isOpen: true,
  title: "Test Drawer",
  children: <div>Test content</div>,
};

describe("Drawer", () => {
  beforeEach(() => {
    // Clear any existing portals
    const existingPortal = document.getElementById("drawer-portal");
    if (existingPortal) {
      existingPortal.remove();
    }
  });

  afterEach(() => {
    // Clean up all portals after each test
    const portals = document.querySelectorAll('[id$="-portal"]');
    portals.forEach((portal) => portal.remove());
  });

  it("renders the drawer when isOpen is true", () => {
    render(<Drawer {...defaultProps} />);
    expect(screen.getByTestId("drawer-overlay")).toBeInTheDocument();
    expect(screen.getByTestId("drawer-wrapper")).toBeInTheDocument();
    expect(screen.getByText("Test Drawer")).toBeInTheDocument();
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  it("does not render when isOpen is false", () => {
    render(<Drawer {...defaultProps} isOpen={false} />);
    expect(screen.queryByTestId("drawer-overlay")).not.toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    const onClose = jest.fn();
    render(<Drawer {...defaultProps} onClose={onClose} />);

    // IconButton creates a button without specific testid, find it by role in the header area
    const closeButton = screen.getByRole("button");
    fireEvent.click(closeButton);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when backdrop is clicked", () => {
    const onClose = jest.fn();
    render(<Drawer {...defaultProps} onClose={onClose} />);

    const backdrop = screen.getByTestId("drawer-backdrop");
    fireEvent.click(backdrop);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose when content is clicked", () => {
    const onClose = jest.fn();
    render(<Drawer {...defaultProps} onClose={onClose} />);

    const content = screen.getByTestId("drawer-wrapper");
    fireEvent.click(content);

    expect(onClose).not.toHaveBeenCalled();
  });

  it("does not call onClose when backdrop is clicked but onClose is undefined", () => {
    render(<Drawer {...defaultProps} onClose={undefined} />);

    const backdrop = screen.getByTestId("drawer-backdrop");
    // Should not throw error when onClose is undefined
    expect(() => fireEvent.click(backdrop)).not.toThrow();
  });

  it("prevents event propagation when drawer wrapper is clicked", () => {
    const onClose = jest.fn();
    render(<Drawer {...defaultProps} onClose={onClose} />);

    const wrapper = screen.getByTestId("drawer-wrapper");
    const clickEvent = new MouseEvent("click", { bubbles: true });
    const stopPropagationSpy = jest.spyOn(clickEvent, "stopPropagation");

    fireEvent(wrapper, clickEvent);

    expect(stopPropagationSpy).toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("handles animation end event correctly when closing", async () => {
    const { rerender } = render(<Drawer {...defaultProps} isOpen={true} />);

    expect(screen.getByTestId("drawer-overlay")).toBeInTheDocument();

    // Change to closed state
    rerender(<Drawer {...defaultProps} isOpen={false} />);

    // Simulate animation end event
    const overlay = screen.getByTestId("drawer-overlay");
    const animationEvent = new Event("animationend", {
      bubbles: true,
    }) as React.AnimationEvent<HTMLDivElement>;

    Object.defineProperty(animationEvent, "currentTarget", {
      value: overlay,
      writable: false,
    });
    Object.defineProperty(animationEvent, "target", {
      value: overlay,
      writable: false,
    });

    fireEvent(overlay, animationEvent);

    // Wait for state update
    await waitFor(() => {
      expect(screen.queryByTestId("drawer-overlay")).not.toBeInTheDocument();
    });
  });

  it("does not unmount when animation ends but drawer is still open", () => {
    render(<Drawer {...defaultProps} isOpen={true} />);

    const overlay = screen.getByTestId("drawer-overlay");
    const animationEvent = new Event("animationend", {
      bubbles: true,
    }) as React.AnimationEvent<HTMLDivElement>;

    Object.defineProperty(animationEvent, "currentTarget", {
      value: overlay,
      writable: false,
    });
    Object.defineProperty(animationEvent, "target", {
      value: overlay,
      writable: false,
    });

    fireEvent(overlay, animationEvent);

    // Should still be rendered since isOpen is true
    expect(screen.getByTestId("drawer-overlay")).toBeInTheDocument();
  });

  it("does not unmount when animation event target differs from currentTarget", () => {
    const { rerender } = render(<Drawer {...defaultProps} isOpen={true} />);

    rerender(<Drawer {...defaultProps} isOpen={false} />);

    const overlay = screen.getByTestId("drawer-overlay");
    const animationEvent = new Event("animationend", {
      bubbles: true,
    }) as React.AnimationEvent<HTMLDivElement>;

    // Different target and currentTarget
    Object.defineProperty(animationEvent, "currentTarget", {
      value: overlay,
      writable: false,
    });
    Object.defineProperty(animationEvent, "target", {
      value: document.createElement("div"),
      writable: false,
    });

    fireEvent(overlay, animationEvent);

    // Should still be rendered since target !== currentTarget
    expect(screen.getByTestId("drawer-overlay")).toBeInTheDocument();
  });

  it("renders title and subtitle", () => {
    render(
      <Drawer {...defaultProps} title="Main Title" subTitle="Subtitle text" />,
    );

    expect(screen.getByText("Main Title")).toBeInTheDocument();
    expect(screen.getByText("Subtitle text")).toBeInTheDocument();
  });

  it("renders only title without subtitle", () => {
    render(
      <Drawer {...defaultProps} title="Only Title" subTitle={undefined} />,
    );

    expect(screen.getByText("Only Title")).toBeInTheDocument();
  });

  it("renders only subtitle without title", () => {
    render(
      <Drawer {...defaultProps} title={undefined} subTitle="Only Subtitle" />,
    );

    expect(screen.getByText("Only Subtitle")).toBeInTheDocument();
  });

  it("renders buttons when provided", () => {
    const buttons = [
      { text: "Cancel", type: "secondary" as const, onClick: jest.fn() },
      { text: "Save", type: "primary" as const, onClick: jest.fn() },
    ];

    render(<Drawer {...defaultProps} buttons={buttons} />);

    expect(screen.getByText("Cancel")).toBeInTheDocument();
    expect(screen.getByText("Save")).toBeInTheDocument();
    expect(screen.getByTestId("drawer-buttons")).toBeInTheDocument();
  });

  it("renders single button with correct layout", () => {
    const buttons = [
      { text: "Single Button", type: "primary" as const, onClick: jest.fn() },
    ];

    render(<Drawer {...defaultProps} buttons={buttons} />);

    expect(screen.getByText("Single Button")).toBeInTheDocument();
    const buttonContainer = screen.getByTestId("drawer-buttons");
    expect(buttonContainer).toHaveClass("justify-center");
  });

  it("renders multiple buttons with distributed layout", () => {
    const buttons = [
      { text: "Cancel", type: "secondary" as const, onClick: jest.fn() },
      { text: "Save", type: "primary" as const, onClick: jest.fn() },
    ];

    render(<Drawer {...defaultProps} buttons={buttons} />);

    const buttonContainer = screen.getByTestId("drawer-buttons");
    expect(buttonContainer).toHaveClass("justify-between");
  });

  it("renders disabled button", () => {
    const buttons = [
      {
        text: "Disabled",
        type: "primary" as const,
        onClick: jest.fn(),
        disabled: true,
      },
    ];

    render(<Drawer {...defaultProps} buttons={buttons} />);

    const button = screen.getByText("Disabled").closest("button");
    expect(button).toBeDisabled();
  });

  it("calls button onClick when clicked", () => {
    const primaryClick = jest.fn();
    const secondaryClick = jest.fn();
    const buttons = [
      { text: "Cancel", type: "secondary" as const, onClick: secondaryClick },
      { text: "Save", type: "primary" as const, onClick: primaryClick },
    ];

    render(<Drawer {...defaultProps} buttons={buttons} />);

    fireEvent.click(screen.getByText("Cancel"));
    fireEvent.click(screen.getByText("Save"));

    expect(secondaryClick).toHaveBeenCalledTimes(1);
    expect(primaryClick).toHaveBeenCalledTimes(1);
  });

  it("handles buttons without onClick", () => {
    const buttons = [{ text: "No Handler", type: "primary" as const }];

    render(<Drawer {...defaultProps} buttons={buttons} />);

    const button = screen.getByText("No Handler");
    expect(() => fireEvent.click(button)).not.toThrow();
  });

  it("does not render buttons section when buttons is empty array", () => {
    render(<Drawer {...defaultProps} buttons={[]} />);

    expect(screen.queryByTestId("drawer-buttons")).not.toBeInTheDocument();
  });

  it("does not render buttons section when buttons is undefined", () => {
    render(<Drawer {...defaultProps} buttons={undefined} />);

    expect(screen.queryByTestId("drawer-buttons")).not.toBeInTheDocument();
  });

  it("applies custom width", () => {
    render(<Drawer {...defaultProps} width="500" />);
    const wrapper = screen.getByTestId("drawer-wrapper");
    expect(wrapper).toHaveStyle({ width: "500" });
  });

  it("applies numeric width", () => {
    render(<Drawer {...defaultProps} width={600} />);
    const wrapper = screen.getByTestId("drawer-wrapper");
    // Check that width style is applied (React converts number to px)
    expect(wrapper).toHaveAttribute("style", expect.stringContaining("width"));
  });

  it("supports left position", () => {
    render(<Drawer {...defaultProps} position="left" />);
    const overlay = screen.getByTestId("drawer-overlay");
    expect(overlay).toHaveClass("justify-start");
  });

  it("supports right position (default)", () => {
    render(<Drawer {...defaultProps} position="right" />);
    const overlay = screen.getByTestId("drawer-overlay");
    expect(overlay).toHaveClass("justify-end");
  });

  it("uses default position when not specified", () => {
    render(<Drawer {...defaultProps} position={undefined} />);
    const overlay = screen.getByTestId("drawer-overlay");
    expect(overlay).toHaveClass("justify-end");
  });

  it("renders without header when no title or subtitle", () => {
    render(<Drawer isOpen={true} children={<div>Content only</div>} />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByText("Content only")).toBeInTheDocument();
  });

  it("uses custom portal id", () => {
    const customId = "custom-drawer-portal";
    render(<Drawer {...defaultProps} id={customId} />);

    const portal = document.getElementById(customId);
    expect(portal).toBeInTheDocument();
  });

  it("reuses existing portal element", () => {
    const portalId = "reuse-portal";

    // Create element first
    const existingElement = document.createElement("div");
    existingElement.setAttribute("id", portalId);
    document.body.appendChild(existingElement);

    render(<Drawer {...defaultProps} id={portalId} />);

    // Should reuse the existing element
    const portal = document.getElementById(portalId);
    expect(portal).toBe(existingElement);
  });

  it("updates shouldRender state when isOpen changes", () => {
    const { rerender } = render(<Drawer {...defaultProps} isOpen={false} />);

    expect(screen.queryByTestId("drawer-overlay")).not.toBeInTheDocument();

    rerender(<Drawer {...defaultProps} isOpen={true} />);

    expect(screen.getByTestId("drawer-overlay")).toBeInTheDocument();
  });

  it("renders with all default prop values", () => {
    render(<Drawer isOpen={true} children={<div>Minimal drawer</div>} />);

    const wrapper = screen.getByTestId("drawer-wrapper");
    expect(wrapper).toHaveStyle({ width: "512px" }); // default width

    const overlay = screen.getByTestId("drawer-overlay");
    expect(overlay).toHaveClass("justify-end"); // default position: right
  });

  it("can be opened multiple times after closing", async () => {
    const { rerender } = render(
      <Drawer isOpen={false} children={<div>Test content</div>} />,
    );

    // First opening
    rerender(<Drawer isOpen={true} children={<div>Test content</div>} />);
    expect(screen.getByTestId("drawer-overlay")).toBeInTheDocument();

    // Close it
    rerender(<Drawer isOpen={false} children={<div>Test content</div>} />);

    // Wait for cleanup timeout
    await waitFor(
      () => {
        expect(screen.queryByTestId("drawer-overlay")).not.toBeInTheDocument();
      },
      { timeout: 500 },
    );

    // Open again - this should work without page refresh
    rerender(<Drawer isOpen={true} children={<div>Test content</div>} />);
    expect(screen.getByTestId("drawer-overlay")).toBeInTheDocument();
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });
});
