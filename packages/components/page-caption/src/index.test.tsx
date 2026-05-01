import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import PageCaption from "./index";

describe("PageCaption", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Rendering", () => {
    it("should render without crashing", () => {
      const { container } = render(<PageCaption />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("should render custom title", () => {
      render(<PageCaption title="Custom Title" />);
      expect(screen.getByText("Custom Title")).toBeInTheDocument();
    });

    it("should render title provided as an HTML heading tag (h1)", () => {
      const { container } = render(
        <PageCaption title="<h1>Custom Title</h1>" />,
      );
      const heading = screen.getByRole("heading", { name: "Custom Title" });
      expect(heading.tagName).toBe("H1");
      // Check that the wrapper span has prose classes and headingClass styles
      const wrapper = container.querySelector(".prose");
      expect(wrapper).toBeInTheDocument();
      expect(wrapper).toHaveClass(
        "text-fs-130",
        "font-semibold",
        "text-slate-500",
        "whitespace-nowrap",
      );
    });

    it("should render custom description", () => {
      render(<PageCaption description="<p>Custom description text</p>" />);
      expect(screen.getByText("Custom description text")).toBeInTheDocument();
    });

    it("should not render title row when title is not provided", () => {
      const { container } = render(
        <PageCaption description="<p>Description only</p>" />,
      );
      expect(screen.queryByText("Custom Title")).not.toBeInTheDocument();
      expect(
        container.querySelector(".flex.items-center"),
      ).not.toBeInTheDocument();
    });

    it("should not render description when description is not provided", () => {
      const { container } = render(<PageCaption title="Title only" />);
      const seoSection = container.querySelector(".-mx-120");
      expect(seoSection).not.toBeInTheDocument();
    });

    it("should render divider element when title is provided", () => {
      const { container } = render(<PageCaption title="Test Title" />);
      const divider = container.querySelector(".border-slate-500");
      expect(divider).toBeInTheDocument();
    });

    it("should render with both title and description", () => {
      render(
        <PageCaption
          title="Test Title"
          description="<p>Test description</p>"
        />,
      );
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByText("Test description")).toBeInTheDocument();
    });

    it("should render collapsible description with Read more button", () => {
      render(
        <PageCaption
          title="Test Title"
          description="<p>This is a long description that should be collapsible</p>"
          isCollapsable={true}
        />,
      );
      expect(screen.getByText("Read more")).toBeInTheDocument();
    });

    it("should not render Read more button when not collapsible", () => {
      render(
        <PageCaption
          title="Test Title"
          description="<p>Short description</p>"
          isCollapsable={false}
        />,
      );
      expect(screen.queryByText("Read more")).not.toBeInTheDocument();
    });
  });

  describe("Interaction", () => {
    it("should call onReadMoreClick when Read more button is clicked", () => {
      const handleClick = jest.fn();
      render(
        <PageCaption
          title="Test Title"
          description="<p>Long description text that needs to be collapsible</p>"
          isCollapsable={true}
          onReadMoreClick={handleClick}
        />,
      );
      const readMoreButton = screen.getByText("Read more").closest("a");
      fireEvent.click(readMoreButton!);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("should toggle between Read more and Read less", () => {
      render(
        <PageCaption
          title="Test Title"
          description="<p>Long description text that needs to be collapsible</p>"
          isCollapsable={true}
        />,
      );

      // Initially shows "Read more"
      const readMoreButton = screen.getByText("Read more").closest("a");
      expect(readMoreButton).toBeInTheDocument();

      // Click to expand
      fireEvent.click(readMoreButton!);

      // Now shows "Read less"
      const readLessButton = screen.getByText("Read less").closest("a");
      expect(readLessButton).toBeInTheDocument();

      // Click to collapse
      fireEvent.click(readLessButton!);

      // Back to "Read more"
      expect(screen.getByText("Read more")).toBeInTheDocument();
    });

    it("should handle missing onReadMoreClick gracefully", () => {
      render(
        <PageCaption
          title="Test Title"
          description="<p>Description text</p>"
          isCollapsable={true}
        />,
      );
      const readMoreButton = screen.getByText("Read more").closest("a");
      expect(() => fireEvent.click(readMoreButton!)).not.toThrow();
    });
  });

  describe("Layout structure", () => {
    it("should have correct container structure", () => {
      const { container } = render(<PageCaption title="Test" />);
      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("flex", "flex-col", "gap-20");
    });

    it("should have heading row with correct structure when title is provided", () => {
      const { container } = render(<PageCaption title="Test Title" />);
      const headingRow = container.querySelector(".flex.items-center");
      expect(headingRow).toBeInTheDocument();
    });

    it("should apply negative margin wrapper to SeoSectionStaticText", () => {
      const { container } = render(
        <PageCaption title="Test" description="<p>Description</p>" />,
      );
      const wrapper = container.querySelector(".-mx-120.-mt-120");
      expect(wrapper).toBeInTheDocument();
    });

    it("should render divider with fading effect", () => {
      const { container } = render(<PageCaption title="Test Title" />);
      const divider = container.querySelector(".border-slate-500");
      expect(divider).toBeInTheDocument();
      // Check that the divider has the custom border styling using Tailwind classes
      expect(divider).toHaveClass("border-dashed");
      expect(divider?.className).toContain("border-image-source");
      expect(divider?.className).toContain("mask-image");
    });
  });

  describe("Edge cases", () => {
    it("should handle empty title", () => {
      const { container } = render(
        <PageCaption title="" description="<p>Description</p>" />,
      );
      // Empty title should not render the header row
      const headingRow = container.querySelector(".flex.items-center");
      expect(headingRow).not.toBeInTheDocument();
    });

    it("should handle empty description", () => {
      const { container } = render(
        <PageCaption title="Title" description="" />,
      );
      // Empty description should not render the SeoSection wrapper
      const seoWrapper = container.querySelector(".-mx-120");
      expect(seoWrapper).not.toBeInTheDocument();
    });

    it("should handle long title text", () => {
      const longTitle = "This is a very long title text that might overflow";
      render(<PageCaption title={longTitle} />);
      expect(screen.getByText(longTitle)).toBeInTheDocument();
    });

    it("should handle long description text", () => {
      const longDescription =
        "<p>This is a very long description text that should truncate after reaching the maximum width and will be handled by SeoSectionStaticText component</p>";
      render(<PageCaption description={longDescription} />);
      expect(
        screen.getByText(/This is a very long description text/),
      ).toBeInTheDocument();
    });

    it("should handle HTML in description", () => {
      render(
        <PageCaption
          title="Test"
          description="<p>This is <strong>bold</strong> text</p>"
        />,
      );
      const boldText = screen.getByText("bold");
      expect(boldText.tagName).toBe("STRONG");
    });

    it("should render only description without title", () => {
      render(<PageCaption description="<p>Only description</p>" />);
      expect(screen.getByText("Only description")).toBeInTheDocument();
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });

    it("should render only title without description", () => {
      render(<PageCaption title="Only title" />);
      expect(screen.getByText("Only title")).toBeInTheDocument();
    });
  });

  describe("SeoSectionStaticText integration", () => {
    it("should pass correct configuration to SeoSectionStaticText", () => {
      const { container } = render(
        <PageCaption
          description="<p>Test description</p>"
          isCollapsable={true}
        />,
      );
      // SeoSectionStaticText should be rendered
      expect(container.querySelector(".-mx-120")).toBeInTheDocument();
    });

    it("should pass isCollapsable prop to SeoSectionStaticText", () => {
      render(
        <PageCaption
          description="<p>Collapsible description</p>"
          isCollapsable={true}
        />,
      );
      // When collapsible, Read more button should appear
      expect(screen.getByText("Read more")).toBeInTheDocument();
    });

    it("should not show Read more when isCollapsable is false", () => {
      render(
        <PageCaption
          description="<p>Non-collapsible description</p>"
          isCollapsable={false}
        />,
      );
      // When not collapsible, no Read more button
      expect(screen.queryByText("Read more")).not.toBeInTheDocument();
    });

    it("should pass onReadMoreClick to SeoSectionStaticText as onItemClick", () => {
      const handleClick = jest.fn();
      render(
        <PageCaption
          description="<p>Test description</p>"
          isCollapsable={true}
          onReadMoreClick={handleClick}
        />,
      );
      const readMoreButton = screen.getByText("Read more").closest("a");
      fireEvent.click(readMoreButton!);
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe("Styling", () => {
    it("should apply correct container classes", () => {
      const { container } = render(<PageCaption title="Test" />);
      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass(
        "flex",
        "flex-col",
        "gap-20",
        "w-full",
        "overflow-hidden",
        "px-120",
      );
    });

    it("should apply correct heading classes", () => {
      render(<PageCaption title="Test Title" />);
      const heading = screen.getByText("Test Title");
      expect(heading).toHaveClass(
        "text-fs-130",
        "font-semibold",
        "text-slate-500",
        "whitespace-nowrap",
      );
    });

    it("should apply correct divider classes", () => {
      const { container } = render(<PageCaption title="Test" />);
      const dividerContainer = container.querySelector(".flex-1");
      expect(dividerContainer).toBeInTheDocument();
      expect(dividerContainer).toHaveClass(
        "flex-1",
        "relative",
        "overflow-hidden",
      );
    });
  });
});
