import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BannerWidget from ".";

describe("BannerWidget", () => {
  it("renders children correctly", () => {
    render(<BannerWidget>Test Content</BannerWidget>);
    expect(screen.getByTestId("banner-widget")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("renders with light theme by default", () => {
    render(<BannerWidget>Content</BannerWidget>);
    const container = screen.getByTestId("banner-widget");
    expect(container).toHaveClass("bg-white");
  });

  it("renders with dark theme", () => {
    render(<BannerWidget theme="dark">Content</BannerWidget>);
    const container = screen.getByTestId("banner-widget");
    expect(container).toHaveClass("bg-slate-900");
  });

  it("applies custom className", () => {
    render(<BannerWidget className="custom-class">Content</BannerWidget>);
    const container = screen.getByTestId("banner-widget");
    expect(container).toHaveClass("custom-class");
  });

  it("renders header when showHeader is true and widgetHeader is provided", () => {
    render(
      <BannerWidget showHeader={true} widgetHeader={{ title: "Section Title" }}>
        Content
      </BannerWidget>,
    );
    expect(screen.getByTestId("banner-widget-header")).toBeInTheDocument();
  });

  it("does not render header when showHeader is false", () => {
    render(
      <BannerWidget
        showHeader={false}
        widgetHeader={{ title: "Section Title" }}
      >
        Content
      </BannerWidget>,
    );
    expect(
      screen.queryByTestId("banner-widget-header"),
    ).not.toBeInTheDocument();
  });

  it("does not render header when widgetHeader is empty", () => {
    render(
      <BannerWidget showHeader={true} widgetHeader={{}}>
        Content
      </BannerWidget>,
    );
    expect(
      screen.queryByTestId("banner-widget-header"),
    ).not.toBeInTheDocument();
  });

  it("does not render header when widgetHeader is not provided", () => {
    render(<BannerWidget>Content</BannerWidget>);
    expect(
      screen.queryByTestId("banner-widget-header"),
    ).not.toBeInTheDocument();
  });

  it("renders CTA when showCta is true and cta is provided", () => {
    render(
      <BannerWidget showCta={true} cta={{ text: "Primary Button" }}>
        Content
      </BannerWidget>,
    );
    expect(screen.getByTestId("banner-widget-cta")).toBeInTheDocument();
    expect(screen.getByText("Primary Button")).toBeInTheDocument();
  });

  it("does not render CTA when showCta is false", () => {
    render(
      <BannerWidget showCta={false} cta={{ text: "Primary Button" }}>
        Content
      </BannerWidget>,
    );
    expect(screen.queryByTestId("banner-widget-cta")).not.toBeInTheDocument();
  });

  it("does not render CTA when cta prop is not provided", () => {
    render(<BannerWidget showCta={true}>Content</BannerWidget>);
    expect(screen.queryByTestId("banner-widget-cta")).not.toBeInTheDocument();
  });

  it("calls onCtaClick when CTA button is clicked", () => {
    const onCtaClick = jest.fn();
    render(
      <BannerWidget
        showCta={true}
        cta={{ text: "Click Me" }}
        onCtaClick={onCtaClick}
      >
        Content
      </BannerWidget>,
    );
    fireEvent.click(screen.getByText("Click Me"));
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("renders children content area", () => {
    render(
      <BannerWidget>
        <div data-testid="custom-child">Custom Banner</div>
      </BannerWidget>,
    );
    expect(screen.getByTestId("banner-widget-content")).toBeInTheDocument();
    expect(screen.getByTestId("custom-child")).toBeInTheDocument();
  });

  it("renders all sections together", () => {
    render(
      <BannerWidget
        theme="light"
        showHeader={true}
        showCta={true}
        widgetHeader={{
          title: "Section Title",
          tag: "New",
          description: "Description text",
          cta: { text: "View all" },
        }}
        cta={{ text: "Primary Button", variant: "primary" }}
      >
        <div>Banner Content</div>
      </BannerWidget>,
    );
    expect(screen.getByTestId("banner-widget-header")).toBeInTheDocument();
    expect(screen.getByTestId("banner-widget-content")).toBeInTheDocument();
    expect(screen.getByTestId("banner-widget-cta")).toBeInTheDocument();
  });

  it("renders dark theme with all sections", () => {
    render(
      <BannerWidget
        theme="dark"
        showHeader={true}
        showCta={true}
        widgetHeader={{
          title: "Dark Title",
          cta: { text: "View all" },
        }}
        cta={{ text: "Primary Button", variant: "white" }}
      >
        <div>Dark Banner Content</div>
      </BannerWidget>,
    );
    const container = screen.getByTestId("banner-widget");
    expect(container).toHaveClass("bg-slate-900");
    expect(screen.getByTestId("banner-widget-header")).toBeInTheDocument();
    expect(screen.getByTestId("banner-widget-cta")).toBeInTheDocument();
  });

  it("calls onHeaderCtaClick when header link is clicked", () => {
    const onHeaderCtaClick = jest.fn();
    const widgetHeader = { title: "Title", cta: { text: "View all" } };
    render(
      <BannerWidget
        showHeader={true}
        widgetHeader={widgetHeader}
        onHeaderCtaClick={onHeaderCtaClick}
      >
        Content
      </BannerWidget>,
    );
    fireEvent.click(screen.getByText("View all"));
    expect(onHeaderCtaClick).toHaveBeenCalledTimes(1);
    expect(onHeaderCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      widgetHeader,
    );
  });

  it("handles header link click without onHeaderCtaClick", () => {
    render(
      <BannerWidget
        showHeader={true}
        widgetHeader={{ title: "Title", cta: { text: "View all" } }}
      >
        Content
      </BannerWidget>,
    );
    expect(() => fireEvent.click(screen.getByText("View all"))).not.toThrow();
  });

  it("does not render header when widgetHeader has only non-qualifying keys", () => {
    render(
      <BannerWidget showHeader={true} widgetHeader={{ tag: "New" }}>
        Content
      </BannerWidget>,
    );
    expect(
      screen.queryByTestId("banner-widget-header"),
    ).not.toBeInTheDocument();
  });

  it("renders subTitle when provided", () => {
    render(
      <BannerWidget
        showHeader={true}
        widgetHeader={{ title: "Title", subTitle: "Subtitle text" }}
      >
        Content
      </BannerWidget>,
    );
    expect(screen.getByTestId("banner-widget-subtitle")).toBeInTheDocument();
    expect(screen.getByText("Subtitle text")).toBeInTheDocument();
  });
});
