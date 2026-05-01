import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import IconButton from "./index";

// Test icon components
const TestIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    data-testid="test-icon"
  >
    <path d="M8 4L4 8l4 4" />
  </svg>
);

describe("IconButton", () => {
  describe("String Icon Rendering (TTF)", () => {
    it("renders with string icon prop", () => {
      render(
        <IconButton icon="test-icon" ariaLabel="Test button" style="rounded" />,
      );
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();

      // Check for icon span with CSS classes
      const iconSpan = button.querySelector("span.icon.icon-test-icon");
      expect(iconSpan).toBeInTheDocument();
      expect(iconSpan).toHaveClass("icon", "icon-test-icon");
    });

    it("renders different icon names correctly", () => {
      const { rerender } = render(
        <IconButton icon="home" ariaLabel="Home" style="rounded" />,
      );
      expect(
        screen.getByRole("button").querySelector(".icon-home"),
      ).toBeInTheDocument();

      rerender(
        <IconButton
          icon="notification"
          ariaLabel="Notification"
          style="rounded"
        />,
      );
      expect(
        screen.getByRole("button").querySelector(".icon-notification"),
      ).toBeInTheDocument();

      rerender(<IconButton icon="close" ariaLabel="Close" style="rounded" />);
      expect(
        screen.getByRole("button").querySelector(".icon-close"),
      ).toBeInTheDocument();
    });

    it("does not render anything when icon is empty string", () => {
      render(<IconButton icon="" ariaLabel="Empty icon" style="rounded" />);
      const button = screen.getByRole("button");
      const iconSpan = button.querySelector("span.icon");
      expect(iconSpan).not.toBeInTheDocument();
      expect(button).toBeEmptyDOMElement();
    });

    it("applies icon-sm size by default when size not provided", () => {
      render(
        <IconButton icon="test" ariaLabel="Size default" style="rounded" />,
      );
      const button = screen.getByRole("button");
      const iconSpan = button.querySelector("span.icon.icon-test.icon-sm");
      expect(iconSpan).toBeInTheDocument();
    });

    it("applies provided size class to icon span", () => {
      render(
        <IconButton
          icon="test"
          ariaLabel="Size lg"
          size="lg"
          iconSize="lg"
          style="rounded"
        />,
      );
      const button = screen.getByRole("button");
      const iconSpan = button.querySelector("span.icon.icon-test.text-lg");
      expect(iconSpan).toBeInTheDocument();
    });
  });

  describe("Children Rendering (Custom Icons)", () => {
    it("renders with children (custom React icons)", () => {
      render(
        <IconButton ariaLabel="Test button" style="rounded">
          <TestIcon />
        </IconButton>,
      );
      expect(screen.getByTestId("test-icon")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("renders text children correctly", () => {
      render(
        <IconButton ariaLabel="Test button" style="rounded">
          Test Content
        </IconButton>,
      );
      expect(screen.getByText("Test Content")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("renders complex children elements", () => {
      render(
        <IconButton ariaLabel="Complex content" style="rounded">
          <div data-testid="complex-content">
            <span>Complex</span>
            <TestIcon />
          </div>
        </IconButton>,
      );
      expect(screen.getByTestId("complex-content")).toBeInTheDocument();
      expect(screen.getByText("Complex")).toBeInTheDocument();
      expect(screen.getByTestId("test-icon")).toBeInTheDocument();
    });
  });

  describe("Priority Logic", () => {
    it("prefers children over icon prop", () => {
      render(
        <IconButton icon="test-icon" ariaLabel="Test button" style="rounded">
          <TestIcon />
        </IconButton>,
      );

      // Children should be rendered
      expect(screen.getByTestId("test-icon")).toBeInTheDocument();

      // String icon should NOT be rendered
      const button = screen.getByRole("button");
      const iconSpan = button.querySelector("span.icon.icon-test-icon");
      expect(iconSpan).not.toBeInTheDocument();
    });

    it("prefers children text over icon prop", () => {
      render(
        <IconButton icon="notification" ariaLabel="Test button" style="rounded">
          Custom Text
        </IconButton>,
      );

      // Text children should be rendered
      expect(screen.getByText("Custom Text")).toBeInTheDocument();

      // String icon should NOT be rendered
      const button = screen.getByRole("button");
      const iconSpan = button.querySelector("span.icon.icon-notification");
      expect(iconSpan).not.toBeInTheDocument();
    });

    it("renders icon when children is empty/null", () => {
      render(
        <IconButton icon="home" ariaLabel="Home" style="rounded">
          {null}
        </IconButton>,
      );

      const button = screen.getByRole("button");
      const iconSpan = button.querySelector("span.icon.icon-home");
      expect(iconSpan).toBeInTheDocument();
    });
  });

  describe("Component Behavior", () => {
    it("defaults to rounded style when style is not provided", () => {
      render(<IconButton icon="test" ariaLabel="Default rounded" />);
      const button = screen.getByRole("button");
      expect(button).toHaveClass("rounded-full");
      expect(button).not.toHaveClass("rounded-none");
    });

    it("applies 11px radius when style is square", () => {
      render(
        <IconButton icon="test" ariaLabel="Square radius" style="square" />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("rounded-[11px]");
      expect(button).not.toHaveClass("rounded-full");
    });

    it("applies correct accessibility attributes", () => {
      render(
        <IconButton icon="close" ariaLabel="Close dialog" style="rounded" />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Close dialog");
    });

    it("applies dark theme styling by default", () => {
      render(<IconButton icon="test" ariaLabel="Test" style="rounded" />);
      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-white", "bg-slate-900/33");
    });

    it("applies light theme styling when specified", () => {
      render(
        <IconButton
          theme="light"
          icon="test"
          ariaLabel="Test"
          style="rounded"
        />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-slate-900", "border-slate-200");
    });

    it("applies dark theme styling when specified", () => {
      render(
        <IconButton
          theme="dark"
          icon="test"
          ariaLabel="Test"
          style="rounded"
        />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-white", "bg-slate-900/33");
    });

    it("applies brand theme styling when specified", () => {
      render(
        <IconButton
          theme="brand"
          icon="test"
          ariaLabel="Brand"
          style="rounded"
        />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-white", "bg-brand-blue-400");
    });

    it("applies brand gradient styling when specified", () => {
      render(
        <IconButton
          theme="brand-gradient"
          icon="test"
          ariaLabel="Brand Gradient"
          style="rounded"
        />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass(
        "bg-brand-blue-300",
        "[background-image:linear-gradient(0deg,_rgba(255,255,255,0)_0%,_rgba(255,255,255,0.20)_100%)]",
      );
      expect(button).toHaveClass("text-white");
    });

    it("applies consistent size classes", () => {
      render(
        <IconButton icon="test" ariaLabel="Icon button" style="rounded" />,
      );
      expect(screen.getByRole("button")).toHaveClass("h-200", "w-200");
    });

    it("handles click events", () => {
      const handleClick = jest.fn();
      render(
        <IconButton
          icon="test"
          ariaLabel="Click me"
          onClick={handleClick}
          style="rounded"
        />,
      );

      fireEvent.click(screen.getByRole("button"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("disables click events when disabled", () => {
      const handleClick = jest.fn();
      render(
        <IconButton
          icon="test"
          ariaLabel="Disabled button"
          onClick={handleClick}
          disabled
          style="rounded"
        />,
      );

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
      expect(button).toHaveClass(
        "opacity-50",
        "cursor-not-allowed",
        "pointer-events-none",
      );
      expect(button).toBeDisabled();
    });

    it("supports different button types", () => {
      const { rerender } = render(
        <IconButton
          icon="test"
          ariaLabel="Submit"
          type="submit"
          style="rounded"
        />,
      );
      expect(screen.getByRole("button")).toHaveAttribute("type", "submit");

      rerender(
        <IconButton
          icon="test"
          ariaLabel="Reset"
          type="reset"
          style="rounded"
        />,
      );
      expect(screen.getByRole("button")).toHaveAttribute("type", "reset");
    });

    it("defaults to button type", () => {
      render(<IconButton icon="test" ariaLabel="Default" style="rounded" />);
      expect(screen.getByRole("button")).toHaveAttribute("type", "button");
    });

    it("renders as button element", () => {
      render(<IconButton icon="test" ariaLabel="Test" style="rounded" />);
      const button = screen.getByRole("button");
      expect(button.tagName).toBe("BUTTON");
    });

    it("applies focus styles correctly", () => {
      render(<IconButton icon="test" ariaLabel="Focus test" style="rounded" />);
      const button = screen.getByRole("button");
      expect(button).toHaveClass("focus:outline-none");
    });

    it("handles complex custom icon with notification dot", () => {
      render(
        <IconButton theme="dark" ariaLabel="Notifications" style="rounded">
          <span className="relative">
            <span className="absolute flex size-1.5 -top-1 -right-1 shadow-md">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-400 opacity-75"></span>
              <span className="relative inline-flex size-1.5 rounded-full bg-white"></span>
            </span>
            <TestIcon />
          </span>
        </IconButton>,
      );

      expect(screen.getByTestId("test-icon")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("combines all props correctly with string icon", () => {
      const handleClick = jest.fn();
      render(
        <IconButton
          theme="light"
          icon="test"
          ariaLabel="Combined props test"
          onClick={handleClick}
          type="submit"
          style="rounded"
        />,
      );

      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-slate-900", "h-200", "w-200");
      expect(button).toHaveAttribute("aria-label", "Combined props test");
      expect(button).toHaveAttribute("type", "submit");

      // Check icon rendering
      expect(button.querySelector(".icon-test")).toBeInTheDocument();

      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalled();
    });

    it("combines all props correctly with children", () => {
      const handleClick = jest.fn();
      render(
        <IconButton
          theme="light"
          ariaLabel="Combined props test"
          onClick={handleClick}
          type="submit"
          style="rounded"
        >
          <TestIcon />
        </IconButton>,
      );

      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-slate-900", "h-200", "w-200");
      expect(button).toHaveAttribute("aria-label", "Combined props test");
      expect(button).toHaveAttribute("type", "submit");

      // Check children rendering
      expect(screen.getByTestId("test-icon")).toBeInTheDocument();

      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalled();
    });

    it("handles missing ariaLabel gracefully", () => {
      // This should not crash even though ariaLabel is technically required for a11y
      render(<IconButton icon="test" style="rounded" />);
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("applies transition classes", () => {
      render(
        <IconButton icon="test" ariaLabel="Transition test" style="rounded" />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("transition-colors");
    });
  });

  describe("Edge Cases", () => {
    it("handles empty icon and no children", () => {
      render(<IconButton ariaLabel="Empty" style="rounded" />);
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button).toBeEmptyDOMElement();
    });

    it("handles undefined icon and no children", () => {
      render(
        <IconButton icon={undefined} ariaLabel="Undefined" style="rounded" />,
      );
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button).toBeEmptyDOMElement();
    });

    it("handles whitespace-only icon name", () => {
      render(<IconButton icon="  " ariaLabel="Whitespace" style="rounded" />);
      const button = screen.getByRole("button");
      // Should still render the icon span even with whitespace
      expect(button.querySelector(".icon")).toBeInTheDocument();
    });
  });

  describe("Show border behavior", () => {
    it("removes border and background when showBorder is false", () => {
      render(
        <IconButton
          theme="light"
          icon="test"
          ariaLabel="No border"
          showBorder={false}
          style="rounded"
        />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("border-0", "bg-transparent");
    });
  });

  describe("Box sizing", () => {
    it("uses content-box with padding on root", () => {
      render(<IconButton icon="test" ariaLabel="Box sizing" style="rounded" />);
      const button = screen.getByRole("button");
      expect(button).toHaveClass("!box-content", "p-1.5");
      expect(button).not.toHaveClass("box-border");
    });
  });

  describe("Sizes", () => {
    it("applies correct size classes for each size and icon size", () => {
      const { rerender } = render(
        <IconButton icon="test" ariaLabel="size" size="sm" style="rounded" />,
      );
      let button = screen.getByRole("button");
      let iconSpan = button.querySelector("span.icon.icon-test.icon-sm");
      expect(button).toHaveClass("h-200", "w-200");
      expect(iconSpan).toBeInTheDocument();

      rerender(
        <IconButton icon="test" ariaLabel="size" size="base" style="rounded" />,
      );
      button = screen.getByRole("button");
      iconSpan = button.querySelector("span.icon.icon-test.icon-base");
      expect(button).toHaveClass("h-240", "w-240");
      expect(iconSpan).toBeInTheDocument();

      rerender(
        <IconButton icon="test" ariaLabel="size" size="lg" style="rounded" />,
      );
      button = screen.getByRole("button");
      iconSpan = button.querySelector("span.icon.icon-test.icon-lg");
      expect(button).toHaveClass("h-280", "w-280");
      expect(iconSpan).toBeInTheDocument();

      rerender(
        <IconButton icon="test" ariaLabel="size" size="xl" style="rounded" />,
      );
      button = screen.getByRole("button");
      iconSpan = button.querySelector("span.icon.icon-test.icon-xl");
      expect(button).toHaveClass("h-320", "w-320");
      expect(iconSpan).toBeInTheDocument();

      rerender(
        <IconButton icon="test" ariaLabel="size" size="2xl" style="rounded" />,
      );
      button = screen.getByRole("button");
      iconSpan = button.querySelector("span.icon.icon-test.icon-2xl");
      expect(button).toHaveClass("h-400", "w-400");
      expect(iconSpan).toBeInTheDocument();

      rerender(
        <IconButton icon="test" ariaLabel="size" size="3xl" style="rounded" />,
      );
      button = screen.getByRole("button");
      iconSpan = button.querySelector("span.icon.icon-test.icon-3xl");
      expect(button).toHaveClass("h-480", "w-480");
      expect(iconSpan).toBeInTheDocument();
    });
  });

  describe("Shadows", () => {
    it("does not include custom shadow classes by default (only base md:shadow-md)", () => {
      render(<IconButton icon="test" ariaLabel="No shadow" style="rounded" />);
      const button = screen.getByRole("button");
      // Base class includes md:shadow-md, but shadow prop-specific classes should not be present
      expect(button.className.includes("shadow-none")).toBe(false);
      expect(button.className.includes("shadow-[")).toBe(false);
    });

    it("applies theme-specific shadow classes when shadow is true", () => {
      const cases: Array<{
        theme: React.ComponentProps<typeof IconButton>["theme"];
        expected: string;
      }> = [
        { theme: "light", expected: "shadow-none" },
        { theme: "dark", expected: "shadow-none" },
        {
          theme: "brand",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "brand-gradient",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "black",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
        },
        {
          theme: "black-inverse",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
        },
        { theme: "secondary-outline", expected: "shadow-none" },
        {
          theme: "secondary-outline-inverse",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "white",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
        },
        {
          theme: "white-inverse",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#E1E8F1]",
        },
        {
          theme: "gray",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_rgba(255,255,255,0.40)]",
        },
        {
          theme: "gray-inverse",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_rgba(255,255,255,0.40)]",
        },
        {
          theme: "gray-secondary",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "gray-secondary-inverse",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "tertiary",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "tertiary-inverse",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "brand-secondary",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
        {
          theme: "brand-secondary-inverse",
          expected: "shadow-[0_0_0_1px_#FFF,_0_0_0_4px_#C7C1FF]",
        },
      ];

      const { rerender } = render(
        <IconButton
          theme="light"
          icon="test"
          ariaLabel="Shadow"
          shadow
          style="rounded"
        />,
      );

      const button = screen.getByRole("button");
      expect(button).toHaveClass("shadow-none");

      cases.forEach(({ theme, expected }) => {
        rerender(
          <IconButton
            theme={theme}
            icon="test"
            ariaLabel="Shadow"
            shadow
            style="rounded"
          />,
        );
        expect(screen.getByRole("button")).toHaveClass(expected);
      });
    });
  });

  describe("Additional themes", () => {
    it("applies expected classes for extended theme variants", () => {
      const cases: Array<{
        theme: React.ComponentProps<typeof IconButton>["theme"];
        expectedClasses: string[];
      }> = [
        { theme: "black", expectedClasses: ["bg-slate-950", "text-white"] },
        {
          theme: "black-inverse",
          expectedClasses: ["bg-slate-600", "text-white"],
        },
        {
          theme: "secondary-outline",
          expectedClasses: [
            "text-slate-900",
            "bg-white-500",
            "border",
            "border-solid",
          ],
        },
        {
          theme: "secondary-outline-inverse",
          expectedClasses: [
            "text-slate-900",
            "bg-slate-100",
            "border",
            "border-[#C4D6E5]",
            "border-solid",
          ],
        },
        { theme: "white", expectedClasses: ["bg-white-500", "text-slate-900"] },
        {
          theme: "white-inverse",
          expectedClasses: ["text-slate-900"],
        },
        {
          theme: "gray",
          expectedClasses: ["text-white"],
        },
        {
          theme: "gray-inverse",
          expectedClasses: ["text-white"],
        },
        {
          theme: "gray-secondary",
          expectedClasses: ["text-slate-900", "bg-brand-blue-25"],
        },
        {
          theme: "gray-secondary-inverse",
          expectedClasses: ["text-slate-900", "bg-brand-blue-50"],
        },
        {
          theme: "tertiary",
          expectedClasses: ["bg-transparent", "text-slate-900"],
        },
        {
          theme: "tertiary-inverse",
          expectedClasses: ["bg-slate-50", "text-slate-900"],
        },
        {
          theme: "brand-secondary",
          expectedClasses: [
            "text-brand-blue-300",
            "bg-white-500",
            "border",
            "border-brand-blue-300",
            "border-solid",
          ],
        },
        {
          theme: "brand-secondary-inverse",
          expectedClasses: [
            "text-brand-blue-300",
            "bg-white-500",
            "border",
            "border-brand-blue-300",
            "border-solid",
          ],
        },
      ];

      const { rerender } = render(
        <IconButton
          theme="black"
          icon="test"
          ariaLabel="Theme"
          style="rounded"
        />,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-slate-950", "text-white");

      cases.forEach(({ theme, expectedClasses }) => {
        rerender(
          <IconButton
            theme={theme}
            icon="test"
            ariaLabel="Theme"
            style="rounded"
          />,
        );
        const btn = screen.getByRole("button");
        expectedClasses.forEach((cls) => {
          expect(btn).toHaveClass(cls);
        });
        // Additional checks for arbitrary background utilities with spaces
        if (theme === "white-inverse") {
          expect(btn.className).toContain("bg-white-alpha-90");
        }
        if (theme === "gray") {
          expect(btn.className).toContain("bg-white-alpha-20");
        }
        if (theme === "gray-inverse") {
          expect(btn.className).toContain("bg-white-alpha-30");
        }
      });
    });
  });
});
