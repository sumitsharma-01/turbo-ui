import type { Meta, StoryObj } from "@storybook/react-vite";
import CarCard from "./index";
import type { CarCardProps } from "./types";
import React from "react";

const sampleCarProps: Partial<CarCardProps> = {
  appointmentId: "12345",
  year: 2019,
  carName: "Tata Nexon",
  variant: "XMA ZXi Plus",
  odometer: {
    value: 27100,
    display: "27.10k km",
  },
  ownership: 1,
  fuelType: "Petrol",
  cityRto: "HR26",
  listingPrice: 431000,
  originalPrice: 491000,
  discountData: {
    discount: 60000,
    discountText: "15% off",
  },
  emiDetails: {
    displayText: "EMI ₹8,426/m",
    notAvailableText: "Not available on EMI",
  },
  address: {
    locality: "M3M Urbana, Golf Course Ext., Gurugram",
  },
  listingImage: {
    bgRemovedUri: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    alt: "Tata Nexon car image",
  },
  businessTag: {
    label: "CARS24",
    display: "CARS24 Assured",
    subCategory: {
      key: "VALUE",
      color: "green",
    },
  },
};

const meta: Meta<typeof CarCard> = {
  title: "Components/CarCard",
  component: CarCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    year: {
      control: { type: "text" },
      description: "Manufacturing year of the car",
    },
    carName: {
      control: { type: "text" },
      description: "Car brand and model name",
    },
    variant: {
      control: { type: "text" },
      description: "Car variant/trim level",
    },
    listingImage: {
      control: { type: "object" },
      description: "Listing image object with url and optional alt text",
    },
    carTag: {
      control: { type: "object" },
      description: "Optional car tag badge with text and variant",
    },
    businessTag: {
      control: { type: "object" },
      description: "Business tag showing car category and quality",
    },
    discountData: {
      control: { type: "object" },
      description: "Discount information with amount and percentage text",
    },
    emiDetails: {
      control: { type: "object" },
      description: "EMI details with display text and not available text",
    },
    address: {
      control: { type: "object" },
      description: "Address object with locality information",
    },
    wishlisted: {
      control: { type: "boolean" },
      description: "Whether the car is wishlisted",
    },
    onWishlist: {
      action: "wishlistClicked",
      description: "Callback when wishlist button is clicked",
    },
    onCardClick: {
      action: "cardClicked",
      description: "Callback when card is clicked with appointmentId",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Theme variant for the car card",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "300px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: sampleCarProps,
  parameters: {
    docs: {
      description: {
        story:
          "Basic car card with standard pricing and all key information displayed.",
      },
    },
  },
};

export const FeaturedCar: Story = {
  args: {
    ...sampleCarProps,
    carTag: {
      key: "FEATURED",
      displayText: "FEATURED",
      badgeVariantV2: "purple",
      badgeType: "dark",
      iconUrl: "india/car-catalog/trend_up.png",
      tagUrl: "",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Car with a featured badge, typically used for promoted listings.",
      },
    },
  },
};

export const PremiumCar: Story = {
  args: {
    year: "2021",
    carName: "BMW X3",
    variant: "xDrive20d M Sport",
    odometer: "18,500km",
    ownership: "1st Owner",
    fuelType: "Diesel",
    cityRto: "DL08",
    listingPrice: "7987987897",
    originalPrice: "₹75.00 lakh",
    discountData: {
      discount: 650000,
      discountText: "9% off",
    },
    emiDetails: {
      displayText: "EMI ₹1,34,580/m",
      notAvailableText: "Not available on EMI",
    },
    address: {
      locality: "Cyber City",
    },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "BMW X3 car image",
    },
    carTag: {
      key: "CERTIFIED",
      displayText: "CERTIFIED",
      badgeVariantV2: "green",
      badgeType: "dark",
      iconUrl: "india/car-catalog/trend_up.png",
      tagUrl: "",
    },
    businessTag: {
      label: "CARS24",
      subCategory: {
        key: "PRIME",
        color: "#216DFE",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Premium car with certified tag and higher price range.",
      },
    },
  },
};

export const BudgetCar: Story = {
  args: {
    year: 2021,
    carName: "Mahindra Thar",
    variant: "LX P 4WD AT CONVERTIBLE",
    ownership: 1,
    fuelType: "Petrol",
    cityRto: "HR26",
    listingPrice: 1569000,
    originalPrice: 1696000,
    odometer: {
      value: 5302,
      display: "5.30k km",
    },
    listingImage: {
      uri: "https://media.cars24.com/hello-ar/dev/uploads/bc22fc31-97bf-4853-beac-24fdf1a93e57/b2e72248-fa4a-4ac6-9b8e-352b50bf6e00/42.jpg",
      bgRemovedUri:
        "https://media.cars24.com/hello-ar/dev/uploads/no_bg/2a569f64-091d-11ef-bd33-02ede2007fbe/66348e7ea700c2a08dae1c10/1a471506-1017-4aef-b7f8-a72d04d585db/slot/11007286706-a3642ec2b7b841e69a47e257ea8a5324-Exterior-6.png",
      alt: "Mahindra Thar car image",
    },
    emiDetails: {
      displayText: "EMI ₹29,864/m",
      notAvailableText: "Not available on EMI",
    },
    address: {
      locality: "Gurgaon",
    },
    businessTag: {
      label: "CARS24",
      subCategory: {
        key: "PRIME",
        color: "#216DFE",
      },
    },
    discountData: {
      discount: 127000,
      discountText: "7% off",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Budget car with discount pricing and standard features.",
      },
    },
  },
};

