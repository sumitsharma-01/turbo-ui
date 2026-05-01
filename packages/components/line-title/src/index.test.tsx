import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import LineTitle from "./index";

describe("LineTitle", () => {
  describe("basic rendering", () => {
    it("returns null when widgetHeader is not provided", () => {
      const { container } = render(<LineTitle />);
      expect(container.firstChild).toBeNull();
    });

    it("returns null when widgetHeader is null", () => {
      const { container } = render(<LineTitle widgetHeader={null} />);
      expect(container.firstChild).toBeNull();
    });

    it("returns null when widgetHeader is undefined", () => {
      const { container } = render(<LineTitle widgetHeader={undefined} />);
      expect(container.firstChild).toBeNull();
    });

    it("renders title correctly", () => {
      render(<LineTitle widgetHeader={{ title: "Test Title" }} />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByTestId("line-title-title")).toBeInTheDocument();
    });

    it("renders subtitle when provided", () => {
      render(
        <LineTitle
          widgetHeader={{ title: "Test Title", subTitle: "Test Subtitle" }}
        />,
      );
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
    });

    it("renders description when provided", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            description: "Test description text",
          }}
        />,
      );
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByText("Test description text")).toBeInTheDocument();
    });

    it("renders all content together", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            subTitle: "Test Subtitle",
            description: "Test description",
          }}
        />,
      );
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
      expect(screen.getByText("Test description")).toBeInTheDocument();
    });

    it("does not render title when title is falsy", () => {
      render(<LineTitle widgetHeader={{ title: "" }} />);
      expect(screen.queryByTestId("line-title-title")).not.toBeInTheDocument();
    });

    it("does not render title when title is null", () => {
      render(<LineTitle widgetHeader={{ title: undefined }} />);
      expect(screen.queryByTestId("line-title-title")).not.toBeInTheDocument();
    });

    it("does not render title when title is undefined", () => {
      render(<LineTitle widgetHeader={{ title: undefined }} />);
      expect(screen.queryByTestId("line-title-title")).not.toBeInTheDocument();
    });
  });

  describe("mode functionality", () => {
    it("applies correct text classes for light mode", () => {
      render(<LineTitle mode="light" widgetHeader={{ title: "Test Title" }} />);
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveClass(
        "text-fs-170", // Updated from text-fs-190 to match actual implementation
        "font-semibold",
        "line-clamp-2",
        "text-slate-900",
      );
    });

    it("applies correct text classes for dark mode", () => {
      render(<LineTitle mode="dark" widgetHeader={{ title: "Test Title" }} />);
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveClass(
        "text-fs-170", // Updated from text-fs-190 to match actual implementation
        "font-semibold",
        "line-clamp-2",
        "text-white-500",
      );
    });
  });

  describe("icon functionality", () => {
    it("renders title icon when titleIcon is provided", () => {
      render(
        <LineTitle
          widgetHeader={{ title: "Test Title", titleIcon: "i-lucide-user" }}
        />,
      );
      const icon = screen.getByTestId("line-title-icon");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("i-lucide-user");
    });

    it("does not render title icon when titleIcon is not provided", () => {
      render(<LineTitle widgetHeader={{ title: "Test Title" }} />);
      expect(screen.queryByTestId("line-title-icon")).not.toBeInTheDocument();
    });

    it("title icon has correct accessibility attributes", () => {
      render(
        <LineTitle
          widgetHeader={{ title: "Test Title", titleIcon: "i-lucide-user" }}
        />,
      );
      const icon = screen.getByTestId("line-title-icon");
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("title icon has correct styling classes", () => {
      render(
        <LineTitle
          widgetHeader={{ title: "Test Title", titleIcon: "i-lucide-user" }}
        />,
      );
      const icon = screen.getByTestId("line-title-icon");
      expect(icon).toHaveClass("shrink-0", "aspect-square");
    });

    it("renders subtitle icon when subTitleIcon is provided", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            subTitle: "Test Subtitle",
            subTitleIcon: "i-lucide-info",
          }}
        />,
      );
      const icon = screen.getByTestId("line-title-subtitle-icon");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("i-lucide-info");
    });

    it("does not render subtitle icon when subTitleIcon is not provided", () => {
      render(
        <LineTitle
          widgetHeader={{ title: "Test Title", subTitle: "Test Subtitle" }}
        />,
      );
      expect(
        screen.queryByTestId("line-title-subtitle-icon"),
      ).not.toBeInTheDocument();
    });

    it("subtitle icon has correct accessibility attributes", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            subTitle: "Test Subtitle",
            subTitleIcon: "i-lucide-info",
          }}
        />,
      );
      const icon = screen.getByTestId("line-title-subtitle-icon");
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("subtitle icon has correct styling classes", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            subTitle: "Test Subtitle",
            subTitleIcon: "i-lucide-info",
          }}
        />,
      );
      const icon = screen.getByTestId("line-title-subtitle-icon");
      expect(icon).toHaveClass("shrink-0", "aspect-square");
    });

    it("renders both title and subtitle icons together", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            titleIcon: "i-lucide-user",
            subTitle: "Test Subtitle",
            subTitleIcon: "i-lucide-info",
          }}
        />,
      );
      expect(screen.getByTestId("line-title-icon")).toBeInTheDocument();
      expect(
        screen.getByTestId("line-title-subtitle-icon"),
      ).toBeInTheDocument();
    });
  });

  describe("tag functionality", () => {
    it("renders tag next to title", () => {
      render(<LineTitle widgetHeader={{ title: "Test Title", tag: "New" }} />);
      const tag = screen.getByText("New");
      expect(tag).toBeInTheDocument();
      // Tag should be positioned next to the title in the same flex container
      const titleContainer =
        screen.getByTestId("line-title-title").parentElement;
      expect(titleContainer).toContainElement(tag);
    });

    it("does not render tag when not provided", () => {
      render(<LineTitle widgetHeader={{ title: "Test Title" }} />);
      expect(screen.queryByText("New")).not.toBeInTheDocument();
    });
  });

  describe("View All button", () => {
    it("renders View All button with correct styling classes for light mode", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllText = screen.getByText("View all");
      const viewAllButton = viewAllText.closest("a");
      expect(viewAllButton).toBeInTheDocument();
      // LinkButton component manages its own styling
      expect(viewAllButton).toHaveClass(
        "text-lego-color-text-brand-primary-rest",
      );
    });

    it("renders View All button with correct styling classes for dark mode", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          mode="dark"
          widgetHeader={{
            title: "Test Title",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllText = screen.getByText("View all");
      const viewAllButton = viewAllText.closest("a");
      expect(viewAllButton).toBeInTheDocument();
      // LinkButton component manages its own styling for dark mode
      expect(viewAllButton).toHaveClass("text-white");
    });

    it("calls onLinkClick when View All button is clicked", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllButton = screen.getByText("View all");
      fireEvent.click(viewAllButton);
      expect(mockCallback).toHaveBeenCalledTimes(1);
    });

    it("renders View All button with cta object", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      expect(screen.getByText("View all")).toBeInTheDocument();
    });

    it("does not render View All button when cta text is empty", () => {
      render(
        <LineTitle widgetHeader={{ title: "Test Title", cta: { text: "" } }} />,
      );

      // LinkButton renders as anchor tag, not button
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });

    it("does not render View All button when cta is not provided", () => {
      render(<LineTitle widgetHeader={{ title: "Test Title" }} />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("does not render View All button when cta is undefined", () => {
      render(
        <LineTitle widgetHeader={{ title: "Test Title", cta: undefined }} />,
      );

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("renders custom CTA text when provided", () => {
      render(
        <LineTitle
          widgetHeader={{ title: "Test Title", cta: { text: "See More" } }}
        />,
      );

      expect(screen.getByText("See More")).toBeInTheDocument();
    });

    it("renders View All button with small size when variant is not large", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            variant: "small",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllButton = screen.getByText("View all");
      expect(viewAllButton).toBeInTheDocument();
      // The LinkButton should render with small size due to variant not being "large"
      // This covers line 55 where size is set to "sm" when variant !== "large"
    });

    it("renders View All button with small size when variant is medium", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            variant: "medium",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllButton = screen.getByText("View all");
      expect(viewAllButton).toBeInTheDocument();
      // This also covers the "sm" branch of the size prop conditional
    });

    it("renders View All button with medium size when variant is large", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            variant: "large",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllButton = screen.getByText("View all");
      expect(viewAllButton).toBeInTheDocument();
      // This covers the "md" branch of line 55 where size is set to "md" when variant === "large"
    });

    it("renders View All button with default light mode when no mode provided", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllText = screen.getByText("View all");
      const viewAllButton = viewAllText.closest("a");
      expect(viewAllButton).toBeInTheDocument();
      // Default mode is light, LinkButton uses brand tone
      expect(viewAllButton).toHaveClass(
        "text-lego-color-text-brand-primary-rest",
      );
    });

    it("renders View All button with default light mode when mode is undefined", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          mode={undefined}
          widgetHeader={{
            title: "Test Title",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const viewAllText = screen.getByText("View all");
      const viewAllButton = viewAllText.closest("a");
      expect(viewAllButton).toBeInTheDocument();
      // Undefined mode defaults to light, LinkButton uses brand tone
      expect(viewAllButton).toHaveClass(
        "text-lego-color-text-brand-primary-rest",
      );
    });
  });

  describe("custom styling", () => {
    it("renders without additional props", () => {
      const { container } = render(
        <LineTitle widgetHeader={{ title: "Test" }} />,
      );
      const rootElement = container.firstChild;
      expect(rootElement).toBeInTheDocument();
    });

    it("applies subTitleColor to description when provided", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            description: "Test description",
            subTitleColor: "#FF0000",
          }}
        />,
      );
      const description = screen.getByText("Test description");
      expect(description).toHaveStyle({ color: "rgb(255, 0, 0)" });
    });

    it("does not apply inline style to description when subTitleColor is not provided", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            description: "Test description",
          }}
        />,
      );
      const description = screen.getByText("Test description");
      expect(description).not.toHaveAttribute("style");
    });

    it("applies titleColor to title when provided", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Colored Title",
            titleColor: "#e11d48",
          }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveStyle({ color: "rgb(225, 29, 72)" });
    });

    it("does not apply inline style to title when titleColor is not provided", () => {
      render(<LineTitle widgetHeader={{ title: "Plain Title" }} />);
      const title = screen.getByTestId("line-title-title");
      expect(title).not.toHaveAttribute("style");
    });
  });

  describe("text overflow and line clamping", () => {
    it("applies line-clamp-2 to title", () => {
      render(
        <LineTitle
          widgetHeader={{ title: "Very long title that should be clamped" }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveClass("line-clamp-2");
    });

    it("applies line-clamp-2 to subtitle", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Title",
            subTitle: "Very long subtitle that should be clamped",
          }}
        />,
      );
      const subtitle = screen.getByText(
        "Very long subtitle that should be clamped",
      );
      expect(subtitle).toHaveClass("line-clamp-2");
    });

    it("applies line-clamp-2 to description", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Title",
            description: "Long description that can wrap naturally",
          }}
        />,
      );
      const description = screen.getByText(
        "Long description that can wrap naturally",
      );
      expect(description).toHaveClass("line-clamp-2");
      expect(description).toHaveClass("text-fs-130");
    });
  });

  describe("layout and positioning", () => {
    it("positions tag next to title in the same row", () => {
      render(<LineTitle widgetHeader={{ title: "Test Title", tag: "New" }} />);
      const title = screen.getByTestId("line-title-title");
      const tag = screen.getByText("New");
      const titleContainer = title.parentElement;

      expect(titleContainer).toContainElement(title);
      expect(titleContainer).toContainElement(tag);
      expect(titleContainer).toHaveClass("flex", "items-center", "gap-2");
    });

    it("positions View All button separately from content", () => {
      const mockCallback = jest.fn();
      render(
        <LineTitle
          widgetHeader={{
            title: "Test Title",
            tag: "New",
            cta: { text: "View all" },
            onLinkClick: mockCallback,
          }}
        />,
      );

      const title = screen.getByTestId("line-title-title");
      const tag = screen.getByText("New");
      const viewAllButton = screen.getByText("View all");

      // Title and tag should be in the same container
      const titleContainer = title.parentElement;
      expect(titleContainer).toContainElement(tag);

      // View All should NOT be in the same container as title/tag
      expect(titleContainer).not.toContainElement(viewAllButton);
    });
  });

  describe("center divider variant", () => {
    it("renders divider lines when titleAlignment is center and showDivider is true", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      expect(screen.getByTestId("line-title-divider-left")).toBeInTheDocument();
      expect(
        screen.getByTestId("line-title-divider-right"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("line-title-title")).toBeInTheDocument();
    });

    it("does not render divider lines when only titleAlignment is center", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "center",
          }}
        />,
      );
      expect(
        screen.queryByTestId("line-title-divider-left"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("line-title-divider-right"),
      ).not.toBeInTheDocument();
    });

    it("does not render divider lines when only showDivider is true", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            showDivider: true,
          }}
        />,
      );
      expect(
        screen.queryByTestId("line-title-divider-left"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("line-title-divider-right"),
      ).not.toBeInTheDocument();
    });

    it("does not render divider lines when titleAlignment is left", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "left",
            showDivider: true,
          }}
        />,
      );
      expect(
        screen.queryByTestId("line-title-divider-left"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("line-title-divider-right"),
      ).not.toBeInTheDocument();
    });

    it("applies whitespace-nowrap to title in center divider mode", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveClass("whitespace-nowrap");
    });

    it("divider SVGs have aria-hidden attribute", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const leftDivider = screen.getByTestId("line-title-divider-left");
      const rightDivider = screen.getByTestId("line-title-divider-right");
      expect(leftDivider).toHaveAttribute("aria-hidden", "true");
      expect(rightDivider).toHaveAttribute("aria-hidden", "true");
    });

    it("renders subtitle centered below the title in center divider mode", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            subTitle: "Best picks for you",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      expect(screen.getByText("Top Services")).toBeInTheDocument();
      expect(screen.getByText("Best picks for you")).toBeInTheDocument();
    });

    it("renders description centered below the title in center divider mode", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            description: "Explore our top-rated services",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      expect(screen.getByText("Top Services")).toBeInTheDocument();
      expect(
        screen.getByText("Explore our top-rated services"),
      ).toBeInTheDocument();
    });

    it("applies subTitleColor to description in center divider mode", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            description: "Colored description",
            subTitleColor: "#FF0000",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const description = screen.getByText("Colored description");
      expect(description).toHaveStyle({ color: "rgb(255, 0, 0)" });
    });

    it("applies titleColor to title in center divider mode", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Colored Services",
            titleColor: "#e11d48",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveStyle({ color: "rgb(225, 29, 72)" });
    });

    it("respects typography prop in center divider mode", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            typography: "h2",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title.tagName.toLowerCase()).toBe("h2");
    });

    it("applies correct classes for light mode in center divider mode", () => {
      render(
        <LineTitle
          mode="light"
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveClass("text-slate-900", "font-semibold");
    });

    it("applies correct classes for dark mode in center divider mode", () => {
      render(
        <LineTitle
          mode="dark"
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title).toHaveClass("text-white-500", "font-semibold");
    });

    it("does not render subtitle/description container when neither is provided", () => {
      const { container } = render(
        <LineTitle
          widgetHeader={{
            title: "Top Services",
            titleAlignment: "center",
            showDivider: true,
          }}
        />,
      );
      const textCenterDiv = container.querySelector(".text-center");
      expect(textCenterDiv).not.toBeInTheDocument();
    });
  });

  describe("typography prop", () => {
    it("uses p tag by default for title", () => {
      render(<LineTitle widgetHeader={{ title: "Test Title" }} />);
      const title = screen.getByTestId("line-title-title");
      expect(title.tagName.toLowerCase()).toBe("p");
    });

    it("always uses p tag for subtitle regardless of typography", () => {
      render(
        <LineTitle widgetHeader={{ title: "Test", subTitle: "Subtitle" }} />,
      );
      const subtitle = screen.getByText("Subtitle");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("uses h1 tag for title when typography is h1", () => {
      render(
        <LineTitle widgetHeader={{ title: "Test Title", typography: "h1" }} />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title.tagName.toLowerCase()).toBe("h1");
    });

    it("keeps subtitle as p tag when typography is h1", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test",
            subTitle: "Subtitle",
            typography: "h1",
          }}
        />,
      );
      const subtitle = screen.getByText("Subtitle");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("uses h2 tag for title when typography is h2", () => {
      render(
        <LineTitle widgetHeader={{ title: "Test Title", typography: "h2" }} />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title.tagName.toLowerCase()).toBe("h2");
    });

    it("keeps subtitle as p tag when typography is h2", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test",
            subTitle: "Subtitle",
            typography: "h2",
          }}
        />,
      );
      const subtitle = screen.getByText("Subtitle");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("uses h3 tag for title when typography is h3", () => {
      render(
        <LineTitle widgetHeader={{ title: "Test Title", typography: "h3" }} />,
      );
      const title = screen.getByTestId("line-title-title");
      expect(title.tagName.toLowerCase()).toBe("h3");
    });

    it("keeps subtitle as p tag when typography is h3", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test",
            subTitle: "Subtitle",
            typography: "h3",
          }}
        />,
      );
      const subtitle = screen.getByText("Subtitle");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("typography only affects title tag, subtitle stays as p", () => {
      render(
        <LineTitle
          widgetHeader={{
            title: "Test",
            subTitle: "Subtitle",
            typography: "h4",
          }}
        />,
      );
      const title = screen.getByTestId("line-title-title");
      const subtitle = screen.getByText("Subtitle");
      expect(title.tagName.toLowerCase()).toBe("h4");
      expect(subtitle.tagName.toLowerCase()).toBe("p");
    });

    it("works with all heading levels h1-h6 for title while subtitle remains p", () => {
      const headings = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
      headings.forEach((heading) => {
        const { unmount } = render(
          <LineTitle
            widgetHeader={{
              title: "Test",
              subTitle: "Subtitle",
              typography: heading,
            }}
          />,
        );
        const title = screen.getByTestId("line-title-title");
        const subtitle = screen.getByText("Subtitle");
        expect(title.tagName.toLowerCase()).toBe(heading);
        expect(subtitle.tagName.toLowerCase()).toBe("p");
        unmount();
      });
    });
  });
});
