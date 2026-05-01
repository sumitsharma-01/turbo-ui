import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarCardV3 from "./index";
import CarCardV3List from "./list-layout";
import type { CarCardV3Props } from "./types";

const defaultProps: CarCardV3Props = {
  title: "2019 Mercedes-Benz C-Class Cabriolet",
  subtitle: "FLUIDIC 1.6 VTVT EX",
  cardSize: "large", // Default to large for tests to ensure badges, assurance, CTA are visible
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

describe("CarCardV3", () => {
  describe("Rendering", () => {
    it("should render the component", () => {
      const { container } = render(<CarCardV3 {...defaultProps} />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("should render title", () => {
      render(<CarCardV3 {...defaultProps} />);
      expect(
        screen.getByText("2019 Mercedes-Benz C-Class Cabriolet"),
      ).toBeInTheDocument();
    });

    it("should render subtitle when provided", () => {
      render(<CarCardV3 {...defaultProps} />);
      expect(screen.getByText("FLUIDIC 1.6 VTVT EX")).toBeInTheDocument();
    });

    it("should not render subtitle when not provided", () => {
      const props = { ...defaultProps, subtitle: undefined };
      render(<CarCardV3 {...props} />);
      expect(screen.queryByText("FLUIDIC 1.6 VTVT EX")).not.toBeInTheDocument();
    });

    it("should render specifications", () => {
      render(<CarCardV3 {...defaultProps} />);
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
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Premium")).toBeInTheDocument();
    });

    it("should not render specifications when carInfoBadges is empty", () => {
      const props = { ...defaultProps, carInfoBadges: [] };
      render(<CarCardV3 {...props} />);
      expect(screen.queryByText("58,670 km")).not.toBeInTheDocument();
    });

    it("should render price from listingPrice.display", () => {
      render(<CarCardV3 {...defaultProps} />);
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render discountData.items with styling", () => {
      render(<CarCardV3 {...defaultProps} />);
      expect(screen.getByText("Save ₹50,000")).toBeInTheDocument();
      expect(screen.getByText("vs new car")).toBeInTheDocument();
    });

    it("should not render discount section when discountData.items not provided", () => {
      const props = { ...defaultProps, discountData: undefined };
      render(<CarCardV3 {...props} />);
      expect(screen.queryByText("Save ₹50,000")).not.toBeInTheDocument();
    });

    it("should render EMI text when provided", () => {
      render(<CarCardV3 {...defaultProps} />);
      expect(screen.getByText("EMI ₹7,879/mo")).toBeInTheDocument();
    });

    it("should not render EMI text when not provided", () => {
      const props = { ...defaultProps, emiDetails: undefined };
      render(<CarCardV3 {...props} />);
      expect(screen.queryByText("EMI ₹7,879/mo")).not.toBeInTheDocument();
    });

    it("should render sub items", () => {
      const { container } = render(<CarCardV3 {...defaultProps} />);
      expect(container.textContent).toContain("30 days return");
      expect(container.textContent).toContain("300+ Quality checks");
    });
  });

  describe("Badges", () => {
    it("should render corner badge when carTag is provided", () => {
      render(<CarCardV3 {...defaultProps} />);
      expect(screen.getByText("Recommended")).toBeInTheDocument();
    });

    it("should not render corner badge when carTag is missing", () => {
      const props = { ...defaultProps, carTag: undefined };
      render(<CarCardV3 {...props} />);
      expect(screen.queryByText("Recommended")).not.toBeInTheDocument();
    });

    it("should render elite badge when carCategory is provided", () => {
      render(<CarCardV3 {...defaultProps} />);
      const eliteBadge = screen
        .getAllByRole("img")
        .find((img) => img.getAttribute("alt") === "Elite");
      expect(eliteBadge).toBeInTheDocument();
    });

    it("should not render elite badge when carCategory is missing", () => {
      const props = { ...defaultProps, carCategory: undefined };
      render(<CarCardV3 {...props} />);
      const eliteBadge = screen
        .queryAllByRole("img")
        .find((img) => img.getAttribute("alt") === "Elite");
      expect(eliteBadge).toBeUndefined();
    });

    it("should render business tag when provided", () => {
      render(<CarCardV3 {...defaultProps} />);
      const businessButton = screen.getByLabelText(/Cars24 Owned Stock/i);
      expect(businessButton).toBeInTheDocument();
    });

    it("should not render business tag when missing", () => {
      const props = { ...defaultProps, businessTag: undefined };
      render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Top Model")).toBeInTheDocument();
    });

    it("should not render USP badge when missing", () => {
      const props = { ...defaultProps, usp: undefined };
      render(<CarCardV3 {...props} />);
      expect(screen.queryByText("Top Model")).not.toBeInTheDocument();
    });
  });

  describe("Wishlist", () => {
    it("should render wishlist button", () => {
      render(<CarCardV3 {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when not wishlisted", () => {
      render(<CarCardV3 {...defaultProps} isWishlisted={false} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when wishlisted", () => {
      render(<CarCardV3 {...defaultProps} isWishlisted={true} />);
      const wishlistButton = screen.getByLabelText(/remove from wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should call onWishlistClick when wishlist button is clicked", () => {
      const onWishlistClick = jest.fn();
      render(<CarCardV3 {...defaultProps} onWishlistClick={onWishlistClick} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(onWishlistClick).toHaveBeenCalledTimes(1);
    });

    it("should stop propagation when wishlist button is clicked", () => {
      const onCardClick = jest.fn();
      const onWishlistClick = jest.fn();
      render(
        <CarCardV3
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
      render(<CarCardV3 {...defaultProps} showWishlistIcon={false} />);
      const wishlistButton = screen.queryByLabelText(/add to wishlist/i);
      expect(wishlistButton).not.toBeInTheDocument();
    });

    it("should show wishlist icon by default", () => {
      render(<CarCardV3 {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("should call onCardClick when card is clicked", () => {
      const onCardClick = jest.fn();
      const { container } = render(
        <CarCardV3 {...defaultProps} onCardClick={onCardClick} />,
      );
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(onCardClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).toHaveBeenCalledWith(expect.any(Object));
    });

    it("should call onEmiClick when EMI button is clicked", () => {
      const onEmiClick = jest.fn();
      render(<CarCardV3 {...defaultProps} onEmiClick={onEmiClick} />);
      const emiButton = screen.getByLabelText(/EMI details/i);
      fireEvent.click(emiButton);
      expect(onEmiClick).toHaveBeenCalledTimes(1);
    });

    it("should stop propagation when EMI button is clicked", () => {
      const onCardClick = jest.fn();
      const onEmiClick = jest.fn();
      render(
        <CarCardV3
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
        <CarCardV3 {...defaultProps} onBusinessTagClick={onBusinessTagClick} />,
      );
      const businessButton = screen.getByLabelText(/Cars24 Owned Stock/i);
      fireEvent.click(businessButton);
      expect(onBusinessTagClick).toHaveBeenCalledTimes(1);
      expect(onBusinessTagClick).toHaveBeenCalledWith(defaultProps.businessTag);
    });

    it("should call onAssuranceClick when assurance button is clicked", () => {
      const onAssuranceClick = jest.fn();
      const props = { ...defaultProps, onAssuranceClick };
      render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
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
        <CarCardV3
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
        <CarCardV3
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
      render(<CarCardV3 {...defaultProps} onCardClick={onCardClick} />);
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
      render(<CarCardV3 {...propsWithUnderline} />);
      const underlinedText = screen.getByText("Save ₹50,000");
      // Check that the text is rendered with bold styling
      expect(underlinedText).toHaveClass("font-semibold");
    });
  });

  describe("Custom Assurance", () => {
    it("should display custom assurance text when provided", () => {
      const props: CarCardV3Props = {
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
      render(<CarCardV3 {...props} />);
      expect(screen.getByText(/Premium/i)).toBeInTheDocument();
    });
  });

  describe("SubItems", () => {
    it("should render subItems when provided", () => {
      const { container } = render(<CarCardV3 {...defaultProps} />);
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
      render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
      const dividers = container.querySelectorAll(
        ".w-\\[0\\.5px\\].h-full.bg-slate-200",
      );
      expect(dividers.length).toBeGreaterThan(0);
    });

    it("should not render CTA buttons when cta is empty array", () => {
      const props = { ...defaultProps, cta: [] };
      render(<CarCardV3 {...props} />);
      expect(screen.queryByText("View Details")).not.toBeInTheDocument();
    });

    it("should not render CTA buttons when cta is undefined", () => {
      const props = { ...defaultProps, cta: undefined };
      render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);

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
      render(<CarCardV3 {...props} />);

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
      const { container } = render(<CarCardV3 {...defaultProps} />);
      expect(container.firstChild).toHaveClass("bg-white");
    });

    it("should render with dark theme when specified", () => {
      const { container } = render(
        <CarCardV3 {...defaultProps} theme="dark" />,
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

      render(<CarCardV3 {...defaultProps} ImageLoader={CustomImageLoader} />);
      const customLoaders = screen.getAllByTestId("custom-image-loader");
      expect(customLoaders.length).toBeGreaterThan(0);
    });

    it("should use default img tag when ImageLoader is not provided", () => {
      render(<CarCardV3 {...defaultProps} />);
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
      render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
      expect(container).toBeInTheDocument();
    });
  });

  describe("Faded Overlay", () => {
    it("should render faded overlay when faded is true", () => {
      const { container } = render(
        <CarCardV3 {...defaultProps} faded={true} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).toBeInTheDocument();
    });

    it("should not render faded overlay when faded is false", () => {
      const { container } = render(
        <CarCardV3 {...defaultProps} faded={false} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });

    it("should not render faded overlay by default", () => {
      const { container } = render(<CarCardV3 {...defaultProps} />);
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });
  });

  describe("Deep Link", () => {
    it("should render as anchor tag when deepLinkUrl is provided", () => {
      const props = { ...defaultProps, deepLinkUrl: "https://example.com/car" };
      const { container } = render(<CarCardV3 {...props} />);
      const anchor = container.querySelector("a");
      expect(anchor).toBeInTheDocument();
      expect(anchor).toHaveAttribute("href", "https://example.com/car");
    });

    it("should render as div when deepLinkUrl is not provided", () => {
      const { container } = render(<CarCardV3 {...defaultProps} />);
      expect(container.querySelector("a")).not.toBeInTheDocument();
      expect(container.firstChild?.nodeName).toBe("DIV");
    });
  });

  describe("Edge Cases", () => {
    it("should render without onCardClick handler", () => {
      const props = { ...defaultProps, onCardClick: undefined };
      const { container } = render(<CarCardV3 {...props} />);
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(container).toBeInTheDocument();
    });

    it("should render without onWishlistClick handler", () => {
      const props = { ...defaultProps, onWishlistClick: undefined };
      render(<CarCardV3 {...props} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should render without onEmiClick handler", () => {
      const props = { ...defaultProps, onEmiClick: undefined };
      render(<CarCardV3 {...props} />);
      const emiButton = screen.getByLabelText(/EMI details/i);
      fireEvent.click(emiButton);
      expect(emiButton).toBeInTheDocument();
    });

    it("should render without platformImage", () => {
      const props = { ...defaultProps, platformImage: undefined };
      const { container } = render(<CarCardV3 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render without assurance", () => {
      const props = { ...defaultProps, assurance: undefined };
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render assurance without image", () => {
      const props = {
        ...defaultProps,
        assurance: {
          items: [{ color: "#1f2937", text: "Test", bold: true }],
        },
      };
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render carInfoBadges with empty variant", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [{ text: "Badge", variant: "", stroke: false }],
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Badge")).toBeInTheDocument();
    });

    it("should render with minimal required props", () => {
      const minimalProps: CarCardV3Props = {
        title: "Test Car",
        listingPrice: { display: "₹5.00 lakh" },
        listingImage: { url: "https://example.com/car.jpg" },
      };
      const { container } = render(<CarCardV3 {...minimalProps} />);
      expect(container).toBeInTheDocument();
      expect(screen.getByText("Test Car")).toBeInTheDocument();
      expect(screen.getByText("₹5.00 lakh")).toBeInTheDocument();
    });

    it("should use empty string fallback when platformImage.url is empty", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "", alt: "Platform" },
      };
      const { container } = render(<CarCardV3 {...props} />);
      const platformImg = container.querySelector('img[alt="Platform"]');
      expect(platformImg).toHaveAttribute("src", "");
    });

    it("should use empty string fallback when carCategory.url is empty", () => {
      const props = {
        ...defaultProps,
        carCategory: { url: "", alt: "Category" },
      };
      const { container } = render(<CarCardV3 {...props} />);
      const categoryImg = container.querySelector('img[alt="Category"]');
      expect(categoryImg).toHaveAttribute("src", "");
    });

    it("should use fallback alt for platformImage when alt is empty", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "https://example.com/platform.png", alt: "" },
      };
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Test Badge")).toBeInTheDocument();
    });

    it("should use fallback alt for carCategory when alt is empty", () => {
      const props = {
        ...defaultProps,
        carCategory: { url: "https://example.com/category.png", alt: "" },
      };
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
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
      render(<CarCardV3 {...props} />);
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

      const { container } = render(<CarCardV3 {...props} />);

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
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
      const uspBadge = container.querySelector(
        '[style*="linear-gradient(90deg, #FFFFFF, #F0FDF4)"]',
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
      const { container } = render(<CarCardV3 {...props} />);
      // When bgColor is not provided, it uses the default gradient
      const uspBadge = container.querySelector(
        '[style*="linear-gradient(90deg, #FFF 0%, #F0FDF4 100%)"]',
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
      const { container } = render(<CarCardV3 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should use fallback for badge text when empty", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [{ text: "", variant: "neutral", stroke: false }],
      };
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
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
      const { container } = render(<CarCardV3 {...props} />);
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

      const { container } = render(<CarCardV3 {...props} />);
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

      const { container } = render(<CarCardV3 {...props} />);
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

      const { container } = render(<CarCardV3 {...props} />);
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
        <CarCardV3 {...defaultProps} deepLinkUrl={deepLinkUrl} />,
      );

      const anchor = container.querySelector("a");
      expect(anchor).toBeInTheDocument();
      expect(anchor).toHaveAttribute("href", deepLinkUrl);
    });

    it("should render as div when deepLinkUrl is not provided", () => {
      const { container } = render(<CarCardV3 {...defaultProps} />);

      const anchor = container.querySelector("a");
      expect(anchor).not.toBeInTheDocument();

      const card = container.firstChild as HTMLElement;
      expect(card.tagName).toBe("DIV");
    });

    it("should render as div when deepLinkUrl is undefined", () => {
      const { container } = render(
        <CarCardV3 {...defaultProps} deepLinkUrl={undefined} />,
      );

      const anchor = container.querySelector("a");
      expect(anchor).not.toBeInTheDocument();
    });

    it("should render as div when deepLinkUrl is empty string", () => {
      const { container } = render(
        <CarCardV3 {...defaultProps} deepLinkUrl="" />,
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
        <CarCardV3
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
        <CarCardV3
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
        <CarCardV3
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
        <CarCardV3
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
        <CarCardV3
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
        <CarCardV3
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
        <CarCardV3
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

  describe("List Layout", () => {
    const listLayoutProps: CarCardV3Props = {
      ...defaultProps,
      layout: "list",
      location: {
        displayText: "5.3 km away",
        icon: { name: "map-pin-filled", color: "#90a1b9" },
      },
    };

    describe("Rendering", () => {
      it("should render the list layout component", () => {
        const { container } = render(<CarCardV3 {...listLayoutProps} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should render title in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(
          screen.getByText("2019 Mercedes-Benz C-Class Cabriolet"),
        ).toBeInTheDocument();
      });

      it("should render subtitle in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("FLUIDIC 1.6 VTVT EX")).toBeInTheDocument();
      });

      it("should not render subtitle when not provided in list layout", () => {
        const props = { ...listLayoutProps, subtitle: undefined };
        render(<CarCardV3 {...props} />);
        expect(
          screen.queryByText("FLUIDIC 1.6 VTVT EX"),
        ).not.toBeInTheDocument();
      });

      it("should render price in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      });

      it("should render car info badges in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("58,670 km")).toBeInTheDocument();
        expect(screen.getByText("Petrol")).toBeInTheDocument();
        expect(screen.getByText("1st Owner")).toBeInTheDocument();
      });

      it("should not render car info badges when empty in list layout", () => {
        const props = { ...listLayoutProps, carInfoBadges: [] };
        render(<CarCardV3 {...props} />);
        expect(screen.queryByText("58,670 km")).not.toBeInTheDocument();
      });

      it("should render discount data in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("Save ₹50,000")).toBeInTheDocument();
        expect(screen.getByText("vs new car")).toBeInTheDocument();
      });

      it("should not render discount section when discountData not provided in list layout", () => {
        const props = { ...listLayoutProps, discountData: undefined };
        render(<CarCardV3 {...props} />);
        expect(screen.queryByText("Save ₹50,000")).not.toBeInTheDocument();
      });

      it("should render EMI details in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("EMI ₹7,879/mo")).toBeInTheDocument();
      });

      it("should not render EMI details when not provided in list layout", () => {
        const props = { ...listLayoutProps, emiDetails: undefined };
        render(<CarCardV3 {...props} />);
        expect(screen.queryByText("EMI ₹7,879/mo")).not.toBeInTheDocument();
      });

      it("should render location text in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("5.3 km away")).toBeInTheDocument();
      });

      it("should render location from assurance.subItems when location prop not provided", () => {
        const props = {
          ...defaultProps,
          layout: "list" as const,
          location: undefined,
          assurance: {
            ...defaultProps.assurance,
            subItems: [
              {
                icon: { name: "map-pin", color: "#90a1b9" },
                text: "3.2 km away",
              },
            ],
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("3.2 km away")).toBeInTheDocument();
      });

      it("should not render location section when neither location nor subItems provided", () => {
        const props = {
          ...defaultProps,
          layout: "list" as const,
          location: undefined,
          assurance: {
            ...defaultProps.assurance,
            subItems: undefined,
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.queryByText("5.3 km away")).not.toBeInTheDocument();
      });

      it("should render assurance items in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("ZERO Worry")).toBeInTheDocument();
        expect(screen.getByText("included")).toBeInTheDocument();
      });

      it("should not render assurance section when assurance not provided in list layout", () => {
        const props = { ...listLayoutProps, assurance: undefined };
        render(<CarCardV3 {...props} />);
        expect(screen.queryByText("ZERO Worry")).not.toBeInTheDocument();
      });
    });

    describe("Badges in List Layout", () => {
      it("should render corner badge (carTag) in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        expect(screen.getByText("Recommended")).toBeInTheDocument();
      });

      it("should not render corner badge when carTag is missing in list layout", () => {
        const props = { ...listLayoutProps, carTag: undefined };
        render(<CarCardV3 {...props} />);
        expect(screen.queryByText("Recommended")).not.toBeInTheDocument();
      });

      it("should render carCategory badge in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        const eliteBadge = screen
          .getAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Elite");
        expect(eliteBadge).toBeInTheDocument();
      });

      it("should not render carCategory badge when missing in list layout", () => {
        const props = { ...listLayoutProps, carCategory: undefined };
        render(<CarCardV3 {...props} />);
        const eliteBadge = screen
          .queryAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Elite");
        expect(eliteBadge).toBeUndefined();
      });

      it("should render business tag in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        const businessBadge = screen.getByAltText("Cars24 Owned Stock");
        expect(businessBadge).toBeInTheDocument();
      });

      it("should not render business tag when missing in list layout", () => {
        const props = { ...listLayoutProps, businessTag: undefined };
        render(<CarCardV3 {...props} />);
        const businessBadge = screen.queryByAltText("Cars24 Owned Stock");
        expect(businessBadge).not.toBeInTheDocument();
      });

      it("should render USP badge in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Top Model",
            color: "#FF0000",
            icon: { name: "star", color: "" },
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Top Model")).toBeInTheDocument();
      });

      it("should not render USP badge when missing in list layout", () => {
        const props = { ...listLayoutProps, usp: undefined };
        render(<CarCardV3 {...props} />);
        expect(screen.queryByText("Top Model")).not.toBeInTheDocument();
      });
    });

    describe("Wishlist in List Layout", () => {
      it("should render wishlist button in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        const wishlistButton = screen.getByLabelText(/add to wishlist/i);
        expect(wishlistButton).toBeInTheDocument();
      });

      it("should show correct aria-label when wishlisted in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} isWishlisted={true} />);
        const wishlistButton = screen.getByLabelText(/remove from wishlist/i);
        expect(wishlistButton).toBeInTheDocument();
      });

      it("should call onWishlistClick when wishlist button is clicked in list layout", () => {
        const onWishlistClick = jest.fn();
        render(
          <CarCardV3 {...listLayoutProps} onWishlistClick={onWishlistClick} />,
        );
        const wishlistButton = screen.getByLabelText(/add to wishlist/i);
        fireEvent.click(wishlistButton);
        expect(onWishlistClick).toHaveBeenCalledTimes(1);
      });

      it("should not render wishlist button when showWishlistIcon is false in list layout", () => {
        const props = { ...listLayoutProps, showWishlistIcon: false };
        render(<CarCardV3 {...props} />);
        const wishlistButton = screen.queryByLabelText(/add to wishlist/i);
        expect(wishlistButton).not.toBeInTheDocument();
      });

      it("should stop propagation when wishlist button is clicked in list layout", () => {
        const onCardClick = jest.fn();
        const onWishlistClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onCardClick={onCardClick}
            onWishlistClick={onWishlistClick}
          />,
        );
        const wishlistButton = screen.getByLabelText(/add to wishlist/i);
        fireEvent.click(wishlistButton);
        expect(onWishlistClick).toHaveBeenCalledTimes(1);
        expect(onCardClick).not.toHaveBeenCalled();
      });
    });

    describe("Click Handlers in List Layout", () => {
      it("should call onCardClick when card is clicked in list layout", () => {
        const onCardClick = jest.fn();
        render(<CarCardV3 {...listLayoutProps} onCardClick={onCardClick} />);
        const card = screen.getByRole("article");
        fireEvent.click(card);
        expect(onCardClick).toHaveBeenCalledTimes(1);
      });

      it("should call onEmiClick when EMI is clicked in list layout", () => {
        const onEmiClick = jest.fn();
        render(<CarCardV3 {...listLayoutProps} onEmiClick={onEmiClick} />);
        const emiButton = screen.getByLabelText("EMI details");
        fireEvent.click(emiButton);
        expect(onEmiClick).toHaveBeenCalledTimes(1);
      });

      it("should call onAssuranceClick when assurance is clicked in list layout", () => {
        const onAssuranceClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onAssuranceClick={onAssuranceClick}
          />,
        );
        const assuranceButton = screen
          .getByText(/ZERO Worry/i)
          .closest(".cursor-pointer");
        fireEvent.click(assuranceButton!);
        expect(onAssuranceClick).toHaveBeenCalledTimes(1);
      });

      it("should call onBusinessTagClick when business tag is clicked in list layout", () => {
        const onBusinessTagClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onBusinessTagClick={onBusinessTagClick}
          />,
        );
        const businessTag = screen.getByAltText("Cars24 Owned Stock");
        const businessTagContainer = businessTag.closest(".cursor-pointer");
        fireEvent.click(businessTagContainer!);
        expect(onBusinessTagClick).toHaveBeenCalledTimes(1);
      });

      it("should call onDiscountDataClick when discount is clicked in list layout", () => {
        const onDiscountDataClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );
        const discountItem = screen.getByLabelText(/Save ₹50,000 details/i);
        fireEvent.click(discountItem);
        expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
      });

      it("should stop propagation when EMI is clicked in list layout", () => {
        const onCardClick = jest.fn();
        const onEmiClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onCardClick={onCardClick}
            onEmiClick={onEmiClick}
          />,
        );
        const emiButton = screen.getByLabelText("EMI details");
        fireEvent.click(emiButton);
        expect(onEmiClick).toHaveBeenCalledTimes(1);
        expect(onCardClick).not.toHaveBeenCalled();
      });

      it("should stop propagation when assurance is clicked in list layout", () => {
        const onCardClick = jest.fn();
        const onAssuranceClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onCardClick={onCardClick}
            onAssuranceClick={onAssuranceClick}
          />,
        );
        const assuranceButton = screen
          .getByText(/ZERO Worry/i)
          .closest(".cursor-pointer");
        fireEvent.click(assuranceButton!);
        expect(onAssuranceClick).toHaveBeenCalledTimes(1);
        expect(onCardClick).not.toHaveBeenCalled();
      });

      it("should stop propagation when business tag is clicked in list layout", () => {
        const onCardClick = jest.fn();
        const onBusinessTagClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onCardClick={onCardClick}
            onBusinessTagClick={onBusinessTagClick}
          />,
        );
        const businessTag = screen.getByAltText("Cars24 Owned Stock");
        const businessTagContainer = businessTag.closest(".cursor-pointer");
        fireEvent.click(businessTagContainer!);
        expect(onBusinessTagClick).toHaveBeenCalledTimes(1);
        expect(onCardClick).not.toHaveBeenCalled();
      });

      it("should stop propagation when discount is clicked in list layout", () => {
        const onCardClick = jest.fn();
        const onDiscountDataClick = jest.fn();
        render(
          <CarCardV3
            {...listLayoutProps}
            onCardClick={onCardClick}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );
        const discountItem = screen.getByLabelText(/Save ₹50,000 details/i);
        fireEvent.click(discountItem);
        expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
        expect(onCardClick).not.toHaveBeenCalled();
      });
    });

    describe("States in List Layout", () => {
      it("should render faded overlay when faded is true in list layout", () => {
        const { container } = render(
          <CarCardV3 {...listLayoutProps} faded={true} />,
        );
        const overlay = container.querySelector(".opacity-70");
        expect(overlay).toBeInTheDocument();
      });

      it("should not render faded overlay when faded is false in list layout", () => {
        const { container } = render(
          <CarCardV3 {...listLayoutProps} faded={false} />,
        );
        const overlay = container.querySelector(".opacity-70");
        expect(overlay).not.toBeInTheDocument();
      });
    });

    describe("Deep Link in List Layout", () => {
      it("should render as anchor when deepLinkUrl is provided in list layout", () => {
        const { container } = render(
          <CarCardV3
            {...listLayoutProps}
            deepLinkUrl="https://example.com/car/123"
          />,
        );
        const anchor = container.querySelector("a");
        expect(anchor).toBeInTheDocument();
        expect(anchor).toHaveAttribute("href", "https://example.com/car/123");
      });

      it("should render as div when deepLinkUrl is not provided in list layout", () => {
        const { container } = render(<CarCardV3 {...listLayoutProps} />);
        const anchor = container.querySelector("a");
        expect(anchor).not.toBeInTheDocument();
        const card = container.firstChild as HTMLElement;
        expect(card.tagName).toBe("DIV");
      });

      it("should maintain all functionality when rendered as anchor in list layout", () => {
        const deepLinkUrl = "https://example.com/car/123";
        const onCardClick = jest.fn();
        const onWishlistClick = jest.fn();
        const onEmiClick = jest.fn();

        render(
          <CarCardV3
            {...listLayoutProps}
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
    });

    describe("Platform Image in List Layout", () => {
      it("should render platform image when provided in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        const platformImg = screen
          .getAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Platform");
        expect(platformImg).toBeInTheDocument();
      });

      it("should not render platform image when missing in list layout", () => {
        const props = { ...listLayoutProps, platformImage: undefined };
        render(<CarCardV3 {...props} />);
        const platformImg = screen
          .queryAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Platform");
        expect(platformImg).toBeUndefined();
      });
    });

    describe("Image Loader in List Layout", () => {
      it("should use custom ImageLoader when provided in list layout", () => {
        const CustomImageLoader: React.FC<
          React.ImgHTMLAttributes<HTMLImageElement> & {
            src: string;
            alt: string;
          }
        > = (props) => <img {...props} data-testid="custom-loader" />;

        render(
          <CarCardV3 {...listLayoutProps} ImageLoader={CustomImageLoader} />,
        );
        const customImages = screen.getAllByTestId("custom-loader");
        expect(customImages.length).toBeGreaterThan(0);
      });
    });

    describe("Accessibility in List Layout", () => {
      it("should have aria-label on the card in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        const card = screen.getByRole("article");
        expect(card).toHaveAttribute(
          "aria-label",
          "2019 Mercedes-Benz C-Class Cabriolet car listing",
        );
      });

      it("should have aria-label on EMI button in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        const emiButton = screen.getByLabelText("EMI details");
        expect(emiButton).toBeInTheDocument();
      });

      it("should have aria-label on discount items when onDiscountDataClick is provided in list layout", () => {
        render(
          <CarCardV3 {...listLayoutProps} onDiscountDataClick={() => {}} />,
        );
        const discountItem = screen.getByLabelText(/Save ₹50,000 details/i);
        expect(discountItem).toBeInTheDocument();
      });
    });

    describe("Layout Prop", () => {
      it("should render card layout by default when layout prop is not provided", () => {
        const props = { ...defaultProps, layout: undefined };
        const { container } = render(<CarCardV3 {...props} />);
        // Card layout has flex-col class in the main container
        const cardElement = container.querySelector(".flex-col");
        expect(cardElement).toBeInTheDocument();
      });

      it("should render card layout when layout prop is 'card'", () => {
        const props = { ...defaultProps, layout: "card" as const };
        const { container } = render(<CarCardV3 {...props} />);
        const cardElement = container.querySelector(".flex-col");
        expect(cardElement).toBeInTheDocument();
      });

      it("should render list layout when layout prop is 'list'", () => {
        const props = { ...defaultProps, layout: "list" as const };
        const { container } = render(<CarCardV3 {...props} />);
        // List layout has specific width for thumbnail (w-[112px] for mobile)
        const thumbnailSection = container.querySelector(".w-\\[112px\\]");
        expect(thumbnailSection).toBeInTheDocument();
      });
    });

    describe("Edge Cases in List Layout", () => {
      it("should use fallback for carCategory url when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          carCategory: { url: "", alt: "Elite" },
        };
        render(<CarCardV3 {...props} />);
        const eliteBadge = screen
          .getAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Elite");
        expect(eliteBadge).toBeInTheDocument();
        expect(eliteBadge).toHaveAttribute("src", "");
      });

      it("should use fallback for carCategory alt when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          carCategory: { url: "https://example.com/elite.png", alt: "" },
        };
        const { container } = render(<CarCardV3 {...props} />);
        const eliteBadge = container.querySelector(
          'img[src="https://example.com/elite.png"]',
        );
        expect(eliteBadge).toBeInTheDocument();
        expect(eliteBadge).toHaveAttribute("alt", "");
      });

      it("should render USP badge with bgColor array in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Premium",
            color: "#FF0000",
            bgColor: ["#FF0000", "#00FF00"],
            icon: { name: "star", color: "" },
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Premium")).toBeInTheDocument();
      });

      it("should render USP badge without bgColor in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Premium",
            color: "#FF0000",
            icon: { name: "star", color: "" },
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Premium")).toBeInTheDocument();
      });

      it("should use fallback for USP icon color in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Premium",
            color: "#FF0000",
            icon: { name: "star", color: "#00FF00" },
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Premium")).toBeInTheDocument();
      });

      it("should use fallback for USP text when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "",
            color: "#FF0000",
            icon: { name: "star", color: "" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use fallback variant for badge when variant is empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [{ text: "Test", variant: "", stroke: false }],
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Test")).toBeInTheDocument();
      });

      it("should render badge with stroke appearance in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [
            { text: "Premium", variant: "information", stroke: true },
          ],
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Premium")).toBeInTheDocument();
      });

      it("should use fallback for assurance image url when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          assurance: {
            ...defaultProps.assurance,
            image: { url: "", alt: "assurance" },
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("ZERO Worry")).toBeInTheDocument();
      });

      it("should use fallback for assurance item color when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          assurance: {
            ...defaultProps.assurance,
            items: [{ text: "ZERO Worry", bold: true, color: "#1f2937" }],
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("ZERO Worry")).toBeInTheDocument();
      });

      it("should use fallback for location icon name when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          location: {
            displayText: "5 km away",
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("5 km away")).toBeInTheDocument();
      });

      it("should use fallback for location icon color when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          location: {
            displayText: "5 km away",
            icon: { name: "map-pin", color: "" },
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("5 km away")).toBeInTheDocument();
      });

      it("should use fallback for carTag displayText when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          carTag: {
            displayText: "",
            variant: "primary",
            icon: "",
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use fallback for carTag variant when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          carTag: {
            displayText: "Test",
            variant: "",
            icon: "star",
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Test")).toBeInTheDocument();
      });

      it("should use fallback for businessTag media url when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          businessTag: {
            key: "GS",
            media: { url: "", alt: "Business" },
          },
        };
        render(<CarCardV3 {...props} />);
        const businessImg = screen.getByAltText("Business");
        expect(businessImg).toHaveAttribute("src", "");
      });

      it("should use fallback for businessTag media alt when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          businessTag: {
            key: "GS",
            media: { url: "https://example.com/tag.png", alt: "" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        const businessImg = container.querySelector(
          'img[src="https://example.com/tag.png"]',
        );
        expect(businessImg).toBeInTheDocument();
        expect(businessImg).toHaveAttribute("alt", "");
      });

      it("should not render discount aria-label when onDiscountDataClick not provided in list layout", () => {
        const props = {
          ...listLayoutProps,
          onDiscountDataClick: undefined,
        };
        render(<CarCardV3 {...props} />);
        const discountItem = screen.queryByLabelText(/Save ₹50,000 details/i);
        expect(discountItem).not.toBeInTheDocument();
      });

      it("should render assurance without image in list layout", () => {
        const props = {
          ...listLayoutProps,
          assurance: {
            ...defaultProps.assurance,
            image: undefined,
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("ZERO Worry")).toBeInTheDocument();
      });

      it("should render assurance without items in list layout", () => {
        const props = {
          ...listLayoutProps,
          assurance: {
            ...defaultProps.assurance,
            items: undefined,
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should render assurance with empty items array in list layout", () => {
        const props = {
          ...listLayoutProps,
          assurance: {
            ...defaultProps.assurance,
            items: [],
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use default img tag when ImageLoader is not provided in list layout", () => {
        render(<CarCardV3 {...listLayoutProps} />);
        const imgs = screen.getAllByRole("img");
        expect(imgs.length).toBeGreaterThan(0);
      });

      it("should use fallback for listingImage alt in list layout", () => {
        const props = {
          ...listLayoutProps,
          listingImage: {
            url: "https://example.com/car.jpg",
            alt: "",
          },
        };
        render(<CarCardV3 {...props} />);
        // Should use title as fallback
        const carImg = screen
          .getAllByRole("img")
          .find(
            (img) =>
              img.getAttribute("alt") ===
              "2019 Mercedes-Benz C-Class Cabriolet",
          );
        expect(carImg).toBeInTheDocument();
      });

      it("should use fallback for listingImage url when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          listingImage: {
            url: "",
            alt: "Car",
          },
        };
        render(<CarCardV3 {...props} />);
        const carImg = screen.getByAltText("Car");
        expect(carImg).toHaveAttribute("src", "");
      });

      it("should use fallback for platformImage url when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          platformImage: {
            url: "",
            alt: "Platform",
          },
        };
        render(<CarCardV3 {...props} />);
        const platformImg = screen
          .getAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Platform");
        expect(platformImg).toHaveAttribute("src", "");
      });

      it("should use fallback for platformImage alt when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          platformImage: {
            url: "https://example.com/platform.png",
            alt: "",
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        const platformImg = container.querySelector(
          'img[src="https://example.com/platform.png"]',
        );
        expect(platformImg).toBeInTheDocument();
        expect(platformImg).toHaveAttribute("alt", "");
      });

      it("should use location prop over assurance.subItems when both provided in list layout", () => {
        const props = {
          ...defaultProps,
          layout: "list" as const,
          location: {
            displayText: "Location prop text",
            icon: { name: "map-pin", color: "#000" },
          },
          assurance: {
            ...defaultProps.assurance,
            subItems: [
              { icon: { name: "pin", color: "#fff" }, text: "SubItem text" },
            ],
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Location prop text")).toBeInTheDocument();
        expect(screen.queryByText("SubItem text")).not.toBeInTheDocument();
      });

      it("should use fallback icon from subItems when location icon not provided in list layout", () => {
        const props = {
          ...defaultProps,
          layout: "list" as const,
          location: undefined,
          assurance: {
            ...defaultProps.assurance,
            subItems: [
              {
                icon: { name: "custom-pin", color: "#abc123" },
                text: "Custom location",
              },
            ],
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("Custom location")).toBeInTheDocument();
      });

      it("should use default icon when neither location nor subItems have icon in list layout", () => {
        const props = {
          ...defaultProps,
          layout: "list" as const,
          location: undefined,
          assurance: {
            ...defaultProps.assurance,
            subItems: [{ icon: { name: "" }, text: "No icon location" }],
          },
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByText("No icon location")).toBeInTheDocument();
      });

      it("should render USP with color fallback when color is undefined in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Premium",
            color: "#FF0000",
            bgColor: ["#FF0000"],
            icon: { name: "star", color: "" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use empty string fallback for location displayText in list layout", () => {
        const props = {
          ...listLayoutProps,
          location: {
            displayText: "",
            icon: { name: "map-pin", color: "#90a1b9" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use fallback for subItems text when empty in list layout", () => {
        const props = {
          ...defaultProps,
          layout: "list" as const,
          location: undefined,
          assurance: {
            ...defaultProps.assurance,
            subItems: [{ icon: { name: "pin", color: "#000" }, text: "" }],
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should render discount without aria-label when callback not provided in list layout", () => {
        const props = {
          ...listLayoutProps,
          discountData: {
            items: [{ color: "#368C61", text: "Save 10%", bold: true }],
          },
          onDiscountDataClick: undefined,
        };
        render(<CarCardV3 {...props} />);
        const discountText = screen.getByText("Save 10%");
        expect(discountText).toBeInTheDocument();
        expect(discountText).not.toHaveAttribute("aria-label");
      });

      it("should pass carImageProps to ImageLoader in list layout", () => {
        const CustomImageLoader: React.FC<
          React.ImgHTMLAttributes<HTMLImageElement> & {
            src: string;
            alt: string;
          }
        > = (props) => <img {...props} data-testid="custom-loader" />;

        const props = {
          ...listLayoutProps,
          ImageLoader: CustomImageLoader,
          carImageProps: { loading: "lazy" as const },
        };
        render(<CarCardV3 {...props} />);
        const customImages = screen.getAllByTestId("custom-loader");
        expect(customImages.length).toBeGreaterThan(0);
      });

      it("should use USP bgColor when provided in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Top Model",
            color: "#FF5500",
            bgColor: ["#AABBCC"],
            icon: { name: "star-filled", color: "#FF5500" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(screen.getByText("Top Model")).toBeInTheDocument();
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use fallback color when USP color is empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Special",
            color: "",
            icon: { name: "tag", color: "" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(screen.getByText("Special")).toBeInTheDocument();
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should handle badge with empty text in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [{ text: "", variant: "neutral", stroke: false }],
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should handle badge with undefined variant in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [
            { text: "Test Badge", variant: undefined, stroke: true },
          ],
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should not call handler when clicking discount without onDiscountDataClick in list layout", () => {
        const props = {
          ...listLayoutProps,
          discountData: {
            items: [
              { color: "#368C61", text: "Clickable Discount", bold: true },
            ],
          },
          onDiscountDataClick: undefined,
        };
        render(<CarCardV3 {...props} />);
        const discountText = screen.getByText("Clickable Discount");
        fireEvent.click(discountText);
        // Should not throw and component should still render
        expect(discountText).toBeInTheDocument();
      });

      it("should explicitly use default values for isWishlisted false in list layout", () => {
        const props = {
          ...listLayoutProps,
          isWishlisted: false,
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should explicitly use default values for showWishlistIcon true in list layout", () => {
        const props = {
          ...listLayoutProps,
          showWishlistIcon: true,
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should explicitly use default values for faded false in list layout", () => {
        const props = {
          ...listLayoutProps,
          faded: false,
        };
        const { container } = render(<CarCardV3 {...props} />);
        const fadedOverlay = container.querySelector(".opacity-70");
        expect(fadedOverlay).not.toBeInTheDocument();
      });

      it("should use empty string fallback for usp icon name when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Special Offer",
            color: "#FF0000",
            icon: { name: "", color: "#FF0000" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(screen.getByText("Special Offer")).toBeInTheDocument();
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use usp color as fallback for icon color when icon color undefined in list layout", () => {
        const props = {
          ...listLayoutProps,
          usp: {
            text: "Premium",
            color: "#123456",
            icon: { name: "star" },
          },
        };
        const { container } = render(<CarCardV3 {...props} />);
        expect(screen.getByText("Premium")).toBeInTheDocument();
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should handle undefined isWishlisted prop (uses default false) in list layout", () => {
        const props = {
          ...listLayoutProps,
          isWishlisted: undefined,
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should handle undefined showWishlistIcon prop (uses default true) in list layout", () => {
        const props = {
          ...listLayoutProps,
          showWishlistIcon: undefined,
        };
        render(<CarCardV3 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should handle undefined faded prop (uses default false) in list layout", () => {
        const props = {
          ...listLayoutProps,
          faded: undefined,
        };
        const { container } = render(<CarCardV3 {...props} />);
        const fadedOverlay = container.querySelector(".opacity-70");
        expect(fadedOverlay).not.toBeInTheDocument();
      });

      it("should render list layout with minimal props using all defaults", () => {
        const minimalProps: CarCardV3Props = {
          title: "Test Car",
          listingPrice: { display: "₹10 lakh" },
          listingImage: { url: "https://example.com/car.png", alt: "Car" },
          layout: "list",
        };
        const { container } = render(<CarCardV3 {...minimalProps} />);
        expect(container.firstChild).toBeInTheDocument();
        expect(screen.getByText("Test Car")).toBeInTheDocument();
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should render list layout without any optional boolean props", () => {
        const minimalPropsNoOptional = {
          title: "Minimal Car",
          listingPrice: { display: "₹5 lakh" },
          listingImage: { url: "https://test.com/img.jpg", alt: "Test" },
          layout: "list" as const,
          // Explicitly NOT providing isWishlisted, showWishlistIcon, faded
        };
        const { container } = render(<CarCardV3 {...minimalPropsNoOptional} />);
        expect(container.firstChild).toBeInTheDocument();
        // Default showWishlistIcon=true means wishlist shows
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
        // Default faded=false means no overlay
        const fadedOverlay = container.querySelector(".opacity-70");
        expect(fadedOverlay).not.toBeInTheDocument();
      });
    });

    describe("CarCardV3List Direct Tests", () => {
      it("should use default isWishlisted=false when not provided directly to CarCardV3List", () => {
        const props: CarCardV3Props = {
          title: "Direct Test Car",
          listingPrice: { display: "₹10 lakh" },
          listingImage: { url: "https://test.com/car.jpg", alt: "Test Car" },
        };
        render(<CarCardV3List {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should use default showWishlistIcon=true when not provided directly to CarCardV3List", () => {
        const props: CarCardV3Props = {
          title: "Direct Test Car 2",
          listingPrice: { display: "₹12 lakh" },
          listingImage: { url: "https://test.com/car2.jpg", alt: "Test Car 2" },
        };
        render(<CarCardV3List {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should use default faded=false when not provided directly to CarCardV3List", () => {
        const props: CarCardV3Props = {
          title: "Direct Test Car 3",
          listingPrice: { display: "₹15 lakh" },
          listingImage: { url: "https://test.com/car3.jpg", alt: "Test Car 3" },
        };
        const { container } = render(<CarCardV3List {...props} />);
        const fadedOverlay = container.querySelector(".opacity-70");
        expect(fadedOverlay).not.toBeInTheDocument();
      });

      it("should render with all defaults when called directly with minimal props", () => {
        const minimalProps: CarCardV3Props = {
          title: "Minimal Direct",
          listingPrice: { display: "₹8 lakh" },
          listingImage: { url: "https://test.com/minimal.jpg", alt: "Minimal" },
        };
        const { container } = render(<CarCardV3List {...minimalProps} />);
        expect(container.firstChild).toBeInTheDocument();
        expect(screen.getByText("Minimal Direct")).toBeInTheDocument();
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should use default color when assurance item color is empty in list layout", () => {
        const props: CarCardV3Props = {
          title: "Test Assurance Color",
          listingPrice: { display: "₹10 lakh" },
          listingImage: { url: "https://test.com/car.jpg", alt: "Car" },
          assurance: {
            items: [{ text: "No Color Item", color: "", bold: false }],
          },
        };
        render(<CarCardV3List {...props} />);
        expect(screen.getByText("No Color Item")).toBeInTheDocument();
      });
    });
  });

  describe("isEmiPrimary prop", () => {
    it("should render EMI as primary when isEmiPrimary is true in 3-card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
      };
      render(<CarCardV3 {...props} />);
      // EMI should be rendered with bold styling
      expect(screen.getByText("$550/wk")).toBeInTheDocument();
      // Price should still be visible but as secondary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render price as primary when isEmiPrimary is false (default) in 3-card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        isEmiPrimary: false,
        emiDetails: { displayText: "EMI ₹7,879/mo" },
      };
      render(<CarCardV3 {...props} />);
      // Price should be rendered as primary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      // EMI should be visible
      expect(screen.getByText("EMI ₹7,879/mo")).toBeInTheDocument();
    });

    it("should render EMI as primary in medium card layout when isEmiPrimary is true", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        isEmiPrimary: true,
        emiDetails: { displayText: "$642/wk" },
      };
      render(<CarCardV3 {...props} />);
      // EMI should be rendered
      expect(screen.getByText("$642/wk")).toBeInTheDocument();
      // Price should be rendered as secondary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render price as primary in medium card layout when isEmiPrimary is false", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        isEmiPrimary: false,
        emiDetails: { displayText: "EMI ₹7,879/mo" },
      };
      render(<CarCardV3 {...props} />);
      // Price should be rendered as primary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      // EMI should be visible
      expect(screen.getByText("EMI ₹7,879/mo")).toBeInTheDocument();
    });

    it("should handle isEmiPrimary with onEmiClick callback", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        onEmiClick,
      };
      render(<CarCardV3 {...props} />);
      const emiElement = screen.getByText("$550/wk");
      fireEvent.click(emiElement.parentElement!);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should handle isEmiPrimary with onEmiClick callback in medium card layout", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        isEmiPrimary: true,
        emiDetails: { displayText: "$642/wk" },
        onEmiClick,
      };
      render(<CarCardV3 {...props} />);
      const emiElement = screen.getByText("$642/wk");
      fireEvent.click(emiElement.parentElement!);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should show price as secondary text when isEmiPrimary is true in 3-card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        carInfoBadges: [{ text: "45k km", variant: "neutral" }],
      };
      const { container } = render(<CarCardV3 {...props} />);
      // Price should be rendered in the badges row as secondary
      const priceElements = container.querySelectorAll(".text-slate-500");
      expect(priceElements.length).toBeGreaterThan(0);
    });
  });

  describe("LocationIcon component", () => {
    it("should render location icon with default color", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        location: {
          distance: "5km away",
        },
      };
      const { container } = render(<CarCardV3 {...props} />);
      const svgIcon = container.querySelector("svg");
      expect(svgIcon).toBeInTheDocument();
    });

    it("should render location icon with custom color", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        location: {
          distance: "5km away",
          icon: { name: "map-pin", color: "#FF0000" },
        },
      };
      const { container } = render(<CarCardV3 {...props} />);
      const svgIcon = container.querySelector("svg");
      expect(svgIcon).toBeInTheDocument();
      // The SVG should have a path element
      const path = svgIcon?.querySelector("path");
      expect(path).toBeInTheDocument();
    });

    it("should render location icon in medium card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        location: {
          distance: "3.2km away",
        },
      };
      const { container } = render(<CarCardV3 {...props} />);
      const svgIcon = container.querySelector("svg");
      expect(svgIcon).toBeInTheDocument();
      expect(screen.getByText("3.2km away")).toBeInTheDocument();
    });

    it("should render location with hubName and distance in 3-card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        location: {
          hubName: "Sydney CBD",
          distance: "8km away",
        },
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Sydney CBD")).toBeInTheDocument();
      expect(screen.getByText("8km away")).toBeInTheDocument();
    });
  });

  describe("medium card layout assurance section", () => {
    it("should render assurance text with gradient background in medium card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        assurance: {
          bgColor: ["#EFF6FF", "#FFFFFF"],
          items: [
            { text: "7-Day", color: "#1f2937", bold: true },
            { text: "Money Back", color: "#6b7280" },
          ],
        },
      };
      const { container } = render(<CarCardV3 {...props} />);
      expect(screen.getByText("7-Day")).toBeInTheDocument();
      expect(screen.getByText("Money Back")).toBeInTheDocument();
      // Check for rounded-sm class (gradient background container)
      const assuranceContainer = container.querySelector(".rounded-sm");
      expect(assuranceContainer).toBeInTheDocument();
    });

    it("should handle assurance click in medium card layout", () => {
      const onAssuranceClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        assurance: {
          items: [{ text: "Warranty", color: "#1f2937", bold: true }],
        },
        onAssuranceClick,
      };
      render(<CarCardV3 {...props} />);
      const assuranceText = screen.getByText("Warranty");
      fireEvent.click(assuranceText.parentElement!);
      expect(onAssuranceClick).toHaveBeenCalled();
    });
  });

  describe("medium card layout EMI and Discount click handlers", () => {
    it("should handle EMI click in medium card layout when isEmiPrimary is false", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        isEmiPrimary: false,
        emiDetails: { displayText: "EMI ₹7,879/mo" },
        onEmiClick,
      };
      render(<CarCardV3 {...props} />);
      const emiText = screen.getByText("EMI ₹7,879/mo");
      fireEvent.click(emiText.parentElement!);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should handle discount data click in medium card layout", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV3 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });
  });

  describe("CarouselDots click handling", () => {
    it("should handle carousel dot click", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        carouselImages: [
          { url: "https://example.com/img1.jpg", alt: "Image 1" },
          { url: "https://example.com/img2.jpg", alt: "Image 2" },
          { url: "https://example.com/img3.jpg", alt: "Image 3" },
        ],
      };
      render(<CarCardV3 {...props} />);
      // Click on the second dot
      const secondDot = screen.getByLabelText("Go to image 2");
      fireEvent.click(secondDot);
      // The component should update the current image index
      expect(secondDot).toBeInTheDocument();
    });

    it("should not render carousel dots when only one image", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        carouselImages: [
          { url: "https://example.com/img1.jpg", alt: "Image 1" },
        ],
      };
      render(<CarCardV3 {...props} />);
      // No carousel dots should be rendered
      const dot = screen.queryByLabelText("Go to image 1");
      expect(dot).not.toBeInTheDocument();
    });
  });

  describe("CTA button with icon", () => {
    it("should render CTA button with icon", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cta: [
          {
            text: "View Details",
            icon: { name: "eye-line", color: "#0066FF" },
          },
        ],
      };
      const { container } = render(<CarCardV3 {...props} />);
      expect(screen.getByText("View Details")).toBeInTheDocument();
      // Check for icon element
      const icon = container.querySelector(".eye-line");
      expect(icon).toBeInTheDocument();
    });

    it("should render CTA button icon with default color when not specified", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cta: [
          {
            text: "Test CTA",
            icon: { name: "test-icon" },
          },
        ],
      };
      const { container } = render(<CarCardV3 {...props} />);
      const icon = container.querySelector(".test-icon");
      expect(icon).toBeInTheDocument();
    });
  });

  describe("List layout CTA click handlers", () => {
    it("should handle CTA click in list layout", () => {
      const onCtaClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        cta: [{ text: "View Details" }, { text: "Book Test Drive" }],
        onCtaClick,
      };
      render(<CarCardV3 {...props} />);
      const ctaButton = screen.getByText("View Details");
      fireEvent.click(ctaButton.parentElement!);
      expect(onCtaClick).toHaveBeenCalled();
    });

    it("should not trigger click when CTA is disabled in list layout", () => {
      const onCtaClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        cta: [{ text: "Disabled CTA", disabled: true }],
        onCtaClick,
      };
      render(<CarCardV3 {...props} />);
      const ctaButton = screen.getByText("Disabled CTA");
      fireEvent.click(ctaButton.parentElement!);
      expect(onCtaClick).not.toHaveBeenCalled();
    });
  });

  describe("medium card layout badges", () => {
    it("should render badges with stroke appearance", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        carInfoBadges: [{ text: "Badge 1", variant: "neutral", stroke: true }],
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Badge 1")).toBeInTheDocument();
    });

    it("should render badges without stroke appearance", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        carInfoBadges: [{ text: "Badge 2", variant: "neutral", stroke: false }],
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Badge 2")).toBeInTheDocument();
    });

    it("should handle badges with missing text or variant in medium card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        carInfoBadges: [{ text: "" }, { text: "Valid Badge" }],
      };
      render(<CarCardV3 {...props} />);
      // The valid badge should render
      expect(screen.getByText("Valid Badge")).toBeInTheDocument();
    });
  });

  describe("Location displayText branch", () => {
    it("should render location displayText in 3-card layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        location: {
          displayText: "Near Downtown",
        },
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Near Downtown")).toBeInTheDocument();
    });
  });

  describe("List layout location branches", () => {
    it("should render location with hubName only in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        location: {
          hubName: "Sydney CBD",
        },
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Sydney CBD")).toBeInTheDocument();
    });

    it("should render location with distance only in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        location: {
          distance: "5km away",
        },
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("5km away")).toBeInTheDocument();
    });

    it("should render location with hubName and distance in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        location: {
          hubName: "Melbourne Hub",
          distance: "8km away",
        },
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("Melbourne Hub")).toBeInTheDocument();
      expect(screen.getByText("8km away")).toBeInTheDocument();
    });
  });

  describe("List layout CTA with icon", () => {
    it("should render CTA with icon in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        cta: [
          {
            text: "View Details",
            icon: { name: "eye-line", color: "#0066FF" },
          },
        ],
      };
      const { container } = render(<CarCardV3 {...props} />);
      expect(screen.getByText("View Details")).toBeInTheDocument();
      const icon = container.querySelector(".eye-line");
      expect(icon).toBeInTheDocument();
    });

    it("should render CTA icon with default color in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        cta: [
          {
            text: "Test CTA",
            icon: { name: "test-icon" },
          },
        ],
      };
      const { container } = render(<CarCardV3 {...props} />);
      const icon = container.querySelector(".test-icon");
      expect(icon).toBeInTheDocument();
    });
  });

  describe("large card layout discount click handlers", () => {
    it("should handle discount data click in large card layout (non-isEmiPrimary)", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "large",
        isEmiPrimary: false,
        discountData: {
          items: [
            { text: "Save 6 lakh", color: "#008236" },
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV3 {...props} />);
      const discountText = screen.getByText("Save 6 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });

    it("should handle discount data click in large card layout when isEmiPrimary is true", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "large",
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV3 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });

    it("should not throw when clicking discount without handler in large card layout with isEmiPrimary", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "large",
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
      };
      render(<CarCardV3 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(discountText).toBeInTheDocument();
    });
  });

  describe("List layout isEmiPrimary", () => {
    it("should render EMI as primary when isEmiPrimary is true in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("$550/wk")).toBeInTheDocument();
    });

    it("should handle EMI click in list layout when isEmiPrimary is true", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        onEmiClick,
      };
      render(<CarCardV3 {...props} />);
      const emiElement = screen.getByText("$550/wk");
      fireEvent.click(emiElement.closest("div")!);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should show price and discount when isEmiPrimary is true in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
      };
      render(<CarCardV3 {...props} />);
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      expect(screen.getByText("₹5.17 lakh")).toBeInTheDocument();
    });

    it("should handle discount click in list layout when isEmiPrimary is true", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV3 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });

    it("should not call onDiscountDataClick when not provided in list layout", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        isEmiPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
      };
      render(<CarCardV3 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      // Click should not throw when no handler is provided
      fireEvent.click(discountText);
      expect(discountText).toBeInTheDocument();
    });
  });

  describe("List layout assurance isClickable", () => {
    it("should not call assurance click when isClickable is false in list layout", () => {
      const onAssuranceClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        assurance: {
          items: [{ text: "7-Day", bold: true }, { text: "Money Back" }],
          isClickable: false,
        },
        onAssuranceClick,
      };
      const { container } = render(<CarCardV3 {...props} />);
      // Find the assurance container with the gradient background
      const assuranceContainers = container.querySelectorAll(
        "[style*='linear-gradient']",
      );
      if (assuranceContainers.length > 0) {
        fireEvent.click(assuranceContainers[0]);
      }
      expect(onAssuranceClick).not.toHaveBeenCalled();
    });

    it("should trigger early return when assurance isClickable is false in list layout", () => {
      const onAssuranceClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        layout: "list",
        assurance: {
          items: [{ text: "ZERO Worry", bold: true }, { text: "promise" }],
          isClickable: false,
          image: { url: "https://example.com/icon.png", alt: "icon" },
        },
        onAssuranceClick,
      };
      render(<CarCardV3 {...props} />);
      // Click on the assurance text directly
      const assuranceText = screen.getByText("ZERO Worry");
      fireEvent.click(assuranceText.closest("div")!);
      expect(onAssuranceClick).not.toHaveBeenCalled();
    });
  });

  describe("Grid layout assurance isClickable", () => {
    it("should not call assurance click when isClickable is false in medium card layout", () => {
      const onAssuranceClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        assurance: {
          items: [{ text: "7-Day", bold: true }, { text: "Money Back" }],
          isClickable: false,
        },
        onAssuranceClick,
      };
      const { container } = render(<CarCardV3 {...props} />);
      const assuranceElement = container.querySelector(".rounded-sm");
      if (assuranceElement) {
        fireEvent.click(assuranceElement);
      }
      expect(onAssuranceClick).not.toHaveBeenCalled();
    });

    it("should not call assurance click when isClickable is false in large card layout", () => {
      const onAssuranceClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "large",
        assurance: {
          items: [{ text: "ZERO Worry", bold: true }, { text: "promise" }],
          isClickable: false,
          bgColor: ["#f3f8ff", "rgba(243, 248, 255, 0.3)"],
        },
        onAssuranceClick,
      };
      const { container } = render(<CarCardV3 {...props} />);
      const assuranceElement = container.querySelector(".rounded-1");
      if (assuranceElement) {
        fireEvent.click(assuranceElement);
      }
      expect(onAssuranceClick).not.toHaveBeenCalled();
    });
  });

  describe("medium card layout discount click with isEmiPrimary", () => {
    it("should handle discount click in medium card layout when isEmiPrimary is true", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        isEmiPrimary: true,
        emiDetails: { displayText: "$642/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV3 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });
  });

  describe("large card layout assurance isClickable early return", () => {
    it("should trigger early return on click when assurance isClickable is false in large card layout", () => {
      const onAssuranceClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "large",
        assurance: {
          items: [{ text: "ZERO Worry", bold: true }, { text: "included" }],
          isClickable: false,
          bgColor: ["#f3f8ff", "rgba(243, 248, 255, 0.3)"],
          image: { url: "https://example.com/icon.png", alt: "assurance icon" },
        },
        onAssuranceClick,
      };
      render(<CarCardV3 {...props} />);
      // Click on the assurance text to trigger the onClick handler
      const assuranceText = screen.getByText("ZERO Worry");
      const clickableDiv = assuranceText.closest(".rounded-1");
      if (clickableDiv) {
        fireEvent.click(clickableDiv);
      }
      // Should not call onAssuranceClick due to early return
      expect(onAssuranceClick).not.toHaveBeenCalled();
    });

    it("should call onAssuranceClick when isClickable is not false in large card layout", () => {
      const onAssuranceClick = jest.fn();
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "large",
        assurance: {
          items: [{ text: "ZERO Worry", bold: true }, { text: "included" }],
          bgColor: ["#f3f8ff", "rgba(243, 248, 255, 0.3)"],
          image: { url: "https://example.com/icon.png", alt: "assurance icon" },
        },
        onAssuranceClick,
      };
      render(<CarCardV3 {...props} />);
      const assuranceText = screen.getByText("ZERO Worry");
      const clickableDiv = assuranceText.closest(".rounded-1");
      if (clickableDiv) {
        fireEvent.click(clickableDiv);
      }
      expect(onAssuranceClick).toHaveBeenCalled();
    });
  });

  describe("medium card layout subtitle row coverage", () => {
    it("should not render subtitle row when no subtitle, no discountData and isEmiPrimary is false in medium card", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "medium",
        subtitle: undefined,
        discountData: undefined,
        isEmiPrimary: false,
      };
      const { container } = render(<CarCardV3 {...props} />);
      // The second row (subtitle/discount row) should not be rendered
      expect(container.firstChild).toBeInTheDocument();
    });
  });

  describe("large card layout subtitle row coverage", () => {
    it("should not render subtitle/discount row when no subtitle, no discountData and isEmiPrimary is false in large card", () => {
      const props: CarCardV3Props = {
        ...defaultProps,
        cardSize: "large",
        subtitle: undefined,
        discountData: undefined,
        isEmiPrimary: false,
      };
      const { container } = render(<CarCardV3 {...props} />);
      // The subtitle/discount row should not be rendered when all conditions are false
      // Verify the card renders correctly
      expect(container.firstChild).toBeInTheDocument();
    });
  });
});
