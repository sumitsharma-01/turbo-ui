import type { Meta, StoryObj } from "@storybook/react-vite";
import MemberProfileCard from "./index";

const meta: Meta<typeof MemberProfileCard> = {
  title: "Components/MemberProfileCard",
  component: MemberProfileCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: { type: "text" },
      description: "Primary display name shown below the avatar",
    },
    subtitle: {
      control: { type: "text" },
      description: "Optional subtitle — phone number, CTA text, etc.",
    },
    isLink: {
      control: { type: "boolean" },
      description: "Render subtitle as interactive link or button",
    },
    subtitleHref: {
      control: { type: "text" },
      description: "URL for the subtitle link (requires isLink=true)",
    },
    subtitleTarget: {
      control: { type: "select" },
      options: ["_self", "_blank"],
      description: "Link target attribute",
    },
    showMemberRing: {
      control: { type: "boolean" },
      description: "Show circular text ring around the avatar",
    },
    memberSinceText: {
      control: { type: "text" },
      description: "Text repeated around the ring (e.g. 'MEMBER SINCE 2022')",
    },
    showHalo: {
      control: { type: "boolean" },
      description: "Show decorative halftone dot halo behind avatar",
    },
    haloUrl: {
      control: { type: "text" },
      description: "URL for the halo SVG asset (requires showHalo=true)",
    },
    avatarSize: {
      control: { type: "select" },
      options: ["small", "medium", "large", "xl"],
      description: "Avatar size (also controls ring wrapper size)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "Mayank Kumar",
    subtitle: "+91 8130677980",
  },
};

export const WithMemberRing: Story = {
  args: {
    name: "Mayank Kumar",
    subtitle: "+91 8130677980",
    showMemberRing: true,
    memberSinceText: "MEMBER SINCE 2022",
  },
};

export const WithHalo: Story = {
  args: {
    name: "Mayank Kumar",
    subtitle: "+91 8130677980",
    showHalo: true,
  },
};

export const FullVariant: Story = {
  args: {
    name: "Mayank Kumar",
    subtitle: "+91 8130677980",
    showMemberRing: true,
    memberSinceText: "MEMBER SINCE 2022",
    showHalo: true,
  },
};

export const WithHaloImage: Story = {
  args: {
    name: "Mayank Kumar",
    subtitle: "+91 8130677980",
    showMemberRing: true,
    memberSinceText: "MEMBER SINCE 2022",
    showHalo: true,
    haloUrl: "https://ik.imagekit.io/z2ukpwnyf/Vector.png",
  },
};

export const AsLink: Story = {
  args: {
    name: "M",
    avatarName: "M",
    subtitle: "Edit profile picture",
    isLink: true,
    onSubtitleClick: () => {},
  },
};
