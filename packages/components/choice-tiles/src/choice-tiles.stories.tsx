/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import ChoiceTiles from "./index";
import type { ChoiceTileItem } from "./types";

const meta: Meta<typeof ChoiceTiles> = {
  title: "Components/ChoiceTiles",
  component: ChoiceTiles,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A choice tiles component with horizontal slider. Displays tiles with icon, subtitle, title, and description.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "400px" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    items: {
      description: "Array of choice tile items grouped by columns",
      control: "object",
    },
    configuration: {
      description:
        "Configuration for tiles including aspect ratio, gap, and theme",
      control: "object",
    },
    onItemClick: {
      action: "item-clicked",
      description: "Callback when a tile is clicked",
    },
    onView: {
      action: "view-changed",
      description: "Callback when slider view changes",
    },
    ImageLoader: {
      description: "Optional custom image loader component",
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof ChoiceTiles>;

// Sample tile data matching the design
const sampleTiles: ChoiceTileItem[] = [
  {
    id: "1",
    key: "all-cars",
    media: {
      url: "https://media.cars24.com/india/cms/prod/banners/root/2025/10/01/b112f7fd-8522-4959-997d-7187f9361151-msite-clp-banner.jpg",
      type: "image",
      alt: "All Cars",
      fallbackUrl: "",
      id: "1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/all-cars" },
      ga: {},
    },
    subTitle: {
      text: "Explore",
      properties: {
        lineLimit: 1,
        subTitleColor: "#FFFFFF",
      },
    },
    title: {
      text: "All Cars",
      properties: {
        lineLimit: 1,
        titleColor: "#FFFFFF",
      },
    },
    description: {
      text: "Wide range of cars",
      properties: {
        lineLimit: 1,
        descriptionColor: "#E2E8F0",
      },
    },
    cardProperties: {
      leftIcon:
        "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      cardTheme: "",
    },
  },
  {
    id: "2",
    key: "owned-stock",
    media: {
      url: "https://media.cars24.com/india/cms/prod/banners/root/2025/10/01/b112f7fd-8522-4959-997d-7187f9361151-msite-clp-banner.jpg",
      type: "image",
      alt: "CARS24 Owned Stock",
      fallbackUrl: "",
      id: "2",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/owned-stock" },
      ga: {},
    },
    subTitle: {
      text: "CARS24",
      properties: {
        lineLimit: 1,
        subTitleColor: "#FFFFFF",
      },
    },
    title: {
      text: "Owned stock",
      properties: {
        lineLimit: 1,
        titleColor: "#FFFFFF",
      },
    },
    description: {
      text: "Fully Refurbished",
      properties: {
        lineLimit: 1,
        descriptionColor: "#E2E8F0",
      },
    },
    cardProperties: {
      leftIcon:
        "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      cardTheme: "",
    },
  },
  {
    id: "3",
    key: "direct-owner",
    media: {
      url: "https://media.cars24.com/india/cms/prod/banners/root/2025/10/01/b112f7fd-8522-4959-997d-7187f9361151-msite-clp-banner.jpg",
      type: "image",
      alt: "Direct Owner",
      fallbackUrl: "",
      id: "3",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/direct-owner" },
      ga: {},
    },
    subTitle: {
      text: "VERIFIED",
      properties: {
        lineLimit: 1,
        subTitleColor: "#FFFFFF",
      },
    },
    title: {
      text: "Direct owner",
      properties: {
        lineLimit: 1,
        titleColor: "#FFFFFF",
      },
    },
    description: {
      text: "Cars24 inspected cars",
      properties: {
        lineLimit: 1,
        descriptionColor: "#E2E8F0",
      },
    },
    cardProperties: {
      leftIcon:
        "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      cardTheme: "",
    },
  },
  {
    id: "4",
    key: "partner-dealer",
    media: {
      url: "https://media.cars24.com/india/cms/prod/banners/root/2025/10/01/b112f7fd-8522-4959-997d-7187f9361151-msite-clp-banner.jpg",
      type: "image",
      alt: "Partner Dealer",
      fallbackUrl: "",
      id: "4",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/partner-dealer" },
      ga: {},
    },
    subTitle: {
      text: "TRUSTED",
      properties: {
        lineLimit: 1,
        subTitleColor: "#FFFFFF",
      },
    },
    title: {
      text: "Partner dealer",
      properties: {
        lineLimit: 1,
        titleColor: "#FFFFFF",
      },
    },
    description: {
      text: "Cars24 Certified dealer",
      properties: {
        lineLimit: 1,
        descriptionColor: "#E2E8F0",
      },
    },
    cardProperties: {
      leftIcon:
        "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      cardTheme: "",
    },
  },
];

// Default story with controls
export const Default: Story = {
  args: {
    items: [sampleTiles],
    configuration: {
      aspectRatioValue: "112/100",
      gap: 12,
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
    },
  },
};

// Dark theme
export const DarkTheme: Story = {
  args: {
    items: [sampleTiles],
    configuration: {
      aspectRatioValue: "112/100",
      gap: 12,
      theme: "dark",
      backgroundColor: "#1e293b",
      addExtraPadding: false,
    },
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Interactive selection story
export const WithSelection: Story = {
  render: () => {
    const [selectedKey, setSelectedKey] = useState<string>("all-cars");

    const tilesWithSelection = sampleTiles.map((tile) => ({
      ...tile,
      isSelected: tile.key === selectedKey,
    }));

    return (
      <ChoiceTiles
        configuration={{
          aspectRatioValue: "112/100",
          gap: 12,
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
        }}
        items={[tilesWithSelection]}
        onItemClick={(item) => {
          setSelectedKey(item.key);
          console.log("Selected:", item.key);
        }}
        onView={(items, index) => {
          console.log("Viewed column:", index, items);
        }}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example showing tile selection with state management.",
      },
    },
  },
};
