import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RegPlate from "./index";

describe("RegPlate", () => {
  it("renders text correctly", () => {
    render(<RegPlate text="DL 10 CQ7291" />);
    expect(screen.getByText("DL 10 CQ7291")).toBeInTheDocument();
  });

  it("applies light theme by default", () => {
    render(<RegPlate text="DL 10 CQ7291" />);
    const textElement = screen.getByText("DL 10 CQ7291");
    const container = textElement.parentElement;
    expect(container).toHaveClass("bg-white-500");
    expect(container).toHaveClass("text-slate-900");
  });

  it("applies dark theme styling", () => {
    render(<RegPlate text="DL 10 CQ7291" theme="dark" />);
    const textElement = screen.getByText("DL 10 CQ7291");
    const container = textElement.parentElement;
    expect(container).toHaveClass("bg-slate-900");
    expect(container).toHaveClass("text-white-500");
  });

  it("renders different registration numbers", () => {
    const { rerender } = render(<RegPlate text="MH 12 AB1234" />);
    expect(screen.getByText("MH 12 AB1234")).toBeInTheDocument();

    rerender(<RegPlate text="KA 01 XY9999" />);
    expect(screen.getByText("KA 01 XY9999")).toBeInTheDocument();
  });

  it("contains the chakra icon", () => {
    const { container } = render(<RegPlate text="DL 10 CQ7291" />);
    const icon = container.querySelector("i.chakra");
    expect(icon).toBeInTheDocument();
  });

  it("applies correct border color for light theme", () => {
    const { container } = render(
      <RegPlate text="DL 10 CQ7291" theme="light" />,
    );
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass("border-slate-900");
  });

  it("applies correct border color for dark theme", () => {
    const { container } = render(<RegPlate text="DL 10 CQ7291" theme="dark" />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass("border-white-500");
  });

  describe("size variants", () => {
    it("defaults to sm size", () => {
      const { container } = render(<RegPlate text="DL 10 CQ7291" />);
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("h-200", "rounded-40", "border-solid");
    });

    it("applies sm size classes", () => {
      const { container } = render(<RegPlate text="DL 10 CQ7291" size="sm" />);
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("h-200", "rounded-40");

      const textElement = screen.getByText("DL 10 CQ7291");
      expect(textElement).toHaveClass("text-3xs", "font-medium");

      const icon = container.querySelector("i.chakra");
      expect(icon).toHaveClass("text-3xs");

      const badgeContainer = icon!.parentElement;
      expect(badgeContainer).toHaveClass("p-20");

      const textContainer = textElement.parentElement;
      expect(textContainer).toHaveClass("py-20", "px-80");
    });

    it("applies md size classes", () => {
      const { container } = render(<RegPlate text="DL 10 CQ7291" size="md" />);
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("h-240", "rounded-60", "border-1");

      const textElement = screen.getByText("DL 10 CQ7291");
      expect(textElement).toHaveClass("text-fs-130", "font-semibold");

      const icon = container.querySelector("i.chakra");
      expect(icon).toHaveClass("text-2xs");

      const badgeContainer = icon!.parentElement;
      expect(badgeContainer).toHaveClass("p-40");

      const textContainer = textElement.parentElement;
      expect(textContainer).toHaveClass("py-20", "px-40");
    });

    it("combines md size with dark theme", () => {
      const { container } = render(
        <RegPlate text="DL 10 CQ7291" size="md" theme="dark" />,
      );
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("h-240", "rounded-60", "border-white-500");

      const icon = container.querySelector("i.chakra");
      expect(icon).toHaveClass("text-2xs", "text-white-500");

      const badgeContainer = icon!.parentElement;
      expect(badgeContainer).toHaveClass("p-40", "bg-brand-blue-400");

      const textElement = screen.getByText("DL 10 CQ7291");
      const textContainer = textElement.parentElement;
      expect(textContainer).toHaveClass("bg-slate-900", "text-white-500");
    });

    it("applies lg size classes", () => {
      const { container } = render(<RegPlate text="DL 10 CQ7291" size="lg" />);
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass(
        "h-[2.375rem]",
        "rounded-80",
        "border-[1.5px]",
      );

      const textElement = screen.getByText("DL 10 CQ7291");
      expect(textElement).toHaveClass("text-fs-150", "font-semibold");

      const icon = container.querySelector("i.chakra");
      expect(icon).toHaveClass("text-sm");

      const badgeContainer = icon!.parentElement;
      expect(badgeContainer).toHaveClass("p-60");

      const textContainer = textElement.parentElement;
      expect(textContainer).toHaveClass("py-80", "px-40");
    });

    it("combines lg size with dark theme", () => {
      const { container } = render(
        <RegPlate text="DL 10 CQ7291" size="lg" theme="dark" />,
      );
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass(
        "h-[2.375rem]",
        "rounded-80",
        "border-white-500",
      );

      const icon = container.querySelector("i.chakra");
      expect(icon).toHaveClass("text-sm", "text-white-500");

      const badgeContainer = icon!.parentElement;
      expect(badgeContainer).toHaveClass("p-60", "bg-brand-blue-400");

      const textElement = screen.getByText("DL 10 CQ7291");
      const textContainer = textElement.parentElement;
      expect(textContainer).toHaveClass("bg-slate-900", "text-white-500");
    });
  });
});
