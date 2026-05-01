import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CompactCarCard from "./index";
import type { CompactCarCardProps } from "./types";

const defaultProps: CompactCarCardProps = {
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
  assurance: {
    bgColor: ["#fff", "#f0f0f0"],
    image: { url: "https://example.com/icon.png", alt: "" },
    items: [
      { color: "#1f2937", text: "ZERO Worry", bold: true },
      { color: "#6b7280", text: "Guarantee" },
    ],
    subItems: [
      {
        icon: { name: "check", color: "" },
        text: "30 days return",
      },
    ],
  },
};

describe("CompactCarCard", () => {
  describe("Rendering", () => {
    it("should render the component", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(
        screen.getByRole("article", {
          name: /2019 Mercedes-Benz C-Class Cabriolet car listing/i,
        }),
      ).toBeInTheDocument();
    });

    it("should render title", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(
        screen.getByText("2019 Mercedes-Benz C-Class Cabriolet"),
      ).toBeInTheDocument();
    });

    it("should render subtitle when provided", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("FLUIDIC 1.6 VTVT EX")).toBeInTheDocument();
    });

    it("should not render subtitle when not provided", () => {
      const props = { ...defaultProps, subtitle: undefined };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("FLUIDIC 1.6 VTVT EX")).not.toBeInTheDocument();
    });

    it("should render all car specifications", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("58,670 km")).toBeInTheDocument();
      expect(screen.getByText("Petrol")).toBeInTheDocument();
      expect(screen.getByText("1st Owner")).toBeInTheDocument();
      expect(screen.getByText("KA-03")).toBeInTheDocument();
    });

    it("should not render specifications when carInfoBadges is empty", () => {
      const props = { ...defaultProps, carInfoBadges: [] };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("58,670 km")).not.toBeInTheDocument();
    });

    it("should render price from listingPrice.display", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("₹40.32 lakh")).toBeInTheDocument();
    });

    it("should render discountData.items with styling", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("Save ₹50,000")).toBeInTheDocument();
      expect(screen.getByText("vs new car")).toBeInTheDocument();
    });

    it("should not render discount section when discountData not provided", () => {
      const props = { ...defaultProps, discountData: undefined };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("Save ₹50,000")).not.toBeInTheDocument();
    });

    it("should render EMI details when provided", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("EMI ₹7,879/mo")).toBeInTheDocument();
    });

    it("should not render EMI section when not provided", () => {
      const props = { ...defaultProps, emiDetails: undefined };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("EMI ₹7,879/mo")).not.toBeInTheDocument();
    });
  });

  describe("Badges", () => {
    it("should render corner badge when carTag is provided", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("Recommended")).toBeInTheDocument();
    });

    it("should not render corner badge when carTag is missing", () => {
      const props = { ...defaultProps, carTag: undefined };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("Recommended")).not.toBeInTheDocument();
    });

    // Category badge rendering is currently disabled in the component
    // it("should render category badge when carCategory is provided", () => {
    //   render(<CompactCarCard {...defaultProps} />);
    //   const eliteBadge = screen
    //     .getAllByRole("img")
    //     .find((img) => img.getAttribute("alt") === "Elite");
    //   expect(eliteBadge).toBeInTheDocument();
    // });

    // it("should not render category badge when carCategory is missing", () => {
    //   const props = { ...defaultProps, carCategory: undefined };
    //   render(<CompactCarCard {...props} />);
    //   const eliteBadge = screen
    //     .queryAllByRole("img")
    //     .find((img) => img.getAttribute("alt") === "Elite");
    //   expect(eliteBadge).toBeUndefined();
    // });

    it("should render business tag when provided", () => {
      render(<CompactCarCard {...defaultProps} />);
      const businessTag = screen.getByAltText("Cars24 Owned Stock");
      expect(businessTag).toBeInTheDocument();
    });

    it("should not render business tag when missing", () => {
      const props = { ...defaultProps, businessTag: undefined };
      render(<CompactCarCard {...props} />);
      const businessTag = screen.queryByRole("button", {
        name: "Cars24 Owned Stock",
      });
      expect(businessTag).not.toBeInTheDocument();
    });

    it("should render business tag", () => {
      render(<CompactCarCard {...defaultProps} />);
      const businessTag = screen.getByAltText("Cars24 Owned Stock");
      expect(businessTag).toBeInTheDocument();
    });
  });

  describe("Assurance", () => {
    it("should render assurance section when provided", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("ZERO Worry")).toBeInTheDocument();
      expect(screen.getByText("Guarantee")).toBeInTheDocument();
    });

    it("should not render assurance when missing", () => {
      const props = { ...defaultProps, assurance: undefined };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("ZERO Worry")).not.toBeInTheDocument();
    });

    it("should render assurance subItems when provided", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText("30 days return")).toBeInTheDocument();
    });

    it("should not render subItems when not provided", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: undefined,
        },
      };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("30 days return")).not.toBeInTheDocument();
    });

    it("should render assurance without image", () => {
      const props = {
        ...defaultProps,
        assurance: {
          items: [{ color: "#1f2937", text: "Test", bold: true }],
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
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
      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render assurance section without bgColor", () => {
      const props = {
        ...defaultProps,
        assurance: {
          items: [{ color: "#1f2937", text: "Test", bold: true }],
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render assurance with separatorIcon", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          separatorIcon: { name: "chevron-right", color: "#000" },
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();
    });
  });

  describe("Wishlist", () => {
    it("should render wishlist button", () => {
      render(<CompactCarCard {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when not wishlisted", () => {
      render(<CompactCarCard {...defaultProps} isWishlisted={false} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should show correct aria-label when wishlisted", () => {
      render(<CompactCarCard {...defaultProps} isWishlisted={true} />);
      const wishlistButton = screen.getByLabelText(/remove from wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should call onWishlistClick when wishlist button is clicked", () => {
      const onWishlistClick = jest.fn();
      render(
        <CompactCarCard {...defaultProps} onWishlistClick={onWishlistClick} />,
      );
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(onWishlistClick).toHaveBeenCalledTimes(1);
    });

    it("should stop propagation when wishlist button is clicked", () => {
      const onCardClick = jest.fn();
      const onWishlistClick = jest.fn();
      render(
        <CompactCarCard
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
      render(<CompactCarCard {...defaultProps} showWishlistIcon={false} />);
      const wishlistButton = screen.queryByLabelText(/add to wishlist/i);
      expect(wishlistButton).not.toBeInTheDocument();
    });

    it("should show wishlist icon by default", () => {
      render(<CompactCarCard {...defaultProps} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      expect(wishlistButton).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("should call onCardClick when card is clicked", () => {
      const onCardClick = jest.fn();
      const { container } = render(
        <CompactCarCard {...defaultProps} onCardClick={onCardClick} />,
      );
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(onCardClick).toHaveBeenCalledTimes(1);
    });

    // EMI and Assurance click handlers have been removed from the component
    // These tests are no longer applicable
    it("should render EMI details", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText(/EMI ₹7,879\/mo/i)).toBeInTheDocument();
    });

    it("should render assurance information", () => {
      render(<CompactCarCard {...defaultProps} />);
      expect(screen.getByText(/ZERO Worry/i)).toBeInTheDocument();
      expect(screen.getByText(/Guarantee/i)).toBeInTheDocument();
    });
  });

  describe("Theme", () => {
    it("should apply light theme by default", () => {
      const { container } = render(<CompactCarCard {...defaultProps} />);
      expect(container.firstChild).toHaveClass("bg-white-500");
    });

    it("should apply dark theme when specified", () => {
      const { container } = render(
        <CompactCarCard {...defaultProps} theme="dark" />,
      );
      expect(container.firstChild).toHaveClass("bg-neutral-800");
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

      render(
        <CompactCarCard {...defaultProps} ImageLoader={CustomImageLoader} />,
      );
      const customLoaders = screen.getAllByTestId("custom-image-loader");
      expect(customLoaders.length).toBeGreaterThan(0);
    });

    it("should use default img tag when ImageLoader is not provided", () => {
      render(<CompactCarCard {...defaultProps} />);
      const images = screen.getAllByRole("img");
      expect(images.length).toBeGreaterThan(0);
    });
  });

  describe("Faded Overlay", () => {
    it("should render faded overlay when faded is true", () => {
      const { container } = render(
        <CompactCarCard {...defaultProps} faded={true} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).toBeInTheDocument();
    });

    it("should not render faded overlay when faded is false", () => {
      const { container } = render(
        <CompactCarCard {...defaultProps} faded={false} />,
      );
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });

    it("should not render faded overlay by default", () => {
      const { container } = render(<CompactCarCard {...defaultProps} />);
      const fadedOverlay = container.querySelector(".bg-white.opacity-70.z-20");
      expect(fadedOverlay).not.toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should render without onCardClick handler", () => {
      const props = { ...defaultProps, onCardClick: undefined };
      const { container } = render(<CompactCarCard {...props} />);
      const card = container.firstChild as HTMLElement;
      fireEvent.click(card);
      expect(container).toBeInTheDocument();
    });

    it("should render without onWishlistClick handler", () => {
      const props = { ...defaultProps, onWishlistClick: undefined };
      render(<CompactCarCard {...props} />);
      const wishlistButton = screen.getByLabelText(/add to wishlist/i);
      fireEvent.click(wishlistButton);
      expect(wishlistButton).toBeInTheDocument();
    });

    it("should render EMI details without handler", () => {
      render(<CompactCarCard {...defaultProps} />);
      const emiText = screen.getByText(/EMI ₹7,879\/mo/i);
      expect(emiText).toBeInTheDocument();
    });

    it("should render without platformImage", () => {
      const props = { ...defaultProps, platformImage: undefined };
      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render with platformImage", () => {
      const props = {
        ...defaultProps,
        platformImage: {
          url: "https://example.com/platform.png",
          alt: "Platform",
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      const platformImg = screen
        .getAllByRole("img")
        .find((img) => img.getAttribute("alt") === "Platform");
      expect(platformImg).toBeInTheDocument();
      expect(container).toBeInTheDocument();
    });

    it("should render carInfoBadges with empty variant", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [{ text: "Badge", variant: "", stroke: false }],
      };
      render(<CompactCarCard {...props} />);
      expect(screen.getByText("Badge")).toBeInTheDocument();
    });

    it("should render with minimal required props", () => {
      const minimalProps: CompactCarCardProps = {
        title: "Test Car",
        listingPrice: { display: "₹5.00 lakh" },
        listingImage: { url: "https://example.com/car.jpg" },
      };
      const { container } = render(<CompactCarCard {...minimalProps} />);
      expect(container).toBeInTheDocument();
      expect(screen.getByText("Test Car")).toBeInTheDocument();
      expect(screen.getByText("₹5.00 lakh")).toBeInTheDocument();
    });

    it("should use fallback alt for platformImage when alt is empty", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "https://example.com/platform.png", alt: "" },
      };
      const { container } = render(<CompactCarCard {...props} />);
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
      const { container } = render(<CompactCarCard {...props} />);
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
      render(<CompactCarCard {...props} />);
      expect(screen.getByText("Test Badge")).toBeInTheDocument();
    });

    // Category badge rendering is currently disabled in the component
    // it("should use fallback alt for carCategory when alt is empty", () => {
    //   const props = {
    //     ...defaultProps,
    //     carCategory: { url: "https://example.com/category.png", alt: "" },
    //   };
    //   const { container } = render(<CompactCarCard {...props} />);
    //   const categoryImg = container.querySelector(
    //     'img[src="https://example.com/category.png"]',
    //   );
    //   expect(categoryImg).toHaveAttribute("alt", "");
    // });

    // it("should use empty string fallback when carCategory.url is empty", () => {
    //   const props = {
    //     ...defaultProps,
    //     carCategory: { url: "", alt: "Category" },
    //   };
    //   const { container } = render(<CompactCarCard {...props} />);
    //   const categoryImg = container.querySelector('img[alt="Category"]');
    //   expect(categoryImg).toHaveAttribute("src", "");
    // });

    it("should use fallback alt for businessTag when alt is empty", () => {
      const props = {
        ...defaultProps,
        businessTag: {
          key: "GS",
          media: { url: "https://example.com/tag.png", alt: "" },
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      const tagImg = container.querySelector(
        'img[src="https://example.com/tag.png"]',
      );
      expect(tagImg).toHaveAttribute("alt", "");
    });

    it("should use empty string fallback when businessTag.media.url is empty", () => {
      const props = {
        ...defaultProps,
        businessTag: {
          key: "GS",
          media: { url: "", alt: "Business Tag" },
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      const tagImg = container.querySelector('img[alt="Business Tag"]');
      expect(tagImg).toHaveAttribute("src", "");
    });

    it("should render badge with stroke appearance when stroke is true", () => {
      const props = {
        ...defaultProps,
        carInfoBadges: [
          { text: "Stroke Badge", variant: "neutral", stroke: true },
        ],
      };
      render(<CompactCarCard {...props} />);
      expect(screen.getByText("Stroke Badge")).toBeInTheDocument();
    });

    it("should render assurance without separatorIcon", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          separatorIcon: undefined,
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();
    });

    it("should render separatorIcon with empty color", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          separatorIcon: { name: "chevron-right", color: "" },
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();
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
      render(<CompactCarCard {...props} />);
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

      const { container } = render(<CompactCarCard {...props} />);

      // Verify relative wrapper divs exist for ImageLoader
      const relativeDivs = container.querySelectorAll("div.relative");
      expect(relativeDivs.length).toBeGreaterThan(0);

      // Verify the ImageLoader is being used
      const loaderImgs = screen.getAllByTestId("custom-loader-img");
      expect(loaderImgs.length).toBeGreaterThan(0);
    });

    it("should use empty fallback for platformImage.url", () => {
      const props = {
        ...defaultProps,
        platformImage: { url: "", alt: "Platform" },
      };
      const { container } = render(<CompactCarCard {...props} />);
      const platformImg = container.querySelector('img[alt="Platform"]');
      expect(platformImg).toHaveAttribute("src", "");
    });

    it("should use empty fallback for listingImage.url with ImageLoader", () => {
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
          data-src={src}
        >
          {alt}
        </div>
      );

      const props = {
        ...defaultProps,
        listingImage: { url: "", alt: "Test Car" },
        ImageLoader: CustomImageLoader,
      };
      render(<CompactCarCard {...props} />);
      const loaders = screen.getAllByTestId("custom-image-loader");
      // Find the listing image loader (it should contain "Test Car" text)
      const listingImageLoader = loaders.find((loader) =>
        loader.textContent?.includes("Test Car"),
      );
      expect(listingImageLoader).toHaveAttribute("data-src", "");
    });

    it("should use empty fallback for listingImage.url without ImageLoader", () => {
      const props = {
        ...defaultProps,
        listingImage: { url: "", alt: "Test Car" },
        ImageLoader: undefined,
      };
      const { container } = render(<CompactCarCard {...props} />);
      const img = container.querySelector('img[alt="Test Car"]');
      expect(img).toHaveAttribute("src", "");
    });

    it("should use containerClassName when ImageLoader is provided", () => {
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
        ImageLoader: CustomImageLoader,
      };

      const { container } = render(<CompactCarCard {...props} />);

      // Verify that containerClassName divs are used for ImageLoader
      const relativeDivs = container.querySelectorAll("div.relative");
      expect(relativeDivs.length).toBeGreaterThan(0);

      // Verify the ImageLoader images are rendered
      const loaderImgs = screen.getAllByTestId("custom-loader-img");
      expect(loaderImgs.length).toBeGreaterThan(0);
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

      const { container } = render(<CompactCarCard {...props} />);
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

      const { container } = render(<CompactCarCard {...props} />);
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

      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();

      // Verify the image is rendered with regular img tag
      const assuranceImg = screen.getByAltText("Assurance Icon");
      expect(assuranceImg).toBeInTheDocument();
    });

    it("should use fallback for carTag displayText and icon when empty", () => {
      const props = {
        ...defaultProps,
        carTag: { displayText: "", variant: "neutral", icon: "" },
      };
      const { container } = render(<CompactCarCard {...props} />);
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
      const { container } = render(<CompactCarCard {...props} />);
      const assuranceImg = container.querySelector('img[alt="Assurance"]');
      expect(assuranceImg).toHaveAttribute("src", "");
    });

    it("should use fallback for assurance subItems text when empty", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: [{ icon: { name: "check", color: "#000" }, text: "" }],
        },
      };
      const { container } = render(<CompactCarCard {...props} />);
      expect(container).toBeInTheDocument();
    });
  });

  describe("New Features", () => {
    describe("onDiscountDataClick", () => {
      it("should call onDiscountDataClick when discount item is clicked", () => {
        const onDiscountDataClick = jest.fn();
        render(
          <CompactCarCard
            {...defaultProps}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );

        const discountItem = screen.getByText("Save ₹50,000");
        fireEvent.click(discountItem);

        expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
        expect(onDiscountDataClick).toHaveBeenCalledWith(
          expect.any(Object),
          expect.objectContaining({
            color: "#368C61",
            text: "Save ₹50,000",
            bold: true,
          }),
        );
      });

      it("should stop propagation when discount item is clicked", () => {
        const onCardClick = jest.fn();
        const onDiscountDataClick = jest.fn();
        render(
          <CompactCarCard
            {...defaultProps}
            onCardClick={onCardClick}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );

        const discountItem = screen.getByText("Save ₹50,000");
        fireEvent.click(discountItem);

        expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
        expect(onCardClick).not.toHaveBeenCalled();
      });

      it("should render discount items with aria-label when onDiscountDataClick is provided", () => {
        const onDiscountDataClick = jest.fn();
        render(
          <CompactCarCard
            {...defaultProps}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );

        const discountItem = screen.getByText("Save ₹50,000");
        expect(discountItem).toHaveAttribute(
          "aria-label",
          "Save ₹50,000 details",
        );
      });

      it("should not render discount items with aria-label when onDiscountDataClick is not provided", () => {
        render(<CompactCarCard {...defaultProps} />);

        const discountItem = screen.getByText("Save ₹50,000");
        expect(discountItem).not.toHaveAttribute("aria-label");
      });

      it("should add cursor-pointer class when onDiscountDataClick is provided", () => {
        const onDiscountDataClick = jest.fn();
        render(
          <CompactCarCard
            {...defaultProps}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );

        const discountItem = screen.getByText("Save ₹50,000");
        expect(discountItem).toHaveClass("cursor-pointer");
      });

      it("should not add cursor-pointer class when onDiscountDataClick is not provided", () => {
        render(<CompactCarCard {...defaultProps} />);

        const discountItem = screen.getByText("Save ₹50,000");
        expect(discountItem).not.toHaveClass("cursor-pointer");
      });

      it("should work without onDiscountDataClick handler", () => {
        const { container } = render(<CompactCarCard {...defaultProps} />);
        const discountItem = screen.getByText("Save ₹50,000");
        fireEvent.click(discountItem);
        expect(container).toBeInTheDocument();
      });

      it("should handle multiple discount items with onDiscountDataClick", () => {
        const onDiscountDataClick = jest.fn();
        render(
          <CompactCarCard
            {...defaultProps}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );

        const firstDiscount = screen.getByText("Save ₹50,000");
        const secondDiscount = screen.getByText("vs new car");

        fireEvent.click(firstDiscount);
        expect(onDiscountDataClick).toHaveBeenCalledWith(
          expect.any(Object),
          expect.objectContaining({ text: "Save ₹50,000" }),
        );

        fireEvent.click(secondDiscount);
        expect(onDiscountDataClick).toHaveBeenCalledWith(
          expect.any(Object),
          expect.objectContaining({ text: "vs new car" }),
        );

        expect(onDiscountDataClick).toHaveBeenCalledTimes(2);
      });
    });

    describe("Loading State", () => {
      it("should render skeleton when isLoading is true", () => {
        const { container } = render(
          <CompactCarCard {...defaultProps} isLoading={true} />,
        );

        // Should not render actual content
        expect(screen.queryByText(defaultProps.title)).not.toBeInTheDocument();

        // Should render skeleton (check for skeleton structure)
        expect(container.querySelector(".animate-pulse")).toBeInTheDocument();
      });

      it("should render actual content when isLoading is false", () => {
        render(<CompactCarCard {...defaultProps} isLoading={false} />);

        // Should render actual content
        expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
        expect(screen.getByText(defaultProps.subtitle!)).toBeInTheDocument();
      });

      it("should default isLoading to false", () => {
        render(<CompactCarCard {...defaultProps} />);

        // Should render actual content
        expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
      });

      it("should not render any interactive elements in loading state", () => {
        render(<CompactCarCard {...defaultProps} isLoading={true} />);

        // Should not render wishlist button
        expect(screen.queryByLabelText(/wishlist/i)).not.toBeInTheDocument();

        // Should not render car content
        expect(screen.queryByText(defaultProps.title)).not.toBeInTheDocument();
      });

      it("should render skeleton with correct height", () => {
        const { container } = render(
          <CompactCarCard {...defaultProps} isLoading={true} />,
        );

        const skeleton = container.querySelector(".h-\\[15\\.625rem\\]");
        expect(skeleton).toBeInTheDocument();
      });

      it("should render skeleton with correct styling", () => {
        const { container } = render(
          <CompactCarCard {...defaultProps} isLoading={true} />,
        );

        // Check for skeleton styling classes
        const skeleton = container.querySelector(".bg-white.rounded-2xl");
        expect(skeleton).toBeInTheDocument();
      });
    });

    describe("DeepLink URL", () => {
      it("should render as anchor tag when deepLinkUrl is provided", () => {
        const deepLinkUrl = "https://example.com/car/123";
        const { container } = render(
          <CompactCarCard {...defaultProps} deepLinkUrl={deepLinkUrl} />,
        );

        const anchor = container.querySelector("a");
        expect(anchor).toBeInTheDocument();
        expect(anchor).toHaveAttribute("href", deepLinkUrl);
      });

      it("should render as div when deepLinkUrl is not provided", () => {
        const { container } = render(<CompactCarCard {...defaultProps} />);

        const anchor = container.querySelector("a");
        expect(anchor).not.toBeInTheDocument();

        const card = container.firstChild as HTMLElement;
        expect(card.tagName).toBe("DIV");
      });

      it("should render as div when deepLinkUrl is undefined", () => {
        const { container } = render(
          <CompactCarCard {...defaultProps} deepLinkUrl={undefined} />,
        );

        const anchor = container.querySelector("a");
        expect(anchor).not.toBeInTheDocument();
      });

      it("should render as div when deepLinkUrl is empty string", () => {
        const { container } = render(
          <CompactCarCard {...defaultProps} deepLinkUrl="" />,
        );

        const card = container.firstChild as HTMLElement;
        expect(card.tagName).toBe("DIV");
      });

      it("should maintain all functionality when rendered as anchor", () => {
        const deepLinkUrl = "https://example.com/car/123";
        const onCardClick = jest.fn();
        const onWishlistClick = jest.fn();

        render(
          <CompactCarCard
            {...defaultProps}
            deepLinkUrl={deepLinkUrl}
            onCardClick={onCardClick}
            onWishlistClick={onWishlistClick}
          />,
        );

        // Test wishlist still works
        const wishlistButton = screen.getByLabelText(/add to wishlist/i);
        fireEvent.click(wishlistButton);
        expect(onWishlistClick).toHaveBeenCalledTimes(1);

        // Test card click still works
        const card = screen.getByRole("article");
        fireEvent.click(card);
        expect(onCardClick).toHaveBeenCalledTimes(1);
      });

      it("should prevent default navigation when wishlist is clicked inside anchor", () => {
        const deepLinkUrl = "https://example.com/car/123";
        const onWishlistClick = jest.fn();

        render(
          <CompactCarCard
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
          <CompactCarCard
            {...defaultProps}
            deepLinkUrl={deepLinkUrl}
            onDiscountDataClick={onDiscountDataClick}
          />,
        );

        const discountItem = screen.getByText("Save ₹50,000");
        fireEvent.click(discountItem);

        expect(onDiscountDataClick).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe("CTA Buttons", () => {
    it("should not render CTA buttons when showCta is false (default)", () => {
      const props = {
        ...defaultProps,
        cta: [
          {
            text: "Free Test Drive",
            size: "medium",
            variant: "primary",
          },
        ],
      };
      render(<CompactCarCard {...props} />);
      expect(screen.queryByText("Free Test Drive")).not.toBeInTheDocument();
    });

    it("should not render CTA buttons when showCta is true but cta is undefined", () => {
      const props = {
        ...defaultProps,
        showCta: true,
        cta: undefined,
      };
      render(<CompactCarCard {...props} />);
      // Component should render without errors
      expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    });

    it("should not render CTA buttons when showCta is true but cta is empty array", () => {
      const props = {
        ...defaultProps,
        showCta: true,
        cta: [],
      };
      render(<CompactCarCard {...props} />);
      // Component should render without errors
      expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    });

    it("should render single CTA button when showCta is true", () => {
      const props = {
        ...defaultProps,
        showCta: true,
        cta: [
          {
            text: "Free Test Drive",
            size: "medium",
            variant: "primary",
          },
        ],
      };
      render(<CompactCarCard {...props} />);
      expect(screen.getByText("Free Test Drive")).toBeInTheDocument();
    });

    it("should render multiple CTA buttons with separators", () => {
      const { container } = render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            { text: "Test Drive", size: "medium", variant: "primary" },
            { text: "View Details", size: "medium", variant: "secondary" },
          ]}
        />,
      );
      expect(screen.getByText("Test Drive")).toBeInTheDocument();
      expect(screen.getByText("View Details")).toBeInTheDocument();
      // Check for separator (w-[0.5px] class)
      const separator = container.querySelector(".w-\\[0\\.5px\\].h-400");
      expect(separator).toBeInTheDocument();
    });

    it("should call onCtaClick when CTA button is clicked", () => {
      const onCtaClick = jest.fn();
      render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            {
              text: "Free Test Drive",
              size: "medium",
              variant: "primary",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/test-drive" },
              },
            },
          ]}
          onCtaClick={onCtaClick}
        />,
      );

      const ctaButton = screen.getByText("Free Test Drive");
      fireEvent.click(ctaButton);

      expect(onCtaClick).toHaveBeenCalledTimes(1);
      expect(onCtaClick).toHaveBeenCalledWith(
        expect.objectContaining({ text: "Free Test Drive" }),
        0,
      );
    });

    it("should not call onCtaClick when disabled CTA button is clicked", () => {
      const onCtaClick = jest.fn();
      render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            {
              text: "Free Test Drive",
              size: "medium",
              variant: "primary",
              disabled: true,
            },
          ]}
          onCtaClick={onCtaClick}
        />,
      );

      const ctaButton = screen.getByText("Free Test Drive");
      fireEvent.click(ctaButton);

      expect(onCtaClick).not.toHaveBeenCalled();
    });

    it("should stop propagation when CTA button is clicked", () => {
      const onCardClick = jest.fn();
      const onCtaClick = jest.fn();
      render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            {
              text: "Free Test Drive",
              size: "medium",
              variant: "primary",
            },
          ]}
          onCardClick={onCardClick}
          onCtaClick={onCtaClick}
        />,
      );

      const ctaButton = screen.getByText("Free Test Drive");
      fireEvent.click(ctaButton);

      expect(onCtaClick).toHaveBeenCalledTimes(1);
      expect(onCardClick).not.toHaveBeenCalled();
    });

    it("should render CTA with redirection data", () => {
      render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            {
              text: "Free Test Drive",
              size: "medium",
              variant: "primary",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/test-drive" },
                ga: { eventAction: "cta_click", eventCategory: "car_card" },
              },
            },
          ]}
        />,
      );

      expect(screen.getByText("Free Test Drive")).toBeInTheDocument();
    });

    it("should handle CTA click without onCtaClick handler", () => {
      render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            {
              text: "Free Test Drive",
              size: "medium",
              variant: "primary",
            },
          ]}
        />,
      );

      const ctaButton = screen.getByText("Free Test Drive");
      fireEvent.click(ctaButton);
      // Should not throw error
      expect(ctaButton).toBeInTheDocument();
    });

    it("should render CTA button with icon", () => {
      const { container } = render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            {
              text: "Add to Compare",
              size: "medium",
              variant: "primary",
              icon: { name: "plus-large-outline" },
            },
          ]}
        />,
      );

      expect(screen.getByText("Add to Compare")).toBeInTheDocument();
      const icon = container.querySelector("i.plus-large-outline");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("should render CTA button with icon color", () => {
      const { container } = render(
        <CompactCarCard
          {...defaultProps}
          showCta={true}
          cta={[
            {
              text: "Add to Compare",
              size: "medium",
              variant: "primary",
              icon: { name: "plus-large-outline", color: "#ff0000" },
            },
          ]}
        />,
      );

      expect(screen.getByText("Add to Compare")).toBeInTheDocument();
      const icon = container.querySelector("i.plus-large-outline");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveStyle({ color: "#ff0000" });
    });
  });

  describe("appointmentId", () => {
    it("should include appointmentId in onDiscountDataClick callback when provided", () => {
      const onDiscountDataClick = jest.fn();
      render(
        <CompactCarCard
          {...defaultProps}
          appointmentId="APT-12345"
          onDiscountDataClick={onDiscountDataClick}
        />,
      );

      const discountItem = screen.getByText("Save ₹50,000");
      fireEvent.click(discountItem);

      expect(onDiscountDataClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          appointmentId: "APT-12345",
        }),
      );
    });

    it("should include undefined appointmentId in onDiscountDataClick callback when not provided", () => {
      const onDiscountDataClick = jest.fn();
      render(
        <CompactCarCard
          {...defaultProps}
          onDiscountDataClick={onDiscountDataClick}
        />,
      );

      const discountItem = screen.getByText("Save ₹50,000");
      fireEvent.click(discountItem);

      expect(onDiscountDataClick).toHaveBeenCalledWith(
        expect.any(Object),
        expect.objectContaining({
          appointmentId: undefined,
        }),
      );
    });
  });

  describe("Assurance subItems color", () => {
    it("should apply subItem color when provided", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: [
            {
              icon: { name: "check", color: "#000" },
              text: "30 days return",
              color: "#FF0000",
            },
          ],
        },
      };
      render(<CompactCarCard {...props} />);
      const subItemText = screen.getByText("30 days return");
      expect(subItemText).toHaveStyle({ color: "#FF0000" });
    });

    it("should apply icon color as fallback when subItem color is not provided", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: [
            {
              icon: { name: "check", color: "#00FF00" },
              text: "30 days return",
            },
          ],
        },
      };
      render(<CompactCarCard {...props} />);
      const subItemText = screen.getByText("30 days return");
      expect(subItemText).toHaveStyle({ color: "#00FF00" });
    });

    it("should not apply color when neither subItem color nor icon color is provided", () => {
      const props = {
        ...defaultProps,
        assurance: {
          ...defaultProps.assurance!,
          subItems: [
            {
              icon: { name: "check", color: "" },
              text: "30 days return",
            },
          ],
        },
      };
      render(<CompactCarCard {...props} />);
      const subItemText = screen.getByText("30 days return");
      expect(subItemText).toBeInTheDocument();
    });
  });
});
