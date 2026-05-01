import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import NavigationArrow from ".";

// Mock IconButton
jest.mock("@cspl/icon-button", () => {
  return function MockIconButton({
    icon,
    disabled,
    children,
  }: {
    icon?: string;
    disabled?: boolean;
    children?: React.ReactNode;
  }) {
    return (
      <button data-testid="icon-button" data-icon={icon} disabled={disabled}>
        {children || "Icon"}
      </button>
    );
  };
});

describe("NavigationArrow", () => {
  it("renders left arrow correctly", () => {
    const onClick = jest.fn();
    render(<NavigationArrow direction="left" onClick={onClick} />);

    const arrow = screen.getByRole("button", { name: "Previous slide" });
    expect(arrow).toBeInTheDocument();
  });

  it("renders right arrow correctly", () => {
    const onClick = jest.fn();
    render(<NavigationArrow direction="right" onClick={onClick} />);

    const arrow = screen.getByRole("button", { name: "Next slide" });
    expect(arrow).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = jest.fn();
    render(<NavigationArrow direction="right" onClick={onClick} />);

    const arrow = screen.getByRole("button", { name: "Next slide" });
    fireEvent.click(arrow);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", () => {
    const onClick = jest.fn();
    render(<NavigationArrow direction="right" onClick={onClick} disabled />);

    const arrow = screen.getByRole("button", { name: "Next slide" });
    fireEvent.click(arrow);

    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders with light theme by default", () => {
    const onClick = jest.fn();
    render(<NavigationArrow direction="left" onClick={onClick} />);

    const container = screen.getByRole("button", { name: "Previous slide" });
    // Check that the style attribute contains the light gradient (rgba 255 values)
    expect(container.getAttribute("style")).toContain("255");
  });

  it("renders with dark theme when specified", () => {
    const onClick = jest.fn();
    render(
      <NavigationArrow direction="right" onClick={onClick} theme="dark" />,
    );

    const container = screen.getByRole("button", { name: "Next slide" });
    // Check that the style attribute contains the dark gradient (rgba 0 values)
    expect(container.getAttribute("style")).toContain("0,0,0");
  });

  it("does not apply gradient styles when showGradient is false", () => {
    const onClick = jest.fn();
    render(
      <NavigationArrow
        direction="right"
        onClick={onClick}
        showGradient={false}
      />,
    );

    const container = screen.getByRole("button", { name: "Next slide" });
    expect(container.getAttribute("style")).toBe(null);
  });

  it("applies custom aria-label when provided", () => {
    const onClick = jest.fn();
    render(
      <NavigationArrow
        direction="left"
        onClick={onClick}
        ariaLabel="Go back"
      />,
    );

    const arrow = screen.getByRole("button", { name: "Go back" });
    expect(arrow).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const onClick = jest.fn();
    render(
      <NavigationArrow
        direction="left"
        onClick={onClick}
        className="custom-class"
      />,
    );

    const arrow = screen.getByRole("button", { name: "Previous slide" });
    expect(arrow).toHaveClass("custom-class");
  });

  it("sets aria-disabled when disabled", () => {
    const onClick = jest.fn();
    render(<NavigationArrow direction="left" onClick={onClick} disabled />);

    const arrow = screen.getByRole("button", { name: "Previous slide" });
    expect(arrow).toHaveAttribute("aria-disabled", "true");
  });

  it("rotates the icon for left direction", () => {
    const onClick = jest.fn();
    const { container } = render(
      <NavigationArrow direction="left" onClick={onClick} />,
    );

    const mobileIcon = container.querySelector("i.chevron-right-outline");
    const desktopIcon = container.querySelector("i.chevron-large-left-outline");

    expect(mobileIcon).toBeInTheDocument();
    expect(mobileIcon).toHaveClass("rotate-180");

    expect(desktopIcon).toBeInTheDocument();
    expect(desktopIcon).not.toHaveClass("rotate-180");
  });

  it("does not rotate the icon for right direction", () => {
    const onClick = jest.fn();
    const { container } = render(
      <NavigationArrow direction="right" onClick={onClick} />,
    );

    const mobileIcon = container.querySelector("i.chevron-right-outline");
    const desktopIcon = container.querySelector("i.chevron-large-left-outline");

    expect(mobileIcon).toBeInTheDocument();
    expect(mobileIcon).not.toHaveClass("rotate-180");

    expect(desktopIcon).toBeInTheDocument();
    expect(desktopIcon).toHaveClass("rotate-180");
  });

  it("applies shadow styles when showShadow is true", () => {
    const onClick = jest.fn();
    const { container } = render(
      <NavigationArrow direction="right" onClick={onClick} showShadow />,
    );

    const shadowDiv = container.querySelector(".rounded-full");
    expect(shadowDiv).toHaveClass(
      "md:shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25),0px_2px_4px_0px_rgba(0,0,0,0.1)]",
    );
  });

  it("has correct display name", () => {
    expect(NavigationArrow.displayName).toBe("NavigationArrow");
  });
});
