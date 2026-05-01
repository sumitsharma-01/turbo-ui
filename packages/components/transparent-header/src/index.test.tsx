import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import TransparentHeader from "./index";
import { transparentHeaderVariants } from "./styles";

// Mock the IconButton component
jest.mock("@cspl/icon-button", () => {
  return function MockIconButton({
    icon,
    onClick,
    ariaLabel,
    showBorder,
    theme,
    className,
  }: {
    icon?: string;
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    ariaLabel?: string;
    showBorder?: boolean;
    theme?: "light" | "dark";
    iconSize?: string;
    className?: string;
  }) {
    return (
      <button
        onClick={onClick}
        aria-label={ariaLabel}
        data-testid={`icon-button-${icon}`}
        data-show-border={showBorder}
        data-theme={theme}
        className={className}
      >
        <span className={`icon-${icon}`}>{icon}</span>
      </button>
    );
  };
});

describe("TransparentHeader", () => {
  it("renders without any props", () => {
    const { container } = render(<TransparentHeader />);
    const headerElement = container.firstChild as HTMLElement;
    expect(headerElement).toBeInTheDocument();
    expect(headerElement).toHaveClass(
      "inline-flex",
      "items-center",
      "justify-between",
    );
  });

  it("applies base styling classes", () => {
    const { container } = render(<TransparentHeader />);
    const headerElement = container.firstChild as HTMLElement;
    expect(headerElement).toHaveClass(
      "inline-flex",
      "items-center",
      "justify-between",
      "w-full",
      "bg-transparent",
      "px-200",
      "py-120",
    );
  });

  it("renders left icon when provided", () => {
    render(<TransparentHeader leftIcon="arrow-left-outline" />);
    const leftIcon = screen.getByTestId(
      "icon-button-arrow-left-outline text-white-500",
    );
    expect(leftIcon).toBeInTheDocument();
    expect(leftIcon).toHaveAttribute("aria-label", "Left action");
    expect(leftIcon).toHaveAttribute("data-show-border", "true");
    expect(leftIcon).toHaveAttribute("data-theme", "light");
  });

  it("renders right icon when provided", () => {
    render(<TransparentHeader rightIcon="bars-three-outline" />);
    const rightIcon = screen.getByTestId(
      "icon-button-bars-three-outline text-white-500",
    );
    expect(rightIcon).toBeInTheDocument();
    expect(rightIcon).toHaveAttribute("aria-label", "Right action");
    expect(rightIcon).toHaveAttribute("data-show-border", "true");
    expect(rightIcon).toHaveAttribute("data-theme", "light");
  });

  it("renders both icons when provided", () => {
    render(
      <TransparentHeader
        leftIcon="arrow-left-outline"
        rightIcon="bars-three-outline"
      />,
    );
    expect(
      screen.getByTestId("icon-button-arrow-left-outline text-white-500"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("icon-button-bars-three-outline text-white-500"),
    ).toBeInTheDocument();
  });

  it("does not render icons when not provided", () => {
    render(<TransparentHeader />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("applies background style when provided", () => {
    const backgroundValue =
      "linear-gradient(180deg, rgba(0, 0, 0, 0.61) 0%, rgba(255, 255, 255, 0) 100%)";
    const { container } = render(
      <TransparentHeader background={backgroundValue} />,
    );
    const headerElement = container.firstChild as HTMLElement;
    expect(headerElement).toHaveStyle({ background: backgroundValue });
  });

  it("does not apply background style when not provided", () => {
    const { container } = render(<TransparentHeader />);
    const headerElement = container.firstChild as HTMLElement;
    // When no background is provided, React will set background to undefined which becomes empty string
    expect(headerElement).toHaveStyle({ background: "" });
  });

  it("calls onLeftIconClick when left icon is clicked", async () => {
    const user = userEvent.setup();
    const onLeftIconClick = jest.fn();

    render(
      <TransparentHeader
        leftIcon="arrow-left-outline"
        onLeftIconClick={onLeftIconClick}
      />,
    );

    const leftIcon = screen.getByTestId(
      "icon-button-arrow-left-outline text-white-500",
    );
    await user.click(leftIcon);

    expect(onLeftIconClick).toHaveBeenCalledTimes(1);
  });

  it("calls onRightIconClick when right icon is clicked", async () => {
    const user = userEvent.setup();
    const onRightIconClick = jest.fn();

    render(
      <TransparentHeader
        rightIcon="bars-three-outline"
        onRightIconClick={onRightIconClick}
      />,
    );

    const rightIcon = screen.getByTestId(
      "icon-button-bars-three-outline text-white-500",
    );
    await user.click(rightIcon);

    expect(onRightIconClick).toHaveBeenCalledTimes(1);
  });

  it("handles multiple clicks on icons", async () => {
    const user = userEvent.setup();
    const onLeftIconClick = jest.fn();
    const onRightIconClick = jest.fn();

    render(
      <TransparentHeader
        leftIcon="arrow-left-outline"
        rightIcon="bars-three-outline"
        onLeftIconClick={onLeftIconClick}
        onRightIconClick={onRightIconClick}
      />,
    );

    const leftIcon = screen.getByTestId(
      "icon-button-arrow-left-outline text-white-500",
    );
    const rightIcon = screen.getByTestId(
      "icon-button-bars-three-outline text-white-500",
    );

    await user.click(leftIcon);
    await user.click(rightIcon);
    await user.click(leftIcon);

    expect(onLeftIconClick).toHaveBeenCalledTimes(2);
    expect(onRightIconClick).toHaveBeenCalledTimes(1);
  });

  it("works without click handlers", () => {
    render(
      <TransparentHeader
        leftIcon="arrow-left-outline"
        rightIcon="bars-three-outline"
      />,
    );

    const leftIcon = screen.getByTestId(
      "icon-button-arrow-left-outline text-white-500",
    );
    const rightIcon = screen.getByTestId(
      "icon-button-bars-three-outline text-white-500",
    );

    // Should not throw when clicking without handlers
    expect(() => {
      fireEvent.click(leftIcon);
      fireEvent.click(rightIcon);
    }).not.toThrow();
  });

  it("renders with all props provided", () => {
    const onLeftIconClick = jest.fn();
    const onRightIconClick = jest.fn();
    const backgroundValue = "rgba(255, 0, 0, 0.5)";

    const { container } = render(
      <TransparentHeader
        leftIcon="arrow-left-outline"
        rightIcon="bars-three-outline"
        background={backgroundValue}
        onLeftIconClick={onLeftIconClick}
        onRightIconClick={onRightIconClick}
      />,
    );

    const headerElement = container.firstChild as HTMLElement;
    expect(headerElement).toHaveStyle({ background: backgroundValue });
    expect(
      screen.getByTestId("icon-button-arrow-left-outline text-white-500"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("icon-button-bars-three-outline text-white-500"),
    ).toBeInTheDocument();
  });
});

describe("transparentHeaderVariants", () => {
  it("returns the correct CSS classes string", () => {
    const classes = transparentHeaderVariants;
    expect(classes).toBe(
      "inline-flex items-center justify-between w-full bg-transparent px-200 py-120",
    );
  });
});
