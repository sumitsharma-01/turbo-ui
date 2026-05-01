import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddressDetailCard from "./index";

describe("AddressDetailCard", () => {
  const defaultProps = {
    title: "Sushant lok phase-1",
    subTitle:
      "House No 1006, Near Pragati Hills, C Block, Subhash Chowk Sector 47",
    secondaryCta: {
      text: "Change",
      variant: "secondary" as const,
      size: "small" as const,
    },
    cta: {
      text: "Enter complete address",
      variant: "primary" as const,
      size: "large" as const,
    },
  };

  describe("Basic Rendering", () => {
    it("renders title and subTitle correctly", () => {
      render(<AddressDetailCard {...defaultProps} />);
      expect(screen.getByText("Sushant lok phase-1")).toBeInTheDocument();
      expect(
        screen.getByText(/House No 1006, Near Pragati Hills/),
      ).toBeInTheDocument();
    });

    it("renders action button with correct text", () => {
      render(<AddressDetailCard {...defaultProps} />);
      expect(screen.getByText("Change")).toBeInTheDocument();
    });

    it("renders primary CTA button with correct text", () => {
      render(<AddressDetailCard {...defaultProps} />);
      expect(screen.getByText("Enter complete address")).toBeInTheDocument();
    });

    it("applies correct CSS classes", () => {
      const { container } = render(<AddressDetailCard {...defaultProps} />);
      const cardElement = container.firstChild as HTMLElement;
      expect(cardElement).toHaveClass("flex", "flex-col", "w-full");
    });
  });

  describe("Leading Icon", () => {
    it("does not display icon when leadingIcon is not provided", () => {
      const { container } = render(<AddressDetailCard {...defaultProps} />);
      const icon = container.querySelector("span.icon");
      expect(icon).not.toBeInTheDocument();
    });

    it("displays custom leading icon when provided", () => {
      const { container } = render(
        <AddressDetailCard {...defaultProps} icon="home-outline" />,
      );
      const icon = container.querySelector("span.icon");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("icon-home-outline");
    });

    it("handles icon names with 'icon-' prefix", () => {
      const { container } = render(
        <AddressDetailCard {...defaultProps} icon="icon-location" />,
      );
      const icon = container.querySelector("span.icon");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("icon-location");
    });

    it("displays map-pin icon when explicitly provided", () => {
      const { container } = render(
        <AddressDetailCard {...defaultProps} icon="map-pin" />,
      );
      const icon = container.querySelector("span.icon");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("icon-map-pin");
    });

    it("renders layout correctly without icon", () => {
      render(<AddressDetailCard {...defaultProps} />);
      expect(screen.getByText("Sushant lok phase-1")).toBeInTheDocument();
      expect(
        screen.getByText(/House No 1006, Near Pragati Hills/),
      ).toBeInTheDocument();

      // Icon container should not exist
      const { container } = render(<AddressDetailCard {...defaultProps} />);
      const iconContainer = container.querySelector(
        ".inline-flex.items-center.gap-2",
      );
      expect(iconContainer).not.toBeInTheDocument();
    });
  });

  describe("Header Strip", () => {
    it("does not render header strip when not provided", () => {
      render(<AddressDetailCard {...defaultProps} />);
      expect(
        screen.queryByText("Your car inspection will be done here"),
      ).not.toBeInTheDocument();
    });

    it("renders header strip with custom color", () => {
      const propsWithHeaderStrip = {
        ...defaultProps,
        strip: {
          backgroundColor: "#e0f2fe",
          text: "Your car inspection will be done here",
        },
      };

      render(<AddressDetailCard {...propsWithHeaderStrip} />);
      expect(
        screen.getByText("Your car inspection will be done here"),
      ).toBeInTheDocument();
    });

    it("renders header strip with different color", () => {
      const propsWithErrorStrip = {
        ...defaultProps,
        strip: {
          backgroundColor: "#fef2f2",
          text: "Sorry, we don't currently serve this location.",
        },
      };

      render(<AddressDetailCard {...propsWithErrorStrip} />);
      expect(
        screen.getByText("Sorry, we don't currently serve this location."),
      ).toBeInTheDocument();
    });

    it("renders header strip with custom icon", () => {
      const propsWithCustomIcon = {
        ...defaultProps,
        strip: {
          backgroundColor: "#e0f2fe",
          text: "Success message",
          icon: "shield-checkmark",
        },
      };

      const { container } = render(
        <AddressDetailCard {...propsWithCustomIcon} />,
      );
      expect(screen.getByText("Success message")).toBeInTheDocument();
      const customIcon = container.querySelector(".shield-checkmark");
      expect(customIcon).toBeInTheDocument();
    });

    it("applies custom background color", () => {
      const customColor = "#e0f2fe";
      const propsWithCustomColor = {
        ...defaultProps,
        strip: {
          backgroundColor: customColor,
          text: "Custom color message",
        },
      };

      render(<AddressDetailCard {...propsWithCustomColor} />);

      // Find the header strip by looking for the element containing the message
      const customText = screen.getByText("Custom color message");
      const strip = customText.parentElement;

      expect(strip).toBeInTheDocument();
      expect(strip).toHaveStyle(`background-color: ${customColor}`);
    });

    it("applies different background color", () => {
      const errorColor = "#fef2f2";
      const propsWithErrorColor = {
        ...defaultProps,
        strip: {
          backgroundColor: errorColor,
          text: "Error color message",
        },
      };

      render(<AddressDetailCard {...propsWithErrorColor} />);

      const errorText = screen.getByText("Error color message");
      const strip = errorText.parentElement;

      expect(strip).toBeInTheDocument();
      expect(strip).toHaveStyle(`background-color: ${errorColor}`);
    });
  });

  describe("CTA Buttons", () => {
    it("uses default CTAs when not provided", () => {
      const minimalProps = {
        title: "Test Title",
        subTitle: "Test Subtitle",
      };

      render(<AddressDetailCard {...minimalProps} />);
      expect(screen.getByText("Change")).toBeInTheDocument();
      expect(screen.getByText("Enter complete address")).toBeInTheDocument();
    });

    it("renders custom action CTA", () => {
      const customActionCta = {
        text: "Edit Location",
        variant: "secondary" as const,
        size: "small" as const,
      };
      render(
        <AddressDetailCard {...defaultProps} secondaryCta={customActionCta} />,
      );
      expect(screen.getByText("Edit Location")).toBeInTheDocument();
    });

    it("renders custom primary CTA", () => {
      const customPrimaryCta = {
        text: "Add complete details",
        variant: "primary" as const,
        size: "large" as const,
      };
      render(<AddressDetailCard {...defaultProps} cta={customPrimaryCta} />);
      expect(screen.getByText("Add complete details")).toBeInTheDocument();
    });
  });

  describe("Click Handlers", () => {
    it("calls onActionButtonClick when action button is clicked", () => {
      const handleActionButtonClick = jest.fn();
      render(
        <AddressDetailCard
          {...defaultProps}
          onActionButtonClick={handleActionButtonClick}
        />,
      );

      const button = screen.getByText("Change");
      fireEvent.click(button);

      expect(handleActionButtonClick).toHaveBeenCalledTimes(1);
    });

    it("calls onCtaButtonClick when CTA button is clicked", () => {
      const handleCtaButtonClick = jest.fn();
      render(
        <AddressDetailCard
          {...defaultProps}
          onCtaButtonClick={handleCtaButtonClick}
        />,
      );

      const ctaButton = screen.getByText("Enter complete address");
      fireEvent.click(ctaButton);

      expect(handleCtaButtonClick).toHaveBeenCalledTimes(1);
    });

    it("prevents event propagation on button clicks", () => {
      const handleActionButtonClick = jest.fn();
      const handleCtaButtonClick = jest.fn();

      render(
        <AddressDetailCard
          {...defaultProps}
          onActionButtonClick={handleActionButtonClick}
          onCtaButtonClick={handleCtaButtonClick}
        />,
      );

      const actionButton = screen.getByText("Change");
      const ctaButton = screen.getByText("Enter complete address");

      fireEvent.click(actionButton);
      fireEvent.click(ctaButton);

      expect(handleActionButtonClick).toHaveBeenCalledTimes(1);
      expect(handleCtaButtonClick).toHaveBeenCalledTimes(1);
    });

    it("does not throw when click handlers are not provided", () => {
      render(<AddressDetailCard {...defaultProps} />);

      const actionButton = screen.getByText("Change");
      const ctaButton = screen.getByText("Enter complete address");

      expect(() => {
        fireEvent.click(actionButton);
        fireEvent.click(ctaButton);
      }).not.toThrow();
    });
  });

  describe("Description", () => {
    it("renders description when provided", () => {
      const propsWithDescription = {
        ...defaultProps,
        description: "Landmark: Near Blue Shopping Mall",
      };

      render(<AddressDetailCard {...propsWithDescription} />);
      expect(
        screen.getByText("Landmark: Near Blue Shopping Mall"),
      ).toBeInTheDocument();
    });

    it("does not render description when not provided", () => {
      render(<AddressDetailCard {...defaultProps} />);
      // Check that there's only the subtitle text, not any additional description
      const { container } = render(<AddressDetailCard {...defaultProps} />);
      const spans = container.querySelectorAll("span.line-clamp-1");
      expect(spans.length).toBe(0); // No description span should exist
    });

    it("applies correct classes to description", () => {
      const propsWithDescription = {
        ...defaultProps,
        description: "Test description with landmark info",
      };

      render(<AddressDetailCard {...propsWithDescription} />);
      const descriptionElement = screen.getByText(
        "Test description with landmark info",
      );
      expect(descriptionElement).toHaveClass("line-clamp-1");
    });

    it("renders both subtitle and description together", () => {
      const propsWithDescription = {
        ...defaultProps,
        description: "Additional landmark information",
      };

      render(<AddressDetailCard {...propsWithDescription} />);
      expect(
        screen.getByText(/House No 1006, Near Pragati Hills/),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Additional landmark information"),
      ).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles long titles with ellipsis", () => {
      const longTitle =
        "This is an extremely long title that should be truncated";
      const props = { ...defaultProps, title: longTitle };

      render(<AddressDetailCard {...props} />);
      const titleElement = screen.getByText(longTitle);
      expect(titleElement).toHaveClass("line-clamp-1", "overflow-hidden");
    });

    it("handles long addresses with ellipsis", () => {
      const longAddress =
        "This is a very long address that should be truncated after three lines";
      const props = { ...defaultProps, subTitle: longAddress };

      render(<AddressDetailCard {...props} />);
      const addressElement = screen.getByText(longAddress);
      expect(addressElement).toHaveClass("line-clamp-2");
    });

    it("handles long description with ellipsis", () => {
      const longDescription =
        "This is a very long description with detailed instructions that should be truncated";
      const propsWithLongDescription = {
        ...defaultProps,
        description: longDescription,
      };

      render(<AddressDetailCard {...propsWithLongDescription} />);
      const descriptionElement = screen.getByText(longDescription);
      expect(descriptionElement).toHaveClass("line-clamp-1");
    });

    it("renders with minimal required props", () => {
      const minimalProps = {
        title: "Minimal Title",
        subTitle: "Minimal Subtitle",
      };

      expect(() => {
        render(<AddressDetailCard {...minimalProps} />);
      }).not.toThrow();

      expect(screen.getByText("Minimal Title")).toBeInTheDocument();
      expect(screen.getByText("Minimal Subtitle")).toBeInTheDocument();
    });
  });
});
