import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarCardV2 from "./index";
import type { CarCardV2Props } from "./types";

const defaultProps: CarCardV2Props = {
  title: "2019 Mercedes-Benz C-Class Cabriolet",
  subtitle: "FLUIDIC 1.6 VTVT EX",
  listingPrice: {
    display: "₹40.32 lakh",
  },
  listingImage: {
    url: "https://example.com/car.jpg",
    alt: "Mercedes-Benz C-Class Cabriolet",
  },
  carInfoBadges: [
    { text: "58,670 km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "1st Owner", variant: "neutral", stroke: false },
    { text: "KA-03", variant: "neutral", stroke: false },
  ],
  discountData: {
    items: [
      { color: "#368C61", text: "Save ₹50,000", bold: true },
      { color: "grey", text: "vs new car" },
    ],
  },
  emiDetails: {
    displayText: "EMI ₹7,879/mo",
  },
  businessTag: {
    key: "GS",
    media: {
      url: "https://example.com/business-tag.png",
      alt: "Cars24 Owned Stock",
    },
  },
  carCategory: {
    url: "https://example.com/elite-tag.png",
    alt: "Elite",
  },
  carTag: {
    displayText: "Recommended",
    variant: "primary",
    icon: "star",
  },
  platformImage: {
    url: "https://example.com/platform.png",
    alt: "Platform",
  },
  assurance: {
    bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
    image: {
      url: "https://example.com/icon.png",
      alt: "",
    },
    items: [
      { color: "#1f2937", text: "ZERO Worry", bold: true },
      { color: "#6b7280", text: "included" },
    ],
    subItems: [
      { icon: { name: "check", color: "" }, text: "30 days return" },
      { icon: { name: "warranty", color: "" }, text: "300+ Quality checks" },
    ],
  },
};

describe("CarCardV2", () => {
  describe("Rendering", () => {
    it("should render the component", () => {
      const { container } = render(<CarCardV2 {...defaultProps} />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("should render skeleton when isLoading is true", () => {
      render(<CarCardV2 {...defaultProps} isLoading={true} />);
      expect(screen.getByTestId("car-card-v2-skeleton")).toBeInTheDocument();
      expect(
        screen.queryByText("2019 Mercedes-Benz C-Class Cabriolet"),
      ).not.toBeInTheDocument();
    });

    it("should render skeleton overlay on top of card when showOverlay is true", () => {
      render(<CarCardV2 {...defaultProps} showOverlay={true} />);
      expect(screen.getByTestId("car-card-v2-skeleton")).toBeInTheDocument();
      expect(
        screen.getByText("2019 Mercedes-Benz C-Class Cabriolet"),
      ).toBeInTheDocument();
    });

    it("should render title", () => {
      render(<CarCardV2 {...defaultProps} />);
      expect(
        screen.getByText("2019 Mercedes-Benz C-Class Cabriolet"),
      ).toBeInTheDocument();
    });

    it("should render subtitle when provided", () => {
      render(<CarCardV2 {...defaultProps} />);
      expect(screen.getByText("FLUIDIC 1.6 VTVT EX")).toBeInTheDocument();
    });

    it("should not render subtitle when not provided", () => {
      const props = { ...defaultProps, subtitle: undefined };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("FLUIDIC 1.6 VTVT EX")).not.toBeInTheDocument();
    });

    it("should render specifications", () => {
      render(<CarCardV2 {...defaultProps} />);
      expect(screen.getByText("58,670 km")).toBeInTheDocument();
      expect(screen.getByText("Petrol")).toBeInTheDocument();
      expect(screen.getByText("1st Owner")).toBeInTheDocument();
    });

    it("should render specifications with stroke appearance", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [
          { text: "Premium", variant: "information", stroke: true },
        ],
      };
      render(<CarCardV2 {...props} />);
      expect(screen.getByText("Premium")).toBeInTheDocument();
    });

    it("should not render specifications when carInfoBadges is empty", () => {
      const props = { ...defaultProps, carInfoBadges: [] };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("58,670 km")).not.toBeInTheDocument();
    });

    it("should render price from listingPrice.display", () => {
      render(<CarCardV2 {...defaultProps} />);
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render discountData.items with styling", () => {
      render(<CarCardV2 {...defaultProps} />);
      expect(screen.getByText("Save ₹50,000")).toBeInTheDocument();
      expect(screen.getByText("vs new car")).toBeInTheDocument();
    });

    it("should not render discount section when discountData.items not provided", () => {
      const props = { ...defaultProps, discountData: undefined };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("Save ₹50,000")).not.toBeInTheDocument();
    });

    it("should render EMI text when provided", () => {
      render(<CarCardV2 {...defaultProps} />);
      expect(screen.getByText("EMI ₹7,879/mo")).toBeInTheDocument();
    });

    it("should not render EMI text when not provided", () => {
      const props = { ...defaultProps, emiDetails: undefined };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("EMI ₹7,879/mo")).not.toBeInTheDocument();
    });

    it("should render sub items", () => {
      const { container } = render(<CarCardV2 {...defaultProps} />);
      expect(container.textContent).toContain("30 days return");
      expect(container.textContent).toContain("300+ Quality checks");
    });
  });

  describe("Badges", () => {
    it("should render corner badge when carTag is provided", () => {
      render(<CarCardV2 {...defaultProps} />);
      expect(screen.getByText("Recommended")).toBeInTheDocument();
    });

    it("should not render corner badge when carTag is missing", () => {
      const props = { ...defaultProps, carTag: undefined };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("Recommended")).not.toBeInTheDocument();
    });

    it("should render elite badge when carCategory is provided", () => {
      render(<CarCardV2 {...defaultProps} />);
      const eliteBadge = screen
        .getAllByRole("img")
        .find((img) => img.getAttribute("alt") === "Elite");
      expect(eliteBadge).toBeInTheDocument();
    });

    it("should not render elite badge when carCategory is missing", () => {
      const props = { ...defaultProps, carCategory: undefined };
      render(<CarCardV2 {...props} />);
      const eliteBadge = screen
        .queryAllByRole("img")
        .find((img) => img.getAttribute("alt") === "Elite");
      expect(eliteBadge).toBeUndefined();
    });

    it("should render business tag when provided", () => {
      render(<CarCardV2 {...defaultProps} />);
      const businessButton = screen.getByLabelText(/Cars24 Owned Stock/i);
      expect(businessButton).toBeInTheDocument();
    });

    it("should not render business tag when missing", () => {
      const props = { ...defaultProps, businessTag: undefined };
      render(<CarCardV2 {...props} />);
      const businessButton = screen.queryByLabelText(/Cars24 Owned Stock/i);
      expect(businessButton).not.toBeInTheDocument();
    });

    it("should render USP badge when provided", () => {
      const props = {
        ...defaultProps,
        usp: {
          text: "Top Model",
          color: "#FF0000",
          icon: { name: "star", color: "" },
        },
      };
      render(<CarCardV2 {...props} />);
      expect(screen.getByText("Top Model")).toBeInTheDocument();
    });

    it("should not render USP badge when missing", () => {
      const props = { ...defaultProps, usp: undefined };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("Top Model")).not.toBeInTheDocument();
    });
  });

  describe("Wishlist", () => {
    it("should render wishlist button", () => {
      render(<CarCardV2 {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when not wishlisted", () => {
      render(<CarCardV2 {...defaultProps} isWishlisted={false} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when wishlisted", () => {
      render(<CarCardV2 {...defaultProps} isWishlisted={true} />);
      const wishlistButton = screen.getByLabelText(/remove from wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should call onWishlistClick when wishlist button is clicked", () => {
      const onWishlistClick = jest.fn();
      render(<CarCardV2 {...defaultProps} onWishlistClick={onWishlistClick} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(onWishlistClick).toHaveBeenCalledTimes(1);
    });

    it("should stop propagation when wishlist button is clicked", () => {
      const onCardClick = jest.fn();
      const onWishlistClick = jest.fn();
      render(
        <CarCardV2
          {...defaultProps}
          onCardClick={onCardClick}
          onWishlistClick={onWishlistClick}
        />,
      );
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(onWishlistClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should hide wishlist icon when showWishlistIcon is false", () => {
      render(<CarCardV2 {...defaultProps} showWishlistIcon={false} />);
      const wishlistButton = screen.queryByLabelText(/add to wishlist/i);
      expect(wishlistButton).not.toBeInTheDocument();
    });

    it("should show wishlist icon by default", () => {
      render(<CarCardV2 {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("should trap overlay clicks and not bubble to card click handler", () => {
      const onCardClick = jest.fn();
      render(
        <CarCardV2
          {...defaultProps}
          showOverlay={true}
          onCardClick={onCardClick}
        />,
      );

      fireEvent.click(screen.getByTestId("car-card-v2-skeleton"));
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should call onCardClick when card is clicked", () => {
      const onCardClick = jest.fn();
      const { container } = render(
        <CarCardV2 {...defaultProps} onCardClick={onCardClick} />,
      );
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(onCardClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).toHaveBeenCalledWith(expect.any(Object));
    });

    it("should call onEmiClick when EMI button is clicked", () => {
      const onEmiClick = jest.fn();
      render(<CarCardV2 {...defaultProps} onEmiClick={onEmiClick} />);
      const emiButton = screen.getByLabelText(/EMI details/i);
      fireEvent.click(emiButton);
      expect(onEmiClick).toHaveBeenCalledTimes(1);
    });

    it("should stop propagation when EMI button is clicked", () => {
      const onCardClick = jest.fn();
      const onEmiClick = jest.fn();
      render(
        <CarCardV2
          {...defaultProps}
          onCardClick={onCardClick}
          onEmiClick={onEmiClick}
        />,
      );
      const emiButton = screen.getByLabelText(/EMI details/i);
      fireEvent.click(emiButton);
      expect(onEmiClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should call onBusinessTagClick when business tag is clicked", () => {
      const onBusinessTagClick = jest.fn();
      render(
        <CarCardV2 {...defaultProps} onBusinessTagClick={onBusinessTagClick} />,
      );
      const businessButton = screen.getByLabelText(/Cars24 Owned Stock/i);
      fireEvent.click(businessButton);
      expect(onBusinessTagClick).toHaveBeenCalledTimes(1);
      expect(onBusinessTagClick).toHaveBeenCalledWith(defaultProps.businessTag);
    });

    it("should call onAssuranceClick when assurance button is clicked", () => {
      const onAssuranceClick = jest.fn();
      const props = { ...defaultProps, onAssuranceClick };
      render(<CarCardV2 {...props} />);
      const assuranceButton = screen
        .getByText(/ZERO Worry/i)
        .closest(".cursor-pointer");
      fireEvent.click(assuranceButton!);
      expect(onAssuranceClick).toHaveBeenCalledTimes(1);
      expect(onAssuranceClick).toHaveBeenCalledWith(defaultProps.assurance);
    });

    it("should stop propagation when assurance button is clicked", () => {
      const onCardClick = jest.fn();
      const onAssuranceClick = jest.fn();
      const props = { ...defaultProps, onCardClick, onAssuranceClick };
      render(<CarCardV2 {...props} />);
      const assuranceButton = screen
        .getByText(/ZERO Worry/i)
        .closest(".cursor-pointer");
      fireEvent.click(assuranceButton!);
      expect(onAssuranceClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should call onDiscountDataClick when discount item is clicked", () => {
      const onDiscountDataClick = jest.fn();
      render(
        <CarCardV2
          {...defaultProps}
          onDiscountDataClick={onDiscountDataClick}
        />,
      );
      const discountButton = screen.getByLabelText(/Save ₹50,000 details/i);
      fireEvent.click(discountButton);
      expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
      expect(onDiscountDataClick).toHaveBeenCalledWith(
        expect.any(Object),
        defaultProps.discountData?.items?.[0],
      );
    });

    it("should stop propagation when discount item is clicked", () => {
      const onCardClick = jest.fn();
      const onDiscountDataClick = jest.fn();
      render(
        <CarCardV2
          {...defaultProps}
          onCardClick={onCardClick}
          onDiscountDataClick={onDiscountDataClick}
        />,
      );
      const discountButton = screen.getByLabelText(/Save ₹50,000 details/i);
      fireEvent.click(discountButton);
      expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should not have aria-label when onDiscountDataClick is not provided", () => {
      const onCardClick = jest.fn();
      render(<CarCardV2 {...defaultProps} onCardClick={onCardClick} />);
      const discountItem = screen.getByText("Save ₹50,000");
      expect(discountItem).not.toHaveAttribute("aria-label");
      expect(discountItem).not.toHaveClass("cursor-pointer");
      // Click the discount item - should propagate to card
      fireEvent.click(discountItem);
      expect(onCardClick).toHaveBeenCalledTimes(1);
    });

    it("should render discount with underline styling", () => {
      const propsWithUnderline = {
        ...defaultProps,
        discountData: {
          items: [
            {
              color: "#368C61",
              text: "Save ₹50,000",
              bold: true,
              underline: true,
            },
            { color: "grey", text: "vs new car", strikeThrough: true },
          ],
        },
      };
      render(<CarCardV2 {...propsWithUnderline} />);
      const underlinedText = screen.getByText("Save ₹50,000");
      expect(underlinedText).toHaveClass("underline");
      expect(underlinedText).toHaveClass("decoration-dashed");
    });
  });

  describe("Custom Assurance", () => {
    it("should display custom assurance text when provided", () => {
      const props: CarCardV2Props = {
        ...defaultProps,
        assurance: {
          bgColor: ["#fff", "#f0f0f0"],
          image: { url: "https://example.com/icon.png", alt: "" },
          items: [
            { color: "#1f2937", text: "Premium", bold: true },
            { color: "#6b7280", text: "Protection Plan" },
          ],
        },
      };
      render(<CarCardV2 {...props} />);
      expect(screen.getByText(/Premium/i)).toBeInTheDocument();
    });
  });

  describe("AssuranceDetails", () => {
    it("should render assuranceDetails section and pills, and hide assurance strip", () => {
      const onAssuranceDetailsClick = jest.fn();
      const onAssuranceClick = jest.fn();
      const props: CarCardV2Props = {
        ...defaultProps,
        onAssuranceDetailsClick,
        onAssuranceClick,
        assuranceDetails: {
          dashedLine: true,
          separatorIcon: { name: "chevron-right-outline", color: "#0F172B" },
          items: [{ text: "Zero Worry Max", color: "#3C018C", bold: true }],
          subItems: [
            {
              text: "Faridabad",
              color: "#62748E",
              icon: { name: "map-outline", color: "#62748E" },
            },
          ],
          pills: [
            {
              bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
              borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
              icon: { url: "https://example.com/pill.png" },
              content: {
                text: "Lifetime warranty",
                color: "#62748E",
                bold: true,
              },
            },
            // Invalid pill (no content.text) should be filtered out
            {},
          ],
        },
      };

      const { container } = render(<CarCardV2 {...props} />);

      // assuranceDetails branch should render these:
      expect(screen.getByText("Zero Worry Max")).toBeInTheDocument();
      expect(screen.getByText("Faridabad")).toBeInTheDocument();
      expect(screen.getByText("Lifetime warranty")).toBeInTheDocument();
      expect(screen.getAllByTestId("car-card-chip")).toHaveLength(1);
      expect(screen.getByAltText("Lifetime warranty")).toHaveAttribute(
        "src",
        "https://example.com/pill.png",
      );

      // pills section should render overlays pinned to the edges (outside scroll container)
      const pillsScrollContainer = container.querySelector(
        "div.overflow-x-auto",
      ) as HTMLElement | null;
      expect(pillsScrollContainer).toBeInTheDocument();
      expect(pillsScrollContainer).toHaveClass("px-120");

      const leftOverlay = container.querySelector(
        'div[style*="linear-gradient(90deg, #FFF"]',
      ) as HTMLElement | undefined;
      const rightOverlay = container.querySelector(
        'div[style*="linear-gradient(270deg, #FFF"]',
      ) as HTMLElement | undefined;

      expect(leftOverlay).toBeDefined();
      expect(rightOverlay).toBeDefined();

      // Ensure overlays do not scroll with the pills list
      expect(pillsScrollContainer?.contains(leftOverlay!)).toBe(false);
      expect(pillsScrollContainer?.contains(rightOverlay!)).toBe(false);
      expect(pillsScrollContainer?.parentElement).toContainElement(
        leftOverlay!,
      );
      expect(pillsScrollContainer?.parentElement).toContainElement(
        rightOverlay!,
      );

      // separator icon + dashed line should render
      expect(
        container.querySelector("i.chevron-right-outline"),
      ).toBeInTheDocument();
      expect(
        container.querySelector("div.border-t.border-dashed.border-slate-200"),
      ).toBeInTheDocument();

      // assurance strip (defaultProps.assurance) should not render when assuranceDetails is present
      // Use exact match so we don't accidentally match "Zero Worry Max"
      expect(screen.queryByText(/^ZERO Worry$/i)).not.toBeInTheDocument();

      // assuranceDetails click should call dedicated handler
      fireEvent.click(screen.getByText("Zero Worry Max"));
      expect(onAssuranceDetailsClick).toHaveBeenCalledTimes(1);
      expect(onAssuranceDetailsClick).toHaveBeenCalledWith(
        props.assuranceDetails,
      );
      expect(onAssuranceClick).not.toHaveBeenCalled();
    });
  });

  describe("AssuranceDetails showBorder", () => {
    it("should pass showBorder to CarCardChip pills when specified", () => {
      const props: CarCardV2Props = {
        ...defaultProps,
        assuranceDetails: {
          items: [{ text: "Zero Worry Max", color: "#3C018C", bold: true }],
          pills: [
            {
              bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
              borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
              icon: { url: "https://example.com/pill.png" },
              content: {
                text: "Lifetime warranty",
                color: "#62748E",
                bold: true,
              },
              showBorder: false,
            },
          ],
        },
      };

      render(<CarCardV2 {...props} />);
      const chip = screen.getByTestId("car-card-chip");
      expect(chip).toHaveStyle({ border: "none" });
    });

    it("should show border on CarCardChip pills by default when showBorder is not specified", () => {
      const props: CarCardV2Props = {
        ...defaultProps,
        assuranceDetails: {
          items: [{ text: "Zero Worry Max", color: "#3C018C", bold: true }],
          pills: [
            {
              bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
              borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
              icon: { url: "https://example.com/pill.png" },
              content: {
                text: "Lifetime warranty",
                color: "#62748E",
                bold: true,
              },
            },
          ],
        },
      };

      render(<CarCardV2 {...props} />);
      const chip = screen.getByTestId("car-card-chip");
      expect(chip).toHaveStyle({ border: "0.5px solid transparent" });
    });
  });

  describe("SubItems", () => {
    it("should render subItems when provided", () => {
      const { container } = render(<CarCardV2 {...defaultProps} />);
      expect(container.textContent).toContain("30 days return");
      expect(container.textContent).toContain("300+ Quality checks");
    });

    it("should not render subItems section when empty", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: [],
        },
      };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("30 days return")).not.toBeInTheDocument();
    });

    it("should handle undefined subItems", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: undefined,
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });
  });

  describe("CTA Buttons", () => {
    it("should render CTA buttons when provided", () => {
      const cta = [
        {
          text: "View Details",
          redirection: { action: "navigate", data: { url: "/details" } },
        },
        {
          text: "Book Now",
          redirection: { action: "navigate", data: { url: "/book" } },
        },
      ];
      const props = { ...defaultProps, cta };
      render(<CarCardV2 {...props} />);
      expect(screen.getByText("View Details")).toBeInTheDocument();
      expect(screen.getByText("Book Now")).toBeInTheDocument();
    });

    it("should call onCtaClick when CTA button is clicked", () => {
      const onCtaClick = jest.fn();
      const cta = [
        {
          text: "View Details",
          redirection: { action: "navigate", data: { url: "/details" } },
        },
      ];
      const props = { ...defaultProps, cta, onCtaClick };
      render(<CarCardV2 {...props} />);
      const ctaButton = screen.getByText("View Details").closest("div");
      fireEvent.click(ctaButton!);
      expect(onCtaClick).toHaveBeenCalledWith(cta[0], 0);
    });

    it("should stop propagation when CTA button is clicked", () => {
      const onCardClick = jest.fn();
      const onCtaClick = jest.fn();
      const cta = [
        {
          text: "View Details",
          redirection: { action: "navigate", data: { url: "/details" } },
        },
      ];
      const props = { ...defaultProps, cta, onCtaClick, onCardClick };
      render(<CarCardV2 {...props} />);
      const ctaButton = screen.getByText("View Details").closest("div");
      fireEvent.click(ctaButton!);
      expect(onCtaClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should render divider between multiple CTA buttons", () => {
      const cta = [
        {
          text: "View Details",
          redirection: { action: "navigate", data: { url: "/details" } },
        },
        {
          text: "Book Now",
          redirection: { action: "navigate", data: { url: "/book" } },
        },
      ];
      const props = { ...defaultProps, cta };
      const { container } = render(<CarCardV2 {...props} />);
      const dividers = container.querySelectorAll(
        ".w-\\[0\\.5px\\].h-400.bg-slate-200",
      );
      expect(dividers.length).toBeGreaterThan(0);
    });

    it("should not render CTA buttons when cta is empty array", () => {
      const props = { ...defaultProps, cta: [] };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("View Details")).not.toBeInTheDocument();
    });

    it("should not render CTA buttons when cta is undefined", () => {
      const props = { ...defaultProps, cta: undefined };
      render(<CarCardV2 {...props} />);
      expect(screen.queryByText("View Details")).not.toBeInTheDocument();
    });

    it("should not call onCtaClick when disabled CTA button is clicked", () => {
      const onCtaClick = jest.fn();
      const cta = [
        {
          text: "View Details",
          disabled: true,
          redirection: { action: "navigate", data: { url: "/details" } },
        },
      ];
      const props = { ...defaultProps, cta, onCtaClick };
      render(<CarCardV2 {...props} />);
      const ctaButton = screen.getByText("View Details").closest("div");
      fireEvent.click(ctaButton!);
      expect(onCtaClick).not.toHaveBeenCalled();
    });

    it("should handle LinkButton click event for disabled button", () => {
      const onCtaClick = jest.fn();
      const cta = [
        {
          text: "View Details",
          disabled: true,
          redirection: { action: "navigate", data: { url: "/details" } },
        },
      ];
      const props = { ...defaultProps, cta, onCtaClick };
      render(<CarCardV2 {...props} />);

      // Find the actual link button element
      const linkButton = screen.getByText("View Details");
      fireEvent.click(linkButton);

      expect(onCtaClick).not.toHaveBeenCalled();
    });

    it("should call preventDefault and stopPropagation on LinkButton click", () => {
      const onCtaClick = jest.fn();
      const cta = [
        {
          text: "View Details",
          disabled: false,
          redirection: { action: "navigate", data: { url: "/details" } },
        },
      ];
      const props = { ...defaultProps, cta, onCtaClick };
      render(<CarCardV2 {...props} />);

      // Find the CTA button and click it
      const ctaButton = screen.getByText("View Details");
      const ctaContainer = ctaButton.closest("div");

      fireEvent.click(ctaContainer!);

      expect(onCtaClick).toHaveBeenCalledTimes(1);
      expect(onCtaClick).toHaveBeenCalledWith(cta[0], 0);
    });
  });

  describe("Theme", () => {
    it("should apply light theme by default", () => {
      const { container } = render(<CarCardV2 {...defaultProps} />);
      expect(container.firstChild).toHaveClass("bg-white");
    });

    it("should render with dark theme when specified", () => {
      const { container } = render(
        <CarCardV2 {...defaultProps} theme="dark" />,
      );
      expect(container).toBeInTheDocument();
    });
  });

  describe("ImageLoader", () => {
    it("should use custom ImageLoader component when provided", () => {
      const CustomImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <div data-testid="custom-image-loader" className={className}>
          {alt} - {src}
        </div>
      );

      render(<CarCardV2 {...defaultProps} ImageLoader={CustomImageLoader} />);
      const customLoaders = screen.getAllByTestId("custom-image-loader");
      expect(customLoaders.length).toBeGreaterThan(0);
    });

    it("should use default img tag when ImageLoader is not provided", () => {
      render(<CarCardV2 {...defaultProps} />);
      const images = screen.getAllByRole("img");
      expect(images.length).toBeGreaterThan(0);
    });

    it("should use ImageLoader with empty image URL fallback", () => {
      const CustomImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <div data-testid="custom-image-loader" className={className}>
          {alt} - {src || "empty"}
        </div>
      );

      const props = {
        ...defaultProps,
        listingImage: {
          url: "",
          alt: "Test",
        },
        ImageLoader: CustomImageLoader,
      };
      render(<CarCardV2 {...props} />);
      const customLoaders = screen.getAllByTestId("custom-image-loader");
      expect(customLoaders.length).toBeGreaterThan(0);
    });

    it("should render default img with empty listingImage url", () => {
      const props = {
        ...defaultProps,
        listingImage: {
          url: "",
          alt: "Test Car",
        },
        ImageLoader: undefined,
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });
  });

  describe("Faded Overlay", () => {
    it("should render faded overlay when faded is true", () => {
      const { container } = render(
        <CarCardV2 {...defaultProps} faded={true} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).toBeInTheDocument();
      // default branch (no assuranceDetails) uses 18.625rem
      expect(fadedOverlay).toHaveClass("h-[18.625rem]");
    });

    it("should not render faded overlay when faded is false", () => {
      const { container } = render(
        <CarCardV2 {...defaultProps} faded={false} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });

    it("should not render faded overlay by default", () => {
      const { container } = render(<CarCardV2 {...defaultProps} />);
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });

    it("should use taller faded overlay when assuranceDetails is present", () => {
      const props = {
        ...defaultProps,
        assuranceDetails: {
          dashedLine: true,
          separatorIcon: { name: "chevron-right-outline", color: "#0F172B" },
          items: [{ text: "Zero Worry Max", color: "#3C018C", bold: true }],
          pills: [
            {
              bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
              borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
              icon: { url: "https://example.com/pill.png" },
              content: {
                text: "Lifetime warranty",
                color: "#62748E",
                bold: true,
              },
            },
          ],
        },
      };
      const { container } = render(<CarCardV2 {...props} faded={true} />);
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).toBeInTheDocument();
      expect(fadedOverlay).toHaveClass("h-[20.25rem]");
    });
  });

  describe("Deep Link", () => {
    it("should render as anchor tag when deepLinkUrl is provided", () => {
      const props = { ...defaultProps, deepLinkUrl: "https://example.com/car" };
      const { container } = render(<CarCardV2 {...props} />);
      const anchor = container.querySelector("a");
      expect(anchor).toBeInTheDocument();
      expect(anchor).toHaveAttribute("href", "https://example.com/car");
    });

    it("should render as div when deepLinkUrl is not provided", () => {
      const { container } = render(<CarCardV2 {...defaultProps} />);
      expect(container.querySelector("a")).not.toBeInTheDocument();
      expect(container.firstChild?.nodeName).toBe("DIV");
    });
  });

  describe("Edge Cases", () => {
    it("should render without onCardClick handler", () => {
      const props = { ...defaultProps, onCardClick: undefined };
      const { container } = render(<CarCardV2 {...props} />);
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(container).toBeInTheDocument();
    });

    it("should render without onWishlistClick handler", () => {
      const props = { ...defaultProps, onWishlistClick: undefined };
      render(<CarCardV2 {...props} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should render without onEmiClick handler", () => {
      const props = { ...defaultProps, onEmiClick: undefined };
      render(<CarCardV2 {...props} />);
      const emiButton = screen.getByLabelText(/EMI details/i);
      fireEvent.click(emiButton);
      expect(emiButton).toBeInTheDocument();
    });

    it("should render without platformImage", () => {
      const props = { ...defaultProps, platformImage: undefined };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render without assurance", () => {
      const props = { ...defaultProps, assurance: undefined };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
      expect(screen.queryByText("ZERO Worry")).not.toBeInTheDocument();
    });

    it("should render assurance section without bgColor", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          bgColor: undefined,
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render assurance without image", () => {
      const props = {
        ...defaultProps,
        assurance: {
          items: [{ color: "#1f2937", text: "Test", bold: true }],
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render assurance without items", () => {
      const props = {
        ...defaultProps,
        assurance: {
          bgColor: ["#fff"],
          image: { url: "https://example.com/icon.png", alt: "" },
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render carInfoBadges with empty variant", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [{ text: "Badge", variant: "", stroke: false }],
      };
      render(<CarCardV2 {...props} />);
      expect(screen.getByText("Badge")).toBeInTheDocument();
    });

    it("should render with minimal required props", () => {
      const minimalProps: CarCardV2Props = {
        title: "Test Car",
        listingPrice: { display: "₹5.00 lakh" },
        listingImage: { url: "https://example.com/car.jpg" },
      };
      const { container } = render(<CarCardV2 {...minimalProps} />);
      expect(container).toBeInTheDocument();
      expect(screen.getByText("Test Car")).toBeInTheDocument();
      expect(screen.getByText("₹5.00 lakh")).toBeInTheDocument();
    });

    it("should use empty string fallback when platformImage.url is empty", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "", alt: "Platform" },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const platformImg = container.querySelector('img[alt="Platform"]');
      expect(platformImg).toHaveAttribute("src", "");
    });

    it("should use empty string fallback when carCategory.url is empty", () => {
      const props = {
        ...defaultProps,
        carCategory: { url: "", alt: "Category" },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const categoryImg = container.querySelector('img[alt="Category"]');
      expect(categoryImg).toHaveAttribute("src", "");
    });

    it("should use fallback alt for platformImage when alt is empty", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "https://example.com/platform.png", alt: "" },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const platformImg = container.querySelector(
        'img[src="https://example.com/platform.png"]',
      );
      expect(platformImg).toHaveAttribute("alt", "");
    });

    it("should use title as fallback alt for listingImage when alt is empty", () => {
      const props = {
        ...defaultProps,
        listingImage: { url: "https://example.com/car.jpg", alt: "" },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const carImg = container.querySelector(
        'img[src="https://example.com/car.jpg"]',
      );
      expect(carImg).toHaveAttribute("alt", defaultProps.title);
    });

    it("should use fallback variant for carTag when variant is empty", () => {
      const props = {
        ...defaultProps,
        carTag: { displayText: "Test Badge", variant: "", icon: "star" },
      };
      render(<CarCardV2 {...props} />);
      expect(screen.getByText("Test Badge")).toBeInTheDocument();
    });

    it("should use fallback alt for carCategory when alt is empty", () => {
      const props = {
        ...defaultProps,
        carCategory: { url: "https://example.com/category.png", alt: "" },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const categoryImg = container.querySelector(
        'img[src="https://example.com/category.png"]',
      );
      expect(categoryImg).toHaveAttribute("alt", "");
    });

    it("should use fallback alt for businessTag when alt is empty", () => {
      const props = {
        ...defaultProps,
        businessTag: {
          key: "GS",
          media: { url: "https://example.com/tag.png", alt: "" },
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const tagImg = container.querySelector(
        'img[src="https://example.com/tag.png"]',
      );
      expect(tagImg).toHaveAttribute("alt", "");
      expect(tagImg).toHaveAttribute("aria-label", "");
    });

    it("should use ImageLoader with listingImage alt fallback to title", () => {
      const CustomImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <div
          data-testid="custom-image-loader"
          className={className}
          data-alt={alt}
        >
          {src}
        </div>
      );

      const props = {
        ...defaultProps,
        listingImage: { url: "https://example.com/car.jpg", alt: "" },
        ImageLoader: CustomImageLoader,
      };
      render(<CarCardV2 {...props} />);
      const loaders = screen.getAllByTestId("custom-image-loader");
      // Find the listing image loader (it should contain the car.jpg URL)
      const listingImageLoader = loaders.find((loader) =>
        loader.textContent?.includes("car.jpg"),
      );
      expect(listingImageLoader).toHaveAttribute(
        "data-alt",
        defaultProps.title,
      );
    });

    it("should handle ImageLoader wrapper className concatenation", () => {
      const CustomImageLoader = ({
        src,
        alt,
      }: {
        src: string;
        alt: string;
      }) => <img data-testid="custom-loader-img" src={src} alt={alt} />;

      const props = {
        ...defaultProps,
        listingImage: { url: "https://example.com/car.jpg", alt: "Car" },
        platformImage: {
          url: "https://example.com/platform.jpg",
          alt: "Platform",
        },
        ImageLoader: CustomImageLoader,
      };

      const { container } = render(<CarCardV2 {...props} />);

      // Verify relative wrapper divs exist for ImageLoader
      const relativeDivs = container.querySelectorAll("div.relative");
      expect(relativeDivs.length).toBeGreaterThan(0);

      // Verify the ImageLoader is being used
      const loaderImgs = screen.getAllByTestId("custom-loader-img");
      expect(loaderImgs.length).toBeGreaterThan(0);
    });

    it("should use fallback for carTag displayText and icon when empty", () => {
      const props = {
        ...defaultProps,
        carTag: { displayText: "", variant: "primary", icon: "" },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should use empty fallback for businessTag.media.url", () => {
      const props = {
        ...defaultProps,
        businessTag: {
          key: "GS",
          media: { url: "", alt: "Tag" },
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const tagImg = container.querySelector('img[alt="Tag"]');
      expect(tagImg).toHaveAttribute("src", "");
    });

    it("should use fallbacks for usp with empty values", () => {
      const props = {
        ...defaultProps,
        usp: {
          text: "",
          color: "",
          icon: { name: "", color: "" },
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render USP badge with bgColor gradient when provided", () => {
      const props = {
        ...defaultProps,
        usp: {
          text: "Top Model",
          color: "#368C61",
          icon: { name: "star", color: "" },
          bgColor: ["#FFFFFF", "#F0FDF4"],
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const uspBadge = container.querySelector(
        '[style*="linear-gradient(to right, #FFFFFF, #F0FDF4)"]',
      );
      expect(uspBadge).toBeInTheDocument();
    });

    it("should use color fallback for USP badge when bgColor is not provided", () => {
      const props = {
        ...defaultProps,
        usp: {
          text: "Top Model",
          color: "#FF0000",
          icon: { name: "star", color: "" },
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const uspBadge = container.querySelector(
        '[style*="linear-gradient(to right, #ffffff, #FF00001A)"]',
      );
      expect(uspBadge).toBeInTheDocument();
    });

    it("should render USP badge without bgColor", () => {
      const props = {
        ...defaultProps,
        usp: {
          text: "Top Model",
          color: "#368C61",
          icon: { name: "star", color: "" },
          bgColor: undefined,
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should use fallback for badge text when empty", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [{ text: "", variant: "neutral", stroke: false }],
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should use fallback for assurance.image.url when empty", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          image: { url: "", alt: "Assurance" },
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      const assuranceImg = container.querySelector('img[alt="Assurance"]');
      expect(assuranceImg).toHaveAttribute("src", "");
    });

    it("should use fallbacks for assurance subItems with empty values", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: [
            { icon: { name: "", color: "" }, text: "" },
            { icon: { name: "check", color: "#000" }, text: "Valid" },
          ],
        },
      };
      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render all ImageContainer usages with ImageLoader", () => {
      // This test ensures all ImageContainer branches are covered
      const CustomImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <img
          data-testid="custom-loader-img"
          src={src}
          alt={alt}
          className={className}
        />
      );

      const props = {
        ...defaultProps,
        platformImage: {
          url: "https://example.com/platform.png",
          alt: "Platform",
        },
        assurance: {
          bgColor: ["#fff", "#f0f0f0"],
          image: { url: "https://example.com/icon.png", alt: "Assurance Icon" },
          items: [{ color: "#1f2937", text: "Test", bold: true }],
        },
        businessTag: {
          key: "GS",
          media: {
            url: "https://example.com/business.png",
            alt: "Business",
          },
        },
        ImageLoader: CustomImageLoader,
      };

      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();

      // Verify the ImageLoader is being used for all images
      // Should have: platformImage, listingImage, businessTag, assurance.image
      const loaderImgs = screen.getAllByTestId("custom-loader-img");
      expect(loaderImgs.length).toBe(4);
    });

    it("should use className fallback when containerClassName is undefined with ImageLoader", () => {
      // This test covers the || className branch in ImageContainer
      const CustomImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <img
          data-testid="custom-loader-img"
          src={src}
          alt={alt}
          className={className}
        />
      );

      const props = {
        ...defaultProps,
        // Assurance image with ImageLoader but no ImageLoader prop will trigger the conditional
        assurance: {
          bgColor: ["#fff", "#f0f0f0"],
          image: { url: "https://example.com/icon.png", alt: "Assurance Icon" },
          items: [{ color: "#1f2937", text: "Test", bold: true }],
        },
        ImageLoader: CustomImageLoader,
      };

      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();

      // Verify the ImageLoader is being used
      const loaderImgs = screen.getAllByTestId("custom-loader-img");
      expect(loaderImgs.length).toBeGreaterThan(0);
    });

    it("should render assurance image without ImageLoader to cover containerClassName fallback", () => {
      // When ImageLoader is undefined, containerClassName becomes undefined and className is used
      const props = {
        ...defaultProps,
        assurance: {
          bgColor: ["#fff", "#f0f0f0"],
          image: { url: "https://example.com/icon.png", alt: "Assurance Icon" },
          items: [{ color: "#1f2937", text: "Test", bold: true }],
        },
        ImageLoader: undefined,
      };

      const { container } = render(<CarCardV2 {...props} />);
      expect(container).toBeInTheDocument();

      // Verify the image is rendered with regular img tag
      const assuranceImg = screen.getByAltText("Assurance Icon");
      expect(assuranceImg).toBeInTheDocument();
    });
  });

  describe("DeepLink URL", () => {
    it("should render as anchor tag when deepLinkUrl is provided", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const { container } = render(
        <CarCardV2 {...defaultProps} deepLinkUrl={deepLinkUrl} />,
      );

      const anchor = container.querySelector("a");
      expect(anchor).toBeInTheDocument();
      expect(anchor).toHaveAttribute("href", deepLinkUrl);
    });

    it("should render as div when deepLinkUrl is not provided", () => {
      const { container } = render(<CarCardV2 {...defaultProps} />);

      const anchor = container.querySelector("a");
      expect(anchor).not.toBeInTheDocument();

      const card = container.firstChild as HTMLElement;
      expect(card.tagName).toBe("DIV");
    });

    it("should render as div when deepLinkUrl is undefined", () => {
      const { container } = render(
        <CarCardV2 {...defaultProps} deepLinkUrl={undefined} />,
      );

      const anchor = container.querySelector("a");
      expect(anchor).not.toBeInTheDocument();
    });

    it("should render as div when deepLinkUrl is empty string", () => {
      const { container } = render(
        <CarCardV2 {...defaultProps} deepLinkUrl="" />,
      );

      const card = container.firstChild as HTMLElement;
      expect(card.tagName).toBe("DIV");
    });

    it("should maintain all functionality when rendered as anchor", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const onCardClick = jest.fn();
      const onWishlistClick = jest.fn();
      const onEmiClick = jest.fn();

      render(
        <CarCardV2
          {...defaultProps}
          deepLinkUrl={deepLinkUrl}
          onCardClick={onCardClick}
          onWishlistClick={onWishlistClick}
          onEmiClick={onEmiClick}
        />,
      );

      // Test wishlist still works
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(onWishlistClick).toHaveBeenCalledTimes(1);

      // Test EMI click still works
      const emiButton = screen.getByLabelText("EMI details");
      fireEvent.click(emiButton);
      expect(onEmiClick).toHaveBeenCalledTimes(1);

      // Test card click still works
      const card = screen.getByRole("article");
      fireEvent.click(card);
      expect(onCardClick).toHaveBeenCalledTimes(1);
    });

    it("should prevent default navigation when wishlist is clicked inside anchor", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const onWishlistClick = jest.fn();

      render(
        <CarCardV2
          {...defaultProps}
          deepLinkUrl={deepLinkUrl}
          onWishlistClick={onWishlistClick}
        />,
      );

      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);

      expect(onWishlistClick).toHaveBeenCalledTimes(1);
    });

    it("should prevent default navigation when discount is clicked inside anchor", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const onDiscountDataClick = jest.fn();

      render(
        <CarCardV2
          {...defaultProps}
          deepLinkUrl={deepLinkUrl}
          onDiscountDataClick={onDiscountDataClick}
        />,
      );

      const discountItem = screen.getByLabelText(/Save ₹50,000 details/i);
      fireEvent.click(discountItem);

      expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
    });

    it("should prevent default navigation when EMI is clicked inside anchor", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const onEmiClick = jest.fn();

      render(
        <CarCardV2
          {...defaultProps}
          deepLinkUrl={deepLinkUrl}
          onEmiClick={onEmiClick}
        />,
      );

      const emiButton = screen.getByLabelText("EMI details");
      fireEvent.click(emiButton);

      expect(onEmiClick).toHaveBeenCalledTimes(1);
    });

    it("should prevent default navigation when business tag is clicked inside anchor", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const onBusinessTagClick = jest.fn();

      render(
        <CarCardV2
          {...defaultProps}
          deepLinkUrl={deepLinkUrl}
          onBusinessTagClick={onBusinessTagClick}
        />,
      );

      const businessTag = screen.getByAltText("Cars24 Owned Stock");
      const businessTagContainer = businessTag.closest(".cursor-pointer");
      fireEvent.click(businessTagContainer!);

      expect(onBusinessTagClick).toHaveBeenCalledTimes(1);
    });

    it("should prevent default navigation when assurance is clicked inside anchor", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const onAssuranceClick = jest.fn();

      render(
        <CarCardV2
          {...defaultProps}
          deepLinkUrl={deepLinkUrl}
          onAssuranceClick={onAssuranceClick}
        />,
      );

      const assuranceButton = screen
        .getByText(/ZERO Worry/i)
        .closest(".cursor-pointer");
      fireEvent.click(assuranceButton!);

      expect(onAssuranceClick).toHaveBeenCalledTimes(1);
    });

    it("should prevent default navigation when CTA button is clicked inside anchor", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const onCtaClick = jest.fn();
      const propsWithCta = {
        ...defaultProps,
        cta: [
          {
            text: "View Details",
            redirection: { action: "DEEP_LINK", data: { url: "/car/123" } },
            disabled: false,
          },
        ],
      };

      render(
        <CarCardV2
          {...propsWithCta}
          deepLinkUrl={deepLinkUrl}
          onCtaClick={onCtaClick}
        />,
      );

      const ctaButton = screen.getByText("View Details");
      fireEvent.click(ctaButton.closest("div")!);

      expect(onCtaClick).toHaveBeenCalledTimes(1);
    });
  });
});
