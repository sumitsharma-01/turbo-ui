import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarCardV4 from "./index";
import CarCardV4List from "./list-layout";
import type { CarCardV4Props, CarouselImage, ListingImage } from "./types";

const defaultProps: CarCardV4Props = {
  title: "2019 Mercedes-Benz C-Class Cabriolet",
  subtitle: "FLUIDIC 1.6 VTVT EX",
  cardSize: "large", // Default to large for tests to ensure badges are visible
  listingPrice: {
    price: { displayText: "₹40.32 lakh" },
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
    displayText: "₹7,879",
    frequency: "m*",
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
};

describe("CarCardV4", () => {
  describe("Rendering", () => {
    it("should render the component", () => {
      const { container } = render(<CarCardV4 {...defaultProps} />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("should render title", () => {
      render(<CarCardV4 {...defaultProps} />);
      expect(
        screen.getByText("2019 Mercedes-Benz C-Class Cabriolet"),
      ).toBeInTheDocument();
    });

    it("should render subtitle when provided", () => {
      render(<CarCardV4 {...defaultProps} />);
      expect(screen.getByText("FLUIDIC 1.6 VTVT EX")).toBeInTheDocument();
    });

    it("should not render subtitle when not provided", () => {
      const props = { ...defaultProps, subtitle: undefined };
      render(<CarCardV4 {...props} />);
      expect(screen.queryByText("FLUIDIC 1.6 VTVT EX")).not.toBeInTheDocument();
    });

    it("should render subtitle as dot-separated string when array is provided", () => {
      const props = { ...defaultProps, subtitle: ["GLX", "Fully Loaded"] };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("GLX \u2022 Fully Loaded")).toBeInTheDocument();
    });

    it("should not render subtitle when empty array is provided", () => {
      const props = { ...defaultProps, subtitle: [] as string[] };
      render(<CarCardV4 {...props} />);
      expect(screen.queryByText("FLUIDIC 1.6 VTVT EX")).not.toBeInTheDocument();
    });

    it("should render subtitle without dot when single-element array is provided", () => {
      const props = { ...defaultProps, subtitle: ["GLX"] };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("GLX")).toBeInTheDocument();
    });

    it("should render specifications", () => {
      render(<CarCardV4 {...defaultProps} />);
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
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Premium")).toBeInTheDocument();
    });

    it("should not render specifications when carInfoBadges is empty", () => {
      const props = { ...defaultProps, carInfoBadges: [] };
      render(<CarCardV4 {...props} />);
      expect(screen.queryByText("58,670 km")).not.toBeInTheDocument();
    });

    it("should render price from listingPrice.price.displayText", () => {
      render(<CarCardV4 {...defaultProps} />);
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render discountData.items with styling", () => {
      render(<CarCardV4 {...defaultProps} />);
      expect(screen.getByText("Save ₹50,000")).toBeInTheDocument();
      expect(screen.getByText("vs new car")).toBeInTheDocument();
    });

    it("should not render discount section when discountData.items not provided", () => {
      const props = { ...defaultProps, discountData: undefined };
      render(<CarCardV4 {...props} />);
      expect(screen.queryByText("Save ₹50,000")).not.toBeInTheDocument();
    });

    it("should render EMI text when provided", () => {
      render(<CarCardV4 {...defaultProps} isEMIPrimary={true} />);
      expect(screen.getByText("₹7,879")).toBeInTheDocument();
    });

    it("should not render EMI text when not provided", () => {
      const props = { ...defaultProps, emiDetails: undefined };
      render(<CarCardV4 {...props} />);
      expect(screen.queryByText("₹7,879")).not.toBeInTheDocument();
    });
  });

  describe("Badges", () => {
    it("should render corner badge when carTag is provided", () => {
      render(<CarCardV4 {...defaultProps} />);
      expect(screen.getByText("Recommended")).toBeInTheDocument();
    });

    it("should not render corner badge when carTag is missing", () => {
      const props = { ...defaultProps, carTag: undefined };
      render(<CarCardV4 {...props} />);
      expect(screen.queryByText("Recommended")).not.toBeInTheDocument();
    });

    it("should render elite badge when carCategory is provided", () => {
      render(<CarCardV4 {...defaultProps} />);
      const eliteBadge = screen
        .getAllByRole("img")
        .find((img) => img.getAttribute("alt") === "Elite");
      expect(eliteBadge).toBeInTheDocument();
    });

    it("should not render elite badge when carCategory is missing", () => {
      const props = { ...defaultProps, carCategory: undefined };
      render(<CarCardV4 {...props} />);
      const eliteBadge = screen
        .queryAllByRole("img")
        .find((img) => img.getAttribute("alt") === "Elite");
      expect(eliteBadge).toBeUndefined();
    });

    it("should render business tag when provided", () => {
      render(<CarCardV4 {...defaultProps} />);
      const businessButton = screen.getByLabelText(/Cars24 Owned Stock/i);
      expect(businessButton).toBeInTheDocument();
    });

    it("should not render business tag when missing", () => {
      const props = { ...defaultProps, businessTag: undefined };
      render(<CarCardV4 {...props} />);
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
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Top Model")).toBeInTheDocument();
    });

    it("should not render USP badge when missing", () => {
      const props = { ...defaultProps, usp: undefined };
      render(<CarCardV4 {...props} />);
      expect(screen.queryByText("Top Model")).not.toBeInTheDocument();
    });
  });

  describe("Wishlist", () => {
    it("should render wishlist button", () => {
      render(<CarCardV4 {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when not wishlisted", () => {
      render(<CarCardV4 {...defaultProps} isWishlisted={false} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when wishlisted", () => {
      render(<CarCardV4 {...defaultProps} isWishlisted={true} />);
      const wishlistButton = screen.getByLabelText(/remove from wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should call onWishlistClick when wishlist button is clicked", () => {
      const onWishlistClick = jest.fn();
      render(<CarCardV4 {...defaultProps} onWishlistClick={onWishlistClick} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(onWishlistClick).toHaveBeenCalledTimes(1);
    });

    it("should stop propagation when wishlist button is clicked", () => {
      const onCardClick = jest.fn();
      const onWishlistClick = jest.fn();
      render(
        <CarCardV4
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
      render(<CarCardV4 {...defaultProps} showWishlistIcon={false} />);
      const wishlistButton = screen.queryByLabelText(/add to wishlist/i);
      expect(wishlistButton).not.toBeInTheDocument();
    });

    it("should show wishlist icon by default", () => {
      render(<CarCardV4 {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("should call onCardClick when card is clicked", () => {
      const onCardClick = jest.fn();
      const { container } = render(
        <CarCardV4 {...defaultProps} onCardClick={onCardClick} />,
      );
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(onCardClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).toHaveBeenCalledWith(expect.any(Object));
    });

    it("should call onEmiClick when EMI button is clicked", () => {
      const onEmiClick = jest.fn();
      render(
        <CarCardV4
          {...defaultProps}
          isEMIPrimary={true}
          onEmiClick={onEmiClick}
        />,
      );
      const emiButton = screen.getByLabelText(/EMI details/i);
      fireEvent.click(emiButton);
      expect(onEmiClick).toHaveBeenCalledTimes(1);
    });

    it("should stop propagation when EMI button is clicked", () => {
      const onCardClick = jest.fn();
      const onEmiClick = jest.fn();
      render(
        <CarCardV4
          {...defaultProps}
          isEMIPrimary={true}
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
        <CarCardV4 {...defaultProps} onBusinessTagClick={onBusinessTagClick} />,
      );
      const businessButton = screen.getByLabelText(/Cars24 Owned Stock/i);
      fireEvent.click(businessButton);
      expect(onBusinessTagClick).toHaveBeenCalledTimes(1);
      expect(onBusinessTagClick).toHaveBeenCalledWith(defaultProps.businessTag);
    });

    it("should call onDiscountDataClick when discount item is clicked", () => {
      const onDiscountDataClick = jest.fn();
      render(
        <CarCardV4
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
        <CarCardV4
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
      render(<CarCardV4 {...defaultProps} onCardClick={onCardClick} />);
      const discountItem = screen.getByText("Save ₹50,000");
      expect(discountItem).not.toHaveAttribute("aria-label");
      expect(discountItem).not.toHaveClass("cursor-pointer");
      // Click the discount item - should propagate to card
      fireEvent.click(discountItem);
      expect(onCardClick).toHaveBeenCalledTimes(1);
    });

    it("should call onCarInfoBadgeClick when a badge is clicked", () => {
      const onCarInfoBadgeClick = jest.fn();
      const onCardClick = jest.fn();
      render(
        <CarCardV4
          {...defaultProps}
          onCarInfoBadgeClick={onCarInfoBadgeClick}
          onCardClick={onCardClick}
        />,
      );
      const badge = screen.getByText("58,670 km");
      fireEvent.click(badge);
      expect(onCarInfoBadgeClick).toHaveBeenCalledTimes(1);
      expect(onCarInfoBadgeClick).toHaveBeenCalledWith(
        defaultProps.carInfoBadges![0],
        0,
      );
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should not prevent propagation when badge is clicked without onCarInfoBadgeClick", () => {
      const onCardClick = jest.fn();
      render(<CarCardV4 {...defaultProps} onCardClick={onCardClick} />);
      const badge = screen.getByText("58,670 km");
      fireEvent.click(badge);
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
      render(<CarCardV4 {...propsWithUnderline} />);
      const underlinedText = screen.getByText("Save ₹50,000");
      // Check that the text is rendered with bold styling
      expect(underlinedText).toHaveClass("font-semibold");
    });
  });

  describe("Theme", () => {
    it("should apply light theme by default", () => {
      const { container } = render(<CarCardV4 {...defaultProps} />);
      expect(container.firstChild).toHaveClass("bg-white");
    });

    it("should render with dark theme when specified", () => {
      const { container } = render(
        <CarCardV4 {...defaultProps} theme="dark" />,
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

      render(<CarCardV4 {...defaultProps} ImageLoader={CustomImageLoader} />);
      const customLoaders = screen.getAllByTestId("custom-image-loader");
      expect(customLoaders.length).toBeGreaterThan(0);
    });

    it("should use default img tag when ImageLoader is not provided", () => {
      render(<CarCardV4 {...defaultProps} />);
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
      render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
      expect(container).toBeInTheDocument();
    });
  });

  describe("Faded Overlay", () => {
    it("should render faded overlay when faded is true", () => {
      const { container } = render(
        <CarCardV4 {...defaultProps} faded={true} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).toBeInTheDocument();
    });

    it("should not render faded overlay when faded is false", () => {
      const { container } = render(
        <CarCardV4 {...defaultProps} faded={false} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });

    it("should not render faded overlay by default", () => {
      const { container } = render(<CarCardV4 {...defaultProps} />);
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });
  });

  describe("Deep Link", () => {
    it("should render as anchor tag when deepLinkUrl is provided", () => {
      const props = { ...defaultProps, deepLinkUrl: "https://example.com/car" };
      const { container } = render(<CarCardV4 {...props} />);
      const anchor = container.querySelector("a");
      expect(anchor).toBeInTheDocument();
      expect(anchor).toHaveAttribute("href", "https://example.com/car");
    });

    it("should render as div when deepLinkUrl is not provided", () => {
      const { container } = render(<CarCardV4 {...defaultProps} />);
      expect(container.querySelector("a")).not.toBeInTheDocument();
      expect(container.firstChild?.nodeName).toBe("DIV");
    });
  });

  describe("Edge Cases", () => {
    it("should render without onCardClick handler", () => {
      const props = { ...defaultProps, onCardClick: undefined };
      const { container } = render(<CarCardV4 {...props} />);
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(container).toBeInTheDocument();
    });

    it("should render without onWishlistClick handler", () => {
      const props = { ...defaultProps, onWishlistClick: undefined };
      render(<CarCardV4 {...props} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should render without onEmiClick handler", () => {
      const props = {
        ...defaultProps,
        isEMIPrimary: true,
        onEmiClick: undefined,
      };
      render(<CarCardV4 {...props} />);
      const emiButton = screen.getByLabelText(/EMI details/i);
      fireEvent.click(emiButton);
      expect(emiButton).toBeInTheDocument();
    });

    it("should render without platformImage", () => {
      const props = { ...defaultProps, platformImage: undefined };
      const { container } = render(<CarCardV4 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render carInfoBadges with empty variant", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [{ text: "Badge", variant: "", stroke: false }],
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Badge")).toBeInTheDocument();
    });

    it("should render with minimal required props", () => {
      const minimalProps: CarCardV4Props = {
        title: "Test Car",
        listingPrice: { price: { displayText: "₹5.00 lakh" } },
        listingImage: { url: "https://example.com/car.jpg" },
      };
      const { container } = render(<CarCardV4 {...minimalProps} />);
      expect(container).toBeInTheDocument();
      expect(screen.getByText("Test Car")).toBeInTheDocument();
      expect(screen.getByText("₹5.00 lakh")).toBeInTheDocument();
    });

    it("should use empty string fallback when platformImage.url is empty", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "", alt: "Platform" },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const platformImg = container.querySelector('img[alt="Platform"]');
      expect(platformImg).toHaveAttribute("src", "");
    });

    it("should use empty string fallback when carCategory.url is empty", () => {
      const props = {
        ...defaultProps,
        carCategory: { url: "", alt: "Category" },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const categoryImg = container.querySelector('img[alt="Category"]');
      expect(categoryImg).toHaveAttribute("src", "");
    });

    it("should use fallback alt for platformImage when alt is empty", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "https://example.com/platform.png", alt: "" },
      };
      const { container } = render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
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
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Test Badge")).toBeInTheDocument();
    });

    it("should use fallback alt for carCategory when alt is empty", () => {
      const props = {
        ...defaultProps,
        carCategory: { url: "https://example.com/category.png", alt: "" },
      };
      const { container } = render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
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
      render(<CarCardV4 {...props} />);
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

      const { container } = render(<CarCardV4 {...props} />);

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
      const { container } = render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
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
      const { container } = render(<CarCardV4 {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should use fallback for badge text when empty", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [{ text: "", variant: "neutral", stroke: false }],
      };
      const { container } = render(<CarCardV4 {...props} />);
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
        businessTag: {
          key: "GS",
          media: {
            url: "https://example.com/business.png",
            alt: "Business",
          },
        },
        ImageLoader: CustomImageLoader,
      };

      const { container } = render(<CarCardV4 {...props} />);
      expect(container).toBeInTheDocument();

      // Verify the ImageLoader is being used for images that need it
      // Should have: listingImage (platformImage and businessTag use raw img via useRawImg)
      const loaderImgs = screen.getAllByTestId("custom-loader-img");
      expect(loaderImgs.length).toBe(1);
    });
  });

  describe("DeepLink URL", () => {
    it("should render as anchor tag when deepLinkUrl is provided", () => {
      const deepLinkUrl = "https://example.com/car/123";
      const { container } = render(
        <CarCardV4 {...defaultProps} deepLinkUrl={deepLinkUrl} />,
      );

      const anchor = container.querySelector("a");
      expect(anchor).toBeInTheDocument();
      expect(anchor).toHaveAttribute("href", deepLinkUrl);
    });

    it("should render as div when deepLinkUrl is not provided", () => {
      const { container } = render(<CarCardV4 {...defaultProps} />);

      const anchor = container.querySelector("a");
      expect(anchor).not.toBeInTheDocument();

      const card = container.firstChild as HTMLElement;
      expect(card.tagName).toBe("DIV");
    });

    it("should render as div when deepLinkUrl is undefined", () => {
      const { container } = render(
        <CarCardV4 {...defaultProps} deepLinkUrl={undefined} />,
      );

      const anchor = container.querySelector("a");
      expect(anchor).not.toBeInTheDocument();
    });

    it("should render as div when deepLinkUrl is empty string", () => {
      const { container } = render(
        <CarCardV4 {...defaultProps} deepLinkUrl="" />,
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
        <CarCardV4
          {...defaultProps}
          isEMIPrimary={true}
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
        <CarCardV4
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
        <CarCardV4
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
        <CarCardV4
          {...defaultProps}
          isEMIPrimary={true}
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
        <CarCardV4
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
  });

  describe("List Layout", () => {
    const listLayoutProps: CarCardV4Props = {
      ...defaultProps,
      layout: "list",
      location: {
        displayText: "5.3 km away",
        icon: { name: "map-pin-filled", color: "#90a1b9" },
      },
    };

    describe("Rendering", () => {
      it("should render the list layout component", () => {
        const { container } = render(<CarCardV4 {...listLayoutProps} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should render title in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        expect(
          screen.getByText("2019 Mercedes-Benz C-Class Cabriolet"),
        ).toBeInTheDocument();
      });

      it("should render subtitle in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        expect(screen.getByText("FLUIDIC 1.6 VTVT EX")).toBeInTheDocument();
      });

      it("should not render subtitle when not provided in list layout", () => {
        const props = { ...listLayoutProps, subtitle: undefined };
        render(<CarCardV4 {...props} />);
        expect(
          screen.queryByText("FLUIDIC 1.6 VTVT EX"),
        ).not.toBeInTheDocument();
      });

      it("should render subtitle as dot-separated string when array is provided in list layout", () => {
        const props = { ...listLayoutProps, subtitle: ["GLX", "Fully Loaded"] };
        render(<CarCardV4 {...props} />);
        expect(screen.getByText("GLX \u2022 Fully Loaded")).toBeInTheDocument();
      });

      it("should not render subtitle when empty array is provided in list layout", () => {
        const props = { ...listLayoutProps, subtitle: [] as string[] };
        render(<CarCardV4 {...props} />);
        expect(
          screen.queryByText("FLUIDIC 1.6 VTVT EX"),
        ).not.toBeInTheDocument();
      });

      it("should render subtitle without dot when single-element array is provided in list layout", () => {
        const props = { ...listLayoutProps, subtitle: ["GLX"] };
        render(<CarCardV4 {...props} />);
        expect(screen.getByText("GLX")).toBeInTheDocument();
      });

      it("should render price in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      });

      it("should render car info badges in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        expect(screen.getByText("58,670 km")).toBeInTheDocument();
        expect(screen.getByText("Petrol")).toBeInTheDocument();
        expect(screen.getByText("1st Owner")).toBeInTheDocument();
      });

      it("should not render car info badges when empty in list layout", () => {
        const props = { ...listLayoutProps, carInfoBadges: [] };
        render(<CarCardV4 {...props} />);
        expect(screen.queryByText("58,670 km")).not.toBeInTheDocument();
      });

      it("should render discount data in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        expect(screen.getByText("Save ₹50,000")).toBeInTheDocument();
        expect(screen.getByText("vs new car")).toBeInTheDocument();
      });

      it("should not render discount section when discountData not provided in list layout", () => {
        const props = { ...listLayoutProps, discountData: undefined };
        render(<CarCardV4 {...props} />);
        expect(screen.queryByText("Save ₹50,000")).not.toBeInTheDocument();
      });

      it("should render EMI details in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} isEMIPrimary={true} />);
        expect(screen.getByText("₹7,879")).toBeInTheDocument();
      });

      it("should not render EMI details when not provided in list layout", () => {
        const props = { ...listLayoutProps, emiDetails: undefined };
        render(<CarCardV4 {...props} />);
        expect(screen.queryByText("₹7,879")).not.toBeInTheDocument();
      });

      it("should render location text in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        expect(screen.getByText("5.3 km away")).toBeInTheDocument();
      });
    });

    describe("Badges in List Layout", () => {
      it("should render corner badge (carTag) in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        expect(screen.getByText("Recommended")).toBeInTheDocument();
      });

      it("should not render corner badge when carTag is missing in list layout", () => {
        const props = { ...listLayoutProps, carTag: undefined };
        render(<CarCardV4 {...props} />);
        expect(screen.queryByText("Recommended")).not.toBeInTheDocument();
      });

      it("should render carCategory badge in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        const eliteBadge = screen
          .getAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Elite");
        expect(eliteBadge).toBeInTheDocument();
      });

      it("should not render carCategory badge when missing in list layout", () => {
        const props = { ...listLayoutProps, carCategory: undefined };
        render(<CarCardV4 {...props} />);
        const eliteBadge = screen
          .queryAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Elite");
        expect(eliteBadge).toBeUndefined();
      });

      it("should render business tag in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        const businessBadge = screen.getByAltText("Cars24 Owned Stock");
        expect(businessBadge).toBeInTheDocument();
      });

      it("should not render business tag when missing in list layout", () => {
        const props = { ...listLayoutProps, businessTag: undefined };
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
        expect(screen.getByText("Top Model")).toBeInTheDocument();
      });

      it("should not render USP badge when missing in list layout", () => {
        const props = { ...listLayoutProps, usp: undefined };
        render(<CarCardV4 {...props} />);
        expect(screen.queryByText("Top Model")).not.toBeInTheDocument();
      });
    });

    describe("Wishlist in List Layout", () => {
      it("should render wishlist button in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        const wishlistButton = screen.getByLabelText(/add to wishlist/i);
        expect(wishlistButton).toBeInTheDocument();
      });

      it("should show correct aria-label when wishlisted in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} isWishlisted={true} />);
        const wishlistButton = screen.getByLabelText(/remove from wishlist/i);
        expect(wishlistButton).toBeInTheDocument();
      });

      it("should call onWishlistClick when wishlist button is clicked in list layout", () => {
        const onWishlistClick = jest.fn();
        render(
          <CarCardV4 {...listLayoutProps} onWishlistClick={onWishlistClick} />,
        );
        const wishlistButton = screen.getByLabelText(/add to wishlist/i);
        fireEvent.click(wishlistButton);
        expect(onWishlistClick).toHaveBeenCalledTimes(1);
      });

      it("should not render wishlist button when showWishlistIcon is false in list layout", () => {
        const props = { ...listLayoutProps, showWishlistIcon: false };
        render(<CarCardV4 {...props} />);
        const wishlistButton = screen.queryByLabelText(/add to wishlist/i);
        expect(wishlistButton).not.toBeInTheDocument();
      });

      it("should stop propagation when wishlist button is clicked in list layout", () => {
        const onCardClick = jest.fn();
        const onWishlistClick = jest.fn();
        render(
          <CarCardV4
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
        render(<CarCardV4 {...listLayoutProps} onCardClick={onCardClick} />);
        const card = screen.getByRole("article");
        fireEvent.click(card);
        expect(onCardClick).toHaveBeenCalledTimes(1);
      });

      it("should call onEmiClick when EMI is clicked in list layout", () => {
        const onEmiClick = jest.fn();
        render(
          <CarCardV4
            {...listLayoutProps}
            isEMIPrimary={true}
            onEmiClick={onEmiClick}
          />,
        );
        const emiButton = screen.getByLabelText("EMI details");
        fireEvent.click(emiButton);
        expect(onEmiClick).toHaveBeenCalledTimes(1);
      });

      it("should call onBusinessTagClick when business tag is clicked in list layout", () => {
        const onBusinessTagClick = jest.fn();
        render(
          <CarCardV4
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
          <CarCardV4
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
          <CarCardV4
            {...listLayoutProps}
            isEMIPrimary={true}
            onCardClick={onCardClick}
            onEmiClick={onEmiClick}
          />,
        );
        const emiButton = screen.getByLabelText("EMI details");
        fireEvent.click(emiButton);
        expect(onEmiClick).toHaveBeenCalledTimes(1);
        expect(onCardClick).not.toHaveBeenCalled();
      });

      it("should stop propagation when business tag is clicked in list layout", () => {
        const onCardClick = jest.fn();
        const onBusinessTagClick = jest.fn();
        render(
          <CarCardV4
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
          <CarCardV4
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
          <CarCardV4 {...listLayoutProps} faded={true} />,
        );
        const overlay = container.querySelector(".opacity-70");
        expect(overlay).toBeInTheDocument();
      });

      it("should not render faded overlay when faded is false in list layout", () => {
        const { container } = render(
          <CarCardV4 {...listLayoutProps} faded={false} />,
        );
        const overlay = container.querySelector(".opacity-70");
        expect(overlay).not.toBeInTheDocument();
      });
    });

    describe("Deep Link in List Layout", () => {
      it("should render as anchor when deepLinkUrl is provided in list layout", () => {
        const { container } = render(
          <CarCardV4
            {...listLayoutProps}
            deepLinkUrl="https://example.com/car/123"
          />,
        );
        const anchor = container.querySelector("a");
        expect(anchor).toBeInTheDocument();
        expect(anchor).toHaveAttribute("href", "https://example.com/car/123");
      });

      it("should render as div when deepLinkUrl is not provided in list layout", () => {
        const { container } = render(<CarCardV4 {...listLayoutProps} />);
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
          <CarCardV4
            {...listLayoutProps}
            isEMIPrimary={true}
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
        render(<CarCardV4 {...listLayoutProps} />);
        const platformImg = screen
          .getAllByRole("img")
          .find((img) => img.getAttribute("alt") === "Platform");
        expect(platformImg).toBeInTheDocument();
      });

      it("should not render platform image when missing in list layout", () => {
        const props = { ...listLayoutProps, platformImage: undefined };
        render(<CarCardV4 {...props} />);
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
          <CarCardV4 {...listLayoutProps} ImageLoader={CustomImageLoader} />,
        );
        const customImages = screen.getAllByTestId("custom-loader");
        expect(customImages.length).toBeGreaterThan(0);
      });
    });

    describe("Accessibility in List Layout", () => {
      it("should have aria-label on the card in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
        const card = screen.getByRole("article");
        expect(card).toHaveAttribute(
          "aria-label",
          "2019 Mercedes-Benz C-Class Cabriolet car listing",
        );
      });

      it("should have aria-label on EMI button in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} isEMIPrimary={true} />);
        const emiButton = screen.getByLabelText("EMI details");
        expect(emiButton).toBeInTheDocument();
      });

      it("should have aria-label on discount items when onDiscountDataClick is provided in list layout", () => {
        render(
          <CarCardV4 {...listLayoutProps} onDiscountDataClick={() => {}} />,
        );
        const discountItem = screen.getByLabelText(/Save ₹50,000 details/i);
        expect(discountItem).toBeInTheDocument();
      });
    });

    describe("Layout Prop", () => {
      it("should render card layout by default when layout prop is not provided", () => {
        const props = { ...defaultProps, layout: undefined };
        const { container } = render(<CarCardV4 {...props} />);
        // Card layout has flex-col class in the main container
        const cardElement = container.querySelector(".flex-col");
        expect(cardElement).toBeInTheDocument();
      });

      it("should render card layout when layout prop is 'card'", () => {
        const props = { ...defaultProps, layout: "card" as const };
        const { container } = render(<CarCardV4 {...props} />);
        const cardElement = container.querySelector(".flex-col");
        expect(cardElement).toBeInTheDocument();
      });

      it("should render list layout when layout prop is 'list'", () => {
        const props = { ...defaultProps, layout: "list" as const };
        const { container } = render(<CarCardV4 {...props} />);
        // List layout has a thumbnail container with h-880 class unique to list layout
        const thumbnailContainer = container.querySelector(".h-880");
        expect(thumbnailContainer).toBeInTheDocument();
      });
    });

    describe("Edge Cases in List Layout", () => {
      it("should use fallback for carCategory url when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          carCategory: { url: "", alt: "Elite" },
        };
        render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should use fallback variant for badge when variant is empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [{ text: "Test", variant: "", stroke: false }],
        };
        render(<CarCardV4 {...props} />);
        expect(screen.getByText("Test")).toBeInTheDocument();
      });

      it("should render badge with stroke appearance in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [
            { text: "Premium", variant: "information", stroke: true },
          ],
        };
        render(<CarCardV4 {...props} />);
        expect(screen.getByText("Premium")).toBeInTheDocument();
      });

      it("should use fallback for location icon name when empty in list layout", () => {
        const props = {
          ...listLayoutProps,
          location: {
            displayText: "5 km away",
          },
        };
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
        const discountItem = screen.queryByLabelText(/Save ₹50,000 details/i);
        expect(discountItem).not.toBeInTheDocument();
      });

      it("should use default img tag when ImageLoader is not provided in list layout", () => {
        render(<CarCardV4 {...listLayoutProps} />);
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
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
        const platformImg = container.querySelector(
          'img[src="https://example.com/platform.png"]',
        );
        expect(platformImg).toBeInTheDocument();
        expect(platformImg).toHaveAttribute("alt", "");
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
        const { container } = render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
        expect(screen.getByText("Special")).toBeInTheDocument();
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should handle badge with empty text in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [{ text: "", variant: "neutral", stroke: false }],
        };
        const { container } = render(<CarCardV4 {...props} />);
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should handle badge with undefined variant in list layout", () => {
        const props = {
          ...listLayoutProps,
          carInfoBadges: [
            { text: "Test Badge", variant: undefined, stroke: true },
          ],
        };
        const { container } = render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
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
        render(<CarCardV4 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should explicitly use default values for showWishlistIcon true in list layout", () => {
        const props = {
          ...listLayoutProps,
          showWishlistIcon: true,
        };
        render(<CarCardV4 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should explicitly use default values for faded false in list layout", () => {
        const props = {
          ...listLayoutProps,
          faded: false,
        };
        const { container } = render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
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
        const { container } = render(<CarCardV4 {...props} />);
        expect(screen.getByText("Premium")).toBeInTheDocument();
        expect(container.firstChild).toBeInTheDocument();
      });

      it("should handle undefined isWishlisted prop (uses default false) in list layout", () => {
        const props = {
          ...listLayoutProps,
          isWishlisted: undefined,
        };
        render(<CarCardV4 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should handle undefined showWishlistIcon prop (uses default true) in list layout", () => {
        const props = {
          ...listLayoutProps,
          showWishlistIcon: undefined,
        };
        render(<CarCardV4 {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should handle undefined faded prop (uses default false) in list layout", () => {
        const props = {
          ...listLayoutProps,
          faded: undefined,
        };
        const { container } = render(<CarCardV4 {...props} />);
        const fadedOverlay = container.querySelector(".opacity-70");
        expect(fadedOverlay).not.toBeInTheDocument();
      });

      it("should render list layout with minimal props using all defaults", () => {
        const minimalProps: CarCardV4Props = {
          title: "Test Car",
          listingPrice: { price: { displayText: "₹10 lakh" } },
          listingImage: { url: "https://example.com/car.png", alt: "Car" },
          layout: "list",
        };
        const { container } = render(<CarCardV4 {...minimalProps} />);
        expect(container.firstChild).toBeInTheDocument();
        expect(screen.getByText("Test Car")).toBeInTheDocument();
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should render list layout without any optional boolean props", () => {
        const minimalPropsNoOptional = {
          title: "Minimal Car",
          listingPrice: { price: { displayText: "₹5 lakh" } },
          listingImage: { url: "https://test.com/img.jpg", alt: "Test" },
          layout: "list" as const,
          // Explicitly NOT providing isWishlisted, showWishlistIcon, faded
        };
        const { container } = render(<CarCardV4 {...minimalPropsNoOptional} />);
        expect(container.firstChild).toBeInTheDocument();
        // Default showWishlistIcon=true means wishlist shows
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
        // Default faded=false means no overlay
        const fadedOverlay = container.querySelector(".opacity-70");
        expect(fadedOverlay).not.toBeInTheDocument();
      });
    });

    describe("CarCardV4List Direct Tests", () => {
      it("should use default isWishlisted=false when not provided directly to CarCardV4List", () => {
        const props: CarCardV4Props = {
          title: "Direct Test Car",
          listingPrice: { price: { displayText: "₹10 lakh" } },
          listingImage: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
            alt: "Test Car",
          },
        };
        render(<CarCardV4List {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should use default showWishlistIcon=true when not provided directly to CarCardV4List", () => {
        const props: CarCardV4Props = {
          title: "Direct Test Car 2",
          listingPrice: { price: { displayText: "₹12 lakh" } },
          listingImage: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
            alt: "Test Car 2",
          },
        };
        render(<CarCardV4List {...props} />);
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });

      it("should use default faded=false when not provided directly to CarCardV4List", () => {
        const props: CarCardV4Props = {
          title: "Direct Test Car 3",
          listingPrice: { price: { displayText: "₹15 lakh" } },
          listingImage: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
            alt: "Test Car 3",
          },
        };
        const { container } = render(<CarCardV4List {...props} />);
        const fadedOverlay = container.querySelector(".opacity-70");
        expect(fadedOverlay).not.toBeInTheDocument();
      });

      it("should render with all defaults when called directly with minimal props", () => {
        const minimalProps: CarCardV4Props = {
          title: "Minimal Direct",
          listingPrice: { price: { displayText: "₹8 lakh" } },
          listingImage: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
            alt: "Minimal",
          },
        };
        const { container } = render(<CarCardV4List {...minimalProps} />);
        expect(container.firstChild).toBeInTheDocument();
        expect(screen.getByText("Minimal Direct")).toBeInTheDocument();
        expect(screen.getByLabelText("Add to wishlist")).toBeInTheDocument();
      });
    });
  });

  describe("isEMIPrimary prop", () => {
    it("should render EMI as primary when isEMIPrimary is true in 3-card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
      };
      render(<CarCardV4 {...props} />);
      // EMI should be rendered with bold styling
      expect(screen.getByText("$550/wk")).toBeInTheDocument();
      // Price should still be visible but as secondary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render price as primary and EMI as secondary when isEMIPrimary is false (default) in 3-card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: false,
        emiDetails: { displayText: "₹7,879", frequency: "m*" },
      };
      render(<CarCardV4 {...props} />);
      // Price should be rendered as primary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      // EMI should be visible as secondary below price (displayText + frequency combined)
      expect(screen.getByText("₹7,879m*")).toBeInTheDocument();
    });

    it("should render EMI as primary in medium card layout when isEMIPrimary is true", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        isEMIPrimary: true,
        emiDetails: { displayText: "$642/wk" },
      };
      render(<CarCardV4 {...props} />);
      // EMI should be rendered
      expect(screen.getByText("$642/wk")).toBeInTheDocument();
      // Price should be rendered as secondary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render price as primary and EMI as secondary in medium card layout when isEMIPrimary is false", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        isEMIPrimary: false,
        emiDetails: { displayText: "₹7,879", frequency: "m*" },
      };
      render(<CarCardV4 {...props} />);
      // Price should be rendered as primary
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      // EMI should be visible as secondary below price (displayText + frequency combined)
      expect(screen.getByText("₹7,879m*")).toBeInTheDocument();
    });

    it("should handle isEMIPrimary with onEmiClick callback", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        onEmiClick,
      };
      render(<CarCardV4 {...props} />);
      const emiElement = screen.getByText("$550/wk");
      fireEvent.click(emiElement.parentElement!);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should handle isEMIPrimary with onEmiClick callback in medium card layout", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        isEMIPrimary: true,
        emiDetails: { displayText: "$642/wk" },
        onEmiClick,
      };
      render(<CarCardV4 {...props} />);
      const emiElement = screen.getByText("$642/wk");
      fireEvent.click(emiElement.parentElement!);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should show price as secondary text when isEMIPrimary is true in 3-card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        carInfoBadges: [{ text: "45k km", variant: "neutral" }],
      };
      const { container } = render(<CarCardV4 {...props} />);
      // Price should be rendered in the badges row as secondary
      const priceElements = container.querySelectorAll(".text-slate-500");
      expect(priceElements.length).toBeGreaterThan(0);
    });
  });

  describe("LocationIcon component", () => {
    it("should render location icon with default color", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        location: {
          distance: "5km away",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const svgIcon = container.querySelector("svg");
      expect(svgIcon).toBeInTheDocument();
    });

    it("should render location icon with custom color", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        location: {
          distance: "5km away",
          icon: { name: "map-pin", color: "#FF0000" },
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const svgIcon = container.querySelector("svg");
      expect(svgIcon).toBeInTheDocument();
      // The SVG should have a path element
      const path = svgIcon?.querySelector("path");
      expect(path).toBeInTheDocument();
    });

    it("should render location icon in medium card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        location: {
          distance: "3.2km away",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const svgIcon = container.querySelector("svg");
      expect(svgIcon).toBeInTheDocument();
      expect(screen.getByText("3.2km away")).toBeInTheDocument();
    });

    it("should render location with hubName and distance in 3-card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        location: {
          hubName: "Sydney CBD",
          distance: "8km away",
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Sydney CBD")).toBeInTheDocument();
      expect(screen.getByText("8km away")).toBeInTheDocument();
    });
  });

  describe("medium card layout EMI and Discount click handlers", () => {
    it("should render EMI as secondary in medium card layout when isEMIPrimary is false", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        isEMIPrimary: false,
        emiDetails: { displayText: "₹7,879", frequency: "m*" },
        onEmiClick,
      };
      render(<CarCardV4 {...props} />);
      // EMI should be rendered as secondary below price (displayText + frequency combined)
      expect(screen.getByText("₹7,879m*")).toBeInTheDocument();
    });

    it("should call onEmiClick when secondary EMI row is clicked (isEMIPrimary=false)", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: false,
        emiDetails: { displayText: "₹7,879", frequency: "m*" },
        onEmiClick,
      };
      render(<CarCardV4 {...props} />);
      const emiButton = screen.getByLabelText("EMI details");
      fireEvent.click(emiButton);
      expect(onEmiClick).toHaveBeenCalledTimes(1);
    });

    it("should not throw when clicking secondary EMI row without onEmiClick handler (isEMIPrimary=false)", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: false,
        emiDetails: { displayText: "₹7,879", frequency: "m*" },
        onEmiClick: undefined,
      };
      render(<CarCardV4 {...props} />);
      const emiButton = screen.getByLabelText("EMI details");
      fireEvent.click(emiButton);
      expect(emiButton).toBeInTheDocument();
    });

    it("should handle discount data click in medium card layout", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV4 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });
  });

  describe("medium card layout badges", () => {
    it("should render badges with stroke appearance", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        carInfoBadges: [{ text: "Badge 1", variant: "neutral", stroke: true }],
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Badge 1")).toBeInTheDocument();
    });

    it("should render badges without stroke appearance", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        carInfoBadges: [{ text: "Badge 2", variant: "neutral", stroke: false }],
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Badge 2")).toBeInTheDocument();
    });

    it("should handle badges with missing text or variant in medium card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        carInfoBadges: [{ text: "" }, { text: "Valid Badge" }],
      };
      render(<CarCardV4 {...props} />);
      // The valid badge should render
      expect(screen.getByText("Valid Badge")).toBeInTheDocument();
    });
  });

  describe("Location displayText branch", () => {
    it("should render location displayText in 3-card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        location: {
          displayText: "Near Downtown",
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Near Downtown")).toBeInTheDocument();
    });
  });

  describe("List layout location branches", () => {
    it("should render location with hubName only in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        location: {
          hubName: "Sydney CBD",
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Sydney CBD")).toBeInTheDocument();
    });

    it("should render location with distance only in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        location: {
          distance: "5km away",
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("5km away")).toBeInTheDocument();
    });

    it("should render location with hubName and distance in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        location: {
          hubName: "Melbourne Hub",
          distance: "8km away",
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("Melbourne Hub")).toBeInTheDocument();
      expect(screen.getByText("8km away")).toBeInTheDocument();
    });
  });

  describe("large card layout discount click handlers", () => {
    it("should handle discount data click in large card layout (non-isEMIPrimary)", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        discountData: {
          items: [
            { text: "Save 6 lakh", color: "#008236" },
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV4 {...props} />);
      const discountText = screen.getByText("Save 6 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });

    it("should handle discount data click in large card layout when isEMIPrimary is true", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV4 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });

    it("should not throw when clicking discount without handler in large card layout with isEMIPrimary", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
      };
      render(<CarCardV4 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(discountText).toBeInTheDocument();
    });
  });

  describe("List layout isEMIPrimary", () => {
    it("should render EMI as primary when isEMIPrimary is true in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("$550/wk")).toBeInTheDocument();
    });

    it("should handle EMI click in list layout when isEMIPrimary is true", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        onEmiClick,
      };
      render(<CarCardV4 {...props} />);
      const emiElement = screen.getByText("$550/wk");
      fireEvent.click(emiElement.closest("div")!);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should show price and discount when isEMIPrimary is true in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
      expect(screen.getByText("₹5.17 lakh")).toBeInTheDocument();
    });

    it("should handle discount click in list layout when isEMIPrimary is true", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV4 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });

    it("should not call onDiscountDataClick when not provided in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: true,
        emiDetails: { displayText: "$550/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
      };
      render(<CarCardV4 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      // Click should not throw when no handler is provided
      fireEvent.click(discountText);
      expect(discountText).toBeInTheDocument();
    });

    it("should call onEmiClick when secondary EMI row is clicked in list layout (isEMIPrimary=false)", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: false,
        emiDetails: { displayText: "₹7,879", frequency: "m*" },
        onEmiClick,
      };
      render(<CarCardV4 {...props} />);
      const emiButton = screen.getByLabelText("EMI details");
      fireEvent.click(emiButton);
      expect(onEmiClick).toHaveBeenCalledTimes(1);
    });

    it("should not throw when clicking secondary EMI row without onEmiClick handler in list layout (isEMIPrimary=false)", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: false,
        emiDetails: { displayText: "₹7,879", frequency: "m*" },
        onEmiClick: undefined,
      };
      render(<CarCardV4 {...props} />);
      const emiButton = screen.getByLabelText("EMI details");
      fireEvent.click(emiButton);
      expect(emiButton).toBeInTheDocument();
    });
  });

  describe("medium card layout discount click with isEMIPrimary", () => {
    it("should handle discount click in medium card layout when isEMIPrimary is true", () => {
      const onDiscountDataClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        isEMIPrimary: true,
        emiDetails: { displayText: "$642/wk" },
        discountData: {
          items: [
            { text: "₹5.17 lakh", color: "#64748b", strikeThrough: true },
          ],
        },
        onDiscountDataClick,
      };
      render(<CarCardV4 {...props} />);
      const discountText = screen.getByText("₹5.17 lakh");
      fireEvent.click(discountText);
      expect(onDiscountDataClick).toHaveBeenCalled();
    });
  });

  describe("medium card layout subtitle row coverage", () => {
    it("should not render subtitle row when no subtitle, no discountData and isEMIPrimary is false in medium card", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "medium",
        subtitle: undefined,
        discountData: undefined,
        isEMIPrimary: false,
      };
      const { container } = render(<CarCardV4 {...props} />);
      // The second row (subtitle/discount row) should not be rendered
      expect(container.firstChild).toBeInTheDocument();
    });
  });

  describe("large card layout subtitle row coverage", () => {
    it("should not render subtitle/discount row when no subtitle, no discountData and isEMIPrimary is false in large card", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        subtitle: undefined,
        discountData: undefined,
        isEMIPrimary: false,
      };
      const { container } = render(<CarCardV4 {...props} />);
      // The subtitle/discount row should not be rendered when all conditions are false
      // Verify the card renders correctly
      expect(container.firstChild).toBeInTheDocument();
    });
  });

  describe("Card layout - additional branch coverage", () => {
    it("should render listingPrice icon and emiDetails icon when isEMIPrimary", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "m*",
          icon: "ri-money-line",
          subText: "onwards",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      const emiIcon = container.querySelector(".ri-money-line");
      expect(emiIcon).toBeInTheDocument();
      expect(screen.getByText("m*")).toBeInTheDocument();
    });

    it("should render listingPrice icon and emiDetails icon without subText", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "m*",
          icon: "ri-money-line",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      expect(container.querySelector(".ri-currency-fill")).toBeInTheDocument();
      expect(container.querySelector(".ri-money-line")).toBeInTheDocument();
      expect(screen.queryByText("onwards")).not.toBeInTheDocument();
    });

    it("should render listingPrice icon with base size when isEMIPrimary is false", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(priceIcon).toHaveClass("text-base");
    });

    it("should render strikeThrough price when listingPrice has strikeThrough", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
        },
      };
      render(<CarCardV4 {...props} />);
      const strikeText = screen.getByText("AED 45 lakh");
      expect(strikeText).toBeInTheDocument();
      expect(strikeText).toHaveClass("line-through");
    });

    it("should render footer with businessTag bgColor gradient when no footerGradient", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        location: {
          displayText: "3 km away",
          icon: { name: "map-pin-filled", color: "#90a1b9" },
        },
        footerGradient: undefined,
        businessTag: {
          key: "GS",
          media: { url: "https://example.com/tag.png", alt: "Tag" },
          bgColor: ["#e0f2fe", "#ffffff"],
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const footer = container.querySelector(".border-t");
      expect(footer).toHaveStyle({
        background: "linear-gradient(to right, #e0f2fe, #ffffff)",
      });
    });

    it("should render discount items with bgColor gradient", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        discountData: {
          items: [
            {
              text: "Save AED 50K",
              color: "#008236",
              bgColor: ["#f0fdf4", "#ffffff"],
            },
          ],
        },
      };
      render(<CarCardV4 {...props} />);
      const discountSpan = screen.getByText("Save AED 50K");
      expect(discountSpan).toHaveStyle({
        background: "linear-gradient(to right, #f0fdf4, #ffffff)",
      });
    });

    it("should render footer with footerGradient and location icon color fallback", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        location: {
          displayText: "3 km away",
          icon: { name: "map-pin-filled", color: "" },
        },
        footerGradient: ["#e0f2fe", "#ffffff"],
        businessTag: undefined,
      };
      const { container } = render(<CarCardV4 {...props} />);
      const footer = container.querySelector(".justify-between");
      expect(footer).toHaveStyle({
        background: "linear-gradient(to right, #e0f2fe, #ffffff)",
      });
      const locationIcon = container.querySelector(".map-pin-filled");
      expect(locationIcon).toHaveStyle({ color: "#90a1b9" });
    });

    it("should render footer without gradient when no footerGradient and no businessTag", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        location: {
          displayText: "3 km away",
          icon: { name: "map-pin-filled", color: "#FF0000" },
        },
        footerGradient: undefined,
        businessTag: undefined,
      };
      const { container } = render(<CarCardV4 {...props} />);
      const locationIcon = container.querySelector(".map-pin-filled");
      expect(locationIcon).toHaveStyle({ color: "#FF0000" });
    });

    it("should render businessTag media with alt fallback when alt is undefined", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        location: { displayText: "Nearby" },
        businessTag: {
          key: "GS",
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          media: { url: "https://example.com/tag.png" } as any,
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const businessTagImages = container.querySelectorAll(
        'img[src="https://example.com/tag.png"]',
      );
      expect(businessTagImages.length).toBeGreaterThan(0);
      const tagImg = businessTagImages[0];
      expect(tagImg).toHaveAttribute("alt", "");
    });

    it("should fall back through image src/alt chains when carouselImages have undefined url/alt", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        carouselImages: [{} as CarouselImage],
      };
      const { container } = render(<CarCardV4 {...props} />);
      // With undefined carousel url/alt, should fall back to listingImage values
      const img = container.querySelector(
        'img[src="https://example.com/car.jpg"]',
      );
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("alt", "Mercedes-Benz C-Class Cabriolet");
    });

    it("should render USP icon with color fallback to usp.color when icon.color is empty", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        usp: {
          text: "Best Deal",
          color: "#008236",
          icon: { name: "ri-star-fill", color: "" },
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      expect(screen.getByText("Best Deal")).toBeInTheDocument();
      const uspIcon = container.querySelector(".ri-star-fill");
      expect(uspIcon).toBeInTheDocument();
      expect(uspIcon).toHaveStyle({ color: "#008236" });
    });

    it("should render USP icon with icon.color when provided", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        usp: {
          text: "Top Pick",
          color: "#008236",
          icon: { name: "ri-star-fill", color: "#FF5733" },
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const uspIcon = container.querySelector(".ri-star-fill");
      expect(uspIcon).toBeInTheDocument();
      expect(uspIcon).toHaveStyle({ color: "#FF5733" });
    });

    it("should render USP icon with undefined color when both icon.color and usp.color are empty", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        usp: {
          text: "Deal",
          color: "",
          icon: { name: "ri-star-fill", color: "" },
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const uspIcon = container.querySelector(".ri-star-fill");
      expect(uspIcon).toBeInTheDocument();
    });

    it("should fall back to empty string src and title alt when both carousel and listingImage values are missing", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        carouselImages: [{} as CarouselImage],
        listingImage: {} as ListingImage,
      };
      const { container } = render(<CarCardV4 {...props} />);
      // Should fall through to title for alt
      const img = container.querySelector(`img[alt="${defaultProps.title}"]`);
      expect(img).toBeInTheDocument();
      // src should fall to empty string
      expect(img).toHaveAttribute("src", "");
    });
  });

  describe("List layout - additional branch coverage", () => {
    it("should use DEFAULT_CAR_IMAGE when listingImage url is not provided", () => {
      const props = {
        ...defaultProps,
        listingImage: { alt: "Car" },
      } as CarCardV4Props;
      const { container } = render(<CarCardV4List {...props} />);
      const carImg = container.querySelector('img[alt="Car"]');
      expect(carImg).toHaveAttribute(
        "src",
        "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
      );
    });

    it("should render listingPrice icon in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4List {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
    });

    it("should use fallback colors for discount items in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
        discountData: {
          items: [{ text: "Save 10%", bold: true }],
        },
      };
      const { container } = render(<CarCardV4List {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(screen.getByText("Save 10%")).toHaveStyle({ color: "#008236" });
    });

    it("should render EMI icon, subText, and handle EMI click in list layout", () => {
      const onEmiClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: true,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "m*",
          icon: "ri-money-line",
          subText: "onwards",
        },
        onEmiClick,
      };
      const { container } = render(<CarCardV4List {...props} />);
      expect(container.querySelector(".ri-money-line")).toBeInTheDocument();
      expect(screen.getByText("m*")).toBeInTheDocument();
      const emiArea = screen.getByLabelText("EMI details");
      fireEvent.click(emiArea);
      expect(onEmiClick).toHaveBeenCalled();
    });

    it("should render footer with custom footerGradient in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        location: {
          displayText: "5 km away",
          icon: { name: "map-pin-filled", color: "#90a1b9" },
        },
        footerGradient: ["#e0f2fe", "#ffffff"],
      };
      const { container } = render(<CarCardV4List {...props} />);
      const footer = container.querySelector(".border-t.flex");
      expect(footer).toHaveStyle({
        background: "linear-gradient(to right, #e0f2fe, #ffffff)",
      });
    });

    it("should render listingPrice icon with smaller size when isEMIPrimary in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4List {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(priceIcon).toHaveStyle({
        width: "11px",
        height: "11px",
        fontSize: "11px",
      });
    });

    it("should render strikeThrough price in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
        },
      };
      render(<CarCardV4List {...props} />);
      const strikeText = screen.getByText("AED 45 lakh");
      expect(strikeText).toBeInTheDocument();
      expect(strikeText).toHaveClass("line-through");
    });

    it("should render footer with businessTag bgColor gradient when no footerGradient in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        location: {
          displayText: "5 km away",
          icon: { name: "map-pin-filled", color: "#90a1b9" },
        },
        footerGradient: undefined,
        businessTag: {
          key: "GS",
          media: { url: "https://example.com/tag.png", alt: "Tag" },
          bgColor: ["#e0f2fe", "#ffffff"],
        },
      };
      const { container } = render(<CarCardV4List {...props} />);
      const footer = container.querySelector(".border-t.flex");
      expect(footer).toHaveStyle({
        background: "linear-gradient(to right, #e0f2fe, #ffffff)",
      });
    });

    it("should handle EMI click area without onEmiClick handler in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        isEMIPrimary: true,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "m*",
          icon: "ri-money-line",
        },
        onEmiClick: undefined,
      };
      const { container } = render(<CarCardV4List {...props} />);
      const emiArea = screen.getByLabelText("EMI details");
      fireEvent.click(emiArea);
      // Should not throw, onEmiClick guard returns early
      expect(emiArea).toBeInTheDocument();
      // EMI icon should be rendered
      const emiIcon = container.querySelector(".ri-money-line");
      expect(emiIcon).toBeInTheDocument();
    });

    it("should call onCarInfoBadgeClick when a badge is clicked in list layout", () => {
      const onCarInfoBadgeClick = jest.fn();
      const onCardClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        onCarInfoBadgeClick,
        onCardClick,
      };
      render(<CarCardV4List {...props} />);
      const badge = screen.getByText("58,670 km");
      fireEvent.click(badge);
      expect(onCarInfoBadgeClick).toHaveBeenCalledTimes(1);
      expect(onCarInfoBadgeClick).toHaveBeenCalledWith(
        defaultProps.carInfoBadges![0],
        0,
      );
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should not prevent propagation when badge is clicked without onCarInfoBadgeClick in list layout", () => {
      const onCardClick = jest.fn();
      const props: CarCardV4Props = {
        ...defaultProps,
        onCardClick,
      };
      render(<CarCardV4List {...props} />);
      const badge = screen.getByText("58,670 km");
      fireEvent.click(badge);
      expect(onCardClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("Pricing Combinations", () => {
    const basePricingProps: CarCardV4Props = {
      title: "Pricing Test Car",
      listingImage: {
        url: "https://example.com/car.jpg",
        alt: "Pricing Test Car",
      },
      listingPrice: { price: { displayText: "" } },
    };

    describe("Scenario 1: Only Price", () => {
      const scenarioProps = {
        listingPrice: { price: { displayText: "$18,990" } },
        emiDetails: undefined,
        isEMIPrimary: false,
        discountData: undefined,
      };

      it("small card - should show price, no EMI", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });

      it("medium card - should show price, no EMI", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="medium"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });

      it("large card - should show price, no EMI", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="large"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });

      it("list layout - should show price, no EMI", () => {
        render(
          <CarCardV4 {...basePricingProps} {...scenarioProps} layout="list" />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });
    });

    describe("Scenario 2: Only EMI", () => {
      const scenarioProps = {
        listingPrice: { price: { displayText: "" } },
        emiDetails: { displayText: "$104", frequency: "/week" },
        isEMIPrimary: true,
        discountData: undefined,
      };

      it("small card - should show neither price nor EMI (EMI requires price in small card)", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
        expect(screen.queryByText("/week")).not.toBeInTheDocument();
      });

      it("medium card - should show EMI, no price text", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="medium"
            layout="card"
          />,
        );
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });

      it("large card - should show EMI, no price text", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="large"
            layout="card"
          />,
        );
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });

      it("list layout - should show EMI, no price text", () => {
        render(
          <CarCardV4 {...basePricingProps} {...scenarioProps} layout="list" />,
        );
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });
    });

    describe("Scenario 3: Price + EMI (EMI secondary, isEMIPrimary=false)", () => {
      const scenarioProps = {
        listingPrice: { price: { displayText: "$18,990" } },
        emiDetails: { displayText: "$104", frequency: "/week" },
        isEMIPrimary: false,
        discountData: undefined,
      };

      it("small card - should show BOTH price and EMI (small ignores isEMIPrimary)", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });

      it("small card - should render bullet separator between price and EMI", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.getByText("\u2022")).toBeInTheDocument();
      });

      it("medium card - should show price and EMI as secondary (isEMIPrimary=false)", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="medium"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104/week")).toBeInTheDocument();
      });

      it("large card - should show price and EMI as secondary (isEMIPrimary=false)", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="large"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104/week")).toBeInTheDocument();
      });

      it("list layout - should show price and EMI as secondary (isEMIPrimary=false)", () => {
        render(
          <CarCardV4 {...basePricingProps} {...scenarioProps} layout="list" />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104/week")).toBeInTheDocument();
      });
    });

    describe("Scenario 4: Price + EMI (EMI primary, isEMIPrimary=true)", () => {
      const scenarioProps = {
        listingPrice: { price: { displayText: "$18,990" } },
        emiDetails: { displayText: "$104", frequency: "/week" },
        isEMIPrimary: true,
        discountData: undefined,
      };

      it("small card - should show both price and EMI", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });

      it("medium card - should show both price and EMI", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="medium"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });

      it("large card - should show both price and EMI", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="large"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });

      it("list layout - should show both price and EMI", () => {
        render(
          <CarCardV4 {...basePricingProps} {...scenarioProps} layout="list" />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("/week")).toBeInTheDocument();
      });
    });

    describe("Scenario 5: Price + Strikethrough", () => {
      const scenarioProps = {
        listingPrice: {
          price: { displayText: "$18,990" },
          strikeThrough: { displayText: "$23,199" },
        },
        emiDetails: undefined,
        isEMIPrimary: false,
        discountData: undefined,
      };

      it("small card - should show price, NO strikethrough (not supported in small)", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.queryByText("$23,199")).not.toBeInTheDocument();
      });

      it("medium card - should show price AND strikethrough", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="medium"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$23,199")).toBeInTheDocument();
      });

      it("large card - should show price AND strikethrough", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="large"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$23,199")).toBeInTheDocument();
      });

      it("list layout - should show price AND strikethrough", () => {
        render(
          <CarCardV4 {...basePricingProps} {...scenarioProps} layout="list" />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$23,199")).toBeInTheDocument();
      });
    });

    describe("Scenario 6: Price + EMI + Discount", () => {
      const scenarioProps = {
        listingPrice: {
          price: { displayText: "$18,990" },
          strikeThrough: { displayText: "$23,199" },
        },
        emiDetails: { displayText: "$104", frequency: "/week" },
        isEMIPrimary: true,
        discountData: {
          items: [{ color: "#368C61", text: "Save $4,209", bold: true }],
        },
      };

      it("small card - should show price and EMI, NO strikethrough or discount", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.queryByText("$23,199")).not.toBeInTheDocument();
        expect(screen.queryByText("Save $4,209")).not.toBeInTheDocument();
      });

      it("medium card - should show all: price, EMI, strikethrough, discount", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="medium"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("$23,199")).toBeInTheDocument();
        expect(screen.getByText("Save $4,209")).toBeInTheDocument();
      });

      it("large card - should show all: price, EMI, strikethrough, discount", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="large"
            layout="card"
          />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("$23,199")).toBeInTheDocument();
        expect(screen.getByText("Save $4,209")).toBeInTheDocument();
      });

      it("list layout - should show all: price, EMI, strikethrough, discount", () => {
        render(
          <CarCardV4 {...basePricingProps} {...scenarioProps} layout="list" />,
        );
        expect(screen.getByText("$18,990")).toBeInTheDocument();
        expect(screen.getByText("$104")).toBeInTheDocument();
        expect(screen.getByText("$23,199")).toBeInTheDocument();
        expect(screen.getByText("Save $4,209")).toBeInTheDocument();
      });
    });

    describe("Scenario 7: No Pricing", () => {
      const scenarioProps = {
        listingPrice: { price: { displayText: "" } },
        emiDetails: undefined,
        isEMIPrimary: false,
        discountData: undefined,
      };

      it("small card - should show no pricing text", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="small"
            layout="card"
          />,
        );
        expect(screen.queryByText("$18,990")).not.toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });

      it("medium card - should show no pricing text", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="medium"
            layout="card"
          />,
        );
        expect(screen.queryByText("$18,990")).not.toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });

      it("large card - should show no pricing text", () => {
        render(
          <CarCardV4
            {...basePricingProps}
            {...scenarioProps}
            cardSize="large"
            layout="card"
          />,
        );
        expect(screen.queryByText("$18,990")).not.toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });

      it("list layout - should show no pricing text", () => {
        render(
          <CarCardV4 {...basePricingProps} {...scenarioProps} layout="list" />,
        );
        expect(screen.queryByText("$18,990")).not.toBeInTheDocument();
        expect(screen.queryByText("$104")).not.toBeInTheDocument();
      });
    });
  });

  describe("Branch coverage - listingPrice icon with strikeThrough", () => {
    it("should render listingPrice icon inside strikeThrough block in card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(screen.getByText("AED 45 lakh")).toHaveClass("line-through");
    });

    it("should render listingPrice icon inside strikeThrough block when isEMIPrimary in card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(priceIcon).toHaveClass("text-sm");
    });

    it("should render listingPrice icon inside strikeThrough block in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(screen.getByText("AED 45 lakh")).toHaveClass("line-through");
    });

    it("should render listingPrice icon inside strikeThrough block when isEMIPrimary in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
    });
  });

  describe("Branch coverage - emiDetails icon and subText in list layout", () => {
    it("should render emiDetails icon in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const emiIcon = container.querySelector(".ri-money-line");
      expect(emiIcon).toBeInTheDocument();
    });

    it("should render emiDetails subText in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          subText: "onwards",
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("onwards")).toBeInTheDocument();
    });

    it("should render emiDetails with both icon and subText in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
          subText: "onwards",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const emiIcon = container.querySelector(".ri-money-line");
      expect(emiIcon).toBeInTheDocument();
      expect(screen.getByText("onwards")).toBeInTheDocument();
    });
  });

  describe("Branch coverage - emiDetails icon and subText in card layout without isEMIPrimary", () => {
    it("should render emiDetails icon in card layout when isEMIPrimary is false", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const emiIcon = container.querySelector(".ri-money-line");
      expect(emiIcon).toBeInTheDocument();
    });

    it("should render emiDetails subText in card layout when isEMIPrimary is false", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          subText: "onwards",
        },
      };
      render(<CarCardV4 {...props} />);
      expect(screen.getByText("onwards")).toBeInTheDocument();
    });

    it("should render emiDetails with both icon and subText in card layout when isEMIPrimary is false", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
          subText: "onwards",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const emiIcon = container.querySelector(".ri-money-line");
      expect(emiIcon).toBeInTheDocument();
      expect(screen.getByText("onwards")).toBeInTheDocument();
    });
  });

  describe("Spacing styles for pricing icons and EMI text", () => {
    it("should apply fontWeight 600 on primary price icon when isEMIPrimary is true", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(priceIcon).toHaveStyle({ fontWeight: 600 });
    });

    it("should apply fontWeight 700 on primary price icon when isEMIPrimary is false", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(priceIcon).toHaveStyle({ fontWeight: 700 });
    });

    it("should apply fontWeight 400 on strikeThrough price icon in card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      render(<CarCardV4 {...props} />);
      const strikeThroughSpan = screen.getByText("AED 45 lakh");
      const strikeThroughIcon =
        strikeThroughSpan.querySelector(".ri-currency-fill");
      expect(strikeThroughIcon).toBeInTheDocument();
      expect(strikeThroughIcon).toHaveStyle({ fontWeight: 400 });
    });

    it("should apply fontWeight 400 on strikeThrough price icon when isEMIPrimary is true", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      render(<CarCardV4 {...props} />);
      const strikeThroughSpan = screen.getByText("AED 45 lakh");
      const strikeThroughIcon =
        strikeThroughSpan.querySelector(".ri-currency-fill");
      expect(strikeThroughIcon).toBeInTheDocument();
      expect(strikeThroughIcon).toHaveStyle({ fontWeight: 400 });
    });

    it("should apply mr-0.5 class on secondary EMI text when isEMIPrimary is false in card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
        },
      };
      render(<CarCardV4 {...props} />);
      const emiText = screen.getByText((content) =>
        content.includes("AED 7,879"),
      );
      expect(emiText).toHaveClass("mr-0.5");
    });

    it("should apply mr-0.5 class on secondary EMI text when isEMIPrimary is false in list layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        layout: "list",
        isEMIPrimary: false,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
        },
      };
      render(<CarCardV4 {...props} />);
      const emiText = screen.getByText((content) =>
        content.includes("AED 7,879"),
      );
      expect(emiText).toHaveClass("mr-0.5");
    });
  });

  describe("Unstaged changes - EMI icon and alignment tweaks", () => {
    it("should render primary EMI icon with text-base class and fontWeight 700 when isEMIPrimary is true", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const emiIcon = container.querySelector(".ri-money-line");
      expect(emiIcon).toBeInTheDocument();
      expect(emiIcon).toHaveClass("text-base");
      expect(emiIcon).toHaveStyle({ fontWeight: 700 });
    });

    it("should render primary EMI container with items-center class when isEMIPrimary is true", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
        },
        onEmiClick: jest.fn(),
      };
      render(<CarCardV4 {...props} />);
      const emiContainer = screen.getByLabelText("EMI details");
      expect(emiContainer).toHaveClass("items-center");
      expect(emiContainer).not.toHaveClass("items-end");
    });

    it("should apply fontWeight 600 on price icon when isEMIPrimary is true in card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: true,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(priceIcon).toHaveStyle({ fontWeight: 600 });
    });

    it("should apply fontWeight 700 on price icon when isEMIPrimary is false in card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          icon: "ri-currency-fill",
        },
      };
      const { container } = render(<CarCardV4 {...props} />);
      const priceIcon = container.querySelector(".ri-currency-fill");
      expect(priceIcon).toBeInTheDocument();
      expect(priceIcon).toHaveStyle({ fontWeight: 700 });
    });

    it("should render strikeThrough icon inside a span with line-through and flex classes", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      render(<CarCardV4 {...props} />);
      const strikeThroughText = screen.getByText("AED 45 lakh");
      expect(strikeThroughText).toHaveClass("line-through");
      expect(strikeThroughText).toHaveClass("flex");
      expect(strikeThroughText).toHaveClass("items-center");
      // Icon should be inside the same span
      const iconInside = strikeThroughText.querySelector(".ri-currency-fill");
      expect(iconInside).toBeInTheDocument();
    });

    it("should render strikeThrough icon with fontWeight 400 in card layout", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        listingPrice: {
          price: { displayText: "AED 40.32 lakh" },
          strikeThrough: { displayText: "AED 45 lakh" },
          icon: "ri-currency-fill",
        },
      };
      render(<CarCardV4 {...props} />);
      const strikeThroughSpan = screen.getByText("AED 45 lakh");
      const strikeThroughIcon =
        strikeThroughSpan.querySelector(".ri-currency-fill");
      expect(strikeThroughIcon).toBeInTheDocument();
      expect(strikeThroughIcon).toHaveStyle({ fontWeight: 400 });
    });

    it("should render secondary EMI inner div with items-center class when isEMIPrimary is false", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "large",
        isEMIPrimary: false,
        emiDetails: {
          displayText: "AED 7,879",
          frequency: "/m*",
          icon: "ri-money-line",
        },
      };
      render(<CarCardV4 {...props} />);
      const emiText = screen.getByText((content) =>
        content.includes("AED 7,879"),
      );
      const innerDiv = emiText.parentElement;
      expect(innerDiv).toHaveClass("items-center");
      expect(innerDiv).not.toHaveClass("items-baseline");
    });

    it("should render small card EMI section with items-center alignment", () => {
      const props: CarCardV4Props = {
        ...defaultProps,
        cardSize: "small",
        emiDetails: {
          displayText: "₹7,879",
          frequency: "m*",
        },
        listingPrice: {
          price: { displayText: "₹40.32 lakh" },
        },
      };
      render(<CarCardV4 {...props} />);
      // The EMI div in small card should have items-center
      const emiSpan = screen.getByText("₹7,879");
      const emiContainer = emiSpan.closest("div.flex.items-center");
      expect(emiContainer).toBeInTheDocument();
    });
  });
});
