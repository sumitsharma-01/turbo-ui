import type { Meta, StoryObj } from "@storybook/react-vite";
import AddressCardList from "./index";
import type { AddressCardProps } from "@cspl/address-card";

const meta: Meta<typeof AddressCardList> = {
  title: "Components/AddressCardList",
  component: AddressCardList,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A list component that displays multiple address cards in a vertical layout with 16px gap between cards.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: { type: "object" },
      description: "Array of address items to display",
    },
    onClick: {
      action: "itemClicked",
      description: "Callback fired when an address item is clicked",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Widget header configuration for the list",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data for stories
const sampleAddresses: AddressCardProps[] = [
  {
    id: "1",
    title: "Sushant lok phase-1",
    subTitle:
      "House No. 2058, Radhe Vihar Colony, Railway road 123 Sector 17, Gurgaon - 122011",
  },
  {
    id: "2",
    title: "Home Address",
    subTitle: "House No. 456, Green Valley, Phase 2, Sector 21, Delhi - 110021",
    leftIcon: "home-outline",
    rightIcon: "arrow-right-outline",
  },
  {
    id: "3",
    title: "Work Address",
    subTitle: "Floor 12, Building A, Tech Park, Sector 15, Gurgaon - 122001",
    leftIcon: "building-outline",
  },
];

const manyAddresses: AddressCardProps[] = [
  ...sampleAddresses,
  {
    id: "4",
    title: "Corporate Headquarters",
    subTitle:
      "Building No. 123, Technology Hub, Software City Complex, Phase IV, Industrial Area, Near Metro Station, Sector 45, Gurgaon, Haryana - 122003, India",
  },
  {
    id: "5",
    title: "Local Store",
    subTitle: "Main Street, Downtown",
    leftIcon: "storefront-outline",
  },
  {
    id: "6",
    title: "Emergency Contact",
    subTitle: "Hospital Road, Medical District, City Center - 123456",
    leftIcon: "medical-outline",
    rightIcon: "call-outline",
  },
];

export const Default: Story = {
  args: {
    items: sampleAddresses,
    widgetHeader: {
      title: "Saved Addresses",
      variant: "small",
      cta: {
        text: "Add New",
      },
    },
    onView: (item, index) => {
      console.log("Item came into view:", { item, index });
    },
  },
};

export const SingleItem: Story = {
  args: {
    items: [sampleAddresses[0]],
    widgetHeader: {
      title: "Primary Address",
      description: "Your main delivery location",
    },
  },
};

export const ManyItems: Story = {
  args: {
    items: manyAddresses,
    widgetHeader: {
      title: "All Addresses",
      subTitle: "Manage your saved locations",
      cta: {
        text: "Add New",
        variant: "primary",
        trailingIcon: "add-outline",
      },
    },
  },
};

export const WithClickHandlers: Story = {
  args: {
    items: sampleAddresses,
    widgetHeader: {
      title: "Interactive List",
      description: "Click on any address to see the action",
    },
    onClick: (e, item, index) => {
      console.log("List-level click handler:", { event: e, item, index });
    },
  },
};

export const CustomIcons: Story = {
  args: {
    items: [
      {
        id: "1",
        title: "Restaurant",
        subTitle: "123 Food Street, Dining District",
        leftIcon: "restaurant-outline",
        rightIcon: "star-outline",
      },
      {
        id: "2",
        title: "Shopping Mall",
        subTitle: "456 Shopping Avenue, Commercial Area",
        leftIcon: "bag-outline",
        rightIcon: "card-outline",
      },
      {
        id: "3",
        title: "Airport",
        subTitle: "Terminal 1, International Airport, Aviation Hub",
        leftIcon: "airplane-outline",
        rightIcon: "time-outline",
      },
    ],
    widgetHeader: {
      title: "Special Locations",
      subTitle: "Places with custom icons",
      tag: "Featured",
    },
  },
};

export const NoRightIcons: Story = {
  args: {
    items: sampleAddresses.map((item) => ({
      ...item,
      rightIcon: "",
    })),
    widgetHeader: {
      title: "Simple List",
      description: "Address list without right navigation icons",
    },
  },
};

export const EmptyList: Story = {
  args: {
    items: [],
    widgetHeader: {
      title: "No Addresses Found",
      description: "Add your first address to get started",
      cta: {
        text: "Add Address",
        variant: "primary",
        leadingIcon: "add-outline",
      },
    },
  },
};

export const WithDetailedHeader: Story = {
  args: {
    items: sampleAddresses,
    widgetHeader: {
      title: "Address Book",
      subTitle: "Manage your delivery locations",
      description:
        "Choose from saved addresses or add a new one for faster checkout",
      tag: "Updated",
      variant: "large",
      cta: {
        text: "Manage All",
        variant: "secondary",
        trailingIcon: "arrow-forward-outline",
      },
      onLinkClick: (e) => {
        console.log("Header CTA clicked:", e);
      },
    },
  },
};
