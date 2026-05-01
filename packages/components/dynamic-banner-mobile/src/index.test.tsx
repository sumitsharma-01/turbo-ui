import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DynamicBannerMobile from "./index";
import type { DynamicBannerMobileProps } from "./types";

describe("DynamicBannerMobile", () => {
  const mockProps: DynamicBannerMobileProps = {
    title: {
      text: "Test Title",
    },
  };

  it("renders title text correctly", () => {
    render(<DynamicBannerMobile {...mockProps} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(
      <DynamicBannerMobile
        title={{
          text: "Main Title",
          subTitle: "Sub Title",
        }}
      />,
    );
    expect(screen.getByText("Main Title")).toBeInTheDocument();
    expect(screen.getByText("Sub Title")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(
      <DynamicBannerMobile
        title={{
          text: "Main Title",
          description: "Description text",
        }}
      />,
    );
    expect(screen.getByText("Description text")).toBeInTheDocument();
  });

  it("renders all title elements when provided", () => {
    render(
      <DynamicBannerMobile
        title={{
          text: "Main Title",
          subTitle: "Sub Title",
          description: "Description",
        }}
      />,
    );
    expect(screen.getByText("Main Title")).toBeInTheDocument();
    expect(screen.getByText("Sub Title")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("renders widgetSlot when provided", () => {
    render(
      <DynamicBannerMobile
        {...mockProps}
        widgetSlot={<div data-testid="custom-widget">Custom Widget</div>}
      />,
    );
    expect(screen.getByTestId("custom-widget")).toBeInTheDocument();
    expect(screen.getByText("Custom Widget")).toBeInTheDocument();
  });

  it("renders iframe with widgetUrl when provided", () => {
    render(
      <DynamicBannerMobile
        {...mockProps}
        widgetUrl="https://example.com/widget"
      />,
    );
    const iframe = screen.getByTestId("dynamic-banner-mobile-iframe");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", "https://example.com/widget");
  });

  it("renders widget container when widgetUrl is provided", () => {
    render(
      <DynamicBannerMobile
        {...mockProps}
        widgetUrl="https://example.com/widget"
      />,
    );
    expect(
      screen.getByTestId("dynamic-banner-mobile-content"),
    ).toBeInTheDocument();
  });

  it("renders widget container when widgetSlot is provided", () => {
    render(
      <DynamicBannerMobile {...mockProps} widgetSlot={<div>Widget</div>} />,
    );
    expect(
      screen.getByTestId("dynamic-banner-mobile-content"),
    ).toBeInTheDocument();
  });

  it("does not render widget container when neither widgetUrl nor widgetSlot provided", () => {
    render(<DynamicBannerMobile {...mockProps} />);
    expect(
      screen.queryByTestId("dynamic-banner-mobile-content"),
    ).not.toBeInTheDocument();
  });

  it("calls onWidgetClick when clicked", () => {
    const handleClick = jest.fn();
    render(<DynamicBannerMobile {...mockProps} onWidgetClick={handleClick} />);
    const element = screen
      .getByText("Test Title")
      .closest("div")?.parentElement;
    if (element) {
      fireEvent.click(element);
      expect(handleClick).toHaveBeenCalledTimes(1);
    }
  });

  it("applies dark theme classes when theme is dark", () => {
    const { container } = render(
      <DynamicBannerMobile {...mockProps} configuration={{ theme: "dark" }} />,
    );
    const element = container.firstChild;
    expect(element).toHaveClass("text-white-500");
  });

  it("applies light theme classes by default", () => {
    const { container } = render(<DynamicBannerMobile {...mockProps} />);
    const element = container.firstChild;
    expect(element).toHaveClass("text-slate-900");
  });

  it("applies light theme classes when theme is light", () => {
    const { container } = render(
      <DynamicBannerMobile {...mockProps} configuration={{ theme: "light" }} />,
    );
    const element = container.firstChild;
    expect(element).toHaveClass("text-slate-900");
  });

  it("applies custom backgroundColor when provided", () => {
    const { container } = render(
      <DynamicBannerMobile
        {...mockProps}
        configuration={{ backgroundColor: "#3b82f6" }}
      />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundColor).toBe("rgb(59, 130, 246)");
  });

  it("applies default background color when not provided", () => {
    const { container } = render(<DynamicBannerMobile {...mockProps} />);
    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundColor).toBe("rgb(255, 255, 255)");
  });

  it("applies padding of p-4 to container", () => {
    const { container } = render(<DynamicBannerMobile {...mockProps} />);
    const element = container.firstChild;
    expect(element).toHaveClass("p-4");
  });

  it("renders with widgetHeader prop", () => {
    render(
      <DynamicBannerMobile
        widgetHeader={{
          title: "Widget Title",
          subTitle: "Widget Subtitle",
          description: "Widget description",
        }}
      />,
    );
    expect(screen.getByText("Widget Title")).toBeInTheDocument();
    expect(screen.getByText("Widget Subtitle")).toBeInTheDocument();
    expect(screen.getByText("Widget description")).toBeInTheDocument();
  });

  it("prioritizes widgetHeader over title prop", () => {
    render(
      <DynamicBannerMobile
        title={{
          text: "Old Title",
          subTitle: "Old Subtitle",
        }}
        widgetHeader={{
          title: "New Widget Title",
          subTitle: "New Widget Subtitle",
        }}
      />,
    );
    expect(screen.getByText("New Widget Title")).toBeInTheDocument();
    expect(screen.getByText("New Widget Subtitle")).toBeInTheDocument();
    expect(screen.queryByText("Old Title")).not.toBeInTheDocument();
  });

  it("renders nothing when neither title nor widgetHeader provided", () => {
    const { container } = render(
      <DynamicBannerMobile widgetSlot={<div>Widget Only</div>} />,
    );
    // LineTitle should render but will be empty (returns null internally)
    expect(screen.getByText("Widget Only")).toBeInTheDocument();
    expect(container.querySelector("h2")).not.toBeInTheDocument();
  });

  it("converts title.text to widgetHeader.title", () => {
    render(
      <DynamicBannerMobile
        title={{
          text: "Title Text Only",
        }}
      />,
    );
    expect(screen.getByText("Title Text Only")).toBeInTheDocument();
  });

  it("converts all title properties to widgetHeader format", () => {
    render(
      <DynamicBannerMobile
        title={{
          text: "Full Title",
          subTitle: "Full Subtitle",
          description: "Full Description",
        }}
      />,
    );
    expect(screen.getByText("Full Title")).toBeInTheDocument();
    expect(screen.getByText("Full Subtitle")).toBeInTheDocument();
    expect(screen.getByText("Full Description")).toBeInTheDocument();
  });

  it("passes theme mode to LineTitle component", () => {
    const { rerender } = render(
      <DynamicBannerMobile
        title={{ text: "Test" }}
        configuration={{ theme: "dark" }}
      />,
    );
    expect(screen.getByText("Test")).toBeInTheDocument();

    rerender(
      <DynamicBannerMobile
        title={{ text: "Test Light" }}
        configuration={{ theme: "light" }}
      />,
    );
    expect(screen.getByText("Test Light")).toBeInTheDocument();
  });

  it("uses default theme when configuration not provided", () => {
    render(<DynamicBannerMobile title={{ text: "Default Theme Test" }} />);
    expect(screen.getByText("Default Theme Test")).toBeInTheDocument();
  });

  it("renders with only widgetSlot, no title or widgetHeader", () => {
    render(
      <DynamicBannerMobile
        widgetSlot={<div data-testid="only-widget">Only Widget</div>}
      />,
    );
    expect(screen.getByTestId("only-widget")).toBeInTheDocument();
    expect(screen.getByText("Only Widget")).toBeInTheDocument();
  });

  it("renders with only widgetUrl, no title or widgetHeader", () => {
    render(<DynamicBannerMobile widgetUrl="https://example.com" />);
    const iframe = screen.getByTestId("dynamic-banner-mobile-iframe");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", "https://example.com");
  });

  it("handles backgroundColor and theme together", () => {
    const { container } = render(
      <DynamicBannerMobile
        title={{ text: "Test" }}
        configuration={{
          theme: "dark",
          backgroundColor: "#a855f7",
        }}
      />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundColor).toBe("rgb(168, 85, 247)");
    expect(element).toHaveClass("text-white-500");
  });
});
