import type { Meta, StoryObj } from "@storybook/react-vite";
import TitleHeader from ".";
import React from "react";
import type { TabData } from "./types";

const meta: Meta<typeof TitleHeader> = {
  title: "Components/TitleHeader",
  component: TitleHeader,
  tags: ["autodocs"],
  parameters: {
    controls: {
      expanded: true,
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "The title text to display",
    },
    titleIcon: {
      control: "text",
      description:
        "Icon to display next to the title (appears on the right with 4px gap)",
    },
    titleIconClick: {
      action: "title icon clicked",
      description: "Callback when title icon is clicked",
    },
    subTitle: {
      control: "text",
      description: "The subtitle text to display",
    },
    media: {
      control: "object",
      description: "Media object with image URL and alt text",
    },
    showHeaderShadow: {
      control: "boolean",
      description:
        "Controls whether header shadow is shown. Shadow appears only when tabs are not present.",
    },
    showImageBorder: {
      control: "boolean",
      description:
        "Controls whether a border is shown around the media image. Defaults to true.",
    },
    tabs: {
      control: "object",
      description: "Array of AppBar-compatible tab data",
    },
    activeTabIndex: {
      control: "number",
      description: "Index of the active tab",
    },
    alignment: {
      control: "radio",
      options: ["left", "center"],
      description: "Alignment of the title and subtitle",
    },
    leftIcon: {
      control: "text",
      description: "Left icon to display on the left side",
    },
    leftIconClick: {
      action: "left icon clicked",
      description: "Callback when left icon is clicked",
    },
    rightIcons: {
      control: "object",
      description: `Array of right icon button configurations. **Maximum 3 icons supported.**`,
    },
    onTabClick: {
      action: "tab clicked",
      description: "Callback when a tab is clicked",
    },
    disableAnimation: {
      control: "boolean",
      description: "Whether to disable animations in the AppBar tabs",
    },
    variant: {
      control: "radio",
      options: ["header", "rooftop"],
      description: "Variant for the AppBar tabs",
    },
    bgColor: {
      control: { type: "color" },
      description:
        "Background color for the header container. Defaults to #ffffff.",
    },
    theme: {
      control: "radio",
      options: ["light", "dark"],
      description:
        "Theme mode for title/subtitle/tab text styling. Defaults to light.",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] mx-auto">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TitleHeader>;

export const Default: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",

    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },

    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    bgColor: "#000000",
  },
};

export const WithoutMediaBorder: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    showImageBorder: false,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
};

export const WithoutHeaderShadow: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    showHeaderShadow: false,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
};

export const WithTabsNoShadow: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    showHeaderShadow: true,
    tabs: [
      {
        id: "gallery",
        text: "Gallery",
        icon: "square-grid-circle-filled",
        selectedIcon: "square-grid-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "video",
        text: "Video",
        icon: "play-circle-filled",
        selectedIcon: "play-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "With tabs present, header shadow stays hidden even when showHeaderShadow is true.",
      },
    },
  },
};

export const WithTabs: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    tabs: [
      {
        id: "gallery",
        text: "Gallery",
        icon: "square-grid-circle-filled",
        selectedIcon: "square-grid-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "video",
        text: "Video",
        icon: "play-circle-filled",
        selectedIcon: "play-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with navigation tabs, similar to the inspection flow interface.",
      },
    },
  },
};

export const WithoutBackButton: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    tabs: [
      {
        id: "overview",
        text: "Overview",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "specs",
        text: "Specifications",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    onTabClick: (tabId) => console.log("Tab clicked:", tabId),
  },
  parameters: {
    docs: {
      description: {
        story: "This example shows the title header without a back button.",
      },
    },
  },
};

export const OnlyTitle: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows just the title header without tabs or media.",
      },
    },
  },
};

export const WithRightIcons: Story = {
  args: {
    title: "Title of 17px",
    subTitle: "Caption of 15px",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    rightIcons: [
      {
        icon: "youtube",
        ariaLabel: "Youtube",
        showBorder: false,
        iconSize: "xl",
        theme: "light",
        onClick: () => console.log("Youtube clicked"),
      },
      {
        icon: "heart-like-filled",
        ariaLabel: "Favorite",
        showBorder: false,
        iconSize: "xl",
        theme: "light",
        onClick: () => console.log("Favorite clicked"),
      },
      {
        icon: "share-1",
        ariaLabel: "Share",
        showBorder: false,
        iconSize: "xl",
        theme: "light",
        onClick: () => console.log("Share clicked"),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with right action icons instead of media.",
      },
    },
  },
};