export const NoEmiCar: Story = {
  args: {
    ...sampleCarProps,
    emiDetails: {
      notAvailableText: "Not available on EMI",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Car listing where EMI information is not available.",
      },
    },
  },
};

export const WishlistedCar: Story = {
  args: {
    ...sampleCarProps,
    wishlisted: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Car that has been added to user's wishlist (filled heart icon).",
      },
    },
  },
};

export const InteractiveCar: Story = {
  args: {
    ...sampleCarProps,
    onWishlist: (appointmentId: string, isWishlisted: boolean) => {
      console.log("Wishlist clicked:", isWishlisted);
    },
    onCardClick: (
      e: React.MouseEvent<HTMLAnchorElement>,
      appointmentId: string,
    ) => {
      console.log("Card clicked:", appointmentId);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive car card with click handlers for wishlist and card actions.",
      },
    },
  },
};

export const LongTextTruncation: Story = {
  args: {
    year: "2018",
    carName: "Mercedes-Benz GLE-Class",
    variant: "GLE 300d 4MATIC AMG Line Premium Plus",
    odometer: "28,500km",
    ownership: "1st Owner",
    fuelType: "Diesel",
    cityRto: "HR26",
    listingPrice: "₹68.50 lakh",
    originalPrice: "₹75.00 lakh",
    discountData: {
      discount: 650000,
      discountText: "9% off",
    },
    emiDetails: {
      displayText: "EMI ₹1,34,580/m",
      notAvailableText: "Not available on EMI",
    },
    address: {
      locality: "DLF Phase 3, Near Cyber Hub Metro Station, Gurugram, Haryana",
    },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "Mercedes-Benz GLE-Class car image",
    },
    businessTag: {
      label: "CARS24",
      subCategory: {
        key: "PRIVATE SELLERS",
        color: "red",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Car card with long text to demonstrate proper truncation with ellipsis.",
      },
    },
  },
};

export const RealAPIData: Story = {
  args: {
    appointmentId: "DLR1003026",
    year: 2017,
    carName: "BMW X3",
    variant: "XDRIVE 20D M SPORT",
    odometer: {
      value: 33300,
      display: "33.30k km",
    },
    ownership: 1,
    fuelType: "Diesel",
    cityRto: "HR26",
    listingPrice: 2100000,
    originalPrice: 2100000,
    emiDetails: {
      displayText: "EMI ₹97,876/m",
      notAvailableText: "Not available on EMI",
    },
    address: {
      locality: "Jungpura Extension, Defence Colony, New Delhi",
    },
    listingImage: {
      uri: "https://dealermall-media.cars24.com/prod/d2c/inventory/138364/DLR1003026/spyne/18429518986151678556.jpeg",
      bgRemovedUri:
        "https://dealermall-media.cars24.com/prod/d2c/inventory/138364/DLR1003026/spyne/9909641734040521336.jpeg",
    },
    businessTag: {
      label: "Verified Dealer",
      display: "Verified Dealer",
    },
    onCardClick: (
      e: React.MouseEvent<HTMLAnchorElement>,
      appointmentId: string,
    ) => {
      console.log("Card clicked for appointment:", appointmentId);
    },
    onWishlist: (appointmentId: string, isWishlisted: boolean) => {
      console.log("Wishlist toggled for:", appointmentId, "to:", isWishlisted);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Car card using real API data format with numeric prices, structured odometer, and proper image URLs.",
      },
    },
  },
};

export const DarkTheme: Story = {
  args: {
    ...sampleCarProps,
    theme: "dark",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Car card with dark theme styling. Perfect for dark mode interfaces and low-light environments.",
      },
    },
  },
};

export const DarkThemeFeatured: Story = {
  args: {
    ...sampleCarProps,
    theme: "dark",
    carTag: {
      key: "FEATURED",
      displayText: "FEATURED",
      badgeVariantV2: "purple",
      badgeType: "dark",
      iconUrl: "india/car-catalog/trend_up.png",
      tagUrl: "",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Featured car card with dark theme styling, demonstrating how badges and tags work in dark mode.",
      },
    },
  },
};

export const DarkThemePremium: Story = {
  args: {
    year: "2021",
    carName: "BMW X3",
    variant: "xDrive20d M Sport",
    odometer: "18,500km",
    ownership: "1st Owner",
    fuelType: "Diesel",
    cityRto: "DL08",
    listingPrice: "7987987897",
    originalPrice: "₹75.00 lakh",
    discountData: {
      discount: 650000,
      discountText: "9% off",
    },
    emiDetails: {
      displayText: "EMI ₹1,34,580/m",
      notAvailableText: "Not available on EMI",
    },
    address: {
      locality: "Cyber City",
    },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "BMW X3 car image",
    },
    carTag: {
      key: "CERTIFIED",
      displayText: "CERTIFIED",
      badgeVariantV2: "green",
      badgeType: "dark",
      iconUrl: "india/car-catalog/trend_up.png",
      tagUrl: "",
    },
    businessTag: {
      label: "CARS24",
      subCategory: {
        key: "PRIME",
        color: "#216DFE",
      },
    },
    theme: "dark",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Premium car with certified tag and higher price range in dark theme.",
      },
    },
  },
};

export const DarkThemeComparison: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Light Theme</h3>
        <CarCard {...(sampleCarProps as CarCardProps)} theme="light" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Dark Theme</h3>
        <CarCard {...(sampleCarProps as CarCardProps)} theme="dark" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of light and dark theme car cards to demonstrate the visual differences.",
      },
    },
  },
};
