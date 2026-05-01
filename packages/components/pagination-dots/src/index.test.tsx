import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import PaginationDots from ".";

describe("PaginationDots", () => {
  it("renders the correct number of dots", () => {
    const onDotClick = jest.fn();
    render(<PaginationDots total={5} current={0} onDotClick={onDotClick} />);

    const dots = screen.getAllByRole("button");
    expect(dots).toHaveLength(5);
  });

  it("returns null when total is 1", () => {
    const onDotClick = jest.fn();
    const { container } = render(
      <PaginationDots total={1} current={0} onDotClick={onDotClick} />,
    );

    expect(container.firstChild).toBeNull();
  });

  it("returns null when total is 0", () => {
    const onDotClick = jest.fn();
    const { container } = render(
      <PaginationDots total={0} current={0} onDotClick={onDotClick} />,
    );

    expect(container.firstChild).toBeNull();
  });

  it("highlights the active dot", () => {
    const onDotClick = jest.fn();
    render(<PaginationDots total={5} current={2} onDotClick={onDotClick} />);

    const dots = screen.getAllByRole("button");
    expect(dots[2]).toHaveClass("w-200");
    expect(dots[0]).toHaveClass("w-60");
    expect(dots[1]).toHaveClass("w-60");
    expect(dots[3]).toHaveClass("w-60");
    expect(dots[4]).toHaveClass("w-60");
  });

  it("calls onDotClick when a dot is clicked", () => {
    const onDotClick = jest.fn();
    render(<PaginationDots total={5} current={0} onDotClick={onDotClick} />);

    const dots = screen.getAllByRole("button");
    fireEvent.click(dots[3]);

    expect(onDotClick).toHaveBeenCalledWith(3);
  });

  it("renders with light theme by default", () => {
    const onDotClick = jest.fn();
    render(<PaginationDots total={5} current={2} onDotClick={onDotClick} />);

    const activeDot = screen.getAllByRole("button")[2];
    expect(activeDot).toHaveClass("bg-neutral-900");
  });

  it("renders with dark theme when specified", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={5}
        current={2}
        onDotClick={onDotClick}
        theme="dark"
      />,
    );

    const activeDot = screen.getAllByRole("button")[2];
    expect(activeDot).toHaveClass("bg-white-500");
  });

  it("shows truncation indicator at start when needed", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={15}
        current={12}
        onDotClick={onDotClick}
        maxVisibleDots={7}
      />,
    );

    const nav = screen.getByRole("navigation");
    const truncationIndicators = nav.querySelectorAll('[aria-hidden="true"]');
    expect(truncationIndicators.length).toBeGreaterThanOrEqual(1);
  });

  it("shows truncation indicator at end when needed", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={15}
        current={2}
        onDotClick={onDotClick}
        maxVisibleDots={7}
      />,
    );

    const nav = screen.getByRole("navigation");
    const truncationIndicators = nav.querySelectorAll('[aria-hidden="true"]');
    expect(truncationIndicators.length).toBeGreaterThanOrEqual(1);
  });

  it("shows truncation indicators at both ends when in middle", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={15}
        current={7}
        onDotClick={onDotClick}
        maxVisibleDots={7}
      />,
    );

    const nav = screen.getByRole("navigation");
    const truncationIndicators = nav.querySelectorAll('[aria-hidden="true"]');
    expect(truncationIndicators).toHaveLength(2);
  });

  it("does not show truncation when total is less than maxVisibleDots", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={5}
        current={2}
        onDotClick={onDotClick}
        maxVisibleDots={7}
      />,
    );

    const nav = screen.getByRole("navigation");
    const truncationIndicators = nav.querySelectorAll('[aria-hidden="true"]');
    expect(truncationIndicators).toHaveLength(0);
  });

  it("has correct aria attributes", () => {
    const onDotClick = jest.fn();
    render(<PaginationDots total={5} current={2} onDotClick={onDotClick} />);

    const nav = screen.getByRole("navigation", { name: "Carousel pagination" });
    expect(nav).toBeInTheDocument();

    const activeDot = screen.getAllByRole("button")[2];
    expect(activeDot).toHaveAttribute("aria-current", "page");
    expect(activeDot).toHaveAttribute("aria-label", "Go to slide 3");

    const inactiveDot = screen.getAllByRole("button")[0];
    expect(inactiveDot).not.toHaveAttribute("aria-current");
    expect(inactiveDot).toHaveAttribute("aria-label", "Go to slide 1");
  });

  it("applies custom className", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={5}
        current={0}
        onDotClick={onDotClick}
        className="custom-class"
      />,
    );

    const nav = screen.getByRole("navigation");
    expect(nav).toHaveClass("custom-class");
  });

  it("adjusts window when near end of slides", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={15}
        current={14}
        onDotClick={onDotClick}
        maxVisibleDots={7}
      />,
    );

    const dots = screen.getAllByRole("button");
    // Should show dots 8-14 (indices)
    expect(dots).toHaveLength(7);
  });

  it("renders inactive dots with correct class for dark theme", () => {
    const onDotClick = jest.fn();
    render(
      <PaginationDots
        total={5}
        current={2}
        onDotClick={onDotClick}
        theme="dark"
      />,
    );

    const inactiveDot = screen.getAllByRole("button")[0];
    expect(inactiveDot).toHaveClass("bg-white-alpha-50");
  });

  it("has correct display name", () => {
    expect(PaginationDots.displayName).toBe("PaginationDots");
  });
});