export const WithMediaAndRightIcons: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    rightIcons: [
      {
        icon: "heart-like-outline",
        ariaLabel: "Favorite",
        onClick: () => console.log("Favorite clicked"),
      },
      {
        icon: "share-1",
        ariaLabel: "Share",
        onClick: () => console.log("Share clicked"),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with both media and right action icons.",
      },
    },
  },
};

export const WithBorderedRightIcons: Story = {
  args: {
    title: "Title of 17px",
    subTitle: "Caption of 15px",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    rightIcons: [
      {
        icon: "youtube",
        ariaLabel: "Youtube",
        showBorder: true,
        theme: "secondary-outline",
        onClick: () => console.log("Youtube clicked"),
      },
      {
        icon: "support-filled",
        ariaLabel: "Support",
        showBorder: true,
        theme: "secondary-outline",
        onClick: () => console.log("Support clicked"),
      },
      {
        icon: "bars-three-filled",
        ariaLabel: "menu",
        showBorder: true,
        theme: "secondary-outline",
        onClick: () => console.log("Menu clicked"),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with bordered right action icons.",
      },
    },
  },
};

export const WithBrandIconsAndBackground: Story = {
  args: {
    title: "Loan Foreclosure",
    leftIcon: "",
    rightIcons: [
      {
        icon: "support-filled",
        ariaLabel: "Support",
        showBorder: true,
        iconSize: "xl",
        theme: "brand-secondary",
        onClick: () => console.log("Support clicked"),
      },
      {
        ariaLabel: "Profile",
        showBorder: true,
        theme: "gray-secondary-inverse",
        iconSize: "xl",
        children: (
          <span
            className="ownership-line icon-ownership-line text-xl"
            style={{ color: "#4736FE" }}
          />
        ),
        onClick: () => console.log("Profile clicked"),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with brand-colored icons - one with border and one with brand background.",
      },
    },
  },
};

export const WithDisabledTab: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    // media: {
    //   url: "https://placehold.co/48x32/333/fff?text=Car",
    //   alt: "Car image",
    // },
    tabs: [
      {
        id: "gallery",
        text: "Gallery",
        icon: "square-grid-circle-filled",
        selectedIcon: "square-grid-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "video",
        text: "Video",
        icon: "play-circle-filled",
        selectedIcon: "play-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story: "This example shows the title-header with a disabled tab.",
      },
    },
  },
};

export const WithDisabledAnimation: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    tabs: [
      {
        id: "gallery",
        text: "Gallery",
        icon: "square-grid-circle-filled",
        selectedIcon: "square-grid-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "video",
        text: "Video",
        icon: "play-circle-filled",
        selectedIcon: "play-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "specs",
        text: "Specifications",
        icon: "document-text-filled",
        selectedIcon: "document-text-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    disableAnimation: true,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with disabled animations. Tab transitions will be instant without any smooth animations.",
      },
    },
  },
};

