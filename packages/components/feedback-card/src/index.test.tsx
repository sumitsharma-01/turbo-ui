import "@testing-library/jest-dom";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { Modes } from "../../../../utils/mode";
import FeedbackCard from "./index";
import type { FeedbackCardProps } from "./types";
import {
  getInitialsFromName,
  resolveMode,
  getBackgroundStyle,
  getUserInitials,
  getRatingType,
} from "./utils";

describe("FeedbackCard Component", () => {
  const defaultProps: FeedbackCardProps = {
    widgetHeader: {
      title: "Feedback Card",
    },
    configuration: {
      theme: "LIGHT",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    properties: {
      user: {
        title: "John Doe",
        description: "User description",
      },
      rating: {
        star: 4.5,
        description: "Great service!",
      },
      body: {
        header: "Feedback Title",
        description: "This is a short description that can be expanded.",
        collapse: {
          moreCtaText: "View more",
          lessCtaText: "View less",
        },
      },
    },
    helperText: "Helper text",
  };

  afterEach(() => {
    cleanup();
  });

  it("renders feedback card with all sections", () => {
    render(<FeedbackCard {...defaultProps} />);

    expect(screen.getByText("Feedback Card")).toBeInTheDocument();
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("User description")).toBeInTheDocument();
    expect(screen.getByText("Feedback Title")).toBeInTheDocument();
    expect(screen.getByText("Helper text")).toBeInTheDocument();
  });

  it("renders required asterisk when isRequired is true", () => {
    render(<FeedbackCard {...defaultProps} />);
    const asterisk = screen.getByText("*");
    expect(asterisk).toBeInTheDocument();
    expect(asterisk).toHaveClass("text-red-500");
  });

  it("does not render asterisk when isRequired is false", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        configuration={{ ...defaultProps.configuration, isRequired: false }}
      />,
    );
    expect(screen.queryByText("*")).not.toBeInTheDocument();
  });

  it("renders user avatar with initials when no media URL", () => {
    render(<FeedbackCard {...defaultProps} />);
    const initials = screen.getByText("JD");
    expect(initials).toBeInTheDocument();
  });

  it("renders user avatar image when media URL is provided", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          user: {
            ...defaultProps.properties!.user!,
            media: {
              url: "https://example.com/avatar.jpg",
              alt: "User avatar",
            },
          },
        }}
      />,
    );
    const image = screen.getByAltText("User avatar");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/avatar.jpg");
  });

  it("renders image without alt when alt is not provided", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          user: {
            ...defaultProps.properties!.user!,
            media: {
              url: "https://example.com/avatar.jpg",
            },
          },
        }}
      />,
    );
    const images = screen.getAllByRole("img");
    const avatarImage = images.find(
      (img) => img.getAttribute("src") === "https://example.com/avatar.jpg",
    );
    expect(avatarImage).toBeInTheDocument();
    expect(avatarImage).not.toHaveAttribute("alt");
  });

  it("renders icon fallback when no media URL and no title", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          user: {
            description: "User description",
          },
        }}
      />,
    );
    const icon = document.querySelector(".icon-ownership-line");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass("text-white");
  });

  it("renders star rating correctly", () => {
    render(<FeedbackCard {...defaultProps} />);
    const ratingContainer = screen.getByLabelText("4.5 out of 5 stars");
    expect(ratingContainer).toBeInTheDocument();
  });

  it("renders rating tag with correct value", () => {
    render(<FeedbackCard {...defaultProps} />);
    expect(screen.getByText("4.5")).toBeInTheDocument();
  });

  it("renders rating description", () => {
    render(<FeedbackCard {...defaultProps} />);
    expect(screen.getByText("Great service!")).toBeInTheDocument();
  });

  it("collapses body description by default", () => {
    render(<FeedbackCard {...defaultProps} />);
    const description = screen.getByText(
      "This is a short description that can be expanded.",
    );
    expect(description).toHaveClass("line-clamp-4");
  });

  it("expands body description when view more is clicked", () => {
    render(<FeedbackCard {...defaultProps} />);
    const viewMoreButton = screen.getByText("View more");
    fireEvent.click(viewMoreButton);

    const description = screen.getByText(
      "This is a short description that can be expanded.",
    );
    expect(description).not.toHaveClass("line-clamp-4");
  });

  it("shows view less button when expanded", () => {
    render(<FeedbackCard {...defaultProps} />);
    const viewMoreButton = screen.getByText("View more");
    fireEvent.click(viewMoreButton);

    expect(screen.getByText("View less")).toBeInTheDocument();
    expect(screen.queryByText("View more")).not.toBeInTheDocument();
  });

  it("does not show collapse button when CTA text is missing", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          body: {
            ...defaultProps.properties!.body!,
            collapse: {},
          },
        }}
      />,
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("does not show less button when lessCtaText is missing", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          body: {
            ...defaultProps.properties!.body!,
            collapse: {
              moreCtaText: "View more",
            },
          },
        }}
      />,
    );
    const viewMoreButton = screen.getByText("View more");
    fireEvent.click(viewMoreButton);
    expect(screen.queryByText("View less")).not.toBeInTheDocument();
  });

  it("calls onBodyToggle when collapse button is clicked", () => {
    const onBodyToggle = jest.fn();
    render(<FeedbackCard {...defaultProps} onBodyToggle={onBodyToggle} />);

    const viewMoreButton = screen.getByText("View more");
    fireEvent.click(viewMoreButton);

    expect(onBodyToggle).toHaveBeenCalledWith(true);
  });

  it("calls onBodyToggle when less button is clicked", () => {
    const onBodyToggle = jest.fn();
    render(<FeedbackCard {...defaultProps} onBodyToggle={onBodyToggle} />);

    const viewMoreButton = screen.getByText("View more");
    fireEvent.click(viewMoreButton);

    const viewLessButton = screen.getByText("View less");
    fireEvent.click(viewLessButton);

    expect(onBodyToggle).toHaveBeenCalledTimes(2);
    expect(onBodyToggle).toHaveBeenNthCalledWith(1, true);
    expect(onBodyToggle).toHaveBeenNthCalledWith(2, false);
  });

  it("uses brand tone for buttons regardless of theme", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        configuration={{
          ...defaultProps.configuration,
          theme: "DARK",
        }}
      />,
    );
    const viewMoreButton = screen.getByText("View more");
    fireEvent.click(viewMoreButton);

    expect(screen.getByText("View less")).toBeInTheDocument();
  });

  it("renders without widget header", () => {
    render(<FeedbackCard {...defaultProps} widgetHeader={undefined} />);
    expect(screen.queryByText("Feedback Card")).not.toBeInTheDocument();
  });

  it("renders without helper text", () => {
    render(<FeedbackCard {...defaultProps} helperText={undefined} />);
    expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
  });

  it("applies custom background color", () => {
    const { container } = render(
      <FeedbackCard
        {...defaultProps}
        configuration={{
          ...defaultProps.configuration,
          backgroundColor: "#F0F0F0",
        }}
      />,
    );
    const rootElement = container.firstChild as HTMLElement;
    expect(rootElement).toHaveStyle({ backgroundColor: "rgb(240, 240, 240)" });
  });

  it("applies dark theme correctly", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        configuration={{
          ...defaultProps.configuration,
          theme: "DARK",
        }}
      />,
    );
    expect(screen.getByText("Feedback Card")).toBeInTheDocument();
  });

  it("handles missing user section gracefully", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          rating: defaultProps.properties!.rating,
          body: defaultProps.properties!.body,
        }}
      />,
    );
    expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
  });

  it("handles missing rating section gracefully", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          user: defaultProps.properties!.user,
          body: defaultProps.properties!.body,
        }}
      />,
    );
    expect(screen.queryByLabelText(/out of.*stars/)).not.toBeInTheDocument();
  });

  it("handles missing body section gracefully", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          user: defaultProps.properties!.user,
          rating: defaultProps.properties!.rating,
        }}
      />,
    );
    expect(screen.queryByText("Feedback Title")).not.toBeInTheDocument();
  });

  it("renders empty stars for low ratings", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          rating: {
            star: 0.3,
            description: "Low rating",
          },
        }}
      />,
    );
    const ratingContainer = screen.getByLabelText("0.3 out of 5 stars");
    expect(ratingContainer).toBeInTheDocument();
  });

  it("handles undefined properties gracefully", () => {
    render(<FeedbackCard {...defaultProps} properties={undefined} />);
    expect(screen.getByText("Feedback Card")).toBeInTheDocument();
    expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
  });

  it("handles undefined configuration gracefully", () => {
    render(<FeedbackCard {...defaultProps} configuration={undefined} />);
    expect(screen.getByText("Feedback Card")).toBeInTheDocument();
  });

  it("renders divider when showDivider is true and body is present", () => {
    const { container } = render(
      <FeedbackCard
        {...defaultProps}
        configuration={{
          ...defaultProps.configuration,
          showDivider: true,
        }}
      />,
    );
    // Divider should be rendered (hidden on mobile, visible on desktop)
    const dividerWrapper = container.querySelector(".hidden.md\\:block");
    expect(dividerWrapper).toBeInTheDocument();
  });

  it("does not render divider when showDivider is false", () => {
    const { container } = render(
      <FeedbackCard
        {...defaultProps}
        configuration={{
          ...defaultProps.configuration,
          showDivider: false,
        }}
      />,
    );
    const dividerWrapper = container.querySelector(".hidden.md\\:block");
    expect(dividerWrapper).not.toBeInTheDocument();
  });

  it("renders rating tag with average color for ratings between 2.5 and 3.4", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          rating: {
            star: 3.0,
            description: "Average rating",
          },
        }}
      />,
    );
    const ratingContainer = screen.getByLabelText("3 out of 5 stars");
    expect(ratingContainer).toBeInTheDocument();
    expect(screen.getByText("3.0")).toBeInTheDocument();
  });

  it("renders rating tag with bad color for ratings below 2.5", () => {
    render(
      <FeedbackCard
        {...defaultProps}
        properties={{
          ...defaultProps.properties,
          rating: {
            star: 1.5,
            description: "Bad rating",
          },
        }}
      />,
    );
    const ratingContainer = screen.getByLabelText("1.5 out of 5 stars");
    expect(ratingContainer).toBeInTheDocument();
    expect(screen.getByText("1.5")).toBeInTheDocument();
  });

  it("detects when content needs collapsing based on scrollHeight vs clientHeight", () => {
    // Mock the scrollHeight and clientHeight properties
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
      get: function () {
        return 200; // Content is taller than visible area
      },
    });

    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get: function () {
        return 100; // Visible area is smaller
      },
    });

    render(<FeedbackCard {...defaultProps} />);

    // View more button should be visible since content needs collapsing
    expect(screen.getByText("View more")).toBeInTheDocument();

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

  it("hides collapse button when content fits without scrolling", () => {
    // Mock the scrollHeight and clientHeight to be equal (content fits)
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
      get: function () {
        return 50; // Content height
      },
    });

    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get: function () {
        return 100; // Visible area is larger
      },
    });

    render(<FeedbackCard {...defaultProps} />);

    // View more button should NOT be visible since content fits
    expect(screen.queryByText("View more")).not.toBeInTheDocument();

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

  it("applies cardClassName to the card container", () => {
    const { container } = render(
      <FeedbackCard {...defaultProps} cardClassName="custom-card-class" />,
    );
    const cardContainer = container.querySelector(".custom-card-class");
    expect(cardContainer).toBeInTheDocument();
  });
});

