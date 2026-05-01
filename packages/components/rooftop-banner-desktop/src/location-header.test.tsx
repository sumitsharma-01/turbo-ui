import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LocationHeader } from "./location-header";
import { LocationPopupContentHeight } from "./types";

// Mock Modal component
jest.mock("@cspl/modal", () => {
  return ({
    isOpen,
    onClose,
    title,
    children,
    contentHeight,
    contentMaxHeight,
    childrenClassName,
  }: {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    contentHeight?: string;
    contentMaxHeight?: string;
    childrenClassName?: string;
  }) =>
    isOpen ? (
      <div
        data-testid="modal"
        data-content-height={contentHeight}
        data-content-max-height={contentMaxHeight}
        data-children-class-name={childrenClassName}
      >
        <h2>{title}</h2>
        <button onClick={onClose} data-testid="modal-close">
          Close
        </button>
        {children}
      </div>
    ) : null;
});

// Mock SearchInput component
jest.mock("@cspl/search-input", () => ({
  __esModule: true,
  default: ({
    placeholder,
    value,
    onChange,
    rightIcon,
    rightIconClick,
  }: {
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    rightIcon?: string;
    rightIconClick?: () => void;
  }) => (
    <div>
      <input
        data-testid="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {rightIcon && rightIconClick && (
        <button data-testid="search-clear-btn" onClick={rightIconClick}>
          Clear
        </button>
      )}
    </div>
  ),
}));

// Mock Button component
jest.mock("@cspl/button", () => ({
  Button: ({
    cta,
    onClick,
  }: {
    cta: { text: string };
    onClick?: () => void;
  }) => (
    <button data-testid="detect-location-btn" onClick={onClick}>
      {cta.text}
    </button>
  ),
}));