export const InteractiveWithProgress: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    tabs: [
      {
        id: "overview",
        text: "Overview",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "specs",
        text: "Specifications",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "reviews",
        text: "Reviews",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
  },
  render: (args) => {
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    const allTabs = [
      {
        id: "overview",
        text: "Overview",
      },
      {
        id: "specs",
        text: "Specifications",
      },
      {
        id: "reviews",
        text: "Reviews",
      },
    ];

    // Generate items with progress-based icons
    const items = allTabs.map((tab, index) => {
      let leadingIcon:
        | "square-grid-circle-filled"
        | "play-circle-filled"
        | "play-circle-outline";

      if (index < activeTabIndex) {
        leadingIcon = "square-grid-circle-filled";
      } else if (index === activeTabIndex) {
        leadingIcon = "play-circle-filled";
      } else {
        leadingIcon = "play-circle-outline";
      }

      return {
        ...tab,
        active: index === activeTabIndex,
        leadingIcon,
      };
    });

    const handleTabClick = (
      _e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      _tab: TabData,
    ) => {
      const newIndex = allTabs.findIndex((tabItem) => tabItem.id === _tab.id);
      if (newIndex !== -1) {
        setActiveTabIndex(newIndex);
      }
    };

    const handleNext = () => {
      if (activeTabIndex < allTabs.length - 1) {
        setActiveTabIndex(activeTabIndex + 1);
      }
    };

    const handlePrevious = () => {
      if (activeTabIndex > 0) {
        setActiveTabIndex(activeTabIndex - 1);
      }
    };

    const tabs = items.map((item) => ({
      id: item.id,
      text: item.text,
      icon: item.leadingIcon || "",
      selectedIcon: item.leadingIcon || "",
      color: "#3B82F6",
      theme: "light" as const,
    }));

    return (
      <div className="space-y-4">
        <TitleHeader
          title={args.title}
          subTitle={args.subTitle}
          media={args.media}
          tabs={tabs}
          activeTabIndex={activeTabIndex}
          leftIcon={args.leftIcon}
          leftIconClick={args.leftIconClick}
          onTabClick={handleTabClick}
        />

        {/* External Controls */}
        <div className="flex justify-center gap-4 p-4 bg-gray-50 rounded-lg">
          <button
            onClick={handlePrevious}
            disabled={activeTabIndex === 0}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="flex items-center px-4 py-2 bg-white rounded border">
            Step {activeTabIndex + 1} of {allTabs.length}:{" "}
            {allTabs[activeTabIndex].text}
          </span>
          <button
            onClick={handleNext}
            disabled={activeTabIndex === allTabs.length - 1}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example showing external tab control with progress indicators. Completed tabs show filled check circles, current tab shows filled circle, and remaining tabs show outline circles. Use the external controls to navigate between tabs.",
      },
    },
  },
};

export const NoMediaLeftAlign: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    alignment: "left",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header without media, aligned to the left (default).",
      },
    },
  },
};

export const NoMediaCenterAlign: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    alignment: "center",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header without media, with title and subtitle center aligned.",
      },
    },
  },
};

export const NoMediaCenterAlignWithTabs: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    alignment: "center",
    tabs: [
      {
        id: "gallery",
        text: "Gallery",
        icon: "square-grid-circle-filled",
        selectedIcon: "square-grid-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "video",
        text: "Video",
        icon: "play-circle-filled",
        selectedIcon: "play-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "specs",
        text: "Specifications",
        icon: "document-text-filled",
        selectedIcon: "document-text-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header without media, center aligned with tabs for navigation.",
      },
    },
  },
};

export const NoMediaLeftAlignWithTabs: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    alignment: "left",
    tabs: [
      {
        id: "overview",
        text: "Overview",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "specs",
        text: "Specifications",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header without media, left aligned with tabs for navigation.",
      },
    },
  },
};

export const WithMediaCenterAlign: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    alignment: "center",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with media, title and subtitle center aligned.",
      },
    },
  },
};

export const WithMediaLeftAlign: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    alignment: "left",
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with media, title and subtitle left aligned (default).",
      },
    },
  },
};

// Sample data matching "My orders" flow with rooftop tabs
const myOrdersTabs = [
  {
    id: "all",
    text: "All",
    icon: "grid-outline",
    selectedIcon: "grid-filled",
    color: "#392BCB",
    theme: "light" as const,
  },
  {
    id: "buy_used_car",
    text: "Buy used car",
    icon: "car-outline",
    selectedIcon: "car-filled",
    color: "#392BCB",
    theme: "light" as const,
  },
  {
    id: "sell_car",
    text: "Sell car",
    icon: "sell-outline",
    selectedIcon: "sell-filled",
    color: "#392BCB",
    theme: "light" as const,
  },
  {
    id: "loans",
    text: "Loans",
    icon: "loan-outline",
    selectedIcon: "loan-filled",
    color: "#392BCB",
    theme: "light" as const,
  },
  {
    id: "car_check",
    text: "Car check",
    icon: "check-outline",
    selectedIcon: "check-filled",
    color: "#392BCB",
    theme: "light" as const,
  },
];

export const RooftopVariant: Story = {
  args: {
    title: "My orders",
    tabs: myOrdersTabs,
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
    variant: "rooftop",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with rooftop variant for the AppBar tabs, similar to the My Orders page. The rooftop variant includes a bottom border for visual separation.",
      },
    },
  },
};

export const RooftopVariantWithSecondTabActive: Story = {
  args: {
    title: "My orders",
    tabs: myOrdersTabs,
    activeTabIndex: 1,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
    variant: "rooftop",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the rooftop variant with the 'Buy used car' tab active.",
      },
    },
  },
};

