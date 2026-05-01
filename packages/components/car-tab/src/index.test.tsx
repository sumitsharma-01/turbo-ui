import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CarTab from "./index";

describe("CarTab", () => {
  it("renders with registration number", () => {
    render(<CarTab regNumber="DL 5C A 3214" />);
    expect(screen.getByTestId("car-tab-reg")).toHaveTextContent("DL 5C A 3214");
  });

  it("renders selected variant with aria-pressed", () => {
    render(<CarTab regNumber="DL 5C A 3214" selected />);
    const button = screen.getByTestId("car-tab");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("renders unselected variant with aria-pressed false", () => {
    render(<CarTab regNumber="DL 5C A 3214" selected={false} />);
    const button = screen.getByTestId("car-tab");
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("renders car image when provided", () => {
    render(
      <CarTab
        regNumber="DL 5C A 3214"
        carImage={<img src="test.png" alt="car" />}
      />,
    );
    expect(screen.getByTestId("car-tab-image")).toBeInTheDocument();
    expect(screen.getByAltText("car")).toBeInTheDocument();
  });

  it("does not render image container when carImage is not provided", () => {
    render(<CarTab regNumber="DL 5C A 3214" />);
    expect(screen.queryByTestId("car-tab-image")).not.toBeInTheDocument();
  });

  it("renders badge on unselected tab with badgeCount", () => {
    render(<CarTab regNumber="DL 5C A 3214" selected={false} badgeCount={3} />);
    const badge = screen.getByTestId("car-tab-badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("3");
  });

  it("does not render badge on selected tab even with badgeCount", () => {
    render(<CarTab regNumber="DL 5C A 3214" selected badgeCount={3} />);
    expect(screen.queryByTestId("car-tab-badge")).not.toBeInTheDocument();
  });

  it("does not render badge when badgeCount is 0", () => {
    render(<CarTab regNumber="DL 5C A 3214" selected={false} badgeCount={0} />);
    expect(screen.queryByTestId("car-tab-badge")).not.toBeInTheDocument();
  });

  it("caps badge at 9+", () => {
    render(
      <CarTab regNumber="DL 5C A 3214" selected={false} badgeCount={15} />,
    );
    const badge = screen.getByTestId("car-tab-badge");
    expect(badge).toHaveTextContent("9+");
  });

  it("calls onClick when clicked", () => {
    const mockOnClick = jest.fn();
    render(<CarTab regNumber="DL 5C A 3214" onClick={mockOnClick} />);
    fireEvent.click(screen.getByTestId("car-tab"));
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    render(<CarTab regNumber="DL 5C A 3214" className="custom-class" />);
    const button = screen.getByTestId("car-tab");
    expect(button).toHaveClass("custom-class");
  });

  it("renders inset shadow overlay on selected state", () => {
    const { container } = render(<CarTab regNumber="DL 5C A 3214" selected />);
    const shadowOverlay = container.querySelector("[aria-hidden='true']");
    expect(shadowOverlay).toBeInTheDocument();
  });

  it("does not render inset shadow on unselected state", () => {
    const { container } = render(
      <CarTab regNumber="DL 5C A 3214" selected={false} />,
    );
    const shadowOverlay = container.querySelector("[aria-hidden='true']");
    expect(shadowOverlay).not.toBeInTheDocument();
  });

  it("renders divider only when carImage is present", () => {
    const { container, rerender } = render(<CarTab regNumber="DL 5C A 3214" />);
    // Without image, no divider
    const dividers = container.querySelectorAll(".w-px");
    expect(dividers.length).toBe(0);

    // With image, divider present
    rerender(
      <CarTab
        regNumber="DL 5C A 3214"
        carImage={<img src="test.png" alt="car" />}
      />,
    );
    const dividersAfter = container.querySelectorAll(".w-px");
    expect(dividersAfter.length).toBe(1);
  });
});
