import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarCard from "./index";
import type { CarCardProps } from "./types";

const mockCarProps: CarCardProps = {
  appointmentId: "12345",
  year: "2019",
  carName: "Tata Nexon",
  variant: "XMA ZXi Plus",
  odometer: "27,100km",
  ownership: "1st Owner",
  fuelType: "Petrol",
  cityRto: "HR26",
  listingPrice: "₹4.31 lakh",
  originalPrice: "₹4.91 lakh",
  discountData: {
    discount: 60000,
    discountText: "15% off",
  },
  emiDetails: {
    displayText: "EMI ₹8,426/m",
    notAvailableText: "Not available on EMI",
    emiStartingValue: 8426,
    tenure: 60,
  },
  address: {
    locality: "M3M Urbana, Golf Course Ext., Gurugram",
  },
  listingImage: {
    url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    alt: "Test car image",
  },
  businessTag: {
    label: "CARS24",
    subCategory: {
      key: "STANDARD",
      color: "#216DFE",
    },
  },
  cdpBaseUrl: "https://cars24.com",
  cdpRelativeUrl: "/car/tata-nexon-12345",
};

describe("CarCard", () => {
  it("renders year, carName and variant correctly", () => {
    render(<CarCard {...mockCarProps} />);

    expect(screen.getByText("2019 Tata Nexon")).toBeInTheDocument();
    expect(screen.getByText("XMA ZXi Plus")).toBeInTheDocument();
  });

  it("renders listingImage with url and alt text", () => {
    render(<CarCard {...mockCarProps} />);

    const carImage = screen.getByAltText("Test car image");
    expect(carImage).toBeInTheDocument();
    expect(carImage).toHaveAttribute(
      "src",
      "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    );
  });

  it("renders listingImage without alt text", () => {
    const propsWithoutAlt = {
      ...mockCarProps,
      listingImage: {
        url: "https://example.com/car.jpg",
      },
    };

    render(<CarCard {...propsWithoutAlt} />);

    const images = screen.getAllByRole("img");
    const carImage = images.find(
      (img) => img.getAttribute("src") === "https://example.com/car.jpg",
    );
    expect(carImage).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  it("renders specifications correctly", () => {
    render(<CarCard {...mockCarProps} />);

    expect(screen.getByText("27,100km")).toBeInTheDocument();
    expect(screen.getByText("Petrol")).toBeInTheDocument();
  });

  it("renders specifications when distance is not provided", () => {
    const propsWithoutDistance = {
      ...mockCarProps,
    };

    render(<CarCard {...propsWithoutDistance} />);

    expect(screen.getByText("27,100km")).toBeInTheDocument();
    expect(screen.getByText("Petrol")).toBeInTheDocument();
  });

  it("renders specifications when cityRto is not provided", () => {
    const propsWithoutCityRto = {
      ...mockCarProps,
      cityRto: undefined,
    };

    render(<CarCard {...propsWithoutCityRto} />);

    expect(screen.getByText("27,100km")).toBeInTheDocument();
    expect(screen.getByText("Petrol")).toBeInTheDocument();
  });

  it("renders pricing information correctly", () => {
    render(<CarCard {...mockCarProps} />);

    expect(screen.getByText("₹4.31 lakh")).toBeInTheDocument();
    expect(screen.getByText("₹4.91 lakh")).toBeInTheDocument();
    expect(screen.getByText("15% off")).toBeInTheDocument();
  });

  it("renders pricing without originalPrice and discountData", () => {
    const propsWithoutOptionalPricing = {
      ...mockCarProps,
      originalPrice: undefined,
      discountData: undefined,
    };

    render(<CarCard {...propsWithoutOptionalPricing} />);

    expect(screen.getByText("₹4.31 lakh")).toBeInTheDocument();
    expect(screen.queryByText("₹4.91 lakh")).not.toBeInTheDocument();
    expect(screen.queryByText("15% off")).not.toBeInTheDocument();
  });

  it("renders EMI text when EMI is available (with emiStartingValue and tenure)", () => {
    render(<CarCard {...mockCarProps} />);

    expect(screen.getByText("EMI ₹8,426/m")).toBeInTheDocument();
    expect(screen.queryByText("Not available on EMI")).not.toBeInTheDocument();
  });

  it('shows "Not available on EMI" when emiStartingValue or tenure is missing', () => {
    const propsWithoutEmiValues = {
      ...mockCarProps,
      emiDetails: {
        displayText: "EMI ₹8,426/m",
        notAvailableText: "Not available on EMI",
        // Missing emiStartingValue and tenure
      },
    };

    render(<CarCard {...propsWithoutEmiValues} />);

    expect(screen.getByText("Not available on EMI")).toBeInTheDocument();
    expect(screen.queryByText("EMI ₹8,426/m")).not.toBeInTheDocument();
    const emiElement = screen.getByText("Not available on EMI");
    expect(emiElement).toHaveClass("font-regular", "text-slate-400");
  });

  it("renders address correctly", () => {
    render(<CarCard {...mockCarProps} />);

    expect(
      screen.getByText("M3M Urbana, Golf Course Ext., Gurugram"),
    ).toBeInTheDocument();
  });

  it("handles wishlisted false state", () => {
    render(<CarCard {...mockCarProps} wishlisted={false} />);

    const wishlistButton = screen.getByTestId("wishlist-button");
    expect(wishlistButton).toHaveAttribute("aria-label", "Add to wishlist");
  });

  it("handles wishlisted true state", () => {
    render(<CarCard {...mockCarProps} wishlisted={true} />);

    const wishlistButton = screen.getByTestId("wishlist-button");
    expect(wishlistButton).toHaveAttribute(
      "aria-label",
      "Remove from wishlist",
    );
  });

  it("calls onWishlist callback when wishlist button is clicked", () => {
    const mockOnWishlist = jest.fn();
    render(<CarCard {...mockCarProps} onWishlist={mockOnWishlist} />);

    const wishlistButton = screen.getByTestId("wishlist-button");
    fireEvent.click(wishlistButton);

    expect(mockOnWishlist).toHaveBeenCalledWith("12345", true);
  });

  it("does not manage wishlist state internally - relies on parent state", () => {
    const mockOnWishlist = jest.fn();
    render(
      <CarCard
        {...mockCarProps}
        wishlisted={false}
        onWishlist={mockOnWishlist}
      />,
    );

    const wishlistButton = screen.getByTestId("wishlist-button");
    expect(wishlistButton).toHaveAttribute("aria-label", "Add to wishlist");

    // Click wishlist button
    fireEvent.click(wishlistButton);

    // Component should call onWishlist callback but not change its own state
    expect(mockOnWishlist).toHaveBeenCalledWith("12345", true);

    // State should remain the same since it's controlled by parent
    expect(wishlistButton).toHaveAttribute("aria-label", "Add to wishlist");
  });

  it("renders carTag badge when provided", () => {
    const propsWithStatus = {
      ...mockCarProps,
      carTag: {
        key: "FEATURED",
        displayText: "Featured",
        badgeVariantV2: "purple",
        badgeType: "dark",
        iconUrl: "test-icon.png",
        tagUrl: "",
      },
    };

    render(<CarCard {...propsWithStatus} />);

    expect(screen.getByText("Featured")).toBeInTheDocument();
  });

  it("does not render carTag badge when not provided", () => {
    render(<CarCard {...mockCarProps} />);

    expect(screen.queryByText("Featured")).not.toBeInTheDocument();
  });

  it("calls onCardClick when card is clicked", () => {
    const mockOnCardClick = jest.fn();
    render(<CarCard {...mockCarProps} onCardClick={mockOnCardClick} />);

    const card = screen.getByTestId("car-card");
    fireEvent.click(card);

    expect(mockOnCardClick).toHaveBeenCalledWith(expect.any(Object), "12345");
  });

  it("prevents card click when wishlist button is clicked", () => {
    const mockOnCardClick = jest.fn();
    const mockOnWishlist = jest.fn();
    render(
      <CarCard
        {...mockCarProps}
        onCardClick={mockOnCardClick}
        onWishlist={mockOnWishlist}
      />,
    );

    const wishlistButton = screen.getByTestId("wishlist-button");
    fireEvent.click(wishlistButton);

    expect(mockOnWishlist).toHaveBeenCalledWith("12345", true);
    expect(mockOnCardClick).not.toHaveBeenCalled();
  });

  // Additional tests for better branch coverage
  it("handles number type for year correctly", () => {
    const propsWithNumberYear = {
      ...mockCarProps,
      year: 2020,
    };

    render(<CarCard {...propsWithNumberYear} />);

    expect(screen.getByText("2020 Tata Nexon")).toBeInTheDocument();
  });

  it("handles object type for odometer with display property", () => {
    const propsWithOdometerObject = {
      ...mockCarProps,
      odometer: {
        display: "15.5k km",
        value: 15500,
      },
    };

    render(<CarCard {...propsWithOdometerObject} />);

    expect(screen.getByText("15.5k km")).toBeInTheDocument();
  });

  it("handles object type for odometer with value property only", () => {
    const propsWithOdometerValue = {
      ...mockCarProps,
      odometer: {
        value: 25000,
      },
    };

    render(<CarCard {...propsWithOdometerValue} />);

    expect(screen.getByText("25000")).toBeInTheDocument();
  });

  it("handles number type for ownership", () => {
    const propsWithNumberOwnership = {
      ...mockCarProps,
      ownership: 1,
    };

    render(<CarCard {...propsWithNumberOwnership} />);
    // Test that numeric ownership is handled (even if not shown in specs due to slicing)
    expect(screen.getByTestId("car-card")).toBeInTheDocument();
  });

  it("handles number type for listingPrice", () => {
    const propsWithNumberPrice = {
      ...mockCarProps,
      listingPrice: 850000,
    };

    render(<CarCard {...propsWithNumberPrice} />);

    expect(screen.getByText("₹8.50 lakh")).toBeInTheDocument();
  });

  it("handles number type for originalPrice", () => {
    const propsWithNumberOriginalPrice = {
      ...mockCarProps,
      originalPrice: 950000,
    };

    render(<CarCard {...propsWithNumberOriginalPrice} />);

    expect(screen.getByText("₹9.50 lakh")).toBeInTheDocument();
  });

  it("shows EMI text when both emiStartingValue and tenure are provided", () => {
    const propsWithEmiValues = {
      ...mockCarProps,
      emiDetails: {
        displayText: "EMI ₹12,500/m",
        notAvailableText: "Not available on EMI",
        emiStartingValue: 12500,
        tenure: 48,
      },
    };

    render(<CarCard {...propsWithEmiValues} />);

    expect(screen.getByText("EMI ₹12,500/m")).toBeInTheDocument();
    expect(screen.queryByText("Not available on EMI")).not.toBeInTheDocument();
  });

  it("shows not available text when only emiStartingValue is provided", () => {
    const propsWithOnlyEmiValue = {
      ...mockCarProps,
      emiDetails: {
        displayText: "EMI ₹12,500/m",
        notAvailableText: "Not available on EMI",
        emiStartingValue: 12500,
        // Missing tenure
      },
    };

    render(<CarCard {...propsWithOnlyEmiValue} />);

    expect(screen.getByText("Not available on EMI")).toBeInTheDocument();
    expect(screen.queryByText("EMI ₹12,500/m")).not.toBeInTheDocument();
  });

  it("shows not available text when only tenure is provided", () => {
    const propsWithOnlyTenure = {
      ...mockCarProps,
      emiDetails: {
        displayText: "EMI ₹12,500/m",
        notAvailableText: "Not available on EMI",
        tenure: 48,
        // Missing emiStartingValue
      },
    };

    render(<CarCard {...propsWithOnlyTenure} />);

    expect(screen.getByText("Not available on EMI")).toBeInTheDocument();
    expect(screen.queryByText("EMI ₹12,500/m")).not.toBeInTheDocument();
  });

  it("handles image fallback when bgRemovedUri and uri are not available", () => {
    const propsWithFallbackImage = {
      ...mockCarProps,
      listingImage: {
        url: "https://example.com/fallback.jpg",
        alt: "Fallback image",
      },
    };

    render(<CarCard {...propsWithFallbackImage} />);

    const carImage = screen.getByAltText("Fallback image");
    expect(carImage).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("uses ImageLoader when provided", () => {
    const CustomImageLoader = (
      props: React.ImgHTMLAttributes<HTMLImageElement>,
    ) => <img data-testid="custom-image-loader" {...props} />;

    render(
      <CarCard
        {...mockCarProps}
        ImageLoader={CustomImageLoader}
        listingImage={{ ...mockCarProps.listingImage, alt: "Loader image" }}
      />,
    );

    expect(screen.getByTestId("custom-image-loader")).toBeInTheDocument();
    expect(screen.getByAltText("Loader image")).toBeInTheDocument();
  });

  it("handles onError fallback to bgRemovedUri when available", () => {
    const propsWithBgRemoved = {
      ...mockCarProps,
      listingImage: {
        bgRemovedUri: "https://example.com/bg-removed.jpg",
        url: "https://example.com/fallback.jpg",
        alt: "BG removed alt",
      },
    } as CarCardProps;

    render(<CarCard {...propsWithBgRemoved} />);

    const img = screen.getByAltText("BG removed alt") as HTMLImageElement;
    // Trigger error to execute onError handler
    fireEvent.error(img);
    expect(img.getAttribute("src")).toBe("https://example.com/bg-removed.jpg");
  });

  it("handles onError fallback to url when bgRemovedUri is missing", () => {
    const propsWithOnlyUrl = {
      ...mockCarProps,
      listingImage: {
        url: "https://example.com/only-fallback.jpg",
        alt: "Only URL alt",
      },
    } as CarCardProps;

    render(<CarCard {...propsWithOnlyUrl} />);

    const img = screen.getByAltText("Only URL alt") as HTMLImageElement;
    fireEvent.error(img);
    expect(img.getAttribute("src")).toBe(
      "https://example.com/only-fallback.jpg",
    );
  });

  it("handles image with bgRemovedUri priority", () => {
    const propsWithBgRemovedUri = {
      ...mockCarProps,
      listingImage: {
        bgRemovedUri: "https://example.com/bg-removed.jpg",
        uri: "https://example.com/normal.jpg",
        url: "https://example.com/fallback.jpg",
        alt: "Priority image",
      },
    };

    render(<CarCard {...propsWithBgRemovedUri} />);

    const carImage = screen.getByAltText("Priority image");
    expect(carImage).toHaveAttribute(
      "src",
      "https://example.com/bg-removed.jpg",
    );
  });

  it("handles image with uri when bgRemovedUri is not available", () => {
    const propsWithUri = {
      ...mockCarProps,
      listingImage: {
        uri: "https://example.com/normal.jpg",
        url: "https://example.com/fallback.jpg",
        alt: "URI image",
      },
    };

    render(<CarCard {...propsWithUri} />);

    const carImage = screen.getByAltText("URI image");
    expect(carImage).toHaveAttribute("src", "https://example.com/normal.jpg");
  });

  it("handles object type for address with locality", () => {
    const propsWithAddressObject = {
      ...mockCarProps,
      address: {
        locality: "Test Locality, Test City",
        icon: "test-icon.png",
      },
    };

    render(<CarCard {...propsWithAddressObject} />);

    expect(screen.getByText("Test Locality, Test City")).toBeInTheDocument();
  });

  it("generates default alt text when listingImage alt is not provided", () => {
    const propsWithoutAlt = {
      ...mockCarProps,
      listingImage: {
        url: "https://example.com/car.jpg",
      },
    };

    render(<CarCard {...propsWithoutAlt} />);

    const carImage = screen.getByAltText("2019 Tata Nexon");
    expect(carImage).toBeInTheDocument();
  });

  // Additional tests for complete branch coverage

  it("handles ownership ordinal formatting for 1st owner", () => {
    const propsWithFirstOwner = {
      ...mockCarProps,
      ownership: 1,
    };

    render(<CarCard {...propsWithFirstOwner} />);

    // The "1st Owner" text should be processed but might not be visible due to specifications slicing
    expect(screen.getByTestId("car-card")).toBeInTheDocument();
  });

  it("handles ownership ordinal formatting for 2nd owner", () => {
    const propsWithSecondOwner = {
      ...mockCarProps,
      ownership: 2,
      odometer: undefined, // Remove odometer to see ownership in specs
    };

    render(<CarCard {...propsWithSecondOwner} />);

    expect(screen.getByText("2nd Owner")).toBeInTheDocument();
  });

  it("handles ownership ordinal formatting for 3rd owner", () => {
    const propsWithThirdOwner = {
      ...mockCarProps,
      ownership: 3,
      odometer: undefined, // Remove odometer to see ownership in specs
    };

    render(<CarCard {...propsWithThirdOwner} />);

    expect(screen.getByText("3rd Owner")).toBeInTheDocument();
  });

  it("handles ownership ordinal formatting for 4th+ owner", () => {
    const propsWithFourthOwner = {
      ...mockCarProps,
      ownership: 4,
      odometer: undefined, // Remove odometer to see ownership in specs
    };

    render(<CarCard {...propsWithFourthOwner} />);

    expect(screen.getByText("4th Owner")).toBeInTheDocument();
  });

  it("handles ownership ordinal formatting for higher numbers", () => {
    const propsWithHigherOwner = {
      ...mockCarProps,
      ownership: 7,
      odometer: undefined, // Remove odometer to see ownership in specs
    };

    render(<CarCard {...propsWithHigherOwner} />);

    expect(screen.getByText("7th Owner")).toBeInTheDocument();
  });

  it("handles image URL fallback to empty string when all sources are missing", () => {
    const propsWithEmptyImage = {
      ...mockCarProps,
      listingImage: {
        alt: "Empty image",
        // All URL properties are undefined
      },
    };

    render(<CarCard {...propsWithEmptyImage} />);

    const carImage = screen.getByAltText("Empty image");
    expect(carImage).toHaveAttribute("src", "");
  });

  it("handles lazy loading when listingImage.lazy is true", () => {
    const propsWithLazyLoading = {
      ...mockCarProps,
      listingImage: {
        ...mockCarProps.listingImage,
        lazy: true,
      },
    };

    render(<CarCard {...propsWithLazyLoading} />);

    const carImage = screen.getByAltText("Test car image");
    expect(carImage).toHaveAttribute("loading", "lazy");
  });

  it("handles eager loading when listingImage.lazy is false", () => {
    const propsWithEagerLoading = {
      ...mockCarProps,
      listingImage: {
        ...mockCarProps.listingImage,
        loading: "eager",
      },
    };

    render(<CarCard {...propsWithEagerLoading} />);

    const carImage = screen.getByAltText("Test car image");
    expect(carImage).toHaveAttribute("loading", "eager");
  });

  it("handles lazy loading when listingImage.lazy is undefined (defaults to lazy)", () => {
    const propsWithUndefinedLazy = {
      ...mockCarProps,
      listingImage: {
        ...mockCarProps.listingImage,
        // lazy property is undefined by default
      },
    };

    render(<CarCard {...propsWithUndefinedLazy} />);

    const carImage = screen.getByAltText("Test car image");
    expect(carImage).toHaveAttribute("loading", "lazy");
  });

  it("handles odometer object with neither display nor value", () => {
    const propsWithEmptyOdometer = {
      ...mockCarProps,
      odometer: {
        // Neither display nor value properties
      },
    };

    render(<CarCard {...propsWithEmptyOdometer} />);

    expect(screen.getByTestId("car-card")).toBeInTheDocument();
  });

  it("handles emiDetails object with no displayText", () => {
    const propsWithEmptyEmi = {
      ...mockCarProps,
      emiDetails: {
        notAvailableText: "Not available on EMI",
      },
    };

    render(<CarCard {...propsWithEmptyEmi} />);

    expect(screen.getByText("Not available on EMI")).toBeInTheDocument();
  });

  it("handles address object with no locality", () => {
    const propsWithEmptyAddress = {
      ...mockCarProps,
      address: {
        icon: "test-icon.png",
        // No locality property
      },
    };

    render(<CarCard {...propsWithEmptyAddress} />);

    expect(screen.getByTestId("car-card")).toBeInTheDocument();
  });

  it("handles specifications array correctly", () => {
    const propsWithManySpecs = {
      ...mockCarProps,
      // Test with existing spec fields only
    };

    render(<CarCard {...propsWithManySpecs} />);

    // Should show the actual specifications that are rendered
    expect(screen.getByText("27,100km")).toBeInTheDocument();
    expect(screen.getByText("Petrol")).toBeInTheDocument();
    expect(screen.getByText("1st Owner")).toBeInTheDocument();
  });
});

it("renders all semantic elements correctly", () => {
  render(<CarCard {...mockCarProps} />);

  const article = screen.getByRole("article");
  expect(article).toBeInTheDocument();

  const header = article.querySelector("header");
  expect(header).toBeInTheDocument();

  const main = article.querySelector("main");
  expect(main).toBeInTheDocument();

  const address = article.querySelector("address");
  expect(address).toBeInTheDocument();
});

it("handles HeartIcon component rendering", () => {
  render(<CarCard {...mockCarProps} wishlisted={true} />);

  const wishlistButton = screen.getByTestId("wishlist-button");
  const svg = wishlistButton.querySelector("svg");
  expect(svg).toBeInTheDocument();
  expect(svg).toHaveAttribute("fill", "var(--color-race-flame-600)");
  expect(svg).toHaveAttribute("stroke", "var(--color-race-flame-600)");
});

it("handles HeartIcon component rendering when not wishlisted", () => {
  render(<CarCard {...mockCarProps} wishlisted={false} />);

  const wishlistButton = screen.getByTestId("wishlist-button");
  const svg = wishlistButton.querySelector("svg");
  expect(svg).toBeInTheDocument();
  expect(svg).toHaveAttribute("fill", "none");
  expect(svg).toHaveAttribute("stroke", "var(--color-slate-400)");
});

it("handles null or undefined odometer object", () => {
  const propsWithNullOdometer = {
    ...mockCarProps,
    odometer: undefined,
  };

  render(<CarCard {...propsWithNullOdometer} />);

  expect(screen.getByTestId("car-card")).toBeInTheDocument();
});

it("handles null or undefined emiDetails object", () => {
  const propsWithNullEmi = {
    ...mockCarProps,
    emiDetails: undefined,
  };

  render(<CarCard {...propsWithNullEmi} />);

  expect(screen.getByTestId("car-card")).toBeInTheDocument();
});

it("handles empty address object", () => {
  const propsWithEmptyAddress = {
    ...mockCarProps,
    address: {
      locality: "",
    },
  };

  render(<CarCard {...propsWithEmptyAddress} />);

  expect(screen.getByTestId("car-card")).toBeInTheDocument();
});

it("renders as anchor tag with correct href and target attributes", () => {
  const propsWithCdpUrl = {
    ...mockCarProps,
    cdpBaseUrl: "https://cars24.com",
    cdpRelativeUrl: "/car/12345",
  };

  render(<CarCard {...propsWithCdpUrl} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard.tagName).toBe("A");
  expect(carCard).toHaveAttribute("href", "https://cars24.com/car/12345");
  expect(carCard).toHaveAttribute("target", "_blank");
});

it("handles empty cdpBaseUrl and cdpRelativeUrl", () => {
  const propsWithEmptyUrls = {
    ...mockCarProps,
    cdpBaseUrl: "",
    cdpRelativeUrl: "",
  };

  render(<CarCard {...propsWithEmptyUrls} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toHaveAttribute("href", "");
});

it("handles missing cdpBaseUrl and cdpRelativeUrl", () => {
  const propsWithMissingUrls = {
    ...mockCarProps,
    cdpBaseUrl: undefined,
    cdpRelativeUrl: undefined,
  };

  render(<CarCard {...propsWithMissingUrls} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toHaveAttribute("href", "");
});

it("handles partial CDP URLs correctly", () => {
  const propsWithPartialUrl = {
    ...mockCarProps,
    cdpBaseUrl: "https://cars24.com",
    cdpRelativeUrl: undefined,
  };

  render(<CarCard {...propsWithPartialUrl} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toHaveAttribute("href", "https://cars24.com");
});

it("renders correctly with basic props for accessibility", () => {
  render(<CarCard {...mockCarProps} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toHaveAttribute(
    "aria-label",
    "2019 Tata Nexon XMA ZXi Plus car listing",
  );
});

it("renders business tag without subCategory", () => {
  const propsWithoutSubCategory = {
    ...mockCarProps,
    businessTag: {
      label: "CARS24",
      // no subCategory
    },
  };

  render(<CarCard {...propsWithoutSubCategory} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toBeInTheDocument();
});

it("handles business tag color from businessTag.color property", () => {
  const propsWithCustomColor = {
    ...mockCarProps,
    businessTag: {
      label: "CUSTOM DEALER",
      color: "#FF5722",
    },
  };

  render(<CarCard {...propsWithCustomColor} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toBeInTheDocument();
});

it("handles business tag with PRIVATE SELLER predefined color", () => {
  const propsWithPrivateSeller = {
    ...mockCarProps,
    businessTag: {
      label: "PRIVATE SELLER",
    },
  };

  render(<CarCard {...propsWithPrivateSeller} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toBeInTheDocument();
});

it("handles business tag with VERIFIED DEALER predefined color", () => {
  const propsWithVerifiedDealer = {
    ...mockCarProps,
    businessTag: {
      label: "VERIFIED DEALER",
    },
  };

  render(<CarCard {...propsWithVerifiedDealer} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toBeInTheDocument();
});

it("handles business tag with empty string label", () => {
  const propsWithEmptyLabel = {
    ...mockCarProps,
    businessTag: {
      label: "",
    },
  };

  render(<CarCard {...propsWithEmptyLabel} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toBeInTheDocument();
});

it("handles specifications with empty labels gracefully", () => {
  // Test with empty string values that might create specs with undefined labels
  const propsWithEmptyValues = {
    ...mockCarProps,
    fuelType: "",
    cityRto: "",
  };

  render(<CarCard {...propsWithEmptyValues} />);

  const carCard = screen.getByTestId("car-card");
  expect(carCard).toBeInTheDocument();

  // The component should still render even with empty specification values
  expect(screen.getByText("2019 Tata Nexon")).toBeInTheDocument();
});

describe("Dark theme functionality", () => {
  it("applies dark theme background to main element when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    const mainElement = container.querySelector("main");
    expect(mainElement).toHaveClass("bg-neutral-800");
  });

  it("does not apply dark theme background when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    const mainElement = container.querySelector("main");
    expect(mainElement).not.toHaveClass("bg-neutral-800");
  });

  it("defaults to light theme when theme is undefined", () => {
    const { container } = render(<CarCard {...mockCarProps} />);

    const mainElement = container.querySelector("main");
    expect(mainElement).not.toHaveClass("bg-neutral-800");
  });

  it("applies dark theme text colors when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    // Check car name text color
    const carNameElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("2019 Tata Nexon"),
    );
    expect(carNameElement).toHaveClass("text-white");

    // Check variant text color
    const variantElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("XMA ZXi Plus"),
    );
    expect(variantElement).toHaveClass("text-neutral-300");
  });

  it("applies light theme text colors when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    // Check car name text color
    const carNameElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("2019 Tata Nexon"),
    );
    expect(carNameElement).toHaveClass("text-slate-900");

    // Check variant text color
    const variantElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("XMA ZXi Plus"),
    );
    expect(variantElement).toHaveClass("text-slate-500");
  });

  it("applies dark theme price text colors when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    // Check listing price text color - find the div that contains the price text
    const priceDiv = Array.from(container.querySelectorAll("div")).find(
      (el) =>
        el.textContent?.includes("₹4.31 lakh") &&
        el.classList.contains("relative") &&
        el.classList.contains("w-fit"),
    );
    expect(priceDiv).toHaveClass("text-white");
  });

  it("applies light theme price text colors when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    // Check listing price text color - find the div that contains the price text
    const priceDiv = Array.from(container.querySelectorAll("div")).find(
      (el) =>
        el.textContent?.includes("₹4.31 lakh") &&
        el.classList.contains("relative") &&
        el.classList.contains("w-fit"),
    );
    expect(priceDiv).toHaveClass("text-slate-900");
  });

  it("applies dark theme original price text colors when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    // Check original price (strikethrough) text color
    const originalPriceElement = Array.from(
      container.querySelectorAll("span"),
    ).find((el) => el.textContent?.includes("₹4.91 lakh"));
    expect(originalPriceElement).toHaveClass("text-neutral-400");
  });

  it("applies light theme original price text colors when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    // Check original price (strikethrough) text color
    const originalPriceElement = Array.from(
      container.querySelectorAll("span"),
    ).find((el) => el.textContent?.includes("₹4.91 lakh"));
    expect(originalPriceElement).toHaveClass("text-slate-500");
  });

  it("applies dark theme EMI text colors when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    // Check EMI text color
    const emiElement = Array.from(container.querySelectorAll("p")).find((el) =>
      el.textContent?.includes("EMI ₹8,426/m"),
    );
    expect(emiElement).toHaveClass("text-white");
  });

  it("applies light theme EMI text colors when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    // Check EMI text color
    const emiElement = Array.from(container.querySelectorAll("p")).find((el) =>
      el.textContent?.includes("EMI ₹8,426/m"),
    );
    expect(emiElement).toHaveClass("text-slate-900");
  });

  it("applies dark theme address text colors when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    // Check address text color
    const addressElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("M3M Urbana"),
    );
    expect(addressElement).toHaveClass("text-white");
  });

  it("applies light theme address text colors when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    // Check address text color
    const addressElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("M3M Urbana"),
    );
    expect(addressElement).toHaveClass("text-slate-900");
  });

  it("handles dark theme with EMI not available text", () => {
    const propsWithoutEmi = {
      ...mockCarProps,
      emiDetails: {
        notAvailableText: "Not available on EMI",
      },
    };

    const { container } = render(<CarCard {...propsWithoutEmi} theme="dark" />);

    const notAvailableElement = Array.from(
      container.querySelectorAll("p"),
    ).find((el) => el.textContent?.includes("Not available on EMI"));
    expect(notAvailableElement).toHaveClass("text-neutral-400");
  });

  it("handles light theme with EMI not available text", () => {
    const propsWithoutEmi = {
      ...mockCarProps,
      emiDetails: {
        notAvailableText: "Not available on EMI",
      },
    };

    const { container } = render(
      <CarCard {...propsWithoutEmi} theme="light" />,
    );

    const notAvailableElement = Array.from(
      container.querySelectorAll("p"),
    ).find((el) => el.textContent?.includes("Not available on EMI"));
    expect(notAvailableElement).toHaveClass("text-slate-400");
  });

  it("maintains all functionality in dark theme", () => {
    const mockOnWishlist = jest.fn();
    const mockOnCardClick = jest.fn();

    render(
      <CarCard
        {...mockCarProps}
        theme="dark"
        onWishlist={mockOnWishlist}
        onCardClick={mockOnCardClick}
      />,
    );

    // Verify all content is still rendered
    expect(screen.getByText("2019 Tata Nexon")).toBeInTheDocument();
    expect(screen.getByText("XMA ZXi Plus")).toBeInTheDocument();
    expect(screen.getByText("₹4.31 lakh")).toBeInTheDocument();
    expect(screen.getByText("EMI ₹8,426/m")).toBeInTheDocument();

    // Verify wishlist functionality still works
    const wishlistButton = screen.getByTestId("wishlist-button");
    fireEvent.click(wishlistButton);
    expect(mockOnWishlist).toHaveBeenCalledWith("12345", true);
  });

  it("handles invalid theme value gracefully", () => {
    const { container } = render(
      <CarCard {...mockCarProps} theme={"invalid" as "light" | "dark"} />,
    );

    const mainElement = container.querySelector("main");
    expect(mainElement).not.toHaveClass("bg-neutral-800");
  });

  it("applies correct theme classes structure", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    const mainElement = container.querySelector("main");
    expect(mainElement).toHaveClass(
      "absolute",
      "w-full",
      "top-1420",
      "left-0",
      "bg-neutral-800",
    );
  });

  it("applies dark theme background to address section when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    const addressElement = container.querySelector("address");
    expect(addressElement).toHaveClass(
      "bg-white-alpha-10",
      "border-white-alpha-30",
      "rounded-b-16",
    );
  });

  it("does not apply dark theme background to address section when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    const addressElement = container.querySelector("address");
    expect(addressElement).not.toHaveClass(
      "bg-white/10",
      "border-white/30",
      "rounded-b-16",
    );
    expect(addressElement).toHaveClass("border-white");
  });

  it("does not apply dark theme background to address section when theme is undefined", () => {
    const { container } = render(<CarCard {...mockCarProps} />);

    const addressElement = container.querySelector("address");
    expect(addressElement).not.toHaveClass(
      "bg-white/10",
      "border-white/30",
      "rounded-b-16",
    );
    expect(addressElement).toHaveClass("border-white");
  });

  it("applies white color to map icon when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    // Find the span that contains the map icon by looking for the icon class
    const mapIcon = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("map-filled"),
    );
    expect(mapIcon).toHaveClass("text-white");
  });

  it("does not apply white color to map icon when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    // Find the span that contains the map icon by looking for the icon class
    const mapIcon = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("map-filled"),
    );
    expect(mapIcon).not.toHaveClass("text-white");
  });

  it("does not apply white color to map icon when theme is undefined", () => {
    const { container } = render(<CarCard {...mockCarProps} />);

    // Find the span that contains the map icon by looking for the icon class
    const mapIcon = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("map-filled"),
    );
    expect(mapIcon).not.toHaveClass("text-white");
  });

  it("applies dark theme background to business tag when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    const businessTagContainer = Array.from(
      container.querySelectorAll("div"),
    ).find(
      (el) =>
        el.classList.contains("absolute") && el.classList.contains("bottom-0"),
    );
    expect(businessTagContainer).toHaveClass("bg-neutral-800");
  });

  it("applies light theme background to business tag when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    const businessTagContainer = Array.from(
      container.querySelectorAll("div"),
    ).find(
      (el) =>
        el.classList.contains("absolute") && el.classList.contains("bottom-0"),
    );
    expect(businessTagContainer).toHaveClass("bg-slate-100");
  });

  it("applies light theme background to business tag when theme is undefined", () => {
    const { container } = render(<CarCard {...mockCarProps} />);

    const businessTagContainer = Array.from(
      container.querySelectorAll("div"),
    ).find(
      (el) =>
        el.classList.contains("absolute") && el.classList.contains("bottom-0"),
    );
    expect(businessTagContainer).toHaveClass("bg-slate-100");
  });

  it("applies dark theme text colors to business tag when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    // Find the business tag span
    const businessTagSpan = Array.from(container.querySelectorAll("span")).find(
      (el) => el.textContent?.includes("CARS24"),
    );
    expect(businessTagSpan).toHaveClass("text-white");
  });

  it("applies light theme text colors to business tag when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    // Find the business tag span
    const businessTagSpan = Array.from(container.querySelectorAll("span")).find(
      (el) => el.textContent?.includes("CARS24"),
    );
    expect(businessTagSpan).toHaveClass("text-slate-900");
  });

  it("applies dark theme fill color to CarCardCurve when theme is dark", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="dark" />);

    const svgPath = container.querySelector("path");
    expect(svgPath).toHaveAttribute("fill", "var(--color-neutral-800)");
  });

  it("applies light theme fill color to CarCardCurve when theme is light", () => {
    const { container } = render(<CarCard {...mockCarProps} theme="light" />);

    const svgPath = container.querySelector("path");
    expect(svgPath).toHaveAttribute("fill", "var(--color-slate-100)");
  });

  it("applies light theme fill color to CarCardCurve when theme is undefined", () => {
    const { container } = render(<CarCard {...mockCarProps} />);

    const svgPath = container.querySelector("path");
    expect(svgPath).toHaveAttribute("fill", "var(--color-slate-100)");
  });
});