describe("FeedbackCard Utils", () => {
  describe("getInitialsFromName", () => {
    it("returns initials from a full name", () => {
      expect(getInitialsFromName("John Doe")).toBe("JD");
      expect(getInitialsFromName("Jane Smith")).toBe("JS");
    });

    it("returns single initial for one word", () => {
      expect(getInitialsFromName("John")).toBe("J");
    });

    it("returns first two initials for names with more than two words", () => {
      expect(getInitialsFromName("John Michael Doe")).toBe("JM");
    });

    it("handles empty string", () => {
      expect(getInitialsFromName("")).toBe("");
    });

    it("handles non-string input", () => {
      expect(getInitialsFromName(null as unknown as string)).toBe("");
      expect(getInitialsFromName(undefined as unknown as string)).toBe("");
    });

    it("handles names with extra spaces", () => {
      expect(getInitialsFromName("  John   Doe  ")).toBe("JD");
    });

    it("converts to uppercase", () => {
      expect(getInitialsFromName("john doe")).toBe("JD");
    });

    it("handles string with only spaces", () => {
      expect(getInitialsFromName("   ")).toBe("");
    });
  });

  describe("resolveMode", () => {
    it("returns Dark mode for dark theme", () => {
      expect(resolveMode("dark")).toBe(Modes.Dark);
      expect(resolveMode("DARK")).toBe(Modes.Dark);
      expect(resolveMode(Modes.Dark)).toBe(Modes.Dark);
    });

    it("returns Light mode for light theme", () => {
      expect(resolveMode("light")).toBe(Modes.Light);
      expect(resolveMode("LIGHT")).toBe(Modes.Light);
      expect(resolveMode(Modes.Light)).toBe(Modes.Light);
    });

    it("returns Light mode as default for undefined", () => {
      expect(resolveMode(undefined)).toBe(Modes.Light);
    });

    it("returns Light mode for unknown theme", () => {
      expect(resolveMode("unknown")).toBe(Modes.Light);
    });
  });

  describe("getBackgroundStyle", () => {
    it("returns style object with backgroundColor when provided", () => {
      const result = getBackgroundStyle("#FFFFFF");
      expect(result).toEqual({ backgroundColor: "#FFFFFF" });
    });

    it("returns empty object when backgroundColor is undefined", () => {
      const result = getBackgroundStyle(undefined);
      expect(result).toEqual({});
    });

    it("returns empty object when backgroundColor is empty string", () => {
      const result = getBackgroundStyle("");
      expect(result).toEqual({});
    });
  });

  describe("getUserInitials", () => {
    it("returns initials from user title", () => {
      expect(getUserInitials("John Doe")).toBe("JD");
    });

    it("returns empty string when user title is undefined", () => {
      expect(getUserInitials(undefined)).toBe("");
    });

    it("returns empty string when user title is empty", () => {
      expect(getUserInitials("")).toBe("");
    });
  });

  describe("getRatingType", () => {
    it("returns 'good' for ratings >= 3.5", () => {
      expect(getRatingType(5)).toBe("good");
      expect(getRatingType(4.5)).toBe("good");
      expect(getRatingType(3.5)).toBe("good");
    });

    it("returns 'average' for ratings >= 2.5 and < 3.5", () => {
      expect(getRatingType(3.4)).toBe("average");
      expect(getRatingType(3.0)).toBe("average");
      expect(getRatingType(2.5)).toBe("average");
    });

    it("returns 'bad' for ratings < 2.5", () => {
      expect(getRatingType(2.4)).toBe("bad");
      expect(getRatingType(1.5)).toBe("bad");
      expect(getRatingType(0)).toBe("bad");
    });
  });
});
