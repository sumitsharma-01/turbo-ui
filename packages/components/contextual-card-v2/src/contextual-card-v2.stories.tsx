import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ContextualCardV2 from "./index";

const meta: Meta<typeof ContextualCardV2> = {
  title: "Components/ContextualCardV2",
  component: ContextualCardV2,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [(Story) => <Story />],
  argTypes: {
    highlightText: {
      control: { type: "text" },
      description: "Uppercase highlight text above title (e.g. CHALLAN)",
    },
    title: {
      control: { type: "text" },
      description: "Main title - Heading 6",
    },
    subText: {
      control: { type: "text" },
      description: "Sub text - Body 3",
    },
    badges: {
      control: { type: "object" },
      description: "Badge labels",
    },
    imageUrl: {
      control: { type: "text" },
      description: "Image URL for thumbnail",
    },
    identifierTag: {
      control: { type: "text" },
      description: "Identifier tag below image (e.g. reg number)",
    },
    buttonText: {
      control: { type: "text" },
      description: "Button label",
    },
    buttonConfig: {
      control: { type: "object" },
      description: "Button configuration for variant, size, and trailing icon",
    },
    showBorder: {
      control: { type: "boolean" },
      description: "Show border around the card",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    highlightText: "HIGHLIGHT TEXT",
    title: "Title - Heading 6 can be 2 lines long",
    subText: "Sub text - Body 3",
    badges: ["Badge", "Badge", "Badge"],
    identifierTag: "DL2CBF2212",
    buttonText: "Button",
  },
};

export const WithImage: Story = {
  args: {
    ...Default.args,
    imageUrl:
      "https://ik.imagekit.io/z2ukpwnyf/c97a5b76a0ad53beb7b5f442190df8c83819b5d5.png?updatedAt=1771848133790",
  },
};

export const LongTitle: Story = {
  args: {
    ...Default.args,
    title:
      "This is a longer title that will wrap to two lines when the container width is constrained",
  },
};

export const SingleBadge: Story = {
  args: {
    ...Default.args,
    badges: ["Badge"],
  },
};

export const NoIdentifierTag: Story = {
  args: {
    ...Default.args,
    identifierTag: undefined,
  },
};

export const Clickable: Story = {
  args: {
    ...Default.args,
    onCardClick: () => alert("Card clicked"),
    onCtaClick: () => alert("CTA clicked"),
  },
};

export const ChallanExample: Story = {
  args: {
    highlightText: "CHALLAN",
    title: "9 challans found worth ₹9000 on your car",
    subText: "Avoid court hearing on your challans",
    badges: ["100% Govt verified data"],
    imageUrl:
      "https://media.cars24.com/india/seller-vas/contextual/snackbar.png",
    identifierTag: "HR 98L1292",
    buttonText: "Pay challan now",
    onCtaClick: () =>
      alert(
        "Navigate to: /my-challans/55e9846b08bea67342eecc0d495ca1a937cd91cc4d",
      ),
  },
  parameters: {
    docs: {
      description: {
        story: "Challan contextual card mapped from API response payload.",
      },
    },
  },
};

export const NoBorder: Story = {
  args: {
    ...Default.args,
    showBorder: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Card without border (showBorder: false)",
      },
    },
  },
};

export const PrimaryButton: Story = {
  args: {
    ...Default.args,
    buttonConfig: {
      variant: "primary",
      size: "medium",
      trailingIcon: "arrow-right-outline",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Card with primary button variant and medium size",
      },
    },
  },
};

export const CustomButtonConfig: Story = {
  args: {
    ...Default.args,
    buttonConfig: {
      variant: "tertiary",
      size: "xsmall",
      trailingIcon: "chevron-right-outline",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Card with tertiary button variant, xsmall size, and custom trailing icon",
      },
    },
  },
};

export const ButtonWithoutTrailingIcon: Story = {
  args: {
    ...Default.args,
    buttonConfig: {
      variant: "secondary",
      size: "small",
      trailingIcon: undefined,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Card with button that has no trailing icon",
      },
    },
  },
};
