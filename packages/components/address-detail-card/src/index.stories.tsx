import type { Meta, StoryObj } from "@storybook/react-vite";
import AddressDetailCard from "./index";

const meta: Meta<typeof AddressDetailCard> = {
  title: "Components/AddressDetailCard",
  component: AddressDetailCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A component that displays address information with action buttons, designed for address selection and editing workflows.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "The title/name of the address location",
    },
    subTitle: {
      control: "text",
      description: "The detailed address text",
    },
    description: {
      control: "text",
      description: "Additional description or landmark information",
    },
    secondaryCta: {
      control: "object",
      description: "CTA configuration for the secondary button",
    },
    cta: {
      control: "object",
      description: "CTA configuration for the primary button",
    },
    strip: {
      control: "object",
      description:
        "Header strip configuration with color, text, and optional icon",
    },
    icon: {
      control: "text",
      description: "Leading icon name",
    },
    onActionButtonClick: {
      action: "action-button-clicked",
      description: "Click handler for the action button",
    },
    onCtaButtonClick: {
      action: "cta-button-clicked",
      description: "Click handler for the CTA button",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    title: "Sushant lok phase-1",
    subTitle:
      "House No 1006, Near Pragati Hills, C Block, Subhash Chowk Sector 47, Gurugram, Samaspur Haryana - 122001",
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// Success Header Strip
export const SuccessHeaderStrip: Story = {
  args: {
    title: "Sushant lok phase-1",
    subTitle:
      "House No 1006, Near Pragati Hills, C Block, Subhash Chowk Sector 47, Gurugram, Samaspur Haryana - 122001",
    strip: {
      backgroundColor: "#e0f2fe",
      text: "Your car inspection will be done here",
      icon: "bell-filled",
    },
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// Error Header Strip
export const ErrorHeaderStrip: Story = {
  args: {
    title: "Sushant lok phase-1",
    subTitle:
      "House No 1006, Near Pragati Hills, C Block, Subhash Chowk Sector 47, Gurugram, Samaspur Haryana - 122001",
    strip: {
      backgroundColor: "#fef2f2",
      text: "Sorry, we don't currently serve this location.",
    },
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// Custom action button text
export const CustomActionButton: Story = {
  args: {
    title: "Office Location",
    subTitle: "Tech Park, Building A, Floor 5, Sector 62, Noida - 201301",
    secondaryCta: {
      text: "Edit Location",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// Custom CTA button text
export const CustomCtaButton: Story = {
  args: {
    title: "Home Address",
    subTitle: "123 Main Street, Downtown, City Center - 12345",
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Add complete address details",
      variant: "primary",
      size: "large",
    },
  },
};

// Custom icon
export const CustomIcon: Story = {
  args: {
    title: "Workplace",
    subTitle: "Corporate Tower, Business District, Metro City - 67890",
    icon: "building-outline",
    secondaryCta: {
      text: "Modify",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter office address",
      variant: "primary",
      size: "large",
    },
  },
};

// Long address - shows ellipsis functionality
export const LongAddress: Story = {
  args: {
    title: "Residential Complex with Very Long Name",
    subTitle:
      "Apartment 304, Tower B, Green Valley Residential Complex, Near Metro Station, Opposite Shopping Mall, Main Road, Sector 45, New Development Area, Metropolitan City, State Name with very long details that should be truncated with ellipsis when it exceeds the maximum number of lines allowed by the line-clamp functionality - 123456",
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// Long title - shows title ellipsis functionality
export const LongTitle: Story = {
  args: {
    title:
      "This is an extremely long title that should be truncated with ellipsis when it exceeds the available space in a single line",
    subTitle: "123 Main Street, City Center - 12345",
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// Delivery scenario
export const DeliveryAddress: Story = {
  args: {
    title: "Delivery Location",
    subTitle: "Flat 201, Sunrise Apartments, Park Street, Downtown - 54321",
    icon: "package-outline",
    secondaryCta: {
      text: "Change Address",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter delivery instructions",
      variant: "primary",
      size: "large",
    },
  },
};

// Service scenario
export const ServiceLocation: Story = {
  args: {
    title: "Service Address",
    subTitle: "Villa 15, Greenwood Society, Luxury Lane, Uptown - 98765",
    icon: "tools-outline",
    secondaryCta: {
      text: "Reschedule",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Add service details",
      variant: "primary",
      size: "large",
    },
  },
};

// Inspection scenario
export const InspectionLocation: Story = {
  args: {
    title: "Vehicle Inspection Point",
    subTitle:
      "Bay 3, Auto Service Center, Industrial Area, Highway Road - 11223",
    icon: "car-outline",
    secondaryCta: {
      text: "Change Location",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Schedule inspection",
      variant: "primary",
      size: "large",
    },
  },
};

// Success Header Strip with Service Location
export const ServiceLocationWithSuccess: Story = {
  args: {
    title: "Vehicle Inspection Point",
    subTitle:
      "Bay 3, Auto Service Center, Industrial Area, Highway Road - 11223",
    icon: "car-outline",
    strip: {
      backgroundColor: "#e0f2fe",
      text: "Your car inspection will be done here",
      icon: "car-sport",
    },
    secondaryCta: {
      text: "Change Location",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Schedule inspection",
      variant: "primary",
      size: "large",
    },
  },
};

// Error Header Strip with Service Location
export const ServiceLocationWithError: Story = {
  args: {
    title: "Vehicle Inspection Point",
    subTitle:
      "Bay 3, Auto Service Center, Industrial Area, Highway Road - 11223",
    icon: "car-outline",
    strip: {
      backgroundColor: "#fef2f2",
      text: "Sorry, we don't currently serve this location.",
      icon: "close-circle",
    },
    secondaryCta: {
      text: "Change Location",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Schedule inspection",
      variant: "primary",
      size: "large",
    },
  },
};

// Minimal version
export const Minimal: Story = {
  args: {
    title: "Short Name",
    subTitle: "123 Street, City - 12345",
    secondaryCta: {
      text: "Edit",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Add details",
      variant: "primary",
      size: "large",
    },
  },
};

// Interactive example
export const Interactive: Story = {
  args: {
    title: "Interactive Address",
    subTitle: "Click the card or buttons to see actions",
    secondaryCta: {
      text: "Action Button",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "CTA Button",
      variant: "primary",
      size: "large",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates the interactive capabilities. Click on the card or buttons to see the actions in the Actions panel.",
      },
    },
  },
};

// Success Header Strip with Custom Icon
export const SuccessHeaderStripCustomIcon: Story = {
  args: {
    title: "Sushant lok phase-1",
    subTitle:
      "House No 1006, Near Pragati Hills, C Block, Subhash Chowk Sector 47, Gurugram, Samaspur Haryana - 122001",
    strip: {
      backgroundColor: "#e0f2fe",
      text: "Your car inspection will be done here",
      icon: "shield-checkmark",
    },
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// Error Header Strip with Custom Icon
export const ErrorHeaderStripCustomIcon: Story = {
  args: {
    title: "Sushant lok phase-1",
    subTitle:
      "House No 1006, Near Pragati Hills, C Block, Subhash Chowk Sector 47, Gurugram, Samaspur Haryana - 122001",
    strip: {
      backgroundColor: "#fef2f2",
      text: "Sorry, we don't currently serve this location.",
      icon: "alert-circle",
    },
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
};

// With Description
export const WithDescription: Story = {
  args: {
    title: "Home Address",
    subTitle:
      "House No 1006, Near Pragati Hills, C Block, Subhash Chowk Sector 47, Gurugram, Samaspur Haryana - 122001",
    description:
      "Landmark: Near Blue Shopping Mall, opposite City Park entrance",
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Address card with an additional description field for landmarks or special instructions.",
      },
    },
  },
};

// With Description and Icon
export const WithDescriptionAndIcon: Story = {
  args: {
    title: "Office Location",
    subTitle: "Tech Park, Building A, Floor 5, Sector 62, Noida - 201301",
    description:
      "Use the west entrance, security pass required at reception desk",
    icon: "building-outline",
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter complete address",
      variant: "primary",
      size: "large",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Address card showing description field along with a custom icon for better context.",
      },
    },
  },
};

// With Description and Header Strip
export const WithDescriptionAndStrip: Story = {
  args: {
    title: "Inspection Point",
    subTitle:
      "Bay 3, Auto Service Center, Industrial Area, Highway Road - 11223",
    description: "Enter through Gate 2, parking available on the left side",
    icon: "car-outline",
    strip: {
      backgroundColor: "#e0f2fe",
      text: "Your car inspection will be done here",
      icon: "car-sport",
    },
    secondaryCta: {
      text: "Change Location",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Schedule inspection",
      variant: "primary",
      size: "large",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete example showing description field with header strip, icon, and all other features.",
      },
    },
  },
};

// Long Description
export const LongDescription: Story = {
  args: {
    title: "Delivery Address",
    subTitle: "Apartment 304, Tower B, Riverside Complex, Main Street - 12345",
    description:
      "This is a very long description with detailed instructions: Please call before arrival. Use the service elevator on the right side of the building. Ring doorbell twice. If no answer, leave package with building security desk which is located in the main lobby area on the ground floor.",
    icon: "package-outline",
    secondaryCta: {
      text: "Change",
      variant: "secondary",
      size: "small",
    },
    cta: {
      text: "Enter delivery instructions",
      variant: "primary",
      size: "large",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Address card with a long description field to demonstrate text wrapping and line-clamp functionality.",
      },
    },
  },
};
