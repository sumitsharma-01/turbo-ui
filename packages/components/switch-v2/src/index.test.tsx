import React from "react";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import Switch from "./index";

describe("Switch Component", () => {
  it("renders without label by default", () => {
    render(<Switch />);
    const switchElement = screen.getByRole("switch");
    expect(switchElement).toBeInTheDocument();
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("renders with label when provided", () => {
    render(<Switch label="Test Label" />);
    expect(screen.getByText("Test Label")).toBeInTheDocument();
    expect(screen.getByRole("switch")).toBeInTheDocument();
  });

  it("renders with label and description when both provided", () => {
    render(<Switch label="Test Label" description="Test Description" />);
    expect(screen.getByText("Test Label")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("starts with correct checked state based on defaultChecked prop", () => {
    const { unmount: unmount1 } = render(<Switch defaultChecked={false} />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    unmount1();

    const { unmount: unmount2 } = render(<Switch defaultChecked={true} />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    unmount2();
  });

  it("toggles state when clicked", async () => {
    const user = userEvent.setup();
    render(<Switch />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    await user.click(switchElement);
    expect(switchElement).toHaveAttribute("aria-checked", "true");

    await user.click(switchElement);
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("calls onChecked callback when toggled", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();
    render(<Switch onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");
    await user.click(switchElement);

    expect(onChecked).toHaveBeenCalledWith(true);

    await user.click(switchElement);
    expect(onChecked).toHaveBeenCalledWith(false);
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();
    render(<Switch disabled onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-disabled", "true");
    expect(switchElement).toHaveAttribute("tabIndex", "-1");

    await user.click(switchElement);
    expect(onChecked).not.toHaveBeenCalled();
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("applies correct size classes", () => {
    const { rerender } = render(<Switch size="default" />);
    expect(screen.getByRole("switch")).toHaveClass("w-32", "h-20");

    rerender(<Switch size="small" />);
    expect(screen.getByRole("switch")).toHaveClass("w-24", "h-16");
  });

  it("renders with default styling", () => {
    const { container } = render(<Switch />);
    const outerContainer = container.firstChild as HTMLElement;
    expect(outerContainer).toHaveClass("w-fit", "h-full");
  });

  it("shows focus state when focused", async () => {
    const user = userEvent.setup();
    render(<Switch />);

    const switchElement = screen.getByRole("switch");
    await user.tab();

    expect(switchElement).toHaveFocus();
  });

  it("shows focus state when focused and removes it when blurred", async () => {
    render(<Switch />);

    const switchElement = screen.getByRole("switch");

    // Focus the switch
    act(() => {
      switchElement.focus();
    });

    expect(switchElement).toHaveFocus();
    expect(switchElement).toHaveClass(
      "ring-2",
      "ring-border-brand-base",
      "ring-offset-2",
    );

    // Blur the switch
    act(() => {
      switchElement.blur();
    });

    expect(switchElement).not.toHaveFocus();
    expect(switchElement).not.toHaveClass(
      "ring-2",
      "ring-brand-blue-200",
      "ring-offset-2",
    );
  });

  it("removes focus after clicking the switch", async () => {
    const user = userEvent.setup();
    render(<Switch />);
    const switchElement = screen.getByRole("switch");
    act(() => {
      switchElement.focus();
    });

    expect(switchElement).toHaveFocus();
    await user.click(switchElement);
    expect(switchElement).not.toHaveFocus();
  });

  it("handles container click vs switch click", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();
    render(<Switch label="Test Label" onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");
    const container = switchElement.parentElement;

    // Click on container (not the switch element itself)
    await user.click(container!);
    expect(onChecked).toHaveBeenCalledWith(true);
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("renders description with correct styling for disabled state", () => {
    render(
      <Switch
        label="Test Label"
        description="Test Description"
        disabled
        size="small"
      />,
    );

    const description = screen.getByText("Test Description");
    expect(description).toHaveClass("text-disabled");
  });

  it("does not render description when no label is provided", () => {
    render(<Switch description="Description only" />);

    // Description should not be rendered when there's no label (hasLabel is false)
    expect(screen.queryByText("Description only")).not.toBeInTheDocument();
  });

  it("renders with checked thumb positioning for small size", () => {
    render(<Switch size="small" defaultChecked />);
    const switchElement = screen.getByRole("switch");
    const thumb = switchElement.querySelector("div");
    expect(thumb).toHaveClass("left-[10px]");
  });

  it("renders with unchecked thumb positioning for small size", () => {
    render(<Switch size="small" />);
    const switchElement = screen.getByRole("switch");
    const thumb = switchElement.querySelector("div");
    expect(thumb).toHaveClass("left-0.5");
  });

  it("renders with checked thumb positioning for default size", () => {
    render(<Switch size="default" defaultChecked />);
    const switchElement = screen.getByRole("switch");
    const thumb = switchElement.querySelector("div");
    expect(thumb).toHaveClass("left-[14px]");
  });

  it("applies different styles for small size with label", () => {
    render(<Switch size="small" label="Small Switch" />);
    const labelElement = screen.getByText("Small Switch");
    expect(labelElement).toHaveClass("text-label-3-medium");
  });

  it("applies different styles for default size with label", () => {
    render(<Switch size="default" label="Default Switch" />);
    const labelElement = screen.getByText("Default Switch");
    expect(labelElement).toHaveClass("text-label-1-medium");
  });
});

describe("Switch Integration", () => {
  it("renders with correct visual structure for different states", () => {
    render(<Switch />);

    const switchElement = screen.getByRole("switch");
    const thumbElement = switchElement.querySelector("div");
    expect(thumbElement).toBeInTheDocument();

    render(<Switch defaultChecked />);
    expect(screen.getAllByRole("switch")[1]).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("renders with correct layout when label is present", () => {
    render(<Switch label="Test Label" />);

    const outerContainer = screen
      .getByRole("switch")
      .closest("div")?.parentElement;
    expect(outerContainer).toHaveClass("items-start");
  });

  it("renders with correct layout when no label is present", () => {
    render(<Switch />);

    const outerContainer = screen
      .getByRole("switch")
      .closest("div")?.parentElement;
    expect(outerContainer).toHaveClass("justify-center");
  });
});

describe("Switch Controlled vs Uncontrolled", () => {
  it("works as controlled component when checked prop is provided", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();
    let checked = false;

    const { rerender } = render(
      <Switch checked={checked} onChecked={onChecked} />,
    );

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Click should call onChecked but not change internal state
    await user.click(switchElement);
    expect(onChecked).toHaveBeenCalledWith(true);
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Parent updates checked prop
    checked = true;
    rerender(<Switch checked={checked} onChecked={onChecked} />);
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("works as uncontrolled component when only defaultChecked is provided", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();

    render(<Switch defaultChecked={false} onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Click should update internal state
    await user.click(switchElement);
    expect(onChecked).toHaveBeenCalledWith(true);
    expect(switchElement).toHaveAttribute("aria-checked", "true");

    // Click again should toggle back
    await user.click(switchElement);
    expect(onChecked).toHaveBeenCalledWith(false);
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("uses checked prop over defaultChecked when both are provided", () => {
    render(<Switch checked={true} defaultChecked={false} />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("treats checked=false as controlled (not undefined)", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();

    render(<Switch checked={false} onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Click should call onChecked but not change state (controlled)
    await user.click(switchElement);
    expect(onChecked).toHaveBeenCalledWith(true);
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("treats checked=undefined as uncontrolled", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();

    render(
      <Switch
        checked={undefined}
        defaultChecked={false}
        onChecked={onChecked}
      />,
    );

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Click should update internal state (uncontrolled)
    await user.click(switchElement);
    expect(onChecked).toHaveBeenCalledWith(true);
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("does not update internal state when controlled and disabled", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();

    render(<Switch checked={false} disabled onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");

    await user.click(switchElement);
    expect(onChecked).not.toHaveBeenCalled();
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("does not update internal state when uncontrolled and disabled", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();

    render(<Switch defaultChecked={false} disabled onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");

    await user.click(switchElement);
    expect(onChecked).not.toHaveBeenCalled();
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("handles controlled mode without onChecked callback", async () => {
    const user = userEvent.setup();

    const { rerender } = render(<Switch checked={false} />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Click should not cause errors even without callback
    await user.click(switchElement);
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Parent can still update checked prop
    rerender(<Switch checked={true} />);
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("handles uncontrolled mode without onChecked callback", async () => {
    const user = userEvent.setup();

    render(<Switch defaultChecked={false} />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Click should still update internal state
    await user.click(switchElement);
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });
});

describe("Switch Edge Cases", () => {
  it("handles rapid successive clicks in controlled mode", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();

    render(<Switch checked={false} onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");

    // Multiple rapid clicks - in controlled mode, each click should call onChecked with the opposite of current checked value
    await user.click(switchElement);
    await user.click(switchElement);
    await user.click(switchElement);

    expect(onChecked).toHaveBeenCalledTimes(3);
    // Each click should call with opposite of current checked value (false), so all should be true
    expect(onChecked).toHaveBeenNthCalledWith(1, true);
    expect(onChecked).toHaveBeenNthCalledWith(2, true);
    expect(onChecked).toHaveBeenNthCalledWith(3, true);
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("handles rapid successive clicks in uncontrolled mode", async () => {
    const user = userEvent.setup();
    const onChecked = jest.fn();

    render(<Switch defaultChecked={false} onChecked={onChecked} />);

    const switchElement = screen.getByRole("switch");

    // Multiple rapid clicks
    await user.click(switchElement);
    await user.click(switchElement);
    await user.click(switchElement);

    expect(onChecked).toHaveBeenCalledTimes(3);
    expect(onChecked).toHaveBeenNthCalledWith(1, true);
    expect(onChecked).toHaveBeenNthCalledWith(2, false);
    expect(onChecked).toHaveBeenNthCalledWith(3, true);
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("handles switching from uncontrolled to controlled", () => {
    const onChecked = jest.fn();

    const { rerender } = render(
      <Switch defaultChecked={false} onChecked={onChecked} />,
    );

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "false");

    // Switch to controlled mode
    rerender(<Switch checked={true} onChecked={onChecked} />);
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("renders correctly with all props combined", () => {
    render(
      <Switch
        size="small"
        disabled
        checked={true}
        defaultChecked={false}
        label="Test Label"
        description="Test Description"
        onChecked={() => {}}
      />,
    );

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toHaveAttribute("aria-checked", "true");
    expect(switchElement).toHaveAttribute("aria-disabled", "true");
    expect(switchElement).toHaveClass("w-24", "h-16");
    expect(screen.getByText("Test Label")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });
});
