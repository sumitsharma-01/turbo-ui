import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ContextualCardV2Slider from "./index";

const meta: Meta<typeof ContextualCardV2Slider> = {
  title: "Components/ContextualCardV2Slider",
  component: ContextualCardV2Slider,
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description: "Slider configuration including backgroundColor",
    },
    items: {
      control: { type: "object" },
      description: "Array of contextual card v2 items to display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const pdiItem = {
  id: "69a16a843edb9f0d1d30a71a",
  title: "Select desired time slot for your old car PDI",
  subTitle: "43% used cars face quality issues",
  buName: "USED CAR CHECK",
  buColor: "rgba(107, 33, 0, 1)",
  cta: {
    text: "Book inspection",
    redirection: {
      action: "DEEP_LINK",
      buTag: "car_check",
      data: {
        appRedirection: "cars24://used-car-inspection-services/",
        url: "/cartruth/pdi-slot/669fb4f265308416f274184a437cd090535240b561/",
      },
    },
  },
  badges: [{ id: 0, title: "Get 500 off - code 'COMEBACK'" }],
  leftBadge: {
    text: "Swift",
    icon: "chakra",
    iconBackgroundColor: "rgba(15, 23, 43, 1)",
  },
  media: {
    url: "https://d2qgtf3plb6zbp.cloudfront.net/qa/super-app/superapp-orbit/car-color-images/2024/07/15/e89db570-27f9-4913-9c4d-29f36ca43d32-21~146.png",
  },
  state: "uc_pdi_do_cart",
  subState: "",
};

const vhrItem = {
  id: "69a16d993edb9f0d1d312c7f",
  title: "One step away from knowing your car's past",
  subTitle: "45% cars have accidental history",
  buName: "VEHICLE HISTORY REPORT",
  buColor: "rgba(107, 33, 0, 1)",
  cta: {
    text: "Order now",
    redirection: {
      action: "DEEP_LINK",
      buTag: "car_check",
      data: {
        url: "/cartruth/vhr-checkout/91a2e112f9e161ecff9067b7838a64bfe16a0e34f4/",
        appRedirection:
          "cars24://car-service-history-info/91a2e112f9e161ecff9067b7838a64bfe16a0e34f4",
      },
    },
  },
  badges: [{ id: 0, title: "100% verified records" }],
  leftBadge: {
    text: "DL 10 CX7626",
    icon: "chakra",
    iconBackgroundColor: "rgba(15, 23, 43, 1)",
  },
  media: {
    url: "https://d2qgtf3plb6zbp.cloudfront.net/qa/super-app/superapp-orbit/car-color-images/2024/07/15/b5bfb0cd-7bd4-472f-a9d9-976464887244-36~604.png",
  },
  state: "vhr_cart_page_drop_off",
  subState: "",
};

export const Default: Story = {
  args: {
    configuration: { backgroundColor: "" },
    items: [pdiItem, vhrItem],
    action: {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default slider with two contextual v2 cards mapped from the Contextual_cards_v2 API response.",
      },
    },
  },
};

export const SingleCard: Story = {
  args: {
    configuration: { backgroundColor: "" },
    items: [pdiItem],
    action: {},
  },
  parameters: {
    docs: {
      description: {
        story: "Single card renders full-width without the slider wrapper.",
      },
    },
  },
};

export const WithBackgroundColor: Story = {
  args: {
    configuration: { backgroundColor: "rgba(245, 245, 245, 1)" },
    items: [pdiItem, vhrItem],
    action: {},
  },
  parameters: {
    docs: {
      description: {
        story: "Slider with a custom background from configuration.",
      },
    },
  },
};

const pdiItemWithCustomButton = {
  ...pdiItem,
  cta: {
    ...pdiItem.cta,
    variant: "primary" as const,
    size: "medium" as const,
    trailingIcon: "chevron-right-outline",
  },
};

const vhrItemWithCustomButton = {
  ...vhrItem,
  cta: {
    ...vhrItem.cta,
    variant: "tertiary" as const,
    size: "small" as const,
    trailingIcon: undefined,
  },
};

export const WithCustomButtonConfig: Story = {
  args: {
    configuration: { backgroundColor: "" },
    items: [pdiItemWithCustomButton, vhrItemWithCustomButton],
    action: {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Slider with custom button configurations - first card has primary/medium button, second has tertiary/small button without trailing icon.",
      },
    },
  },
};

export const SingleCardWithCustomButton: Story = {
  args: {
    configuration: { backgroundColor: "" },
    items: [pdiItemWithCustomButton],
    action: {},
  },
  parameters: {
    docs: {
      description: {
        story: "Single card with custom primary button configuration.",
      },
    },
  },
};