export const RooftopVariantInteractive: Story = {
  args: {
    title: "My orders",
    tabs: myOrdersTabs,
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    variant: "rooftop",
  },
  render: (args) => {
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    const handleTabClick = (
      _e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      _tab: TabData,
      index: number,
    ) => {
      setActiveTabIndex(index);
    };

    return (
      <div className="space-y-4">
        <TitleHeader
          {...args}
          activeTabIndex={activeTabIndex}
          onTabClick={handleTabClick}
          leftIconClick={() => console.log("Back clicked")}
        />

        {/* Content area */}
        <div className="p-4 bg-gray-50 rounded-lg mx-4">
          <p className="text-sm text-gray-600">
            Active tab: <strong>{myOrdersTabs[activeTabIndex].text}</strong>
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example with rooftop variant showing tab switching behavior.",
      },
    },
  },
};

export const RooftopVariantMinimalTabs: Story = {
  args: {
    title: "My orders",
    tabs: myOrdersTabs.slice(0, 3),
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
    variant: "rooftop",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the rooftop variant with fewer tabs (All, Buy used car, Sell car).",
      },
    },
  },
};

export const VariantComparison: Story = {
  render: () => {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-2 px-4">
            Header Variant (Default)
          </h3>
          <TitleHeader
            title="My orders"
            tabs={myOrdersTabs.slice(0, 3)}
            activeTabIndex={0}
            leftIcon="arrow-left-filled"
            leftIconClick={() => console.log("Left icon clicked")}
            onTabClick={(_e, tab) => console.log("Tab clicked:", tab.id)}
            variant="header"
          />
          <div className="p-4 bg-gray-50 mt-2 mx-4 rounded">
            <p className="text-sm text-gray-600">
              The header variant uses a standard border styling.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 px-4">
            Rooftop Variant (With Bottom Border)
          </h3>
          <TitleHeader
            title="My orders"
            tabs={myOrdersTabs.slice(0, 3)}
            activeTabIndex={0}
            leftIcon="arrow-left-filled"
            leftIconClick={() => console.log("Left icon clicked")}
            onTabClick={(_e, tab) => console.log("Tab clicked:", tab.id)}
            variant="rooftop"
          />
          <div className="p-4 bg-gray-50 mt-2 mx-4 rounded">
            <p className="text-sm text-gray-600">
              The rooftop variant includes a bottom border (border-slate-200)
              for clear visual separation, similar to the rooftop banner
              component.
            </p>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of header and rooftop variants, highlighting the bottom border styling difference. The rooftop variant now includes a bottom border for better visual separation.",
      },
    },
  },
};

// Completed State Stories
const stepsTabs: TabData[] = [
  {
    id: "step-1",
    text: "Personal Info",
    icon: "circle-check-filled",
    selectedIcon: "number-1",
    color: "#3B82F6",
    theme: "light" as const,
    completed: true,
  },
  {
    id: "step-2",
    text: "Documents",
    icon: "circle-check-filled",
    selectedIcon: "number-2",
    color: "#3B82F6",
    theme: "light" as const,
    completed: true,
  },
  {
    id: "step-3",
    text: "Verification",
    icon: "number-3",
    selectedIcon: "number-3",
    color: "#3B82F6",
    theme: "light" as const,
    completed: false,
  },
  {
    id: "step-4",
    text: "Payment",
    icon: "number-4",
    selectedIcon: "number-4",
    color: "#3B82F6",
    theme: "light" as const,
    completed: false,
  },
];

export const WithCompletedSteps: Story = {
  args: {
    title: "Complete Your Profile",
    subTitle: "Step 3 of 4",
    tabs: stepsTabs,
    activeTabIndex: 2,
    disableAnimation: true,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with step tabs where some steps are marked as completed. Completed tabs show text-slate-900 styling, active tab shows text-brand-blue-500, and inactive tabs show text-slate-500.",
      },
    },
  },
};

