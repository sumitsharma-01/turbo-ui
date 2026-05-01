import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Divider } from "./Divider";

// Mock icons
jest.mock("./icons", () => ({
  ArrowRightLeftSort1SwitchHorizontal: ({
    className,
  }: {
    className?: string;
  }) => (
    <svg data-testid="switch-icon" className={className}>
      <path d="M0 0" />
    </svg>
  ),
}));

describe("Divider", () => {
  it("renders the divider component", () => {
    const { container } = render(<Divider />);

    const dividerContainer = container.querySelector(
      ".relative.self-stretch.w-full.h-8.overflow-hidden",
    );
    expect(dividerContainer).toBeInTheDocument();
  });

  it("renders the line image", () => {
    const { container } = render(<Divider />);

    const image = container.querySelector("img[alt='Line']");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "test-file-stub");
    expect(image).toHaveClass(
      "absolute",
      "top-4",
      "left-[calc(50.00%_-_128px)]",
      "w-64",
      "h-px",
    );
  });

  it("renders the switch icon container", () => {
    const { container } = render(<Divider />);

    const iconContainer = container.querySelector(
      ".absolute.top-\\[calc\\(50\\.00\\%_-_16px\\)\\].left-\\[calc\\(50\\.00\\%_-_16px\\)\\]",
    );
    expect(iconContainer).toBeInTheDocument();
  });

  it("renders the ArrowRightLeftSort1SwitchHorizontal icon", () => {
    const { getByTestId } = render(<Divider />);

    const icon = getByTestId("switch-icon");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass(
      "!w-[16.23px]",
      "!h-[16.23px]",
      "!rotate-[90.00deg]",
    );
  });
});
