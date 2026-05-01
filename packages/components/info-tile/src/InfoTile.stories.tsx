import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import InfoTile from "./index";

const meta: Meta<typeof InfoTile> = {
  title: "Components/InfoTile",
  component: InfoTile,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    insideCard: {
      control: { type: "boolean" },
    },
    trailingIcon: {
      control: { type: "text" },
    },
    divider: {
      control: { type: "boolean" },
    },
    infoMessageType: {
      control: { type: "select" },
      options: ["negative", "positive", "neutral"],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 336 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

const SampleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill="#4736FE"
    />
  </svg>
);

export const Default: Story = {
  args: {
    heading: "Heading",
    overheadText: "Overhead text",
    subtitle:
      "Subheading text can go upto 2 lines, and it's going to second line of this paragraph",
    badge: {
      text: "Label",
      variant: "information",
      appearance: "solid",
      size: "2xs",
    },
    infoMessage: "Add critical text here",
    infoMessageType: "negative",
    linkButton: { cta: { text: "Label", trailingIcon: "arrow-right-outline" } },
    leftSide: {
      type: "media",
      src: "https://placehold.co/64x64/e2e8f0/62748e?text=IMG",
    },
    rightSide: { cta: { text: "Label", trailingIcon: "arrow-right-outline" } },
    divider: true,
  },
};

export const InsideCard: Story = {
  args: {
    ...Default.args,
    insideCard: true,
    divider: false,
  },
};

export const WithAvatar: Story = {
  args: {
    heading: "John Doe",
    subtitle: "Senior Software Engineer",
    leftSide: { type: "avatar", name: "John Doe" },
    trailingIcon: "chevron-right-outline",
    divider: true,
  },
};

export const WithAvatarImage: Story = {
  args: {
    heading: "Jane Smith",
    subtitle: "Product Designer",
    leftSide: {
      type: "avatar",
      name: "Jane Smith",
      imageUrl: "https://placehold.co/48x48/4736fe/ffffff?text=JS",
    },
    rightSide: { cta: { text: "View", trailingIcon: "arrow-right-outline" } },
    divider: true,
  },
};

export const WithMedia: Story = {
  args: {
    heading: "Product Title",
    subtitle: "Product description goes here",
    leftSide: {
      type: "media",
      src: "https://placehold.co/64x64/e2e8f0/62748e?text=IMG",
    },
    trailingIcon: "chevron-right-outline",
    divider: true,
  },
};

export const WithIcon: Story = {
  args: {
    heading: "Notification",
    subtitle: "You have a new message",
    leftSide: { type: "icon", icon: <SampleIcon /> },
    divider: true,
  },
};

export const WithIconContainer: Story = {
  args: {
    heading: "Settings",
    subtitle: "Manage your preferences",
    leftSide: {
      type: "icon-container",
      icon: <SampleIcon />,
      containerClassName: "bg-slate-100",
    },
    trailingIcon: "chevron-right-outline",
    divider: true,
  },
};

export const MinimalTile: Story = {
  args: {
    heading: "Simple heading only",
  },
};

export const WithChevron: Story = {
  args: {
    heading: "Navigate somewhere",
    subtitle: "Tap to go to the next screen",
    trailingIcon: "chevron-right-outline",
    divider: true,
  },
};

export const WithRightAction: Story = {
  args: {
    heading: "Action tile",
    subtitle: "Has a right side action button",
    rightSide: { cta: { text: "Edit", trailingIcon: "arrow-right-outline" } },
    divider: true,
  },
};

export const WithInfoMessage: Story = {
  args: {
    heading: "Verification Required",
    subtitle: "Please verify your identity",
    infoMessage: "Document expired. Please upload again.",
    infoMessageType: "negative",
    leftSide: {
      type: "icon-container",
      icon: <SampleIcon />,
      containerClassName: "bg-red-50",
    },
    divider: true,
  },
};

export const NoDivider: Story = {
  args: {
    heading: "No divider tile",
    subtitle: "This tile has no bottom divider",
    leftSide: {
      type: "media",
      src: "https://placehold.co/64x64/e2e8f0/62748e?text=IMG",
    },
    divider: false,
  },
};

export const InsideCardWithAvatar: Story = {
  args: {
    heading: "Card with Avatar",
    subtitle: "Inside card variant with avatar",
    leftSide: { type: "avatar", name: "Alice" },
    badge: {
      text: "New",
      variant: "success",
      appearance: "solid",
      size: "2xs",
    },
    insideCard: true,
    trailingIcon: "chevron-right-outline",
  },
};

export const VehicleServicesCard: StoryObj = {
  render: () => (
    <div className="rounded-2xl border border-lego-color-border-tertiary-rest bg-lego-color-surface-light-rest p-120 flex flex-col gap-160">
      <InfoTile
        heading="Challan"
        badge={{
          text: "4 pending",
          variant: "error",
          appearance: "solid",
          size: "2xs",
        }}
        subtitle="Updated on 15/08/2026"
        rightSide={{
          cta: { text: "Pay ₹12,450", trailingIcon: "arrow-right-outline" },
        }}
        divider
      />
      <InfoTile
        heading="FASTag"
        subtitle="Available balance: ₹275"
        rightSide={{
          cta: { text: "Recharge", trailingIcon: "arrow-right-outline" },
        }}
        divider
      />
      <InfoTile
        heading="Insurace"
        badge={{
          text: "Expiring soon",
          variant: "warning",
          appearance: "solid",
          size: "2xs",
        }}
        subtitle="Expires on 15/04/2026"
        rightSide={{
          cta: { text: "Renew now", trailingIcon: "arrow-right-outline" },
        }}
        divider
      />
      <InfoTile
        heading="PUCC"
        badge={{
          text: "Active",
          variant: "success",
          appearance: "solid",
          size: "2xs",
        }}
        subtitle="Valid till 07/06/2026"
        rightSide={{
          cta: { text: "Set reminder", trailingIcon: "arrow-right-outline" },
        }}
      />
    </div>
  ),
};

export const FullFeatured: Story = {
  args: {
    overheadText: "Overhead text",
    heading: "Full Featured Tile",
    subtitle:
      "This tile has all features enabled to showcase the complete component",
    badge: {
      text: "Premium",
      variant: "feature",
      appearance: "solid",
      size: "2xs",
    },
    infoMessage: "Important information here",
    infoMessageType: "negative",
    linkButton: {
      cta: { text: "Learn more", trailingIcon: "arrow-right-outline" },
    },
    leftSide: {
      type: "icon-container",
      icon: <SampleIcon />,
      containerClassName: "bg-pop-purple-50",
    },
    rightSide: {
      cta: { text: "Action", trailingIcon: "arrow-right-outline" },
    },
    trailingIcon: "",
    insideCard: true,
  },
};
