import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ChallanCard from "./index";

describe("ChallanCard", () => {
  const defaultProps = {
    header: {
      label: "Challan #",
      value: "UP41097522308011043I2",
      icon: "copy-outline",
    },
    title: "Over speeding & rash driving (Light Motor Vehicle)",
    subTitle: "Issued on 15 May, 2025",
    description: "NH-24 Akshardham → sarai kale khan, New Delhi, 122003",
    priceSection: {
      displayAmount: "₹3,200",
      helperText: {
        label: "+ legal fees extra",
        underline: true,
      },
    },
  };

  describe("Basic Rendering", () => {
    it("renders with required props", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.getByTestId("challan-card")).toBeInTheDocument();
      expect(screen.getByTestId("challan-title")).toHaveTextContent(
        "Over speeding & rash driving (Light Motor Vehicle)",
      );
      expect(screen.getByTestId("challan-header-subtitle")).toHaveTextContent(
        "Issued on 15 May, 2025",
      );
      expect(screen.getByTestId("challan-description")).toHaveTextContent(
        "NH-24 Akshardham → sarai kale khan, New Delhi, 122003",
      );
      expect(screen.getByTestId("challan-amount")).toHaveTextContent("₹3,200");
    });

    it("applies custom className", () => {
      render(<ChallanCard {...defaultProps} className="custom-class" />);

      expect(screen.getByTestId("challan-card-body")).toHaveClass(
        "custom-class",
      );
    });

    it("has correct accessibility attributes", () => {
      render(<ChallanCard {...defaultProps} />);

      const card = screen.getByTestId("challan-card");
      expect(card).toHaveAttribute("role", "article");
      expect(card).toHaveAttribute(
        "aria-label",
        "Challan card: Over speeding & rash driving (Light Motor Vehicle)",
      );
    });

    it("calls onCardClick when card is clicked", () => {
      const handleCardClick = jest.fn();
      render(<ChallanCard {...defaultProps} onCardClick={handleCardClick} />);

      fireEvent.click(screen.getByTestId("challan-card"));
      expect(handleCardClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("Top Bar - Header", () => {
    it("renders header label and value", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.getByTestId("challan-header-label")).toHaveTextContent(
        "Challan #",
      );
      expect(screen.getByTestId("challan-header-value")).toHaveTextContent(
        "UP41097522308011043I2",
      );
    });

    it("renders header icon when provided", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.getByLabelText("copy-outline")).toBeInTheDocument();
    });

    it("does not render header icon when not provided", () => {
      render(
        <ChallanCard
          {...defaultProps}
          header={{ label: "Challan #", value: "123456" }}
        />,
      );

      expect(screen.queryByLabelText("copy-outline")).not.toBeInTheDocument();
    });

    it("calls onIconClick when header icon is clicked", () => {
      const handleIconClick = jest.fn();
      render(<ChallanCard {...defaultProps} onIconClick={handleIconClick} />);

      const iconButton = screen.getByLabelText("copy-outline");
      fireEvent.click(iconButton);
      expect(handleIconClick).toHaveBeenCalledTimes(1);
    });

    it("stops propagation when header icon is clicked", () => {
      const handleIconClick = jest.fn();
      const handleCardClick = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          onIconClick={handleIconClick}
          onCardClick={handleCardClick}
        />,
      );

      const iconButton = screen.getByLabelText("copy-outline");
      fireEvent.click(iconButton);
      expect(handleIconClick).toHaveBeenCalledTimes(1);
      expect(handleCardClick).not.toHaveBeenCalled();
    });

    it("renders icon element with correct icon classes", () => {
      render(<ChallanCard {...defaultProps} />);

      const iconButton = screen.getByLabelText("copy-outline");
      expect(iconButton).toBeInTheDocument();
      const iconSpan = iconButton.querySelector(".icon");
      expect(iconSpan).toHaveClass("icon-copy-outline");
    });
  });

  describe("Top Bar - Checkbox", () => {
    it("renders checkbox when showCheckbox is true", () => {
      render(<ChallanCard {...defaultProps} showCheckbox />);

      expect(screen.getAllByRole("checkbox").length).toBeGreaterThan(0);
    });

    it("does not render checkbox by default", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.queryAllByRole("checkbox")).toHaveLength(0);
    });

    it("renders checkbox in checked state when isSelected is true", () => {
      render(<ChallanCard {...defaultProps} showCheckbox isSelected />);

      const visualCheckbox = screen
        .getAllByRole("checkbox")
        .find((el) => el.tagName === "DIV");
      expect(visualCheckbox).toHaveAttribute("aria-checked", "true");
    });

    it("renders checkbox in unchecked state when isSelected is false", () => {
      render(<ChallanCard {...defaultProps} showCheckbox isSelected={false} />);

      const visualCheckbox = screen
        .getAllByRole("checkbox")
        .find((el) => el.tagName === "DIV");
      expect(visualCheckbox).toHaveAttribute("aria-checked", "false");
    });

    it("calls onCheckboxChange when checkbox is clicked", () => {
      const handleChange = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          showCheckbox
          isSelected={false}
          onCheckboxChange={handleChange}
        />,
      );

      const visualCheckbox = screen
        .getAllByRole("checkbox")
        .find((el) => el.tagName === "DIV");
      fireEvent.click(visualCheckbox!);
      expect(handleChange).toHaveBeenCalledWith(true);
    });
  });

  describe("Title and SubTitle", () => {
    it("renders title with line-clamp-2", () => {
      render(<ChallanCard {...defaultProps} />);

      const titleEl = screen.getByTestId("challan-title");
      expect(titleEl).toHaveClass("line-clamp-2");
    });

    it("renders subtitle with line-clamp-1", () => {
      render(<ChallanCard {...defaultProps} />);

      const subtitleEl = screen.getByTestId("challan-header-subtitle");
      expect(subtitleEl).toHaveClass("line-clamp-1");
    });

    it("does not render subtitle when not provided", () => {
      render(<ChallanCard {...defaultProps} subTitle={undefined} />);

      expect(
        screen.queryByTestId("challan-header-subtitle"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Media Items", () => {
    it("renders media section with single image", () => {
      render(
        <ChallanCard
          {...defaultProps}
          mediaItems={[{ url: "https://example.com/img.jpg", alt: "Image 1" }]}
        />,
      );

      expect(screen.getByTestId("challan-media")).toBeInTheDocument();
      expect(screen.getByAltText("Image 1")).toBeInTheDocument();
    });

    it("renders media section with multiple images using carousel", () => {
      render(
        <ChallanCard
          {...defaultProps}
          mediaItems={[
            { url: "https://example.com/img1.jpg", alt: "Image 1" },
            { url: "https://example.com/img2.jpg", alt: "Image 2" },
          ]}
        />,
      );

      expect(screen.getByTestId("challan-media")).toBeInTheDocument();
    });

    it("stops propagation when media area is clicked", () => {
      const handleCardClick = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          mediaItems={[{ url: "https://example.com/img.jpg", alt: "Image 1" }]}
          onCardClick={handleCardClick}
        />,
      );

      fireEvent.click(screen.getByTestId("challan-media"));
      expect(handleCardClick).not.toHaveBeenCalled();
    });

    it("does not render media section when mediaItems is undefined", () => {
      render(<ChallanCard {...defaultProps} mediaItems={undefined} />);

      expect(screen.queryByTestId("challan-media")).not.toBeInTheDocument();
    });

    it("does not render media section when mediaItems is empty", () => {
      render(<ChallanCard {...defaultProps} mediaItems={[]} />);

      expect(screen.queryByTestId("challan-media")).not.toBeInTheDocument();
    });

    it("uses ImageLoader when provided", () => {
      const MockImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <img
          src={src}
          alt={alt}
          className={className}
          data-testid="custom-loader"
        />
      );

      render(
        <ChallanCard
          {...defaultProps}
          mediaItems={[{ url: "https://example.com/img.jpg", alt: "Test" }]}
          ImageLoader={MockImageLoader}
        />,
      );

      expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
    });
  });

  describe("Description and Price Section", () => {
    it("renders description with line-clamp-2", () => {
      render(<ChallanCard {...defaultProps} />);

      const desc = screen.getByTestId("challan-description");
      expect(desc).toHaveClass("line-clamp-2");
      expect(desc).toHaveTextContent("NH-24 Akshardham");
    });

    it("renders displayAmount from priceSection", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.getByTestId("challan-amount")).toHaveTextContent("₹3,200");
    });

    it("renders helper text when provided", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.getByTestId("challan-helper-text")).toHaveTextContent(
        "+ legal fees extra",
      );
    });

    it("applies underline to helper text when underline is true", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.getByTestId("challan-helper-text")).toHaveClass(
        "underline",
      );
    });

    it("does not apply underline when underline is false", () => {
      render(
        <ChallanCard
          {...defaultProps}
          priceSection={{
            displayAmount: "₹3,200",
            helperText: { label: "+ fees", underline: false },
          }}
        />,
      );

      expect(screen.getByTestId("challan-helper-text")).not.toHaveClass(
        "underline",
      );
    });

    it("does not render helper text when not provided", () => {
      render(
        <ChallanCard
          {...defaultProps}
          priceSection={{ displayAmount: "₹3,200" }}
        />,
      );

      expect(
        screen.queryByTestId("challan-helper-text"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Action Row", () => {
    it("renders secondary CTA as link button when provided", () => {
      render(
        <ChallanCard
          {...defaultProps}
          secondaryCta={{ text: "Court Reciept" }}
        />,
      );

      expect(screen.getByText("Court Reciept")).toBeInTheDocument();
    });

    it("renders primary CTA as button when provided", () => {
      render(
        <ChallanCard
          {...defaultProps}
          primaryCta={{ text: "Pay Now", variant: "secondary" }}
        />,
      );

      expect(screen.getByText("Pay Now")).toBeInTheDocument();
    });

    it("renders both CTAs together", () => {
      render(
        <ChallanCard
          {...defaultProps}
          secondaryCta={{ text: "Court Reciept" }}
          primaryCta={{ text: "Pay Now", variant: "secondary" }}
        />,
      );

      expect(screen.getByText("Court Reciept")).toBeInTheDocument();
      expect(screen.getByText("Pay Now")).toBeInTheDocument();
    });

    it("calls secondaryCta onClick when clicked", () => {
      const handleClick = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          secondaryCta={{ text: "Court Reciept", onClick: handleClick }}
        />,
      );

      fireEvent.click(screen.getByText("Court Reciept"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("calls primaryCta onClick when clicked", () => {
      const handleClick = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          primaryCta={{
            text: "Pay Now",
            variant: "secondary",
            onClick: handleClick,
          }}
        />,
      );

      fireEvent.click(screen.getByText("Pay Now"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("stops propagation when secondary CTA is clicked", () => {
      const handleCtaClick = jest.fn();
      const handleCardClick = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          secondaryCta={{ text: "Court Reciept", onClick: handleCtaClick }}
          onCardClick={handleCardClick}
        />,
      );

      fireEvent.click(screen.getByText("Court Reciept"));
      expect(handleCtaClick).toHaveBeenCalledTimes(1);
      expect(handleCardClick).not.toHaveBeenCalled();
    });

    it("stops propagation when primary CTA is clicked", () => {
      const handleCtaClick = jest.fn();
      const handleCardClick = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          primaryCta={{
            text: "Pay Now",
            variant: "secondary",
            onClick: handleCtaClick,
          }}
          onCardClick={handleCardClick}
        />,
      );

      fireEvent.click(screen.getByText("Pay Now"));
      expect(handleCtaClick).toHaveBeenCalledTimes(1);
      expect(handleCardClick).not.toHaveBeenCalled();
    });

    it("does not render CTAs when neither is provided", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(screen.queryByText("Pay Now")).not.toBeInTheDocument();
      expect(screen.queryByText("Court Reciept")).not.toBeInTheDocument();
    });

    it("renders only secondary CTA without primary CTA", () => {
      render(
        <ChallanCard
          {...defaultProps}
          secondaryCta={{ text: "Court Reciept" }}
        />,
      );

      expect(screen.getByText("Court Reciept")).toBeInTheDocument();
      expect(screen.queryByText("Pay Now")).not.toBeInTheDocument();
    });

    it("renders only primary CTA without secondary CTA", () => {
      render(
        <ChallanCard {...defaultProps} primaryCta={{ text: "Pay Now" }} />,
      );

      expect(screen.getByText("Pay Now")).toBeInTheDocument();
      expect(screen.queryByText("Court Reciept")).not.toBeInTheDocument();
    });

    it("uses default secondary variant for primary CTA when variant not specified", () => {
      render(
        <ChallanCard {...defaultProps} primaryCta={{ text: "Pay Now" }} />,
      );

      expect(screen.getByText("Pay Now")).toBeInTheDocument();
    });

    it("renders paidViaSection when provided without primaryCta", () => {
      render(
        <ChallanCard
          {...defaultProps}
          paidViaSection={{
            label: "Paid via",
            media: {
              url: "https://example.com/paytm-logo.png",
              alt: "Paytm",
            },
          }}
        />,
      );

      expect(screen.getByTestId("challan-paid-via")).toBeInTheDocument();
      expect(screen.getByTestId("challan-paid-via-label")).toHaveTextContent(
        "Paid via",
      );
      expect(screen.getByTestId("challan-paid-via-image")).toHaveAttribute(
        "src",
        "https://example.com/paytm-logo.png",
      );
      expect(screen.getByTestId("challan-paid-via-image")).toHaveAttribute(
        "alt",
        "Paytm",
      );
    });

    it("renders both primaryCta and paidViaSection when both are provided", () => {
      render(
        <ChallanCard
          {...defaultProps}
          primaryCta={{ text: "Pay Now", variant: "secondary" }}
          paidViaSection={{
            label: "Paid via",
            media: {
              url: "https://example.com/paytm-logo.png",
              alt: "Paytm",
            },
          }}
        />,
      );

      expect(screen.getByText("Pay Now")).toBeInTheDocument();
      expect(screen.getByTestId("challan-paid-via")).toBeInTheDocument();
    });
  });

  describe("Info Strip", () => {
    const infoStripProps = {
      icon: "clock-outline",
      backgroundColor: "#FEF3C7",
      content: {
        text: "Challan will be settled by 16 Jan 2026",
        color: "#92400E",
      },
    };

    it("renders info strip when provided", () => {
      render(<ChallanCard {...defaultProps} infoStrip={infoStripProps} />);

      expect(screen.getByTestId("challan-info-strip")).toBeInTheDocument();
      expect(
        screen.getByText("Challan will be settled by 16 Jan 2026"),
      ).toBeInTheDocument();
    });

    it("does not render info strip when not provided", () => {
      render(<ChallanCard {...defaultProps} />);

      expect(
        screen.queryByTestId("challan-info-strip"),
      ).not.toBeInTheDocument();
    });

    it("applies backgroundColor and content color", () => {
      render(<ChallanCard {...defaultProps} infoStrip={infoStripProps} />);

      const strip = screen.getByTestId("challan-info-strip");
      expect(strip).toHaveStyle({ backgroundColor: "#FEF3C7" });
      expect(strip).toHaveStyle({ color: "#92400E" });
    });

    it("renders icon when provided", () => {
      render(<ChallanCard {...defaultProps} infoStrip={infoStripProps} />);

      const icon = screen.getByTestId("challan-info-strip-icon");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("clock-outline");
    });

    it("does not render icon when not provided", () => {
      render(
        <ChallanCard
          {...defaultProps}
          infoStrip={{
            backgroundColor: "#FEF2F2",
            content: { text: "Warning text", color: "#B91C1C" },
          }}
        />,
      );

      expect(
        screen.queryByTestId("challan-info-strip-icon"),
      ).not.toBeInTheDocument();
      expect(screen.getByText("Warning text")).toBeInTheDocument();
    });

    it("info strip is inside the card wrapper alongside card body", () => {
      render(<ChallanCard {...defaultProps} infoStrip={infoStripProps} />);

      const cardBody = screen.getByTestId("challan-card-body");
      const infoStripEl = screen.getByTestId("challan-info-strip");
      expect(infoStripEl.parentElement).toBe(cardBody);
    });
  });

  describe("Selection Border", () => {
    it("applies unselected box-shadow to card by default", () => {
      render(<ChallanCard {...defaultProps} />);

      const cardBody = screen.getByTestId("challan-card-body");
      expect(cardBody.className).toContain("shadow-[0_0_0_1px_#CAD5E2]");
    });

    it("applies selected box-shadow to card when isSelected is true", () => {
      render(<ChallanCard {...defaultProps} isSelected />);

      const cardBody = screen.getByTestId("challan-card-body");
      expect(cardBody.className).toContain("shadow-[0_0_0_2px_#392bcb]");
    });

    it("applies 2px box-shadow when selected", () => {
      render(<ChallanCard {...defaultProps} isSelected />);

      const cardBody = screen.getByTestId("challan-card-body");
      expect(cardBody.className).toContain("shadow-[0_0_0_2px_#392bcb]");
    });

    it("applies 1px box-shadow when not selected", () => {
      render(<ChallanCard {...defaultProps} />);

      const cardBody = screen.getByTestId("challan-card-body");
      expect(cardBody.className).toContain("shadow-[0_0_0_1px_#CAD5E2]");
    });
  });

  describe("Combined Features", () => {
    it("renders all features together", () => {
      render(
        <ChallanCard
          {...defaultProps}
          mediaItems={[{ url: "https://example.com/img.jpg", alt: "Traffic" }]}
          secondaryCta={{ text: "Court Reciept" }}
          primaryCta={{ text: "Pay Now", variant: "secondary" }}
          infoStrip={{
            icon: "clock-outline",
            backgroundColor: "#FEF3C7",
            content: {
              text: "Challan will be settled by 16 Jan 2026",
              color: "#92400E",
            },
          }}
          showCheckbox
          isSelected
          onIconClick={jest.fn()}
          onCheckboxChange={jest.fn()}
        />,
      );

      expect(screen.getByTestId("challan-card")).toBeInTheDocument();
      expect(screen.getByTestId("challan-header-label")).toBeInTheDocument();
      expect(screen.getByTestId("challan-header-value")).toBeInTheDocument();
      expect(screen.getByLabelText("copy-outline")).toBeInTheDocument();
      expect(screen.getByTestId("challan-title")).toBeInTheDocument();
      expect(screen.getByTestId("challan-header-subtitle")).toBeInTheDocument();
      expect(screen.getByTestId("challan-media")).toBeInTheDocument();
      expect(screen.getByTestId("challan-description")).toBeInTheDocument();
      expect(screen.getByTestId("challan-amount")).toBeInTheDocument();
      expect(screen.getByTestId("challan-helper-text")).toBeInTheDocument();
      expect(screen.getByText("Court Reciept")).toBeInTheDocument();
      expect(screen.getByText("Pay Now")).toBeInTheDocument();
      expect(screen.getByTestId("challan-info-strip")).toBeInTheDocument();
      expect(screen.getByTestId("challan-info-strip-icon")).toBeInTheDocument();
      expect(screen.getAllByRole("checkbox").length).toBeGreaterThan(0);
    });
  });

  describe("Edge Cases", () => {
    it("handles undefined optional props", () => {
      render(
        <ChallanCard
          {...defaultProps}
          subTitle={undefined}
          mediaItems={undefined}
          secondaryCta={undefined}
          primaryCta={undefined}
          infoStrip={undefined}
          showCheckbox={undefined}
          onIconClick={undefined}
          onCardClick={undefined}
          className={undefined}
          ImageLoader={undefined}
        />,
      );

      expect(screen.getByTestId("challan-card")).toBeInTheDocument();
    });

    it("renders only secondary CTA without primary CTA", () => {
      render(
        <ChallanCard
          {...defaultProps}
          secondaryCta={{ text: "Court Reciept" }}
        />,
      );

      expect(screen.getByText("Court Reciept")).toBeInTheDocument();
    });

    it("renders only primary CTA without secondary CTA", () => {
      render(
        <ChallanCard {...defaultProps} primaryCta={{ text: "Pay Now" }} />,
      );

      expect(screen.getByText("Pay Now")).toBeInTheDocument();
    });
  });

  describe("Media Carousel Click Handling", () => {
    it("stops propagation when media carousel area is clicked", () => {
      const handleCardClick = jest.fn();
      render(
        <ChallanCard
          {...defaultProps}
          mediaItems={[
            {
              url: "https://example.com/image1.jpg",
              alt: "Challan image 1",
            },
            {
              url: "https://example.com/image2.jpg",
              alt: "Challan image 2",
            },
          ]}
          onCardClick={handleCardClick}
        />,
      );

      const mediaElement = screen.getByTestId("challan-media");
      fireEvent.click(mediaElement);

      expect(handleCardClick).not.toHaveBeenCalled();
    });
  });
});
