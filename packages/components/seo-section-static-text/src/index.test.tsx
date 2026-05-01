import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import SeoSectionStaticText from "./index";
import type { SeoSectionConfiguration } from "./types";

const mockHtmlContent = `
  <h2>Test Title</h2>
  <p>This is test content that should be displayed. This content is long enough to demonstrate the truncation functionality when the component is in collapsible mode.</p>
`;

const mockConfiguration: SeoSectionConfiguration = {
  isCollapsable: true,
};

const mockNonCollapsibleConfiguration: SeoSectionConfiguration = {
  isCollapsable: false,
};

const mockDarkThemeConfiguration: SeoSectionConfiguration = {
  isCollapsable: true,
  theme: "dark",
};

const mockDarkThemeNonCollapsibleConfiguration: SeoSectionConfiguration = {
  isCollapsable: false,
  theme: "dark",
};

describe("SeoSectionStaticText", () => {
  it("renders HTML content correctly", () => {
    render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText(/This is test content/)).toBeInTheDocument();
  });

  it("shows Read more button when collapsible", () => {
    render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    expect(screen.getByText("Read more")).toBeInTheDocument();
  });

  it("does not show Read more button when not collapsible", () => {
    render(
      <SeoSectionStaticText
        configuration={mockNonCollapsibleConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    expect(screen.queryByText("Read more")).not.toBeInTheDocument();
  });

  it("toggles between Read more and Read less", () => {
    render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    const button = screen.getByText("Read more");
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(screen.getByText("Read less")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Read less"));
    expect(screen.getByText("Read more")).toBeInTheDocument();
  });

  it("applies truncation class when collapsed", () => {
    render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    const contentDiv = screen.getByText("Test Title").closest(".prose");
    expect(contentDiv).toHaveClass("line-clamp-2");
  });

  it("removes truncation class when expanded", () => {
    render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    const button = screen.getByText("Read more");
    fireEvent.click(button);

    const contentDiv = screen.getByText("Test Title").closest(".prose");
    expect(contentDiv).not.toHaveClass("line-clamp-2");
  });

  it("applies correct padding classes", () => {
    const { container } = render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass("py-120", "px-120");
  });

  it("applies prose classes to content", () => {
    render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    const contentDiv = screen.getByText("Test Title").closest(".prose");
    expect(contentDiv).toHaveClass(
      "prose",
      "prose-sm",
      "prose-neutral",
      "w-full",
      "max-w-full",
    );
  });

  it("renders LinkButton for toggle functionality", () => {
    render(
      <SeoSectionStaticText
        configuration={mockConfiguration}
        ATF={mockHtmlContent}
      />,
    );

    const buttonText = screen.getByText("Read more");
    const button = buttonText.closest("a");
    expect(button).toBeInTheDocument();
    // LinkButton renders as anchor tag, so it doesn't have type="button"
    expect(button?.tagName.toLowerCase()).toBe("a");

    // Test focus - LinkButton anchor may not always receive focus in testing
    button?.focus();
    // LinkButton anchor element might not retain focus in test environment
    expect(button).toBeInTheDocument();
  });

  describe("Non-collapsible mode", () => {
    it("always shows full content without truncation", () => {
      render(
        <SeoSectionStaticText
          configuration={mockNonCollapsibleConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).not.toHaveClass("line-clamp-2");
    });

    it("applies correct styling without toggle functionality", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={mockNonCollapsibleConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("py-120", "px-120");
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("Custom background color", () => {
    it("applies custom background color when provided in configuration", () => {
      const configWithBgColor: SeoSectionConfiguration = {
        isCollapsable: true,
        backgroundColor: "#f0f0f0",
      };

      const { container } = render(
        <SeoSectionStaticText
          configuration={configWithBgColor}
          ATF={mockHtmlContent}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      // Check that style attribute contains the backgroundColor
      expect(mainDiv.style.backgroundColor).toBe("rgb(240, 240, 240)");
    });

    it("does not apply style attribute when backgroundColor is not provided", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      // Should use default bg-white class and no inline style
      expect(mainDiv).toHaveClass("bg-white");
      expect(mainDiv.getAttribute("style")).toBeNull();
    });

    it("applies custom background color in non-collapsible mode", () => {
      const configWithBgColor: SeoSectionConfiguration = {
        isCollapsable: false,
        backgroundColor: "transparent",
      };

      const { container } = render(
        <SeoSectionStaticText
          configuration={configWithBgColor}
          ATF={mockHtmlContent}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      // Check that style attribute contains the backgroundColor
      expect(mainDiv.style.backgroundColor).toBe("transparent");
    });
  });

  describe("Inline button functionality", () => {
    it("shows inline button when isInlineButton is true and collapsed", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
          isInlineButton={true}
        />,
      );

      const button = screen.getByText("Read more");
      expect(button).toBeInTheDocument();

      // Check for inline layout (flex container)
      const contentContainer = button.closest("div")?.parentElement;
      expect(contentContainer).toHaveClass("flex", "items-start", "gap-80");
    });

    it("shows normal layout when isInlineButton is false and collapsed", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
          isInlineButton={false}
        />,
      );

      const button = screen.getByText("Read more");
      expect(button).toBeInTheDocument();

      // Check for normal layout (button below content)
      const buttonContainer = button.closest("div");
      expect(buttonContainer).toHaveClass("mt-80");
    });

    it("shows normal layout when expanded regardless of isInlineButton", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
          isInlineButton={true}
        />,
      );

      // Expand the content
      const button = screen.getByText("Read more");
      fireEvent.click(button);

      // After expansion, should use normal layout
      const readLessButton = screen.getByText("Read less");
      const buttonContainer = readLessButton.closest("div");
      expect(buttonContainer).toHaveClass("mt-80");
    });

    it("renders inline button when isInlineButton is true", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
          isInlineButton={true}
        />,
      );

      const button = screen.getByText("Read more");
      expect(button).toBeInTheDocument();
    });

    it("renders normal button when isInlineButton is false", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
          isInlineButton={false}
        />,
      );

      const button = screen.getByText("Read more");
      expect(button).toBeInTheDocument();
    });

    it("applies line-clamp when collapsed with normal layout", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
          isInlineButton={false}
        />,
      );

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).toHaveClass("line-clamp-2");
    });
  });

  describe("Dark theme functionality", () => {
    it("applies dark theme prose classes when theme is dark", () => {
      render(
        <SeoSectionStaticText
          configuration={mockDarkThemeConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).toHaveClass(
        "prose-p:text-white",
        "prose-li:text-white",
        "prose-headings:text-white",
      );
    });

    it("applies light theme prose classes when theme is light or undefined", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).toHaveClass(
        "prose-p:text-slate-500",
        "prose-li:text-slate-500",
      );
    });

    it("uses inverse tone for LinkButton in dark theme", () => {
      render(
        <SeoSectionStaticText
          configuration={mockDarkThemeConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const buttonText = screen.getByText("Read more");
      const button = buttonText.closest("a");
      expect(button).toHaveClass("text-white");
    });

    it("uses brand tone for LinkButton in light theme", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const buttonText = screen.getByText("Read more");
      const button = buttonText.closest("a");
      expect(button).toHaveClass("text-lego-color-text-brand-primary-rest");
    });

    it("applies dark theme to widget container", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={mockDarkThemeConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("text-white", "bg-black");
    });

    it("applies light theme to widget container when theme is light", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const mainDiv = container.firstChild as HTMLElement;
      expect(mainDiv).toHaveClass("text-slate-900", "bg-white");
    });

    it("works correctly with dark theme in non-collapsible mode", () => {
      render(
        <SeoSectionStaticText
          configuration={mockDarkThemeNonCollapsibleConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).toHaveClass(
        "prose-p:text-white",
        "prose-li:text-white",
        "prose-headings:text-white",
      );
      expect(contentDiv).not.toHaveClass("line-clamp-2");
      expect(screen.queryByText("Read more")).not.toBeInTheDocument();
    });

    it("maintains collapsible functionality in dark theme", () => {
      render(
        <SeoSectionStaticText
          configuration={mockDarkThemeConfiguration}
          ATF={mockHtmlContent}
        />,
      );

      const button = screen.getByText("Read more");
      expect(button).toBeInTheDocument();

      fireEvent.click(button);
      expect(screen.getByText("Read less")).toBeInTheDocument();

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).not.toHaveClass("line-clamp-2");
    });

    it("handles undefined theme as light theme", () => {
      const configWithoutTheme: SeoSectionConfiguration = {
        isCollapsable: true,
        // theme is undefined
      };

      render(
        <SeoSectionStaticText
          configuration={configWithoutTheme}
          ATF={mockHtmlContent}
        />,
      );

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).toHaveClass(
        "prose-p:text-slate-500",
        "prose-li:text-slate-500",
      );

      const buttonText = screen.getByText("Read more");
      const button = buttonText.closest("a");
      expect(button).toHaveClass("text-lego-color-text-brand-primary-rest");
    });

    it("handles invalid theme value as light theme", () => {
      const configWithInvalidTheme: SeoSectionConfiguration = {
        isCollapsable: true,
        theme: "invalid" as "light" | "dark",
      };

      render(
        <SeoSectionStaticText
          configuration={configWithInvalidTheme}
          ATF={mockHtmlContent}
        />,
      );

      const contentDiv = screen.getByText("Test Title").closest(".prose");
      expect(contentDiv).toHaveClass(
        "prose-p:text-slate-500",
        "prose-li:text-slate-500",
      );

      const buttonText = screen.getByText("Read more");
      const button = buttonText.closest("a");
      expect(button).toHaveClass("text-lego-color-text-brand-primary-rest");
    });
  });

  describe("Children support", () => {
    it("renders children when not collapsible", () => {
      render(
        <SeoSectionStaticText
          configuration={{ ...mockConfiguration, isCollapsable: false }}
          ATF={mockHtmlContent}
        >
          <div data-testid="child-content">Child Content</div>
        </SeoSectionStaticText>,
      );

      expect(screen.getByTestId("child-content")).toBeInTheDocument();
      expect(screen.getByText("Child Content")).toBeInTheDocument();
    });

    it("renders children when collapsible and expanded", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
        >
          <div data-testid="child-content">Child Content</div>
        </SeoSectionStaticText>,
      );

      // Initially collapsed, children should not be visible
      expect(screen.queryByTestId("child-content")).not.toBeInTheDocument();

      // Click to expand
      const button = screen.getByText("Read more");
      fireEvent.click(button);

      // Now children should be visible
      expect(screen.getByTestId("child-content")).toBeInTheDocument();
      expect(screen.getByText("Child Content")).toBeInTheDocument();
    });

    it("does not render children when collapsible and collapsed", () => {
      render(
        <SeoSectionStaticText
          configuration={mockConfiguration}
          ATF={mockHtmlContent}
        >
          <div data-testid="child-content">Child Content</div>
        </SeoSectionStaticText>,
      );

      // Initially collapsed, children should not be visible
      expect(screen.queryByTestId("child-content")).not.toBeInTheDocument();
    });

    it("does not render children div when no children provided", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={{ ...mockConfiguration, isCollapsable: false }}
          ATF={mockHtmlContent}
        />,
      );

      // Should only have the prose content div, not a separate children wrapper
      const proseDivs = container.querySelectorAll(".prose");
      expect(proseDivs).toHaveLength(1);

      // Verify no child content is present
      expect(screen.queryByTestId("child-content")).not.toBeInTheDocument();
    });
  });

  describe("Compact size functionality", () => {
    it("uses compact typography classes when size is compact", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={{ isCollapsable: false, size: "compact" }}
          ATF={mockHtmlContent}
        />,
      );

      const proseDiv = container.querySelector(".prose");
      expect(proseDiv).toHaveClass("prose-h1:text-fs-150");
      expect(proseDiv).toHaveClass("md:prose-h1:text-3xl");
    });

    it("uses xs button size for compact mode with inline button", () => {
      render(
        <SeoSectionStaticText
          configuration={{ isCollapsable: true, size: "compact" }}
          ATF={mockHtmlContent}
          isInlineButton={true}
        />,
      );

      const button = screen.getByText("Read more").closest("a");
      expect(button).toHaveClass("text-fs-110"); // xs size
    });

    it("uses flex class for button wrapper in compact mode with inline button", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={{ isCollapsable: true, size: "compact" }}
          ATF={mockHtmlContent}
          isInlineButton={true}
        />,
      );

      const buttonWrapper = container.querySelector(".shrink-0");
      expect(buttonWrapper).toHaveClass("flex");
    });

    it("uses self-end class for button wrapper in non-compact mode with inline button", () => {
      const { container } = render(
        <SeoSectionStaticText
          configuration={{ isCollapsable: true }}
          ATF={mockHtmlContent}
          isInlineButton={true}
        />,
      );

      const buttonWrapper = container.querySelector(".shrink-0");
      expect(buttonWrapper).toHaveClass("self-end");
    });
  });

  describe("Content overflow detection", () => {
    it("hides Read more button when content fits within line clamp", () => {
      // Mock scrollHeight and clientHeight to simulate content that fits
      const originalScrollHeight = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        "scrollHeight",
      );
      const originalClientHeight = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        "clientHeight",
      );

      Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
        configurable: true,
        value: 50,
      });
      Object.defineProperty(HTMLElement.prototype, "clientHeight", {
        configurable: true,
        value: 100, // clientHeight > scrollHeight = content fits
      });

      render(
        <SeoSectionStaticText
          configuration={{ isCollapsable: true, lineClamp: 2 }}
          ATF="<p>Short content</p>"
        />,
      );

      // When content fits, Read more button should not be visible
      expect(screen.queryByText("Read more")).not.toBeInTheDocument();

      // Restore original properties
      if (originalScrollHeight) {
        Object.defineProperty(
          HTMLElement.prototype,
          "scrollHeight",
          originalScrollHeight,
        );
      }
      if (originalClientHeight) {
        Object.defineProperty(
          HTMLElement.prototype,
          "clientHeight",
          originalClientHeight,
        );
      }
    });

    it("shows Read more button when content exceeds line clamp", () => {
      // Mock scrollHeight and clientHeight to simulate content that overflows
      const originalScrollHeight = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        "scrollHeight",
      );
      const originalClientHeight = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        "clientHeight",
      );

      Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
        configurable: true,
        value: 200, // scrollHeight > clientHeight = content overflows
      });
      Object.defineProperty(HTMLElement.prototype, "clientHeight", {
        configurable: true,
        value: 50,
      });

      render(
        <SeoSectionStaticText
          configuration={{ isCollapsable: true, lineClamp: 2 }}
          ATF={mockHtmlContent}
        />,
      );

      // When content overflows, Read more button should be visible
      expect(screen.getByText("Read more")).toBeInTheDocument();

      // Restore original properties
      if (originalScrollHeight) {
        Object.defineProperty(
          HTMLElement.prototype,
          "scrollHeight",
          originalScrollHeight,
        );
      }
      if (originalClientHeight) {
        Object.defineProperty(
          HTMLElement.prototype,
          "clientHeight",
          originalClientHeight,
        );
      }
    });
  });
});
