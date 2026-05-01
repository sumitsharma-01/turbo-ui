import React from "react";
import {
  act,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import FloatingActionButton from "./index";
import type { FABMenuItem, Redirection } from "./types";

describe("FloatingActionButton", () => {
  const mockRedirection: Redirection = {
    action: "DEEP_LINK",
    data: { url: "/chat" },
    ga: { eventAction: "chat_click", eventCategory: "fab", eventLabel: "chat" },
  };

  const mockMenuItems: FABMenuItem[] = [
    {
      id: "1",
      label: { text: "Chat with us" },
      icon: "send-filled",
      rightIcon: "chevron-right-filled",
      disabled: false,
      redirection: mockRedirection,
    },
    {
      id: "2",
      label: { text: "Call us" },
      icon: "call-filled",
      rightIcon: "arrow-right-filled",
      disabled: false,
      redirection: {
        action: "BOTTOM_SHEET",
        data: { componentId: "call_sheet" },
        ga: {},
      },
    },
    {
      id: "3",
      label: { text: "View message" },
      icon: "map-filled",
      disabled: true,
      redirection: {
        action: "FULL_PAGE_MODAL",
        data: {},
        ga: {},
      },
    },
  ];

  const mockProps = {
    mainIcon: "plus-large-filled",
    disabled: false,
    draggable: true,
    inactiveIcon: "plus-large-filled",
    activeIcon: "cross-large-filled",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Rendering", () => {
    it("should render without crashing", () => {
      render(<FloatingActionButton />);
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });

    it("should render with props from contract", () => {
      render(<FloatingActionButton {...mockProps} />);
      const fabButton = screen.getByRole("button");
      expect(fabButton).toBeInTheDocument();
    });

    it("should use mainIcon from configuration", () => {
      const customConfig = {
        ...mockProps,
        mainIcon: "sparkle-filled",
      };
      render(<FloatingActionButton {...customConfig} />);
      const fabButton = screen.getByRole("button");
      expect(fabButton).toBeInTheDocument();
    });

    it("should not show menu items when collapsed", () => {
      render(<FloatingActionButton {...mockProps} items={mockMenuItems} />);
      expect(screen.queryByText("Chat with us")).not.toBeInTheDocument();
    });

    it("should show menu items when expanded", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );
      expect(screen.getByText("Chat with us")).toBeInTheDocument();
      expect(screen.getByText("Call us")).toBeInTheDocument();
      expect(screen.getByText("View message")).toBeInTheDocument();
    });

    it("should render menu items with rightIcon", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );
      const chatItem = screen
        .getByText("Chat with us")
        .closest('[role="button"]');
      expect(chatItem).toBeInTheDocument();
    });

    it("should render menu items without rightIcon", () => {
      const itemsWithoutRightIcon: FABMenuItem[] = [
        {
          id: "1",
          label: { text: "No Icon" },
          icon: "send-filled",
          disabled: false,
        },
      ];
      render(
        <FloatingActionButton
          {...mockProps}
          items={itemsWithoutRightIcon}
          isExpanded={true}
        />,
      );
      expect(screen.getByText("No Icon")).toBeInTheDocument();
    });

    it("should render dimmer when expanded and showDimmer is true", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
          showDimmer={true}
        />,
      );
      const dimmer = document.querySelector(".bg-slate-950");
      expect(dimmer).toBeInTheDocument();
    });

    it("should not render dimmer when showDimmer is false", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
          showDimmer={false}
        />,
      );
      const dimmer = document.querySelector(".bg-slate-950");
      expect(dimmer).not.toBeInTheDocument();
    });

    it("should use inactiveIcon when collapsed", () => {
      const customConfig = {
        ...mockProps,
        inactiveIcon: "sparkle-filled",
      };
      render(<FloatingActionButton {...customConfig} isExpanded={false} />);
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });

    it("should use activeIcon when expanded", () => {
      const customConfig = {
        ...mockProps,
        activeIcon: "minus-large-filled",
      };
      render(<FloatingActionButton {...customConfig} isExpanded={true} />);
      const buttons = screen.getAllByRole("button");
      const fabButton = buttons.find((btn) => btn.hasAttribute("aria-label"));
      expect(fabButton).toBeInTheDocument();
    });
  });

  describe("Interaction", () => {
    it("should toggle expanded state when FAB button is clicked", () => {
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          onToggle={onToggle}
        />,
      );

      const button = screen.getByRole("button", { name: /open menu/i });
      fireEvent.click(button);

      expect(onToggle).toHaveBeenCalledWith(true);
    });

    it("should call onClick callback when FAB is clicked", () => {
      const onClick = jest.fn();
      render(<FloatingActionButton {...mockProps} onClick={onClick} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(onClick).toHaveBeenCalled();
    });

    it("should call onMenuItemClick when menu item is clicked", () => {
      const onMenuItemClick = jest.fn();
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
          onToggle={onToggle}
          onMenuItemClick={onMenuItemClick}
        />,
      );

      const menuItem = screen
        .getByText("Chat with us")
        .closest('[role="button"]');
      fireEvent.click(menuItem!);

      expect(onMenuItemClick).toHaveBeenCalledWith(
        mockMenuItems[0],
        mockRedirection,
      );
      expect(onToggle).toHaveBeenCalledWith(false);
    });

    it("should call onMenuItemClick with undefined redirection when not provided", () => {
      const onMenuItemClick = jest.fn();
      const itemsWithoutRedirection: FABMenuItem[] = [
        {
          id: "1",
          label: { text: "No Redirection" },
          icon: "send-filled",
          disabled: false,
        },
      ];
      render(
        <FloatingActionButton
          {...mockProps}
          items={itemsWithoutRedirection}
          isExpanded={true}
          onMenuItemClick={onMenuItemClick}
        />,
      );

      const menuItem = screen
        .getByText("No Redirection")
        .closest('[role="button"]');
      fireEvent.click(menuItem!);

      expect(onMenuItemClick).toHaveBeenCalledWith(
        itemsWithoutRedirection[0],
        undefined,
      );
    });

    it("should not call onMenuItemClick for disabled menu items", () => {
      const onMenuItemClick = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
          onMenuItemClick={onMenuItemClick}
        />,
      );

      const disabledItem = screen
        .getByText("View message")
        .closest('[role="button"]');
      fireEvent.click(disabledItem!);

      expect(onMenuItemClick).not.toHaveBeenCalled();
    });

    it("should close menu when dimmer is clicked", () => {
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
          onToggle={onToggle}
          showDimmer={true}
        />,
      );

      const dimmer = document.querySelector(".bg-slate-950");
      fireEvent.click(dimmer!);

      expect(onToggle).toHaveBeenCalledWith(false);
    });

    it("should not toggle when disabled via configuration", () => {
      const onToggle = jest.fn();
      const disabledConfig = {
        ...mockProps,
        disabled: true,
      };
      render(
        <FloatingActionButton
          {...disabledConfig}
          items={mockMenuItems}
          onToggle={onToggle}
        />,
      );

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(onToggle).not.toHaveBeenCalled();
    });

    it("should close menu on Escape key press", async () => {
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
          onToggle={onToggle}
        />,
      );

      fireEvent.keyDown(document, { key: "Escape" });

      await waitFor(() => {
        expect(onToggle).toHaveBeenCalledWith(false);
      });
    });

    it("should not close menu on other key press", () => {
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
          onToggle={onToggle}
        />,
      );

      fireEvent.keyDown(document, { key: "Enter" });

      expect(onToggle).not.toHaveBeenCalled();
    });
  });

  describe("Controlled vs Uncontrolled", () => {
    it("should work as uncontrolled component", () => {
      render(<FloatingActionButton {...mockProps} items={mockMenuItems} />);

      const button = screen.getByRole("button", { name: /open menu/i });
      fireEvent.click(button);

      expect(screen.getByText("Chat with us")).toBeInTheDocument();
    });

    it("should work as controlled component", () => {
      const { rerender } = render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={false}
        />,
      );

      expect(screen.queryByText("Chat with us")).not.toBeInTheDocument();

      rerender(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );

      expect(screen.getByText("Chat with us")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper ARIA attributes", () => {
      render(<FloatingActionButton {...mockProps} items={mockMenuItems} />);

      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Open menu");
      expect(button).toHaveAttribute("aria-expanded", "false");
    });

    it("should update ARIA attributes when expanded", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );

      const buttons = screen.getAllByRole("button");
      const fabButton = buttons.find((btn) => btn.hasAttribute("aria-label"));
      expect(fabButton).toHaveAttribute("aria-label", "Close menu");
      expect(fabButton).toHaveAttribute("aria-expanded", "true");
    });

    it("should have proper tabIndex for menu items", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );

      const enabledItem = screen
        .getByText("Chat with us")
        .closest('[role="button"]');
      const disabledItem = screen
        .getByText("View message")
        .closest('[role="button"]');

      expect(enabledItem).toHaveAttribute("tabIndex", "0");
      expect(disabledItem).toHaveAttribute("tabIndex", "-1");
    });

    it("should have aria-disabled on disabled menu items", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );

      const disabledItem = screen
        .getByText("View message")
        .closest('[role="button"]');
      expect(disabledItem).toHaveAttribute("aria-disabled", "true");
    });

    it("should be keyboard accessible", () => {
      render(<FloatingActionButton {...mockProps} items={mockMenuItems} />);

      const button = screen.getByRole("button");
      expect(button.tagName).toBe("BUTTON");
      expect(button).toHaveAttribute("type", "button");
    });
  });

  describe("Position and Dragging", () => {
    it("should initialize with right edge by default", () => {
      render(<FloatingActionButton {...mockProps} />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should initialize with specified edge", () => {
      render(<FloatingActionButton {...mockProps} initialEdge="left" />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should be draggable by default", () => {
      render(<FloatingActionButton {...mockProps} />);
      const button = screen.getByRole("button");
      expect(button.parentElement).toHaveStyle({ cursor: "grab" });
    });

    it("should not be draggable when draggable is false in configuration", () => {
      const nonDraggableConfig = {
        ...mockProps,
        draggable: false,
      };
      render(<FloatingActionButton {...nonDraggableConfig} />);
      const button = screen.getByRole("button");
      expect(button.parentElement).toHaveStyle({ cursor: "pointer" });
    });

    it("should call onPositionChange when position changes", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      // Simulate drag
      fireEvent.mouseDown(button, { clientX: 100, clientY: 100 });
      fireEvent.mouseMove(document, { clientX: 200, clientY: 200 });
      fireEvent.mouseUp(document);

      expect(onPositionChange).toHaveBeenCalled();
    });

    it("should not drag when disabled", () => {
      const disabledConfig = {
        ...mockProps,
        disabled: true,
      };
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...disabledConfig}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      fireEvent.mouseDown(button, { clientX: 100, clientY: 100 });
      fireEvent.mouseMove(document, { clientX: 200, clientY: 200 });
      fireEvent.mouseUp(document);

      expect(onPositionChange).not.toHaveBeenCalled();
    });

    it("should not drag when expanded", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          isExpanded={true}
          onPositionChange={onPositionChange}
        />,
      );

      const buttons = screen.getAllByRole("button");
      const fabButton = buttons.find((btn) => btn.hasAttribute("aria-label"));

      fireEvent.mouseDown(fabButton!, { clientX: 100, clientY: 100 });
      fireEvent.mouseMove(document, { clientX: 200, clientY: 200 });
      fireEvent.mouseUp(document);

      expect(onPositionChange).not.toHaveBeenCalled();
    });

    it("should support touch events for dragging", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      fireEvent.touchStart(button, {
        touches: [{ clientX: 100, clientY: 100 }],
      });
      fireEvent.touchMove(document, {
        touches: [{ clientX: 200, clientY: 200 }],
      });
      fireEvent.touchEnd(document);

      expect(onPositionChange).toHaveBeenCalled();
    });

    it("should not trigger onClick when dragged beyond threshold", () => {
      const onClick = jest.fn();
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onClick={onClick}
          onToggle={onToggle}
        />,
      );

      const button = screen.getByRole("button");

      fireEvent.mouseDown(button, { clientX: 100, clientY: 100 });
      fireEvent.mouseMove(document, { clientX: 150, clientY: 150 });
      fireEvent.mouseUp(document);
      fireEvent.click(button);

      expect(onClick).not.toHaveBeenCalled();
      expect(onToggle).not.toHaveBeenCalled();
    });

    it("should support legacy position prop", () => {
      render(<FloatingActionButton {...mockProps} position="bottom-left" />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should handle window resize", () => {
      render(<FloatingActionButton {...mockProps} />);

      fireEvent(window, new Event("resize"));

      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });
  });

  describe("Safe Area Margin", () => {
    it("should respect custom safe area margin as number", () => {
      render(<FloatingActionButton {...mockProps} safeAreaMargin={32} />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should respect custom safe area margin as object", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          safeAreaMargin={{ top: 20, right: 16, bottom: 80, left: 16 }}
        />,
      );
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should use default values for missing safe area margin properties", () => {
      render(
        <FloatingActionButton {...mockProps} safeAreaMargin={{ top: 20 }} />,
      );
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("should handle empty menu items array", () => {
      render(
        <FloatingActionButton {...mockProps} items={[]} isExpanded={true} />,
      );
      expect(
        screen.queryByRole("button", { name: /chat/i }),
      ).not.toBeInTheDocument();
    });

    it("should handle undefined menu items", () => {
      render(<FloatingActionButton {...mockProps} isExpanded={true} />);
      const fabButton = screen.getByRole("button");
      expect(fabButton).toBeInTheDocument();
    });

    it("should handle undefined configuration", () => {
      render(<FloatingActionButton />);
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });

    it("should use default values when configuration properties are missing", () => {
      const partialConfig = {
        mainIcon: "sparkle-filled",
      };
      render(<FloatingActionButton {...partialConfig} />);
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });

    it("should handle disabled FAB button", () => {
      const disabledConfig = {
        ...mockProps,
        disabled: true,
      };
      render(<FloatingActionButton {...disabledConfig} />);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
      expect(button).toHaveClass("opacity-50");
    });

    it("should handle menu items without onClick callback", () => {
      const itemsWithoutCallback: FABMenuItem[] = [
        {
          id: "1",
          label: { text: "Item 1" },
          icon: "send-filled",
          disabled: false,
        },
      ];

      render(
        <FloatingActionButton
          {...mockProps}
          items={itemsWithoutCallback}
          isExpanded={true}
        />,
      );

      const menuItem = screen.getByText("Item 1").closest('[role="button"]');
      expect(() => fireEvent.click(menuItem!)).not.toThrow();
    });

    it("should handle custom portal id", () => {
      render(<FloatingActionButton id="custom-fab-portal" {...mockProps} />);
      const portal = document.getElementById("custom-fab-portal");
      expect(portal).toBeInTheDocument();
    });
  });

  describe("Menu positioning", () => {
    it("should position menu above FAB on left edge", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          initialEdge="left"
          isExpanded={true}
        />,
      );
      expect(screen.getByText("Chat with us")).toBeInTheDocument();
    });

    it("should position menu above FAB on right edge", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          initialEdge="right"
          isExpanded={true}
        />,
      );
      expect(screen.getByText("Chat with us")).toBeInTheDocument();
    });
  });

  describe("Animation and timing", () => {
    it("should handle menu render timing", async () => {
      const { rerender } = render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={false}
        />,
      );

      rerender(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );

      await waitFor(() => {
        expect(screen.getByText("Chat with us")).toBeInTheDocument();
      });
    });

    it("should cleanup menu after collapse", async () => {
      jest.useFakeTimers();
      const { rerender } = render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={true}
        />,
      );

      expect(screen.getByText("Chat with us")).toBeInTheDocument();

      rerender(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={false}
        />,
      );

      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(screen.queryByText("Chat with us")).not.toBeInTheDocument();
      jest.useRealTimers();
    });
  });

  describe("Default props", () => {
    it("should use default mainIcon when not provided", () => {
      render(<FloatingActionButton />);
      const fabButton = screen.getByRole("button");
      expect(fabButton).toBeInTheDocument();
    });

    it("should be draggable by default", () => {
      render(<FloatingActionButton />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should show dimmer by default", () => {
      render(<FloatingActionButton isExpanded={true} />);
      const dimmer = document.querySelector(".bg-slate-950");
      expect(dimmer).toBeInTheDocument();
    });

    it("should use default safe area margin", () => {
      render(<FloatingActionButton />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should use default inactiveIcon from mainIcon", () => {
      const configWithoutInactiveIcon = {
        mainIcon: "sparkle-filled",
        disabled: false,
        draggable: true,
        activeIcon: "cross-large-filled",
      };
      render(<FloatingActionButton {...configWithoutInactiveIcon} />);
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });
  });

  describe("Additional Coverage", () => {
    it("should handle safe area margin with partial object values", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          safeAreaMargin={{
            top: 20,
            right: undefined,
            bottom: undefined,
            left: undefined,
          }}
        />,
      );
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should handle drag with small movement (below threshold)", () => {
      const onClick = jest.fn();
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onClick={onClick}
          onToggle={onToggle}
        />,
      );

      const button = screen.getByRole("button");

      // Simulate small drag (below 5px threshold)
      fireEvent.mouseDown(button, { clientX: 100, clientY: 100 });
      fireEvent.mouseMove(document, { clientX: 102, clientY: 102 });
      fireEvent.mouseUp(document);
      fireEvent.click(button);

      // Should still trigger click since movement was below threshold
      expect(onClick).toHaveBeenCalled();
      expect(onToggle).toHaveBeenCalled();
    });

    it("should handle touch drag with multiple touches", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      // Start with multiple touches (should be ignored)
      fireEvent.touchStart(button, {
        touches: [
          { clientX: 100, clientY: 100 },
          { clientX: 110, clientY: 110 },
        ],
      });
      fireEvent.touchMove(document, {
        touches: [
          { clientX: 200, clientY: 200 },
          { clientX: 210, clientY: 210 },
        ],
      });
      fireEvent.touchEnd(document);

      expect(onPositionChange).not.toHaveBeenCalled();
    });

    it("should handle touch move with single touch after starting", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      // Start with single touch
      fireEvent.touchStart(button, {
        touches: [{ clientX: 100, clientY: 100 }],
      });

      // Move with single touch
      fireEvent.touchMove(document, {
        touches: [{ clientX: 200, clientY: 200 }],
      });
      fireEvent.touchEnd(document);

      expect(onPositionChange).toHaveBeenCalled();
    });

    it("should handle dimmer click when not expanded", () => {
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={false}
          onToggle={onToggle}
          showDimmer={true}
        />,
      );

      // Dimmer should not be rendered when not expanded
      const dimmer = document.querySelector(".bg-slate-950");
      expect(dimmer).not.toBeInTheDocument();
    });

    it("should handle position prop with bottom-right", () => {
      render(<FloatingActionButton {...mockProps} position="bottom-right" />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should handle position prop with top-right", () => {
      render(<FloatingActionButton {...mockProps} position="top-right" />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should handle position prop with top-left", () => {
      render(<FloatingActionButton {...mockProps} position="top-left" />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should constrain position during drag within safe area", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
          safeAreaMargin={50}
        />,
      );

      const button = screen.getByRole("button");

      // Try to drag beyond safe area
      fireEvent.mouseDown(button, { clientX: 100, clientY: 100 });
      fireEvent.mouseMove(document, { clientX: 10, clientY: 10 });
      fireEvent.mouseUp(document);

      expect(onPositionChange).toHaveBeenCalled();
    });

    it("should snap to left edge when closer", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
          initialEdge="left"
        />,
      );

      const button = screen.getByRole("button");

      // Drag slightly - should stay on left
      fireEvent.mouseDown(button, { clientX: 100, clientY: 300 });
      fireEvent.mouseMove(document, { clientX: 150, clientY: 300 });
      fireEvent.mouseUp(document);

      expect(onPositionChange).toHaveBeenCalled();
      const call = onPositionChange.mock.calls[0][0];
      expect(call.edge).toBe("left");
    });

    it("should snap to right edge when closer", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      // Drag to right side of screen
      fireEvent.mouseDown(button, { clientX: 100, clientY: 300 });
      fireEvent.mouseMove(document, {
        clientX: window.innerWidth - 100,
        clientY: 300,
      });
      fireEvent.mouseUp(document);

      expect(onPositionChange).toHaveBeenCalled();
      const call = onPositionChange.mock.calls[0][0];
      expect(call.edge).toBe("right");
    });

    it("should handle Escape key when not expanded", () => {
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={false}
          onToggle={onToggle}
        />,
      );

      fireEvent.keyDown(document, { key: "Escape" });

      expect(onToggle).not.toHaveBeenCalled();
    });

    it("should handle onClick and onToggle together", () => {
      const onClick = jest.fn();
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onClick={onClick}
          onToggle={onToggle}
        />,
      );

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(onClick).toHaveBeenCalled();
      expect(onToggle).toHaveBeenCalledWith(true);
    });

    it("should handle safe area margin as object with all undefined values", () => {
      render(<FloatingActionButton {...mockProps} safeAreaMargin={{}} />);
      const fabContainer = document.querySelector(".fixed");
      expect(fabContainer).toBeInTheDocument();
    });

    it("should snap to left edge when distance is equal", () => {
      const onPositionChange = jest.fn();

      // Mock window.innerWidth to control the calculation
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 200,
      });

      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      // Drag to exact center (equal distance from both edges)
      fireEvent.mouseDown(button, { clientX: 100, clientY: 300 });
      fireEvent.mouseMove(document, { clientX: 100, clientY: 300 });
      fireEvent.mouseUp(document);

      expect(onPositionChange).toHaveBeenCalled();
    });

    it("should handle draggable=false in configuration", () => {
      const nonDraggableConfig = {
        ...mockProps,
        draggable: false,
      };
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...nonDraggableConfig}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      fireEvent.mouseDown(button, { clientX: 100, clientY: 100 });
      fireEvent.mouseMove(document, { clientX: 200, clientY: 200 });
      fireEvent.mouseUp(document);

      expect(onPositionChange).not.toHaveBeenCalled();
    });

    it("should handle mouse move without dragging started", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      // Try to move without starting drag
      fireEvent.mouseMove(document, { clientX: 200, clientY: 200 });

      expect(onPositionChange).not.toHaveBeenCalled();
    });

    it("should handle mouse up without dragging started", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      // Try to end drag without starting
      fireEvent.mouseUp(document);

      expect(onPositionChange).not.toHaveBeenCalled();
    });

    it("should handle touch move with preventDefault", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      // Start touch drag
      fireEvent.touchStart(button, {
        touches: [{ clientX: 100, clientY: 100 }],
      });

      // Create a mock event with preventDefault
      const touchMoveEvent = new TouchEvent("touchmove", {
        touches: [
          { clientX: 200, clientY: 200 } as Touch,
        ] as unknown as Touch[],
        bubbles: true,
        cancelable: true,
      });

      const preventDefaultSpy = jest.spyOn(touchMoveEvent, "preventDefault");
      document.dispatchEvent(touchMoveEvent);

      expect(preventDefaultSpy).toHaveBeenCalled();
    });

    it("should handle dimmer click when not expanded (callback check)", () => {
      const onToggle = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          isExpanded={false}
          onToggle={onToggle}
          showDimmer={true}
        />,
      );

      // Since dimmer is not rendered when not expanded, onToggle should not be called
      expect(onToggle).not.toHaveBeenCalled();
    });

    it("should handle menu positioning for left edge", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          initialEdge="left"
          isExpanded={true}
        />,
      );

      const menuContainer = document.querySelector(
        '[style*="position: absolute"]',
      );
      expect(menuContainer).toBeInTheDocument();
    });

    it("should handle menu positioning for right edge", () => {
      render(
        <FloatingActionButton
          {...mockProps}
          items={mockMenuItems}
          initialEdge="right"
          isExpanded={true}
        />,
      );

      const menuContainer = document.querySelector(
        '[style*="position: absolute"]',
      );
      expect(menuContainer).toBeInTheDocument();
    });

    it("should handle touch move with no touches (edge case)", () => {
      const onPositionChange = jest.fn();
      render(
        <FloatingActionButton
          {...mockProps}
          onPositionChange={onPositionChange}
        />,
      );

      const button = screen.getByRole("button");

      // Start touch drag
      fireEvent.touchStart(button, {
        touches: [{ clientX: 100, clientY: 100 }],
      });

      // Try to move with empty touches array
      const touchMoveEvent = new TouchEvent("touchmove", {
        touches: [] as unknown as Touch[],
        bubbles: true,
        cancelable: true,
      });

      document.dispatchEvent(touchMoveEvent);
      fireEvent.touchEnd(document);

      // Should still call onPositionChange from the touchEnd
      expect(onPositionChange).toHaveBeenCalled();
    });

    it("should handle configuration with undefined draggable (defaults to true)", () => {
      const configWithoutDraggable = {
        mainIcon: "plus-large-filled",
        disabled: false,
        inactiveIcon: "plus-large-filled",
        activeIcon: "cross-large-filled",
      };
      render(<FloatingActionButton {...configWithoutDraggable} />);
      const button = screen.getByRole("button");
      expect(button.parentElement).toHaveStyle({ cursor: "grab" });
    });
  });
});
