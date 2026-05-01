/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import { ChoiceTile } from "./index";
import type { ChoiceTileItem } from "./types";

const meta: Meta<typeof ChoiceTile> = {
  title: "Atoms/ChoiceTile",
  component: ChoiceTile,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A choice tile atom with icon, subtitle, title, and description. Supports selection state (selected border) and deep links.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    item: {
      description: "Choice tile item data",
      control: "object",
    },
    aspectRatioValue: {
      description: "Aspect ratio for the tile (e.g., '112/100')",
      control: "text",
    },
    onItemClick: {
      action: "item-clicked",
      description: "Callback when tile is clicked",
    },
    ImageLoader: {
      description: "Optional custom image loader component",
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof ChoiceTile>;

const sampleTiles: ChoiceTileItem[] = [
  {
    id: "1",
    key: "all-cars",
    media: {
      url: "https://fastly-production.24c.in/cars24/seo/static/1_20230530_1685440704_1685440717.png?w=420&auto=format",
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
      },
    },
    title: {
      text: "All Cars",
      properties: {
        lineLimit: 1,
      },
    },
    description: {
      text: "Wide range of cars",
      properties: {
        lineLimit: 1,
        descriptionColor: "#62748e",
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
      url: "https://fastly-production.24c.in/cars24/seo/static/2_20230530_1685440704_1685440718.png?w=420&auto=format",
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
      },
    },
    title: {
      text: "Owned stock",
      properties: {
        lineLimit: 1,
      },
    },
    description: {
      text: "Fully Refurbished",
      properties: {
        lineLimit: 1,
        descriptionColor: "#62748e",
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
      url: "https://fastly-production.24c.in/cars24/seo/static/3_20230530_1685440704_1685440718.png?w=420&auto=format",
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
      },
    },
    title: {
      text: "Direct owner",
      properties: {
        lineLimit: 1,
      },
    },
    description: {
      text: "Cars24 inspected cars",
      properties: {
        lineLimit: 1,
        descriptionColor: "#62748e",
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
      url: "https://fastly-production.24c.in/cars24/seo/static/4_20230530_1685440704_1685440718.png?w=420&auto=format",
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
      },
    },
    title: {
      text: "Partner dealer",
      properties: {
        lineLimit: 1,
      },
    },
    description: {
      text: "Cars24 Certified dealer",
      properties: {
        lineLimit: 1,
        descriptionColor: "#62748e",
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
    item: sampleTiles[0],
    aspectRatioValue: "112/100",
  },
};

// Selected state
export const Selected: Story = {
  args: {
    item: {
      ...sampleTiles[0],
      isSelected: true,
    },
    aspectRatioValue: "112/100",
  },
};

// Interactive selection story
export const WithSelection: Story = {
  render: () => {
    const [selectedKey, setSelectedKey] = useState<string>("all-cars");

    return (
      <div className="flex gap-120 flex-wrap">
        {sampleTiles.map((tile) => (
          <ChoiceTile
            key={tile.id}
            item={{
              ...tile,
              isSelected: tile.key === selectedKey,
            }}
            aspectRatioValue="112/100"
            onItemClick={() => {
              setSelectedKey(tile.key);
              console.log("Selected:", tile.key);
            }}
          />
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example showing multiple tiles with selection state management.",
      },
    },
  },
};