export const InteractiveStepWizard: Story = {
  args: {
    title: "Complete Your Profile",
    tabs: stepsTabs,
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
  },
  render: (args) => {
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);
    const [completedSteps, setCompletedSteps] = React.useState<Set<number>>(
      new Set(),
    );

    const tabs: TabData[] = [
      {
        id: "step-1",
        text: "Personal Info",
        icon: completedSteps.has(0) ? "icon-check-circle" : "number-1",
        selectedIcon: "number-1",
        color: "#3B82F6",
        theme: "light" as const,
        completed: completedSteps.has(0),
      },
      {
        id: "step-2",
        text: "Documents",
        icon: completedSteps.has(1) ? "icon-check-circle" : "number-2",
        selectedIcon: "number-2",
        color: "#3B82F6",
        theme: "light" as const,
        completed: completedSteps.has(1),
      },
      {
        id: "step-3",
        text: "Verification",
        icon: completedSteps.has(2) ? "icon-check-circle" : "number-3",
        selectedIcon: "number-3",
        color: "#3B82F6",
        theme: "light" as const,
        completed: completedSteps.has(2),
      },
      {
        id: "step-4",
        text: "Payment",
        icon: completedSteps.has(3) ? "icon-check-circle" : "number-4",
        selectedIcon: "number-4",
        color: "#3B82F6",
        theme: "light" as const,
        completed: completedSteps.has(3),
      },
    ];

    const handleTabClick = (
      _e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      _tab: TabData,
      index: number,
    ) => {
      // Only allow going to completed steps or current step
      if (completedSteps.has(index) || index <= activeTabIndex) {
        setActiveTabIndex(index);
      }
    };

    const handleComplete = () => {
      setCompletedSteps((prev) => new Set([...prev, activeTabIndex]));
      if (activeTabIndex < tabs.length - 1) {
        setActiveTabIndex(activeTabIndex + 1);
      }
    };

    const handleReset = () => {
      setCompletedSteps(new Set());
      setActiveTabIndex(0);
    };

    return (
      <div className="space-y-4">
        <TitleHeader
          title={args.title}
          subTitle={`Step ${activeTabIndex + 1} of ${tabs.length}`}
          tabs={tabs}
          activeTabIndex={activeTabIndex}
          leftIcon={args.leftIcon}
          leftIconClick={() => console.log("Back clicked")}
          onTabClick={handleTabClick}
          disableAnimation
        />

        {/* Content area */}
        <div className="p-4 bg-gray-50 rounded-lg mx-4">
          <p className="text-sm text-gray-600 mb-4">
            Current Step: <strong>{tabs[activeTabIndex].text}</strong>
          </p>
          <p className="text-sm text-gray-600 mb-4">
            Completed Steps:{" "}
            {completedSteps.size > 0
              ? [...completedSteps].map((s) => tabs[s].text).join(", ")
              : "None"}
          </p>

          <div className="flex gap-2">
            <button
              onClick={handleComplete}
              disabled={
                activeTabIndex >= tabs.length - 1 &&
                completedSteps.has(activeTabIndex)
              }
              className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Complete Step {activeTabIndex + 1}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive step wizard example. Click 'Complete Step' to mark the current step as completed and automatically move to the next step. Completed steps show text-slate-900 styling with a check icon.",
      },
    },
  },
};

export const CompletedStepsStateComparison: Story = {
  render: () => {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-2 px-4">
            Active Tab (Step 3)
          </h3>
          <p className="text-sm text-gray-600 mb-4 px-4">
            Active: text-brand-blue-500 | Completed (1, 2): text-slate-900 |
            Inactive (4): text-slate-500
          </p>
          <TitleHeader
            title="Complete Your Profile"
            subTitle="Step 3 of 4"
            tabs={stepsTabs}
            activeTabIndex={2}
            leftIcon="arrow-left-filled"
            leftIconClick={() => console.log("Left icon clicked")}
            onTabClick={(_e, tab) => console.log("Tab clicked:", tab.id)}
            disableAnimation
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 px-4">
            First Tab Active (Step 1)
          </h3>
          <p className="text-sm text-gray-600 mb-4 px-4">
            When active tab is also marked completed, active styling takes
            priority
          </p>
          <TitleHeader
            title="Complete Your Profile"
            subTitle="Step 1 of 4"
            tabs={stepsTabs}
            activeTabIndex={0}
            leftIcon="arrow-left-filled"
            leftIconClick={() => console.log("Left icon clicked")}
            onTabClick={(_e, tab) => console.log("Tab clicked:", tab.id)}
            disableAnimation
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 px-4">
            All Steps Completed
          </h3>
          <p className="text-sm text-gray-600 mb-4 px-4">
            All tabs show completed styling except the active one
          </p>
          <TitleHeader
            title="Profile Complete!"
            subTitle="All steps done"
            tabs={stepsTabs.map((tab) => ({ ...tab, completed: true }))}
            activeTabIndex={3}
            leftIcon="arrow-left-filled"
            leftIconClick={() => console.log("Left icon clicked")}
            onTabClick={(_e, tab) => console.log("Tab clicked:", tab.id)}
            disableAnimation
          />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of different completed step states showing how active, completed, and inactive styling interacts.",
      },
    },
  },
};

