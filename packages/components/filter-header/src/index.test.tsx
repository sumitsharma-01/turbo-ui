import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilterHeader from "./index";

// Mock LinkButton component
jest.mock("@cspl/link-button", () => ({
  __esModule: true,
  default: ({
    widgetHeader,
    onLinkClick,
  }: {
    widgetHeader?: {
      cta?: {
        text?: string;
        redirection?: { data?: { url?: string; target?: string } };
      };
    };
    onLinkClick?: () => void;
  }) => (
    <a
      data-testid="filter-header-link"
      onClick={onLinkClick}
      href={widgetHeader?.cta?.redirection?.data?.url}
      target={widgetHeader?.cta?.redirection?.data?.target}
    >
      {widgetHeader?.cta?.text}
    </a>
  ),
}));

describe("FilterHeader", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders title", () => {
      render(<FilterHeader title={{ text: "Budget" }} />);

      expect(screen.getByTestId("filter-header-heading")).toHaveTextContent(
        "Budget",
      );
    });

    it("renders subTitle when provided", () => {
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          subTitle={{ text: "Select your budget range" }}
        />,
      );

      expect(screen.getByTestId("filter-header-subheading")).toHaveTextContent(
        "Select your budget range",
      );
    });

    it("does not render subTitle when not provided", () => {
      render(<FilterHeader title={{ text: "Budget" }} />);

      expect(
        screen.queryByTestId("filter-header-subheading"),
      ).not.toBeInTheDocument();
    });

    it("renders cta link button when provided", () => {
      render(
        <FilterHeader title={{ text: "Budget" }} cta={{ text: "Clear All" }} />,
      );

      expect(screen.getByTestId("filter-header-link")).toHaveTextContent(
        "Clear All",
      );
    });

    it("does not render cta when not provided", () => {
      render(<FilterHeader title={{ text: "Budget" }} />);

      expect(
        screen.queryByTestId("filter-header-link"),
      ).not.toBeInTheDocument();
    });

    it("renders all elements together", () => {
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          subTitle={{ text: "Select your budget range" }}
          cta={{ text: "Clear All" }}
        />,
      );

      expect(screen.getByTestId("filter-header-heading")).toBeInTheDocument();
      expect(
        screen.getByTestId("filter-header-subheading"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("filter-header-link")).toBeInTheDocument();
    });
  });

  describe("CTA Button", () => {
    it("calls onClick when cta button is clicked", () => {
      const handleClick = jest.fn();
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          cta={{ text: "Clear All", onClick: handleClick }}
        />,
      );

      const link = screen.getByTestId("filter-header-link");
      fireEvent.click(link);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("sets url attribute when provided", () => {
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          cta={{ text: "Clear All", url: "/clear" }}
        />,
      );

      const link = screen.getByTestId("filter-header-link");
      expect(link).toHaveAttribute("href", "/clear");
    });

    it("sets target attribute when provided", () => {
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          cta={{ text: "Clear All", url: "/clear", target: "_blank" }}
        />,
      );

      const link = screen.getByTestId("filter-header-link");
      expect(link).toHaveAttribute("target", "_blank");
    });

    it("works without onClick handler", () => {
      render(
        <FilterHeader title={{ text: "Budget" }} cta={{ text: "Clear All" }} />,
      );

      const link = screen.getByTestId("filter-header-link");
      expect(() => fireEvent.click(link)).not.toThrow();
    });
  });

  describe("Styling", () => {
    it("applies custom className", () => {
      const { container } = render(
        <FilterHeader title={{ text: "Budget" }} className="custom-class" />,
      );

      const filterHeader = container.firstChild;
      expect(filterHeader).toHaveClass("custom-class");
    });

    it("applies heading styles", () => {
      render(<FilterHeader title={{ text: "Budget" }} />);

      const heading = screen.getByTestId("filter-header-heading");
      expect(heading).toHaveClass("font-semibold");
      expect(heading).toHaveClass("text-fs-150");
      expect(heading).toHaveClass("text-slate-950");
    });

    it("applies subTitle styles", () => {
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          subTitle={{ text: "Select your budget range" }}
        />,
      );

      const subheading = screen.getByTestId("filter-header-subheading");
      expect(subheading).toHaveClass("font-normal");
      expect(subheading).toHaveClass("text-fs-130");
      expect(subheading).toHaveClass("text-brand-blue-300");
    });
  });

  describe("Accessibility", () => {
    it("uses h5 tag for heading", () => {
      render(<FilterHeader title={{ text: "Budget" }} />);

      const heading = screen.getByTestId("filter-header-heading");
      expect(heading.tagName).toBe("H5");
    });

    it("uses p tag for subheading", () => {
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          subTitle={{ text: "Select your budget range" }}
        />,
      );

      const subheading = screen.getByTestId("filter-header-subheading");
      expect(subheading.tagName).toBe("P");
    });

    it("uses anchor tag for cta button", () => {
      render(
        <FilterHeader title={{ text: "Budget" }} cta={{ text: "Clear All" }} />,
      );

      const link = screen.getByTestId("filter-header-link");
      expect(link.tagName).toBe("A");
    });
  });

  describe("Edge Cases", () => {
    it("renders with empty title text", () => {
      render(<FilterHeader title={{ text: "" }} />);

      const heading = screen.getByTestId("filter-header-heading");
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent("");
    });

    it("renders with long title text", () => {
      const longText =
        "This is a very long title that might wrap to multiple lines";
      render(<FilterHeader title={{ text: longText }} />);

      expect(screen.getByTestId("filter-header-heading")).toHaveTextContent(
        longText,
      );
    });

    it("renders with long subTitle text", () => {
      const longText =
        "This is a very long subtitle that might wrap to multiple lines";
      render(
        <FilterHeader
          title={{ text: "Budget" }}
          subTitle={{ text: longText }}
        />,
      );

      expect(screen.getByTestId("filter-header-subheading")).toHaveTextContent(
        longText,
      );
    });

    it("handles undefined url and target gracefully", () => {
      render(
        <FilterHeader title={{ text: "Budget" }} cta={{ text: "Clear All" }} />,
      );

      const link = screen.getByTestId("filter-header-link");
      expect(link).toBeInTheDocument();
    });
  });
});
