import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import InlineInformationBar from "./index";

describe("InlineInformationBar", () => {
  it("renders information text correctly", () => {
    render(<InlineInformationBar text="Test Information" />);
    expect(screen.getByText("Test Information")).toBeInTheDocument();
  });

  it("renders with default text when text is not provided", () => {
    render(<InlineInformationBar />);
    expect(screen.getByText("Text information here 11px")).toBeInTheDocument();
  });

  it("renders leading icon when provided", () => {
    const { container } = render(
      <InlineInformationBar text="Test" leadingIcon="info-outline" />,
    );
    const iconElement = container.querySelector("i");
    expect(iconElement).toBeInTheDocument();
    expect(iconElement).toHaveClass("info-outline");
  });

  it("renders trailing icon when provided", () => {
    const { container } = render(
      <InlineInformationBar text="Test" trailingIcon="info-outline" />,
    );
    const iconElement = container.querySelector("i");
    expect(iconElement).toBeInTheDocument();
    expect(iconElement).toHaveClass("info-outline");
  });

  it("does not render leading icon when empty string is provided", () => {
    const { container } = render(
      <InlineInformationBar text="Test" leadingIcon="" />,
    );
    const icons = container.querySelectorAll("i");
    expect(icons.length).toBe(0);
  });

  it("does not render trailing icon when empty string is provided", () => {
    const { container } = render(
      <InlineInformationBar text="Test" trailingIcon="" />,
    );
    const icons = container.querySelectorAll("i");
    expect(icons.length).toBe(0);
  });

  it("does not render icons when not provided", () => {
    const { container } = render(<InlineInformationBar text="Test" />);
    const icons = container.querySelectorAll("i");
    expect(icons.length).toBe(0);
  });

  it("applies backgroundColor style when provided", () => {
    const { container } = render(
      <InlineInformationBar text="Test" backgroundColor="#4736fe" />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundColor).toBe("rgb(71, 54, 254)");
  });

  it("applies backgroundGradient style when provided as string", () => {
    const gradientString = "linear-gradient(180deg, #4736fe, #8b5cf6)";
    const { container } = render(
      <InlineInformationBar text="Test" backgroundGradient={gradientString} />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.background).toBe(gradientString);
  });

  it("applies backgroundImage style when provided", () => {
    const imageUrl = "https://example.com/image.jpg";
    const { container } = render(
      <InlineInformationBar text="Test" backgroundImage={imageUrl} />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundImage).toBe(`url("${imageUrl}")`);
    expect(element.style.backgroundSize).toBe("cover");
  });

  it("applies custom className", () => {
    const { container } = render(
      <InlineInformationBar text="Test" className="custom-class" />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.className).toContain("custom-class");
  });

  it("prioritizes backgroundImage over backgroundGradient and backgroundColor", () => {
    const { container } = render(
      <InlineInformationBar
        text="Test"
        backgroundColor="#000000"
        backgroundGradient="linear-gradient(180deg, #ff0000, #0000ff)"
        backgroundImage="https://example.com/image.jpg"
      />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundImage).toBe(
      'url("https://example.com/image.jpg")',
    );
    expect(element.style.backgroundColor).toBe("");
    // background shorthand will be populated when backgroundImage is set
    expect(element.style.backgroundImage).toContain(
      "https://example.com/image.jpg",
    );
  });

  it("prioritizes backgroundGradient over backgroundColor", () => {
    const gradientString = "linear-gradient(180deg, #ff0000, #0000ff)";
    const { container } = render(
      <InlineInformationBar
        text="Test"
        backgroundColor="#000000"
        backgroundGradient={gradientString}
      />,
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.background).toBe(gradientString);
    expect(element.style.backgroundColor).toBe("");
  });
});
