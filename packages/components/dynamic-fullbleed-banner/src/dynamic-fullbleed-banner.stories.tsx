import type { Meta, StoryObj } from "@storybook/react-vite";
import DynamicFullbleedBanner from ".";
import React from "react";

const meta: Meta<typeof DynamicFullbleedBanner> = {
  title: "Components/DynamicFullbleedBanner",
  component: DynamicFullbleedBanner,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    subTitle: { control: "text" },
    subTitleIcon: {
      control: "text",
      description: "Optional icon class name to display before the subtitle",
    },
    cta: { control: "object" },
    bgMedia: { control: "object" },
    media: { control: "object" },
    aspectRatioValue: { control: "text" },
    onCtaClick: { action: "CTA clicked" },
  },
  decorators: [
    (Story) => (
      <div className="flex flex-col w-[360px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Choose your inspection location",
    subTitle: "Enter preferred inspection location",
  },
};

export const TitleOnly: Story = {
  args: {
    title: "Choose your inspection location",
  },
};

export const WithSubtitleIcon: Story = {
  args: {
    title: "Choose your inspection location",
    subTitle: "Enter preferred inspection location",
    subTitleIcon: "map-outline",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the component with an icon displayed before the subtitle.",
      },
    },
  },
};

export const WithBackgroundImage: Story = {
  args: {
    title: "Choose your inspection location",
    subTitle: "Enter preferred inspection location",
    bgMedia: {
      url: "https://placehold.co/600x200/e3f2fd/1565c0?text=Location",
      alt: "Location background",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the component with a background image and rounded corners.",
      },
    },
  },
};

export const WithCTA: Story = {
  args: {
    title: "Choose your inspection slot",
    subTitle: "Enter preferred inspection location",
    cta: {
      text: "Change",
      variant: "black",
      redirection: { action: "DEEP_LINK", data: { url: "#" } },
    },
    bgMedia: {
      url: "https://placehold.co/600x200/e3f2fd/1565c0?text=Location",
      alt: "Location background",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the component with a CTA button using the black variant.",
      },
    },
  },
};

export const CustomStyling: Story = {
  args: {
    title: "Choose your inspection location",
    subTitle: "Enter preferred inspection location",
  },
};

export const WithSecondaryImage: Story = {
  args: {
    title: "Choose your inspection location",
    subTitle: "Enter preferred inspection location",
    bgMedia: {
      url: "https://placehold.co/600x200/e3f2fd/1565c0?text=Location",
      alt: "Location background",
    },
    media: {
      url: "https://placehold.co/52x52/1565c0/ffffff?text=Icon",
      alt: "Icon",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows the component with both a background image and a secondary image on the right side.",
      },
    },
  },
};

export const CompleteExample: Story = {
  args: {
    title: "Choose your inspection location",
    subTitle: "Enter preferred inspection location",
    subTitleIcon: "map-pin-filled",
    cta: {
      text: "Change Location",
      leftIcon: "map-pin-outline",
      variant: "black",
      redirection: { action: "DEEP_LINK", data: { url: "#" } },
    },
    bgMedia: {
      url: "https://placehold.co/600x200/e3f2fd/1565c0?text=Location",
      alt: "Location background",
    },
    media: {
      url: "https://placehold.co/52x52/1565c0/ffffff?text=Icon",
      alt: "Icon",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example demonstrates all features of the component: background image, secondary image, CTA button with black variant, and subtitle with icon.",
      },
    },
  },
};

export const WhiteButtonVariant: Story = {
  args: {
    title: "Choose your inspection location",
    subTitle: "Enter preferred inspection location",
    cta: {
      text: "Change Location",
      variant: "white",
      redirection: { action: "DEEP_LINK", data: { url: "#" } },
    },
    bgMedia: {
      url: "https://placehold.co/600x200/1565c0/e3f2fd?text=Location",
      alt: "Blue background",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example demonstrates the component with a white button variant.",
      },
    },
  },
};
