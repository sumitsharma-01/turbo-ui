import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FeedbackCard from "./index";
import type { FeedbackCardProps } from "./types";

const meta: Meta<typeof FeedbackCard> = {
  title: "Components/FeedbackCard",
  component: FeedbackCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center items-center p-120">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: {
      control: "object",
    },
    configuration: {
      control: "object",
    },
    properties: {
      control: "object",
    },
    helperText: {
      control: "text",
    },
    onBodyToggle: { action: "body toggled" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const createFeedbackCardData = (): FeedbackCardProps => ({
  widgetHeader: {
    title: "Title left 15px",
  },
  configuration: {
    theme: "LIGHT",
    backgroundColor: "#FFFFFF",
    addExtraPadding: false,
    isRequired: true,
    showDivider: true,
  },
  properties: {
    user: {
      title: "User name",
      description: "Body3 11 regular",
      media: {
        url: "",
        type: "image",
        alt: "User avatar",
      },
    },
    rating: {
      star: 4.5,
      description: "Body text 11px regular",
    },
    body: {
      header: "Title Heading5 15/semibold",
      description:
        "Body2 - 13px regular: Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      collapse: {
        moreCtaText: "View more",
        lessCtaText: "View less",
      },
    },
  },
  helperText: "Helper text",
});

const createDesktopFeedbackCardData = (): FeedbackCardProps => ({
  configuration: {
    theme: "LIGHT",
    backgroundColor: "#FFFFFF",
    showDivider: true,
  },
  properties: {
    user: {
      title: "Mr. Arjun Kapoor | Jaipur",
      description: "Bought vehicle history report • 26/01/2026",
    },
    rating: {
      star: 4.5,
      description: "via Google ratings",
    },
    body: {
      header: "A Fantastic Experience with Cars24!",
      description:
        "Buying a secondhand car from Cars24 was a fantastic experience! The vehicle I chose looked brand new, and I was pleasantly surprised by its excellent condition. The detailed report provided by Cars24 gave me confidence, even though it had a couple of past accidents. Their transparency and customer service made the entire process smooth and enjoyable. I highly recomme...",
      collapse: {
        moreCtaText: "View more",
        lessCtaText: "View less",
      },
    },
  },
});

export const Default: Story = {
  args: {
    ...createFeedbackCardData(),
  },
};

export const DesktopLayout: Story = {
  args: {
    ...createDesktopFeedbackCardData(),
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center items-center p-240 w-full">
        <Story />
      </div>
    ),
  ],
};

export const WithInitials: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      ...createFeedbackCardData().properties,
      user: {
        title: "John Doe",
        description: "Customer since 2020",
      },
    },
  },
};

export const DesktopWithInitials: Story = {
  args: {
    ...createDesktopFeedbackCardData(),
    properties: {
      ...createDesktopFeedbackCardData().properties,
      user: {
        title: "Mr. Arjun Kapoor | Jaipur",
        description: "Bought vehicle history report • 26/01/2026",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center items-center w-full">
        <Story />
      </div>
    ),
  ],
};

export const WithoutRequired: Story = {
  args: {
    ...createFeedbackCardData(),
    configuration: {
      ...createFeedbackCardData().configuration,
      isRequired: false,
    },
  },
};

export const FullRating: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      ...createFeedbackCardData().properties,
      rating: {
        star: 5,
        description: "Excellent service!",
      },
    },
  },
};

export const LowRating: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      ...createFeedbackCardData().properties,
      rating: {
        star: 2.5,
        description: "Needs improvement",
      },
    },
  },
};

export const WithoutUser: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      rating: createFeedbackCardData().properties!.rating,
      body: createFeedbackCardData().properties!.body,
    },
  },
};

export const WithoutRating: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      user: createFeedbackCardData().properties!.user,
      body: createFeedbackCardData().properties!.body,
    },
  },
};

export const WithoutBody: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      user: createFeedbackCardData().properties!.user,
      rating: createFeedbackCardData().properties!.rating,
    },
  },
};

export const WithoutDivider: Story = {
  args: {
    ...createDesktopFeedbackCardData(),
    configuration: {
      ...createDesktopFeedbackCardData().configuration,
      showDivider: false,
    },
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center items-center">
        <Story />
      </div>
    ),
  ],
};

export const DarkTheme: Story = {
  args: {
    ...createFeedbackCardData(),
    configuration: {
      ...createFeedbackCardData().configuration,
      theme: "DARK",
      backgroundColor: "#0f172b",
    },
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center items-center p-120 bg-slate-900">
        <Story />
      </div>
    ),
  ],
};

export const CustomBackground: Story = {
  args: {
    ...createFeedbackCardData(),
    configuration: {
      ...createFeedbackCardData().configuration,
      backgroundColor: "#F5F5F5",
    },
  },
};

export const LongDescription: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      ...createFeedbackCardData().properties,
      body: {
        header: "Detailed Feedback",
        description:
          "Body2 - 13px regular: This is a very long description that will definitely need to be collapsed. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Read less",
        },
      },
    },
  },
};

export const WithIconFallback: Story = {
  args: {
    ...createFeedbackCardData(),
    properties: {
      ...createFeedbackCardData().properties,
      user: {
        description: "Body3 11 regular",
      },
    },
  },
};
