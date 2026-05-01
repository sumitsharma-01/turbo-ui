import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import BuLandingHeader from "./index";

describe("BuLandingHeader", () => {
  describe("Basic Rendering", () => {
    it("renders title correctly", () => {
      render(<BuLandingHeader title="Test Title" />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
    });

    it("renders with left icon", () => {
      render(
        <BuLandingHeader
          leftIcon="chevron-left-outline"
          title="With Left Icon"
        />,
      );
      expect(screen.getByText("With Left Icon")).toBeInTheDocument();
      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("renders with right icon", () => {
      render(
        <BuLandingHeader
          rightIcon="bars-three-outline"
          title="With Right Icon"
        />,
      );
      expect(screen.getByText("With Right Icon")).toBeInTheDocument();
      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("renders with both icons", () => {
      render(
        <BuLandingHeader
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
          title="With Both Icons"
        />,
      );
      expect(screen.getByText("With Both Icons")).toBeInTheDocument();
    });

    it("renders with no title but with icons", () => {
      const { container } = render(
        <BuLandingHeader
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
        />,
      );
      expect(container.querySelector(".flex-1")).toBeInTheDocument();
    });
  });

  describe("Title Alignment", () => {
    it("applies center alignment by default", () => {
      render(<BuLandingHeader title="Centered" />);
      const titleContainer = screen.getByText("Centered").parentElement;
      expect(titleContainer).toHaveClass("justify-center");
    });

    it("applies left alignment when specified", () => {
      render(<BuLandingHeader title="Left Aligned" titleAlignment="left" />);
      const titleContainer = screen.getByText("Left Aligned").parentElement;
      expect(titleContainer).toHaveClass("justify-start");
    });

    it("adds invisible placeholder for centering when left icon present but no right icon", () => {
      render(
        <BuLandingHeader
          title="Centered"
          leftIcon="chevron-left-outline"
          titleAlignment="center"
        />,
      );
      const placeholder = screen.getByTestId("right-placeholder");
      expect(placeholder).toBeInTheDocument();
      expect(placeholder).toHaveClass("invisible");
    });

    it("does not add placeholder when titleAlignment is left", () => {
      render(
        <BuLandingHeader
          title="Left Aligned"
          leftIcon="chevron-left-outline"
          titleAlignment="left"
        />,
      );
      expect(screen.queryByTestId("right-placeholder")).not.toBeInTheDocument();
    });

    it("does not add placeholder when right icon is present", () => {
      render(
        <BuLandingHeader
          title="Centered"
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
          titleAlignment="center"
        />,
      );
      expect(screen.queryByTestId("right-placeholder")).not.toBeInTheDocument();
    });
  });

  describe("Theme", () => {
    it("applies light theme text color by default", () => {
      render(<BuLandingHeader title="Light Theme" />);
      const title = screen.getByText("Light Theme");
      expect(title).toHaveClass("text-slate-950");
    });

    it("applies dark theme text color", () => {
      render(<BuLandingHeader title="Dark Theme" theme="dark" />);
      const title = screen.getByText("Dark Theme");
      expect(title).toHaveClass("text-white");
    });

    it("applies light theme when specified", () => {
      render(<BuLandingHeader title="Light" theme="light" />);
      const title = screen.getByText("Light");
      expect(title).toHaveClass("text-slate-950");
    });
  });

  describe("Background Color", () => {
    it("applies background color when provided", () => {
      const { container } = render(
        <BuLandingHeader title="Colored" backgroundColor="#6366f1" />,
      );
      const header = container.querySelector("header");
      expect(header).toHaveStyle({ backgroundColor: "#6366f1" });
    });

    it("applies gradient background color", () => {
      const gradient = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
      const { container } = render(
        <BuLandingHeader title="Gradient" backgroundColor={gradient} />,
      );
      const header = container.querySelector("header");
      expect(header).toHaveStyle({ backgroundColor: gradient });
    });

    // it("does not apply background color when not provided", () => {
    //   const { container } = render(<BuLandingHeader title="No Background" />);
    //   const header = container.querySelector("header");
    //   expect(header).not.toHaveStyle({ backgroundColor: expect.anything() });
    // });
  });

  describe("Click Handlers", () => {
    it("calls onLeftIconClick when left icon is clicked", () => {
      const handleLeftClick = jest.fn();
      const { container } = render(
        <BuLandingHeader
          leftIcon="chevron-left-outline"
          onLeftIconClick={handleLeftClick}
        />,
      );

      const button = container.querySelector("button");
      if (button) {
        fireEvent.click(button);
        expect(handleLeftClick).toHaveBeenCalledTimes(1);
      }
    });

    it("calls onRightIconClick when right icon is clicked", () => {
      const handleRightClick = jest.fn();
      const { container } = render(
        <BuLandingHeader
          rightIcon="bars-three-outline"
          onRightIconClick={handleRightClick}
        />,
      );

      const button = container.querySelector("button");
      if (button) {
        fireEvent.click(button);
        expect(handleRightClick).toHaveBeenCalledTimes(1);
      }
    });

    it("does not crash when click handlers are not provided", () => {
      const { container } = render(
        <BuLandingHeader
          leftIcon="chevron-left-outline"
          rightIcon="bars-three-outline"
        />,
      );

      const buttons = container.querySelectorAll("button");
      buttons.forEach((button) => {
        expect(() => fireEvent.click(button)).not.toThrow();
      });
    });
  });

  describe("Accessibility", () => {
    it("has banner role", () => {
      render(<BuLandingHeader title="Accessible" />);
      expect(screen.getByRole("banner")).toBeInTheDocument();
    });

    it("maintains banner role with all props", () => {
      render(
        <BuLandingHeader
          title="Full Header"
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
          theme="dark"
          backgroundColor="#1e293b"
        />,
      );
      expect(screen.getByRole("banner")).toBeInTheDocument();
    });
  });

  describe("Custom Styling", () => {
    it("applies custom className", () => {
      const { container } = render(
        <BuLandingHeader title="Custom" className="custom-header-class" />,
      );
      const header = container.querySelector("header");
      expect(header).toHaveClass("custom-header-class");
    });

    it("applies base classes from variants", () => {
      const { container } = render(<BuLandingHeader title="Base" />);
      const header = container.querySelector("header");
      expect(header).toHaveClass("inline-flex", "items-center", "w-full");
    });

    it("maintains title truncation class", () => {
      render(<BuLandingHeader title="Long Title" />);
      const title = screen.getByText("Long Title");
      expect(title).toHaveClass("truncate");
    });
  });

  describe("Icon Rendering", () => {
    it("renders left icon with correct classes", () => {
      const { container } = render(
        <BuLandingHeader leftIcon="chevron-left-outline" />,
      );
      const iconSpan = container.querySelector("span.w-5.h-5");
      expect(iconSpan).toBeInTheDocument();
    });

    it("renders right icon with correct classes", () => {
      const { container } = render(
        <BuLandingHeader rightIcon="bars-three-outline" />,
      );
      const iconSpan = container.querySelector("span.w-5.h-5");
      expect(iconSpan).toBeInTheDocument();
    });

    it("applies icon class name to span", () => {
      const { container } = render(
        <BuLandingHeader leftIcon="test-icon-class" />,
      );
      const iconSpan = container.querySelector(".test-icon-class");
      expect(iconSpan).toBeInTheDocument();
    });
  });

  describe("Combined Props", () => {
    it("renders correctly with all props", () => {
      const handleLeftClick = jest.fn();
      const handleRightClick = jest.fn();

      const { container } = render(
        <BuLandingHeader
          title="Complete Header"
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
          onLeftIconClick={handleLeftClick}
          onRightIconClick={handleRightClick}
          titleAlignment="left"
          backgroundColor="#6366f1"
          theme="dark"
          className="test-class"
        />,
      );

      expect(screen.getByText("Complete Header")).toBeInTheDocument();
      expect(screen.getByRole("banner")).toHaveClass("test-class");
      expect(screen.getByText("Complete Header")).toHaveClass("text-white");

      const header = container.querySelector("header");
      expect(header).toHaveStyle({ backgroundColor: "#6366f1" });
    });

    it("handles edge case with no title and no icons", () => {
      const { container } = render(<BuLandingHeader />);
      const header = container.querySelector("header");
      expect(header).toBeInTheDocument();
      expect(header?.children.length).toBe(0);
    });
  });

  describe("Title Truncation", () => {
    it("applies truncate class to title", () => {
      render(
        <BuLandingHeader title="This is a very long title that should be truncated" />,
      );
      const title = screen.getByText(
        "This is a very long title that should be truncated",
      );
      expect(title).toHaveClass("truncate");
    });

    it("applies min-w-0 and overflow-hidden to title container", () => {
      render(<BuLandingHeader title="Truncated" />);
      const titleContainer = screen.getByText("Truncated").parentElement;
      expect(titleContainer).toHaveClass("min-w-0", "overflow-hidden");
    });
  });

  describe("Layout Classes", () => {
    it("applies flex-1 and ml-auto to right icon container", () => {
      const { container } = render(
        <BuLandingHeader rightIcon="bell-outline" />,
      );
      const rightContainer = container.querySelector(".ml-auto");
      expect(rightContainer).toBeInTheDocument();
      expect(rightContainer).toHaveClass("flex", "items-center", "shrink-0");
    });

    it("applies mr-2 to left icon container", () => {
      const { container } = render(
        <BuLandingHeader leftIcon="chevron-left-outline" />,
      );
      const leftContainer = container.querySelector(".mr-2");
      expect(leftContainer).toBeInTheDocument();
    });
  });

  describe("Show Border (showBorder prop)", () => {
    it("does not include border-0 by default (showBorder defaults to true)", () => {
      const { container } = render(
        <BuLandingHeader leftIcon="chevron-left-outline" />,
      );
      const button = container.querySelector("button");
      expect(button).toBeInTheDocument();
      expect(button).not.toHaveClass("border-0", "bg-transparent");
    });

    it("applies border-0 and bg-transparent when showBorder is false (single icon)", () => {
      const { container } = render(
        <BuLandingHeader leftIcon="chevron-left-outline" showBorder={false} />,
      );
      const button = container.querySelector("button");
      expect(button).toBeInTheDocument();
      expect(button).toHaveClass("border-0", "bg-transparent");
    });

    it("applies showBorder to both icons when false", () => {
      const { container } = render(
        <BuLandingHeader
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
          showBorder={false}
          theme="light"
        />,
      );
      const buttons = container.querySelectorAll("button");
      expect(buttons.length).toBe(2);
      buttons.forEach((button) => {
        expect(button).toHaveClass("border-0", "bg-transparent");
      });
    });
  });
});