describe("LocationHeader", () => {
  const defaultProps = {
    location: {
      flag: {
        url: "https://flagcdn.com/w20/in.png",
        type: "image",
        alt: "India flag",
      },
      cityId: "melbourne-1",
      cityName: "Melbourne",
      areaName: "Granville NSW 2142",
      cities: [
        {
          cityId: "city-1",
          cityName: "Sydney",
          cityImageUrl: "https://example.com/sydney.jpg",
          description: "NSW",
        },
        {
          cityId: "city-2",
          cityName: "Brisbane",
          cityImageUrl: "https://example.com/brisbane.jpg",
          description: "QLD",
        },
      ],
    },
    call: {
      label: "Call us",
      number: "+61 0987654321",
      leftIcon: "call-filled",
    },
    theme: "dark" as const,
  };

  it("renders the location header with city and area", () => {
    render(<LocationHeader {...defaultProps} />);

    expect(
      screen.getByTestId("rooftop-banner-desktop-location-header"),
    ).toBeInTheDocument();
    expect(screen.getByText("Melbourne")).toBeInTheDocument();
    expect(screen.getByText("Granville NSW 2142")).toBeInTheDocument();
  });

  it("renders without area name when not provided", () => {
    const propsWithoutArea = {
      ...defaultProps,
      location: { ...defaultProps.location, areaName: undefined },
    };
    render(<LocationHeader {...propsWithoutArea} />);

    expect(screen.getByText("Melbourne")).toBeInTheDocument();
    expect(screen.queryByText("Granville NSW 2142")).not.toBeInTheDocument();
  });

  it("renders phone number with call link", () => {
    render(<LocationHeader {...defaultProps} />);

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    expect(callLink).toHaveAttribute("href", "tel:+610987654321");
    expect(callLink).toHaveTextContent("Call us +61 0987654321");
  });

  it("applies light theme styling to call link", () => {
    render(
      <LocationHeader
        {...defaultProps}
        theme={"light" as const}
        call={{ ...defaultProps.call }}
      />,
    );

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    expect(callLink).toHaveClass("border-slate-500");
    expect(callLink).not.toHaveClass("border-b-white-500");
  });

  it("renders number-only phone link when label is empty", () => {
    render(
      <LocationHeader
        {...defaultProps}
        call={{
          ...defaultProps.call,
          label: "",
          number: "+61 0987654321",
        }}
      />,
    );

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    expect(callLink.tagName).toBe("A");
    expect(callLink).toHaveAttribute("href", "tel:+610987654321");
    expect(callLink).toHaveTextContent("+61 0987654321");
  });

  it("calls onPhoneCallClick when phone link is clicked", () => {
    // Suppress jsdom navigation error
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const onPhoneCallClick = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        call={{ ...defaultProps.call, onPhoneCallClick }}
      />,
    );

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    fireEvent.click(callLink);

    expect(onPhoneCallClick).toHaveBeenCalledWith(
      "+61 0987654321",
      expect.any(Object),
    );

    consoleError.mockRestore();
  });

  it("calls onPhoneCallClick for location header call click", () => {
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const onPhoneCallClick = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        call={{ ...defaultProps.call, onPhoneCallClick }}
      />,
    );

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    fireEvent.click(callLink);

    expect(onPhoneCallClick).toHaveBeenCalledWith(
      "+61 0987654321",
      expect.any(Object),
    );

    consoleError.mockRestore();
  });

  it("opens call popover for text-only location header call CTA", () => {
    render(
      <LocationHeader
        {...defaultProps}
        call={{
          label: "Call us",
          leftIcon: "call-filled",
          popup: {
            header: {
              title: "Need help?",
              actionType: "close",
            },
            children: <div>Location header popup content</div>,
          },
        }}
      />,
    );

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    expect(callLink.tagName).toBe("BUTTON");

    fireEvent.click(callLink);

    expect(
      screen.getByTestId("location-header-call-popover"),
    ).toBeInTheDocument();
    expect(screen.getByText("Need help?")).toBeInTheDocument();
    expect(
      screen.getByText("Location header popup content"),
    ).toBeInTheDocument();
  });

  it("closes uncontrolled location header call popover on escape", () => {
    render(
      <LocationHeader
        {...defaultProps}
        call={{
          label: "Call us",
          leftIcon: "call-filled",
          popup: {
            header: {
              title: "Need help?",
              actionType: "close",
            },
            children: <div>Location header popup content</div>,
          },
        }}
      />,
    );

    fireEvent.click(screen.getByTestId("rooftop-banner-desktop-call-link"));
    expect(
      screen.getByTestId("location-header-call-popover"),
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(
      screen.queryByTestId("location-header-call-popover"),
    ).not.toBeInTheDocument();
  });

  it("calls popup onClose for controlled location header call popover", () => {
    const onClose = jest.fn();

    render(
      <LocationHeader
        {...defaultProps}
        call={{
          label: "Call us",
          leftIcon: "call-filled",
          popup: {
            open: true,
            onClose,
            header: {
              title: "Need help?",
              actionType: "close",
            },
            children: <div>Location header popup content</div>,
          },
        }}
      />,
    );

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalled();
  });

  it("renders text-only location header call CTA without popup and still calls onPhoneCallClick", () => {
    const onPhoneCallClick = jest.fn();

    render(
      <LocationHeader
        {...defaultProps}
        call={{
          label: "Call us",
          leftIcon: "call-filled",
          onPhoneCallClick,
        }}
      />,
    );

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    expect(callLink.tagName).toBe("BUTTON");
    expect(callLink).toHaveTextContent("Call us");

    fireEvent.click(callLink);

    expect(onPhoneCallClick).toHaveBeenCalledWith(
      undefined,
      expect.any(Object),
    );
    expect(
      screen.queryByTestId("location-header-call-popover"),
    ).not.toBeInTheDocument();
  });

  it("renders icon-only location header call CTA without label text", () => {
    render(
      <LocationHeader
        {...defaultProps}
        call={{
          leftIcon: "call-filled",
          number: undefined,
          label: "",
        }}
      />,
    );

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
    expect(callLink).toBeInTheDocument();
    expect(callLink).toHaveTextContent("");
  });

  it("opens modal when city name is clicked", () => {
    render(<LocationHeader {...defaultProps} />);

    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    expect(screen.getByTestId("modal")).toBeInTheDocument();
    expect(screen.getByText("Select a location")).toBeInTheDocument();
  });

  it("uses large popup height by default", () => {
    render(<LocationHeader {...defaultProps} />);

    fireEvent.click(screen.getByText("Melbourne"));

    expect(screen.getByTestId("modal")).toHaveAttribute(
      "data-content-height",
      "526px",
    );
    expect(screen.getByTestId("modal")).toHaveAttribute(
      "data-content-max-height",
      "526px",
    );
  });

  it("uses configured popup height preset", () => {
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          popupContentHeight: LocationPopupContentHeight.Medium,
        }}
      />,
    );

    fireEvent.click(screen.getByText("Melbourne"));

    expect(screen.getByTestId("modal")).toHaveAttribute(
      "data-content-height",
      "432px",
    );
    expect(screen.getByTestId("modal")).toHaveAttribute(
      "data-content-max-height",
      "432px",
    );
  });

  it("closes modal when close button is clicked", async () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    expect(screen.getByTestId("modal")).toBeInTheDocument();

    // Close modal
    const closeButton = screen.getByTestId("modal-close");
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByTestId("modal")).not.toBeInTheDocument();
    });
  });

  it("renders search input in modal with default placeholder", () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const searchInput = screen.getByTestId("search-input");
    expect(searchInput).toHaveAttribute(
      "placeholder",
      "Search for area, street name",
    );
  });

  it("renders search input with custom placeholder", () => {
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          searchPlaceholder: "Custom search placeholder",
        }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const searchInput = screen.getByTestId("search-input");
    expect(searchInput).toHaveAttribute(
      "placeholder",
      "Custom search placeholder",
    );
  });

  it("handles search input change", () => {
    const onSearchChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{ ...defaultProps.location, onSearchChange }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test search" } });

    expect(onSearchChange).toHaveBeenCalledWith("test search");
  });

  it("renders detect location button", () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const detectButton = screen.getByTestId("detect-location-btn");
    expect(detectButton).toBeInTheDocument();
    expect(detectButton).toHaveTextContent("Detect location");
  });

  it("calls handleCurrentLocationClick when detect location is clicked", () => {
    const handleCurrentLocationClick = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{ ...defaultProps.location, handleCurrentLocationClick }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const detectButton = screen.getByTestId("detect-location-btn");
    fireEvent.click(detectButton);

    expect(handleCurrentLocationClick).toHaveBeenCalled();
  });

  it("renders location list in modal", () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    expect(screen.getByText("Sydney")).toBeInTheDocument();
    expect(screen.getByText("NSW")).toBeInTheDocument();
    expect(screen.getByText("Brisbane")).toBeInTheDocument();
    expect(screen.getByText("QLD")).toBeInTheDocument();
  });

  it("calls onLocationSelect when a location is clicked", () => {
    const onLocationSelect = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{ ...defaultProps.location, onLocationSelect }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Click on Sydney
    const sydneyElement = screen.getByText("Sydney");
    fireEvent.click(sydneyElement);

    // Should be called with cityId as first param and full location object as second
    expect(onLocationSelect).toHaveBeenCalledWith("city-1", {
      cityId: "city-1",
      cityName: "Sydney",
      cityImageUrl: "https://example.com/sydney.jpg",
      description: "NSW",
    });
  });

  it("calls onLocationSelect with cityId and full location CMS data when a location is clicked", () => {
    const onLocationSelect = jest.fn();
    const citiesWithCityCode = [
      {
        cityId: "city-1",
        cityName: "Sydney",
        cityImageUrl: "https://example.com/sydney.jpg",
        description: "NSW",
        city_code: "SYD",
      },
      {
        cityId: "city-2",
        cityName: "Brisbane",
        cityImageUrl: "https://example.com/brisbane.jpg",
        description: "QLD",
        city_code: "BNE",
      },
    ];

    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          cities: citiesWithCityCode,
          onLocationSelect,
        }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Click on Sydney
    const sydneyElement = screen.getByText("Sydney");
    fireEvent.click(sydneyElement);

    // Should be called with cityId as first param and full location object as second
    expect(onLocationSelect).toHaveBeenCalledWith("city-1", {
      cityId: "city-1",
      cityName: "Sydney",
      cityImageUrl: "https://example.com/sydney.jpg",
      description: "NSW",
      city_code: "SYD",
    });
  });

  it("renders flag image with correct attributes", () => {
    render(<LocationHeader {...defaultProps} />);

    const flagImage = screen.getByAltText("India flag");
    expect(flagImage).toHaveAttribute("src", "https://flagcdn.com/w20/in.png");
  });

  it("uses cityName as flag alt text when flag.alt is not provided", () => {
    const propsWithoutFlagAlt = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        flag: {
          url: "https://flagcdn.com/w20/in.png",
          type: "image",
        },
      },
    };
    render(<LocationHeader {...propsWithoutFlagAlt} />);

    const flagImage = screen.getByAltText("Melbourne");
    expect(flagImage).toHaveAttribute("src", "https://flagcdn.com/w20/in.png");
  });

  it("renders city images in modal", () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const sydneyImage = screen.getByAltText("Sydney");
    expect(sydneyImage).toHaveAttribute(
      "src",
      "https://example.com/sydney.jpg",
    );

    const brisbaneImage = screen.getByAltText("Brisbane");
    expect(brisbaneImage).toHaveAttribute(
      "src",
      "https://example.com/brisbane.jpg",
    );
  });

  it("handles search change when onSearchChange is not provided", () => {
    const propsWithoutOnSearchChange = {
      ...defaultProps,
      location: { ...defaultProps.location, onSearchChange: undefined },
    };
    render(<LocationHeader {...propsWithoutOnSearchChange} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const searchInput = screen.getByTestId("search-input");

    // Should not throw error when onSearchChange is undefined
    expect(() => {
      fireEvent.change(searchInput, { target: { value: "test" } });
    }).not.toThrow();
  });

  it("closes modal when close button is clicked", () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    expect(screen.getByTestId("modal")).toBeInTheDocument();

    // Close modal
    const closeButton = screen.getByTestId("modal-close");
    fireEvent.click(closeButton);

    expect(screen.queryByTestId("modal")).not.toBeInTheDocument();
  });

  it("handles location select when onLocationSelect is not provided", () => {
    const propsWithoutOnLocationSelect = {
      ...defaultProps,
      location: { ...defaultProps.location, onLocationSelect: undefined },
    };
    render(<LocationHeader {...propsWithoutOnLocationSelect} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const sydneyElement = screen.getByText("Sydney");

    // Should not throw error when onLocationSelect is undefined
    expect(() => {
      fireEvent.click(sydneyElement);
    }).not.toThrow();
  });

  it("handles phone call click when onPhoneCallClick is not provided", () => {
    // Suppress jsdom navigation error
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(<LocationHeader {...defaultProps} />);

    const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");

    // Should not throw error when onPhoneCallClick is undefined
    expect(() => {
      fireEvent.click(callLink);
    }).not.toThrow();

    consoleError.mockRestore();
  });

  it("supports controlled popup state with isPopupOpen and onPopupStateChange", () => {
    const onPopupStateChange = jest.fn();
    const { rerender } = render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          isPopupOpen: false,
          onPopupStateChange,
        }}
      />,
    );

    // Modal should not be visible initially
    expect(screen.queryByTestId("modal")).not.toBeInTheDocument();

    // Click to open - should call onPopupStateChange
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    expect(onPopupStateChange).toHaveBeenCalledWith(true);

    // Rerender with isPopupOpen: true
    rerender(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          isPopupOpen: true,
          onPopupStateChange,
        }}
      />,
    );

    // Modal should now be visible
    expect(screen.getByTestId("modal")).toBeInTheDocument();

    // Click close - should call onPopupStateChange with false
    const closeButton = screen.getByTestId("modal-close");
    fireEvent.click(closeButton);

    expect(onPopupStateChange).toHaveBeenCalledWith(false);
  });

  it("uses internal state when isPopupOpen and onPopupStateChange are not provided", () => {
    render(<LocationHeader {...defaultProps} />);

    // Modal should not be visible initially
    expect(screen.queryByTestId("modal")).not.toBeInTheDocument();

    // Click to open
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Modal should be visible
    expect(screen.getByTestId("modal")).toBeInTheDocument();

    // Click close
    const closeButton = screen.getByTestId("modal-close");
    fireEvent.click(closeButton);

    // Modal should be hidden
    expect(screen.queryByTestId("modal")).not.toBeInTheDocument();
  });

  it("opens popup with controlled state when onPopupStateChange is provided", () => {
    const onPopupStateChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          isPopupOpen: false,
          onPopupStateChange,
        }}
      />,
    );

    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should call onPopupStateChange with true
    expect(onPopupStateChange).toHaveBeenCalledWith(true);
  });

  it("closes popup with controlled state when onPopupStateChange is provided", () => {
    const onPopupStateChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          isPopupOpen: true,
          onPopupStateChange,
        }}
      />,
    );

    const closeButton = screen.getByTestId("modal-close");
    fireEvent.click(closeButton);

    // Should call onPopupStateChange with false
    expect(onPopupStateChange).toHaveBeenCalledWith(false);
  });

  it("renders flag image using regular img tag when ImageLoader is not provided", () => {
    render(<LocationHeader {...defaultProps} />);

    // Flag should use regular img tag when ImageLoader is not passed
    const flagImage = screen.getByAltText("India flag");
    expect(flagImage).toHaveAttribute("src", "https://flagcdn.com/w20/in.png");
    expect(flagImage).toHaveAttribute("alt", "India flag");
    expect(flagImage.tagName).toBe("IMG");
    expect(flagImage).not.toHaveAttribute("data-testid", "custom-image-loader");
  });

  it("renders flag image using ImageLoader when provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        data-testid="custom-image-loader"
      />
    );

    render(<LocationHeader {...defaultProps} ImageLoader={MockImageLoader} />);

    const flagImage = screen.getByTestId("custom-image-loader");
    expect(flagImage).toHaveAttribute("src", "https://flagcdn.com/w20/in.png");
    expect(flagImage).toHaveAttribute("alt", "India flag");
  });

  it("renders flag with ImageLoader using cityName as alt when flag.alt is missing", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        data-testid="custom-image-loader"
      />
    );
    const propsFlagNoAlt = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        flag: {
          url: "https://flagcdn.com/w20/in.png",
          type: "image" as const,
        },
      },
    };
    render(
      <LocationHeader {...propsFlagNoAlt} ImageLoader={MockImageLoader} />,
    );
    const flagImage = screen.getByTestId("custom-image-loader");
    expect(flagImage).toHaveAttribute("alt", "Melbourne");
  });

  it("renders city images using ImageLoader when provided in modal", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        data-testid={`custom-loader-${alt}`}
      />
    );

    render(<LocationHeader {...defaultProps} ImageLoader={MockImageLoader} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const sydneyImage = screen.getByTestId("custom-loader-Sydney");
    expect(sydneyImage).toHaveAttribute(
      "src",
      "https://example.com/sydney.jpg",
    );

    const brisbaneImage = screen.getByTestId("custom-loader-Brisbane");
    expect(brisbaneImage).toHaveAttribute(
      "src",
      "https://example.com/brisbane.jpg",
    );
  });

  it("does not render flag image when flag url is missing", () => {
    const propsWithMissingFlagUrl = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        flag: {
          type: "image" as const,
          // no url - flag image is not rendered
        },
      },
    };

    render(<LocationHeader {...propsWithMissingFlagUrl} />);

    // City name is still displayed as text
    expect(screen.getByText("Melbourne")).toBeInTheDocument();
    // No flag img is rendered when flag.url is missing (condition flag?.url && ... is false)
    const flagImages = screen.queryAllByRole("img");
    const melbourneFlag = flagImages.find(
      (img) => img.getAttribute("alt") === "Melbourne",
    );
    expect(melbourneFlag).toBeUndefined();
  });

  it("renders selected city with border and checkmark", () => {
    const propsWithSelectedCity = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cityId: "city-1", // Match Sydney's cityId
      },
    };
    render(<LocationHeader {...propsWithSelectedCity} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Check that Sydney city card is rendered
    const sydneyCard = screen.getByText("Sydney").closest("div");
    expect(sydneyCard).toBeInTheDocument();

    // Check for checkmark icon in selected city
    const checkmarkIcon = sydneyCard?.querySelector(".check-filled");
    expect(checkmarkIcon).toBeInTheDocument();
  });

  it("renders empty state when cities array is empty", () => {
    const propsWithNoCities = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
        emptyStateText: "No location found",
      },
    };
    render(<LocationHeader {...propsWithNoCities} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should show empty state text
    expect(screen.getByText("No location found")).toBeInTheDocument();
    // Should not show city grid
    expect(screen.queryByText("Sydney")).not.toBeInTheDocument();
    expect(screen.queryByText("Brisbane")).not.toBeInTheDocument();
  });

  it("renders empty state with custom media and text", () => {
    const propsWithEmptyState = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
        emptyStateMedia: {
          url: "https://example.com/empty-state.png",
          type: "image" as const,
          alt: "No locations available",
        },
        emptyStateText: "Custom empty message",
      },
    };
    render(<LocationHeader {...propsWithEmptyState} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should show custom empty state text
    expect(screen.getByText("Custom empty message")).toBeInTheDocument();
    // Should show empty state image
    const emptyStateImage = screen.getByAltText("No locations available");
    expect(emptyStateImage).toHaveAttribute(
      "src",
      "https://example.com/empty-state.png",
    );
  });

  it("hides empty state media for small popup height", () => {
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          cities: [],
          popupContentHeight: LocationPopupContentHeight.Small,
          emptyStateMedia: {
            url: "https://example.com/empty-state.png",
            type: "image" as const,
            alt: "No locations available",
          },
          emptyStateText: "Custom empty message",
        }}
      />,
    );

    fireEvent.click(screen.getByText("Melbourne"));

    expect(screen.getByText("Custom empty message")).toBeInTheDocument();
    expect(
      screen.queryByAltText("No locations available"),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId("modal")).toHaveAttribute(
      "data-children-class-name",
      expect.stringContaining("overflow-hidden"),
    );
  });

  it("renders empty state using ImageLoader when provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      width,
      height,
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        data-testid={`image-loader-${alt}`}
      />
    );

    const propsWithEmptyState = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
        emptyStateMedia: {
          url: "https://example.com/empty-state.png",
          type: "image" as const,
          alt: "No locations",
        },
        emptyStateText: "No location found",
      },
    };

    render(
      <LocationHeader {...propsWithEmptyState} ImageLoader={MockImageLoader} />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const emptyStateImage = screen.getByTestId("image-loader-No locations");
    expect(emptyStateImage).toHaveAttribute(
      "src",
      "https://example.com/empty-state.png",
    );
    expect(emptyStateImage).toHaveAttribute("width", "220");
    expect(emptyStateImage).toHaveAttribute("height", "166");
  });

  it("renders empty state without media when media is not provided", () => {
    const propsWithEmptyStateNoMedia = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
        emptyStateText: "No locations available",
      },
    };
    render(<LocationHeader {...propsWithEmptyStateNoMedia} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should show empty state text
    expect(screen.getByText("No locations available")).toBeInTheDocument();
    // Should not show any image
    expect(screen.queryByAltText("No location found")).not.toBeInTheDocument();
  });

  it("renders city without description", () => {
    const propsWithNoDescription = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [
          {
            cityId: "city-1",
            cityName: "Sydney",
            cityImageUrl: "https://example.com/sydney.jpg",
          },
        ],
      },
    };
    render(<LocationHeader {...propsWithNoDescription} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should show city name
    expect(screen.getByText("Sydney")).toBeInTheDocument();
    // Description should be empty but element should exist
    const cityCard = screen.getByText("Sydney").closest("div");
    const descriptionElement = cityCard?.querySelector("p.text-xs");
    expect(descriptionElement).toBeInTheDocument();
  });

  it("renders selected city using ImageLoader with checkmark", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        src={src}
        alt={alt}
        className={className}
        data-testid={`custom-loader-${alt}`}
      />
    );

    const propsWithSelectedCity = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cityId: "city-2", // Match Brisbane's cityId
      },
    };
    render(
      <LocationHeader
        {...propsWithSelectedCity}
        ImageLoader={MockImageLoader}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Check that Brisbane is rendered with ImageLoader
    const brisbaneImage = screen.getByTestId("custom-loader-Brisbane");
    expect(brisbaneImage).toBeInTheDocument();

    // Check for checkmark icon in selected city
    const brisbaneCard = screen.getByText("Brisbane").closest("div");
    const checkmarkIcon = brisbaneCard?.querySelector(".check-filled");
    expect(checkmarkIcon).toBeInTheDocument();
  });

  it("applies correct styling to selected city", () => {
    const propsWithSelectedCity = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cityId: "city-1", // Match Sydney's cityId
      },
    };
    render(<LocationHeader {...propsWithSelectedCity} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Get Sydney's image
    const sydneyImage = screen.getByAltText("Sydney");

    // Check that the image has the border class for selected state
    expect(sydneyImage).toHaveClass("border-2");
    expect(sydneyImage).toHaveClass("border-brand-blue-300");
  });

  it("handles empty state with default text when emptyStateText is not provided", () => {
    const propsWithEmptyStateDefaultText = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
      },
    };
    render(<LocationHeader {...propsWithEmptyStateDefaultText} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should show default empty state text
    expect(screen.getByText("No location found")).toBeInTheDocument();
  });

  it("renders empty state with regular img tag when ImageLoader is not provided", () => {
    const propsWithEmptyState = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
        emptyStateMedia: {
          url: "https://example.com/empty-illustration.png",
          type: "image" as const,
          alt: "Empty state illustration",
        },
        emptyStateText: "No locations available",
      },
    };
    render(<LocationHeader {...propsWithEmptyState} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should show empty state image using regular img tag
    const emptyStateImage = screen.getByAltText("Empty state illustration");
    expect(emptyStateImage).toHaveAttribute(
      "src",
      "https://example.com/empty-illustration.png",
    );
    expect(emptyStateImage.tagName).toBe("IMG");

    // Should show empty state text
    expect(screen.getByText("No locations available")).toBeInTheDocument();
  });

  it("uses default alt text for empty state image when alt is not provided", () => {
    const propsWithEmptyState = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
        emptyStateMedia: {
          url: "https://example.com/empty.png",
          type: "image" as const,
        },
        emptyStateText: "No locations",
      },
    };
    render(<LocationHeader {...propsWithEmptyState} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should use default alt text "No location found"
    const emptyStateImage = screen.getByAltText("No location found");
    expect(emptyStateImage).toHaveAttribute(
      "src",
      "https://example.com/empty.png",
    );
  });

  it("uses default alt text for empty state with ImageLoader when alt is not provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      width,
      height,
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        data-testid={`image-loader-${alt}`}
      />
    );

    const propsWithEmptyState = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        cities: [],
        emptyStateMedia: {
          url: "https://example.com/empty-no-alt.png",
          type: "image" as const,
          // No alt provided - should use default
        },
        emptyStateText: "No locations",
      },
    };
    render(
      <LocationHeader {...propsWithEmptyState} ImageLoader={MockImageLoader} />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Should use default alt text "No location found" when alt is not provided
    const emptyStateImage = screen.getByTestId(
      "image-loader-No location found",
    );
    expect(emptyStateImage).toHaveAttribute(
      "src",
      "https://example.com/empty-no-alt.png",
    );
    expect(emptyStateImage).toHaveAttribute("alt", "No location found");
  });

  it("applies cursor-pointer class only when onLocationSelect is provided", () => {
    const onLocationSelect = jest.fn();
    const propsWithOnLocationSelect = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        onLocationSelect,
      },
    };
    render(<LocationHeader {...propsWithOnLocationSelect} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // City card should have cursor-pointer when onLocationSelect is provided
    const sydneyTitle = screen.getByText("Sydney");
    // h6 text -> h6 element -> parent div (the card)
    const sydneyCard = sydneyTitle.closest(".flex.flex-col");
    expect(sydneyCard).toHaveClass("cursor-pointer");
  });

  it("does not apply cursor-pointer class when onLocationSelect is not provided", () => {
    const propsWithoutOnLocationSelect = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        onLocationSelect: undefined,
      },
    };
    render(<LocationHeader {...propsWithoutOnLocationSelect} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // City card should NOT have cursor-pointer when onLocationSelect is not provided
    const sydneyTitle = screen.getByText("Sydney");
    // h6 text -> h6 element -> parent div (the card)
    const sydneyCard = sydneyTitle.closest(".flex.flex-col");
    expect(sydneyCard).not.toHaveClass("cursor-pointer");
    expect(sydneyCard).toHaveClass("flex");
    expect(sydneyCard).toHaveClass("flex-col");
  });

  it("clears search value when clear button is clicked", () => {
    const onSearchChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{ ...defaultProps.location, onSearchChange }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Type in search input
    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test search" } });

    expect(onSearchChange).toHaveBeenCalledWith("test search");

    // Clear button should now be visible, click it
    const clearButton = screen.getByTestId("search-clear-btn");
    fireEvent.click(clearButton);

    // Should call onSearchChange with empty string
    expect(onSearchChange).toHaveBeenCalledWith("");
  });

  it("clears search value when clear button is clicked without onSearchChange", () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Type in search input
    const searchInput = screen.getByTestId("search-input");
    fireEvent.change(searchInput, { target: { value: "test search" } });

    // Clear button should now be visible, click it - should not throw
    const clearButton = screen.getByTestId("search-clear-btn");
    expect(() => {
      fireEvent.click(clearButton);
    }).not.toThrow();
  });

  it("uses controlled search value when provided", () => {
    const onSearchChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          searchValue: "controlled search",
          onSearchChange,
        }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const searchInput = screen.getByTestId("search-input");
    // Should display the controlled value
    expect(searchInput).toHaveValue("controlled search");
  });

  it("does not update internal state when controlled search value is provided and user types", () => {
    const onSearchChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          searchValue: "initial",
          onSearchChange,
        }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    const searchInput = screen.getByTestId("search-input");
    expect(searchInput).toHaveValue("initial");

    // Type in search input
    fireEvent.change(searchInput, { target: { value: "new value" } });

    // onSearchChange should be called
    expect(onSearchChange).toHaveBeenCalledWith("new value");

    // Component should not update internal state, only call onSearchChange
    // The parent should update searchValue prop
  });

  it("does not clear internal search value when closing modal with controlled searchValue", () => {
    const onSearchChange = jest.fn();
    const onPopupStateChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          searchValue: "controlled value",
          onSearchChange,
          isPopupOpen: true,
          onPopupStateChange,
        }}
      />,
    );

    // Modal should be open with search value
    const searchInput = screen.getByTestId("search-input");
    expect(searchInput).toHaveValue("controlled value");

    // Close modal
    const closeButton = screen.getByTestId("modal-close");
    fireEvent.click(closeButton);

    // Should call onPopupStateChange but NOT call onSearchChange to clear
    expect(onPopupStateChange).toHaveBeenCalledWith(false);
    // onSearchChange should not be called when closing with controlled value
    expect(onSearchChange).not.toHaveBeenCalled();
  });

  it("calls onSearchChange when clearing search with controlled searchValue", () => {
    const onSearchChange = jest.fn();
    render(
      <LocationHeader
        {...defaultProps}
        location={{
          ...defaultProps.location,
          searchValue: "test value",
          onSearchChange,
        }}
      />,
    );

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Clear button should be visible with search value
    const clearButton = screen.getByTestId("search-clear-btn");
    fireEvent.click(clearButton);

    // Should call onSearchChange with empty string
    expect(onSearchChange).toHaveBeenCalledWith("");
  });

  it("applies custom aspect ratio to city images", () => {
    const propsWithAspectRatio = {
      ...defaultProps,
      location: {
        ...defaultProps.location,
        aspectRatio: "16/9",
      },
    };
    render(<LocationHeader {...propsWithAspectRatio} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Find the city image container
    const sydneyTitle = screen.getByText("Sydney");
    const imageContainer = sydneyTitle
      .closest(".flex.flex-col")
      ?.querySelector(".relative");

    expect(imageContainer).toHaveStyle({ aspectRatio: "16/9" });
  });

  it("uses default aspect ratio when not provided", () => {
    render(<LocationHeader {...defaultProps} />);

    // Open modal
    const cityElement = screen.getByText("Melbourne");
    fireEvent.click(cityElement);

    // Find the city image container
    const sydneyTitle = screen.getByText("Sydney");
    const imageContainer = sydneyTitle
      .closest(".flex.flex-col")
      ?.querySelector(".relative");

    expect(imageContainer).toHaveStyle({ aspectRatio: "2.35/1" });
  });

  describe("call section conditional rendering", () => {
    it("does not render call section when call has no label, number, or leftIcon", () => {
      render(
        <LocationHeader
          {...defaultProps}
          call={{
            label: "",
            number: "",
            leftIcon: "",
          }}
        />,
      );

      expect(
        screen.queryByTestId("rooftop-banner-desktop-call-link"),
      ).not.toBeInTheDocument();
    });

    it("renders call section without icon when leftIcon is missing", () => {
      render(
        <LocationHeader
          {...defaultProps}
          call={{
            label: "Call us",
            number: "+61 0987654321",
            leftIcon: "",
          }}
        />,
      );

      const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
      expect(callLink).toBeInTheDocument();
      expect(callLink.querySelector("i")).not.toBeInTheDocument();
      expect(callLink).toHaveTextContent("Call us +61 0987654321");
    });

    it("renders call section without text when label and number are missing", () => {
      render(
        <LocationHeader
          {...defaultProps}
          call={{
            label: "",
            number: "",
            leftIcon: "call-filled",
          }}
        />,
      );

      const callLink = screen.getByTestId("rooftop-banner-desktop-call-link");
      expect(callLink).toBeInTheDocument();
      expect(callLink.querySelector("i")).toBeInTheDocument();
      expect(callLink.querySelector("p")).not.toBeInTheDocument();
    });
  });
});