// Side CTA Stories
export const WithSideCta: Story = {
  args: {
    title: "Filters",
    subTitle: "3 filters applied",
    cta: {
      text: "Clear All",
      onClick: () => console.log("Clear All clicked"),
    },
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with a side CTA (link button) on the right side. Perfect for actions like 'Clear All', 'Edit', or 'Done'.",
      },
    },
  },
};

export const WithSideCtaAndMedia: Story = {
  args: {
    title: "RJ09 CA 1234",
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    cta: {
      text: "Edit",
      onClick: () => console.log("Edit clicked"),
    },
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with both a side CTA and media image. The CTA appears to the left of the media.",
      },
    },
  },
};

export const WithSideCtaAndTabs: Story = {
  args: {
    title: "My Filters",
    cta: {
      text: "Reset",
      tone: "error",
      onClick: () => console.log("Reset clicked"),
    },
    tabs: [
      {
        id: "active",
        text: "Active",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "saved",
        text: "Saved",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with a side CTA and navigation tabs. The CTA uses error tone for destructive actions.",
      },
    },
  },
};

export const WithSideCtaUrl: Story = {
  args: {
    title: "Filters",
    subTitle: "Browse all options",
    cta: {
      text: "View All",
      url: "/filters/all",
      target: "_blank",
    },
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with a side CTA that links to a URL. The link opens in a new tab.",
      },
    },
  },
};

export const WithSideCtaCustomStyles: Story = {
  args: {
    title: "Settings",
    cta: {
      text: "Done",
      size: "lg",
      tone: "brand",
      underline: true,
      onClick: () => console.log("Done clicked"),
    },
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with a customized side CTA using large size, brand tone, and underline.",
      },
    },
  },
};

export const InteractiveSideCta: Story = {
  args: {
    title: "Active Filters",
    leftIcon: "arrow-left-filled",
  },
  render: (args) => {
    const [filterCount, setFilterCount] = React.useState(3);

    return (
      <div className="space-y-4">
        <TitleHeader
          title={args.title}
          subTitle={`${filterCount} filter${filterCount !== 1 ? "s" : ""} applied`}
          cta={
            filterCount > 0
              ? {
                  text: "Clear All",
                  onClick: () => setFilterCount(0),
                }
              : undefined
          }
          leftIcon={args.leftIcon}
          leftIconClick={() => console.log("Back clicked")}
        />

        {/* Content area */}
        <div className="p-4 bg-gray-50 rounded-lg mx-4">
          <p className="text-sm text-gray-600 mb-4">
            Active filters: <strong>{filterCount}</strong>
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setFilterCount((prev) => prev + 1)}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Add Filter
            </button>
            <button
              onClick={() => setFilterCount((prev) => Math.max(0, prev - 1))}
              disabled={filterCount === 0}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              Remove Filter
            </button>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example showing the side CTA appearing/disappearing based on filter count. The 'Clear All' CTA only shows when filters are active.",
      },
    },
  },
};

export const WithTitleIcon: Story = {
  args: {
    title: "Verified Car",
    titleIcon: "icon-check-circle-filled",
    titleIconClick: () => console.log("Title icon clicked"),
    subTitle: "2102 • Grand Vitara",
    media: {
      url: "https://placehold.co/48x32/333/fff?text=Car",
      alt: "Car image",
    },
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with a clickable icon next to the title. The icon appears on the right side of the title with a 4px gap.",
      },
    },
  },
};

export const WithTitleIconAndTabs: Story = {
  args: {
    title: "Premium Package",
    titleIcon: "icon-star-filled",
    titleIconClick: () => console.log("Title icon clicked"),
    subTitle: "All features included",
    tabs: [
      {
        id: "overview",
        text: "Overview",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "features",
        text: "Features",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (_e, tab) => console.log("Tab clicked:", tab.id),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with a clickable title icon and navigation tabs.",
      },
    },
  },
};

