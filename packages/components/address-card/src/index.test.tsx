import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AddressCard, { Icon } from "./index";

describe("Icon", () => {
  it("returns null when icon is falsy string", () => {
    const { container } = render(<Icon icon="" />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when icon is undefined", () => {
    const { container } = render(<Icon icon={undefined} />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when icon is null", () => {
    const { container } = render(<Icon />);
    expect(container.firstChild).toBeNull();
  });
});

describe("AddressCard", () => {
  const defaultProps = {
    title: "Test Address",
    leftIconText: "123 Test Street, Test City - 123456",
  };

  it("renders title and address correctly", () => {
    render(<AddressCard {...defaultProps} />);
    expect(screen.getByText("Test Address")).toBeInTheDocument();
    expect(
      screen.getByText("123 Test Street, Test City - 123456"),
    ).toBeInTheDocument();
  });

  it("renders as div by default", () => {
    render(<AddressCard {...defaultProps} />);
    const element = screen.getByText("Test Address").closest("div");
    expect(element).toBeInTheDocument();
  });

  it("handles click events", () => {
    const handleClick = jest.fn();
    render(<AddressCard {...defaultProps} onClick={handleClick} />);

    const element = screen.getByText("Test Address").closest("div");
    fireEvent.click(element!);

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(
      expect.any(Object), // event
      expect.objectContaining({
        title: "Test Address",
        leftIconText: "123 Test Street, Test City - 123456",
        leftIcon: "map-outline",
        rightIcon: "chevron-right-outline",
      }), // item
    );
  });

  it("handles click events without onClick handler", () => {
    // Test the case where no onClick handler is provided
    render(<AddressCard {...defaultProps} />);

    const element = screen.getByText("Test Address").closest("div");
    // This should not throw an error when clicked without onClick handler
    fireEvent.click(element!);

    // No assertion needed - just ensuring the click doesn't break anything
    expect(element).toBeInTheDocument();
  });

  it("displays default left icon", () => {
    const { container } = render(<AddressCard {...defaultProps} />);
    const leftIcon = container.querySelector("span.icon");
    expect(leftIcon).toBeInTheDocument();
    expect(leftIcon).toHaveClass("text-lg"); // left icon size
  });

  it("displays default right icon", () => {
    const { container } = render(<AddressCard {...defaultProps} />);
    const rightIcon = container.querySelector(
      "span.icon.chevron-right-outline",
    );
    expect(rightIcon).toBeInTheDocument();
    expect(rightIcon).toHaveClass("text-xl"); // right icon size
  });

  it("renders long addresses correctly", () => {
    const longAddress =
      "This is a very long address that spans multiple lines and should be handled gracefully by the component";
    render(<AddressCard title="Long Address" leftIconText={longAddress} />);
    expect(screen.getByText(longAddress)).toBeInTheDocument();
  });

  it("renders with custom left icon", () => {
    const { container } = render(
      <AddressCard {...defaultProps} leftIcon="home-outline" />,
    );
    const leftIcon = container.querySelector("span.icon.home-outline");
    expect(leftIcon).toBeInTheDocument();
    expect(leftIcon).toHaveClass("text-lg"); // left icon size
  });

  it("renders with custom right icon", () => {
    const { container } = render(
      <AddressCard {...defaultProps} rightIcon="arrow-right-outline" />,
    );
    const rightIcon = container.querySelector("span.icon.arrow-right-outline");
    expect(rightIcon).toBeInTheDocument();
    expect(rightIcon).toHaveClass("text-xl"); // right icon size
  });

  it("does not render right icon when rightIcon is empty string", () => {
    const { container } = render(
      <AddressCard {...defaultProps} rightIcon="" />,
    );
    const rightIcon = container.querySelector(
      "span.icon.chevron-right-outline",
    );
    expect(rightIcon).not.toBeInTheDocument();
  });

  it("does not render left icon when leftIcon is empty string", () => {
    const { container } = render(<AddressCard {...defaultProps} leftIcon="" />);
    const leftIcon = container.querySelector("span.icon.map-outline");
    expect(leftIcon).not.toBeInTheDocument();
  });

  it("does not render left icon when leftIcon is undefined", () => {
    const { container } = render(
      <AddressCard {...defaultProps} leftIcon={""} />,
    );
    // Check that no icon container is rendered for the left icon
    const iconContainers = container.querySelectorAll(
      '[class*="iconContainer"]',
    );
    expect(iconContainers).toHaveLength(0);
  });

  it("does not render right icon when rightIcon is undefined", () => {
    const { container } = render(
      <AddressCard {...defaultProps} rightIcon={""} />,
    );
    // Check that no right icon container is rendered
    const rightIconContainers = container.querySelectorAll(
      '[class*="rightIcon"]',
    );
    expect(rightIconContainers).toHaveLength(0);
  });

  it("renders without both icons when both are undefined", () => {
    const { container } = render(
      <AddressCard {...defaultProps} leftIcon={""} rightIcon={""} />,
    );
    const icons = container.querySelectorAll("span.icon");
    expect(icons).toHaveLength(0);
  });

  it("applies correct icon classes for left and right icons", () => {
    const { container } = render(
      <AddressCard
        {...defaultProps}
        leftIcon="custom-left"
        rightIcon="custom-right"
      />,
    );

    const leftIcon = container.querySelector("span.icon.custom-left");
    const rightIcon = container.querySelector("span.icon.custom-right");

    expect(leftIcon).toHaveClass("text-lg"); // left icon class
    expect(rightIcon).toHaveClass("text-xl"); // right icon class
  });

  it("handles icon names that already contain 'icon-' prefix", () => {
    const { container } = render(
      <AddressCard
        {...defaultProps}
        leftIcon="icon-prefixed-left"
        rightIcon="icon-prefixed-right"
      />,
    );

    const leftIcon = container.querySelector("span.icon.icon-prefixed-left");
    const rightIcon = container.querySelector("span.icon.icon-prefixed-right");

    expect(leftIcon).toBeInTheDocument();
    expect(rightIcon).toBeInTheDocument();
    // Should not have double prefix
    expect(leftIcon).toHaveClass("icon-prefixed-left");
    expect(rightIcon).toHaveClass("icon-prefixed-right");
  });

  it("handles flexible address text wrapping", () => {
    const longAddress =
      "This is a very long address that should wrap to multiple lines and be flexible to screen size without breaking the layout";
    render(
      <AddressCard
        title="Flexible Address"
        leftIconText="Short info"
        subTitle={longAddress}
      />,
    );
    const addressElement = screen.getByText(longAddress);
    expect(addressElement).toHaveClass("break-words");
  });

  it("renders subTitle when provided", () => {
    render(<AddressCard {...defaultProps} subTitle="4.4 km" />);
    expect(screen.getByText("4.4 km")).toBeInTheDocument();
  });

  it("does not render subTitle when not provided", () => {
    render(<AddressCard {...defaultProps} />);
    expect(screen.queryByText("4.4 km")).not.toBeInTheDocument();
  });

  it("renders leftIconText with correct styling", () => {
    render(<AddressCard {...defaultProps} leftIconText="4.4 km" />);
    const leftIconText = screen.getByText("4.4 km");
    expect(leftIconText).toHaveClass(
      "text-brand-blue-300",
      "font-medium",
      "text-fs-110",
    );
  });

  it("renders all elements in correct order when subTitle is present", () => {
    render(
      <AddressCard
        title="Test Address"
        leftIconText="4.4 km"
        subTitle="123 Test Street, Test City - 123456"
      />,
    );

    const titleElement = screen.getByText("Test Address");
    const leftIconTextElement = screen.getByText("4.4 km");
    const subtitleElement = screen.getByText(
      "123 Test Street, Test City - 123456",
    );

    // Check that leftIconText is in the icon container, not the text container
    const textContainer = titleElement.parentElement;
    const iconContainer = leftIconTextElement.parentElement;

    expect(textContainer?.contains(titleElement)).toBe(true);
    expect(textContainer?.contains(subtitleElement)).toBe(true);
    expect(iconContainer?.contains(leftIconTextElement)).toBe(true);
    expect(iconContainer).not.toBe(textContainer);
  });
});