export const WithTabTags: Story = {
  args: {
    title: "My Orders",
    subTitle: "Track your purchases",
    tabs: [
      {
        id: "pending",
        text: "Pending",
        icon: "clock-outline",
        selectedIcon: "clock-filled",
        color: "#3B82F6",
        theme: "light" as const,
        tag: {
          text: "3",
          mode: "light",
        },
      },
      {
        id: "completed",
        text: "Completed",
        icon: "check-circle-outline",
        selectedIcon: "check-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
        tag: {
          text: "12",
          mode: "dark",
        },
      },
      {
        id: "cancelled",
        text: "Cancelled",
        icon: "x-circle-outline",
        selectedIcon: "x-circle-filled",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (e, tab, index) => console.log("Tab clicked:", tab.id, index),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with tabs that have tags. The tags appear next to the tab text and can show counts or status indicators. Tags support 'light' (red background) and 'dark' (gray background) modes.",
      },
    },
  },
};

export const WithSmallTabsVariant: Story = {
  args: {
    title: "My Orders",
    subTitle: "Default small tabs",
    tabs: [
      {
        id: "all",
        text: "All",
        icon: "grid-outline",
        selectedIcon: "grid-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
      {
        id: "active",
        text: "Active",
        icon: "clock-outline",
        selectedIcon: "clock-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
      {
        id: "completed",
        text: "Completed",
        icon: "check-circle-outline",
        selectedIcon: "check-circle-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (e, tab, index) => console.log("Tab clicked:", tab.id, index),
    tabsVariant: "small",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with small tabs variant (13px font size). This is the default size.",
      },
    },
  },
};

export const WithLargeTabsVariant: Story = {
  args: {
    title: "My Orders",
    subTitle: "Large tabs with bigger text",
    tabs: [
      {
        id: "all",
        text: "All",
        icon: "grid-outline",
        selectedIcon: "grid-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
      {
        id: "active",
        text: "Active",
        icon: "clock-outline",
        selectedIcon: "clock-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
      {
        id: "completed",
        text: "Completed",
        icon: "check-circle-outline",
        selectedIcon: "check-circle-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
    ],
    activeTabIndex: 0,
    leftIcon: "arrow-left-filled",
    leftIconClick: () => console.log("Left icon clicked"),
    onTabClick: (e, tab, index) => console.log("Tab clicked:", tab.id, index),
    tabsVariant: "large",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the title header with large tabs variant (17px font size, font-weight 500 for inactive tabs, 600 for active tab).",
      },
    },
  },
};

export const TabsVariantComparison: Story = {
  render: () => {
    const sampleTabs = [
      {
        id: "overview",
        text: "Overview",
        icon: "grid-outline",
        selectedIcon: "grid-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
      {
        id: "details",
        text: "Details",
        icon: "document-text-outline",
        selectedIcon: "document-text-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
      {
        id: "history",
        text: "History",
        icon: "clock-outline",
        selectedIcon: "clock-filled",
        color: "#392BCB",
        theme: "light" as const,
      },
    ];

    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-2 px-4">
            Small Tabs Variant (Default)
          </h3>
          <p className="text-sm text-gray-600 mb-4 px-4">
            Font size: 13px (text-fs-130)
          </p>
          <TitleHeader
            title="My Orders"
            subTitle="Small tabs"
            tabs={sampleTabs}
            activeTabIndex={0}
            leftIcon="arrow-left-filled"
            leftIconClick={() => console.log("Left icon clicked")}
            onTabClick={(e, tab) => console.log("Tab clicked:", tab.id)}
            tabsVariant="small"
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 px-4">
            Large Tabs Variant
          </h3>
          <p className="text-sm text-gray-600 mb-4 px-4">
            Font size: 17px (text-fs-170), Font weight: 500 (inactive) / 600
            (active)
          </p>
          <TitleHeader
            title="My Orders"
            subTitle="Large tabs"
            tabs={sampleTabs}
            activeTabIndex={0}
            leftIcon="arrow-left-filled"
            leftIconClick={() => console.log("Left icon clicked")}
            onTabClick={(e, tab) => console.log("Tab clicked:", tab.id)}
            tabsVariant="large"
          />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of small and large tabs variants, showing the difference in font size and weight.",
      },
    },
  },
};
