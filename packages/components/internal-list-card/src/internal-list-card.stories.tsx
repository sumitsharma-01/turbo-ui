import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import InternalListCard, { InternalListCardWidget } from "./index";
import type { InternalListCardData } from "./types";

// Pexels images for the stories
const PEXELS_IMAGES = {
  interior1:
    "https://images.pexels.com/photos/276267/pexels-photo-276267.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop",
  interior2:
    "https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop",
  interior3:
    "https://images.pexels.com/photos/159045/the-interior-of-the-repair-interior-design-159045.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop",
};

const meta: Meta<typeof InternalListCard> = {
  title: "Components/InternalListCard",
  component: InternalListCard,
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "gray", value: "#f8fafc" },
      ],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    showTag: {
      control: { type: "boolean" },
      description: "Whether to show the corner tag",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample card data with new structure
const sampleCardData: InternalListCardData = {
  id: "1",
  media: {
    url: PEXELS_IMAGES.interior1,
    type: "image",
    alt: "Interior design",
    tag: "Any tag here",
    id: "media-1",
  },
  mediaConfiguration: {
    aspectRatio: 0.6341,
    theme: "light",
  },
  configuration: {
    theme: "light",
  },
  title: {
    text: "Title left H5 20px 1 line only",
    properties: {
      lineLimit: 1,
    },
  },
  pointers: [
    {
      id: "pointer-1",
      text: "Pointer 13px medium",
      properties: {
        lineLimit: 1,
        leftIcon: "check-round-filled",
      },
      badge: {
        badgeText: "Badge",
        properties: {
          bgColor: "#DCFCE7",
          color: "#16A34A",
        },
      },
    },
    {
      id: "pointer-2",
      text: "Pointer 13px medium",
      properties: {
        lineLimit: 1,
        leftIcon: "check-round-filled",
      },
      badge: {
        badgeText: "Badge",
        properties: {
          bgColor: "#DCFCE7",
          color: "#16A34A",
        },
      },
    },
    {
      id: "pointer-3",
      text: "Pointer 13px medium",
      properties: {
        lineLimit: 1,
        leftIcon: "check-round-filled",
      },
    },
    {
      id: "pointer-4",
      text: "Pointer 13px medium",
      properties: {
        lineLimit: 1,
        leftIcon: "check-round-filled",
      },
    },
  ],
  cta: {
    redirection: {
      url: "#",
      action: "DEEP_LINK",
    },
  },
  linkCta: {
    text: "Link Button",
    redirection: {
      url: "#",
      action: "DEEP_LINK",
    },
  },
};

export const Default: Story = {
  args: {
    ...sampleCardData,
    showTag: true,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
};

export const WithPexelsImage: Story = {
  args: {
    ...sampleCardData,
    id: "2",
    title: {
      text: "Modern Living Room Design",
      properties: { lineLimit: 1 },
    },
    media: {
      url: PEXELS_IMAGES.interior2,
      type: "image",
      alt: "Modern living room",
      tag: "Featured",
      id: "media-2",
    },
    pointers: [
      {
        id: "p1",
        text: "Premium Materials",
        properties: { leftIcon: "check-round-filled" },
      },
      {
        id: "p2",
        text: "Expert Craftsmanship",
        properties: { leftIcon: "check-round-filled" },
      },
      {
        id: "p3",
        text: "Warranty Included",
        properties: { leftIcon: "check-round-filled" },
        badge: {
          badgeText: "5 Years",
          properties: { bgColor: "#DCFCE7", color: "#16A34A" },
        },
      },
    ],
    linkCta: {
      text: "View Details",
      redirection: { url: "#view-details", action: "DEEP_LINK" },
    },
    cta: {
      redirection: { url: "#action", action: "DEEP_LINK" },
    },
    showTag: true,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
};

export const CustomBadgeColors: Story = {
  args: {
    ...sampleCardData,
    id: "3",
    title: {
      text: "Custom Colored Badges",
      properties: { lineLimit: 1 },
    },
    media: {
      url: PEXELS_IMAGES.interior3,
      type: "image",
      alt: "Custom styled",
      tag: "Premium",
      id: "media-3",
    },
    pointers: [
      {
        id: "p1",
        text: "Custom styled badge",
        properties: { leftIcon: "check-round-filled" },
        badge: {
          badgeText: "New",
          properties: { bgColor: "#E6F4FF", color: "#0066CC" },
        },
      },
      {
        id: "p2",
        text: "Another pointer",
        properties: { leftIcon: "check-round-filled" },
        badge: {
          badgeText: "Hot",
          properties: { bgColor: "#FFF0F0", color: "#CC0000" },
        },
      },
    ],
    linkCta: {
      text: "Explore",
      redirection: { url: "#explore", action: "DEEP_LINK" },
    },
    cta: {
      redirection: { url: "#action", action: "DEEP_LINK" },
    },
    showTag: true,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
};

export const WithoutCTAs: Story = {
  args: {
    ...sampleCardData,
    id: "5",
    title: {
      text: "Card without CTAs",
      properties: { lineLimit: 1 },
    },
    media: {
      url: PEXELS_IMAGES.interior2,
      type: "image",
      alt: "No CTAs",
      tag: "Simple",
      id: "media-5",
    },
    cta: undefined,
    linkCta: undefined,
    showTag: true,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "CTAs are hidden when no cta or linkCta props are provided.",
      },
    },
  },
};

export const OnlyLinkCta: Story = {
  args: {
    ...sampleCardData,
    id: "6",
    title: {
      text: "Only Link CTA Shown",
      properties: { lineLimit: 1 },
    },
    media: {
      url: PEXELS_IMAGES.interior3,
      type: "image",
      alt: "Link only",
      tag: "Link",
      id: "media-6",
    },
    linkCta: {
      text: "View Details",
      redirection: { url: "#details", action: "DEEP_LINK" },
    },
    cta: undefined,
    showTag: true,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
};

export const OnlyPrimaryCta: Story = {
  args: {
    ...sampleCardData,
    id: "7",
    title: {
      text: "Only Primary CTA Shown",
      properties: { lineLimit: 1 },
    },
    media: {
      url: PEXELS_IMAGES.interior1,
      type: "image",
      alt: "Action only",
      tag: "Action",
      id: "media-7",
    },
    cta: {
      redirection: { url: "#action", action: "DEEP_LINK" },
    },
    linkCta: undefined,
    showTag: true,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
};

export const WithoutTag: Story = {
  args: {
    ...sampleCardData,
    media: {
      url: PEXELS_IMAGES.interior2,
      type: "image",
      alt: "No tag",
      id: "media-notag",
    },
    showTag: false,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
};

// Widget stories
const sampleCards: InternalListCardData[] = [
  {
    id: "1",
    media: {
      url: PEXELS_IMAGES.interior1,
      type: "image",
      alt: "Modern Interior",
      tag: "Featured",
      id: "media-w1",
    },
    title: {
      text: "Modern Interior Design",
      properties: { lineLimit: 1 },
    },
    pointers: [
      {
        id: "p1",
        text: "Pointer 1",
        properties: { leftIcon: "check-round-filled" },
        badge: { badgeText: "Badge" },
      },
      {
        id: "p2",
        text: "Pointer 2",
        properties: { leftIcon: "check-round-filled" },
        badge: { badgeText: "Badge" },
      },
      {
        id: "p3",
        text: "Pointer 3",
        properties: { leftIcon: "check-round-filled" },
      },
      {
        id: "p4",
        text: "Pointer 4",
        properties: { leftIcon: "check-round-filled" },
      },
    ],
    linkCta: {
      text: "Link Button",
      redirection: { url: "#", action: "DEEP_LINK" },
    },
    cta: {
      redirection: { url: "#", action: "DEEP_LINK" },
    },
  },
  {
    id: "2",
    media: {
      url: PEXELS_IMAGES.interior2,
      type: "image",
      alt: "Luxury Living",
      tag: "Popular",
      id: "media-w2",
    },
    title: {
      text: "Luxury Living Space",
      properties: { lineLimit: 1 },
    },
    pointers: [
      {
        id: "p1",
        text: "Pointer 1",
        properties: { leftIcon: "check-round-filled" },
        badge: { badgeText: "Badge" },
      },
      {
        id: "p2",
        text: "Pointer 2",
        properties: { leftIcon: "check-round-filled" },
        badge: { badgeText: "Badge" },
      },
      {
        id: "p3",
        text: "Pointer 3",
        properties: { leftIcon: "check-round-filled" },
      },
      {
        id: "p4",
        text: "Pointer 4",
        properties: { leftIcon: "check-round-filled" },
      },
    ],
    linkCta: {
      text: "Link Button",
      redirection: { url: "#", action: "DEEP_LINK" },
    },
    cta: {
      redirection: { url: "#", action: "DEEP_LINK" },
    },
  },
  {
    id: "3",
    media: {
      url: PEXELS_IMAGES.interior3,
      type: "image",
      alt: "Creative Workshop",
      tag: "New",
      id: "media-w3",
    },
    title: {
      text: "Creative Workshop",
      properties: { lineLimit: 1 },
    },
    pointers: [
      {
        id: "p1",
        text: "Pointer 1",
        properties: { leftIcon: "check-round-filled" },
        badge: { badgeText: "Badge" },
      },
      {
        id: "p2",
        text: "Pointer 2",
        properties: { leftIcon: "check-round-filled" },
        badge: { badgeText: "Badge" },
      },
      {
        id: "p3",
        text: "Pointer 3",
        properties: { leftIcon: "check-round-filled" },
      },
      {
        id: "p4",
        text: "Pointer 4",
        properties: { leftIcon: "check-round-filled" },
      },
    ],
    linkCta: {
      text: "Link Button",
      redirection: { url: "#", action: "DEEP_LINK" },
    },
    cta: {
      redirection: { url: "#", action: "DEEP_LINK" },
    },
  },
];

type WidgetStory = StoryObj<typeof InternalListCardWidget>;

export const TwoColumnGrid: WidgetStory = {
  render: () => (
    <InternalListCardWidget
      widgetHeader={{
        title: "This is a title (H4) - 28px",
        subTitle: "This is a title (H4) - 28px",
        description: "Description of (B1) 16px",
        tag: "New",
        cta: {
          text: "View all",
        },
      }}
      cards={sampleCards.slice(0, 2)}
      columns={2}
      showHeader={true}
    />
  ),
};

export const ThreeColumnGrid: WidgetStory = {
  render: () => (
    <InternalListCardWidget
      widgetHeader={{
        title: "This is a title (H4) - 28px",
        subTitle: "This is a title (H4) - 28px",
        description: "Description of (B1) 16px",
        tag: "New",
        cta: {
          text: "View all",
        },
      }}
      cards={sampleCards}
      columns={3}
      showHeader={true}
    />
  ),
};

export const RealWorldExample: WidgetStory = {
  render: () => (
    <InternalListCardWidget
      widgetHeader={{
        title: "Featured Showrooms",
        description: "Explore our top-rated showrooms near you",
        tag: "New",
        cta: {
          text: "View all",
        },
        onLinkClick: () => console.log("=>viewAllClicked"),
      }}
      cards={[
        {
          id: "showroom-1",
          media: {
            url: PEXELS_IMAGES.interior1,
            type: "image",
            alt: "Showroom 1",
            tag: "Top Rated",
            id: "sr-1",
          },
          title: {
            text: "CARS24 Bangalore Koramangala",
            properties: { lineLimit: 1 },
          },
          pointers: [
            {
              id: "p1",
              text: "500+ Cars Available",
              properties: { leftIcon: "check-round-filled" },
            },
            {
              id: "p2",
              text: "Free Test Drive",
              properties: { leftIcon: "check-round-filled" },
              badge: { badgeText: "Popular" },
            },
            {
              id: "p3",
              text: "Easy Financing",
              properties: { leftIcon: "check-round-filled" },
            },
            {
              id: "p4",
              text: "7-Day Return Policy",
              properties: { leftIcon: "check-round-filled" },
            },
          ],
          linkCta: {
            text: "Get Directions",
            redirection: { url: "#directions-1", action: "DEEP_LINK" },
          },
          cta: {
            redirection: { url: "#view-1", action: "DEEP_LINK" },
          },
        },
        {
          id: "showroom-2",
          media: {
            url: PEXELS_IMAGES.interior2,
            type: "image",
            alt: "Showroom 2",
            tag: "Bestseller",
            id: "sr-2",
          },
          title: {
            text: "CARS24 Mumbai Andheri",
            properties: { lineLimit: 1 },
          },
          pointers: [
            {
              id: "p1",
              text: "700+ Cars Available",
              properties: { leftIcon: "check-round-filled" },
            },
            {
              id: "p2",
              text: "Premium Collection",
              properties: { leftIcon: "check-round-filled" },
              badge: {
                badgeText: "Exclusive",
                properties: { bgColor: "#E6F4FF", color: "#0066CC" },
              },
            },
            {
              id: "p3",
              text: "Instant Approval",
              properties: { leftIcon: "check-round-filled" },
            },
            {
              id: "p4",
              text: "Free Warranty",
              properties: { leftIcon: "check-round-filled" },
            },
          ],
          linkCta: {
            text: "Get Directions",
            redirection: { url: "#directions-2", action: "DEEP_LINK" },
          },
          cta: {
            redirection: { url: "#view-2", action: "DEEP_LINK" },
          },
        },
        {
          id: "showroom-3",
          media: {
            url: PEXELS_IMAGES.interior3,
            type: "image",
            alt: "Showroom 3",
            tag: "New",
            id: "sr-3",
          },
          title: {
            text: "CARS24 Delhi Saket",
            properties: { lineLimit: 1 },
          },
          pointers: [
            {
              id: "p1",
              text: "400+ Cars Available",
              properties: { leftIcon: "check-round-filled" },
            },
            {
              id: "p2",
              text: "Home Delivery",
              properties: { leftIcon: "check-round-filled" },
            },
            {
              id: "p3",
              text: "Low Interest Rate",
              properties: { leftIcon: "check-round-filled" },
              badge: { badgeText: "6.9%" },
            },
            {
              id: "p4",
              text: "Exchange Bonus",
              properties: { leftIcon: "check-round-filled" },
            },
          ],
          linkCta: {
            text: "Get Directions",
            redirection: { url: "#directions-3", action: "DEEP_LINK" },
          },
          cta: {
            redirection: { url: "#view-3", action: "DEEP_LINK" },
          },
        },
      ]}
      columns={3}
      showHeader={true}
    />
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-8">
      <h2 className="text-xl font-bold">Card Variants</h2>

      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">With Image & CTAs</h3>
        <div className="w-154.5">
          <InternalListCard {...sampleCardData} showTag={true} />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">Custom Badge Colors</h3>
        <div className="w-154.5">
          <InternalListCard
            id="custom-badge"
            media={{
              url: PEXELS_IMAGES.interior3,
              type: "image",
              alt: "Custom badges",
              tag: "Featured",
              id: "cb-1",
            }}
            title={{
              text: "Card with Custom Badge Colors",
              properties: { lineLimit: 1 },
            }}
            pointers={[
              {
                id: "b1",
                text: "Blue badge",
                properties: { leftIcon: "check-round-filled" },
                badge: {
                  badgeText: "Info",
                  properties: { bgColor: "#DBEAFE", color: "#1D4ED8" },
                },
              },
              {
                id: "b2",
                text: "Red badge",
                properties: { leftIcon: "check-round-filled" },
                badge: {
                  badgeText: "Alert",
                  properties: { bgColor: "#FEE2E2", color: "#DC2626" },
                },
              },
              {
                id: "b3",
                text: "Green badge",
                properties: { leftIcon: "check-round-filled" },
                badge: {
                  badgeText: "Success",
                  properties: { bgColor: "#DCFCE7", color: "#16A34A" },
                },
              },
            ]}
            linkCta={{
              text: "View Details",
              redirection: { url: "#", action: "DEEP_LINK" },
            }}
            cta={{
              redirection: { url: "#", action: "DEEP_LINK" },
            }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">No CTAs</h3>
        <div className="w-154.5">
          <InternalListCard
            id="no-cta"
            media={{
              url: PEXELS_IMAGES.interior1,
              type: "image",
              alt: "No CTAs",
              tag: "Simple",
              id: "nc-1",
            }}
            title={{
              text: "Card without CTAs",
              properties: { lineLimit: 1 },
            }}
            pointers={[
              {
                id: "p1",
                text: "Pointer 1",
                properties: { leftIcon: "check-round-filled" },
              },
              {
                id: "p2",
                text: "Pointer 2",
                properties: { leftIcon: "check-round-filled" },
              },
            ]}
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "Overview of all available card variants and configurations.",
      },
    },
  },
};

export const SchemaExample: Story = {
  args: {
    media: {
      url: "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
      type: "image",
      alt: "This is a description 14px",
      fallbackUrl: "",
      tag: "anytaghere",
      id: "1",
    },
    mediaConfiguration: {
      aspectRatio: 0.6341,
      theme: "dark",
    },
    configuration: {
      theme: "dark",
    },
    title: {
      text: "E-Challan Uttar Pradesh: Check & pay traffic challan",
      properties: {
        characterLimit: "",
        lineLimit: 3,
      },
    },
    cta: {
      leftIcon: "Appstore-filled",
      rightIcon: "Appstore-filled",
      redirection: {
        url: "#",
        action: "DEEP_LINK",
        data: {},
        ga: {},
      },
    },
    pointers: [
      {
        id: "some",
        text: "Pointer 13px medium",
        properties: {
          characterLimit: "",
          lineLimit: 2,
          leftIcon: "",
          rightIcon: "",
          color: "",
        },
        badge: {
          badgeText: "Badge",
          properties: {
            characterLimit: "",
            lineLimit: 2,
            leftIcon: "",
            rightIcon: "",
            color: "",
          },
        },
      },
      {
        id: "id",
        text: "Pointer 13px medium",
        properties: {
          characterLimit: "",
          lineLimit: 1,
          leftIcon: "",
          rightIcon: "",
          color: "",
        },
        badge: {
          badgeText: "Badge",
          properties: {
            characterLimit: "",
            lineLimit: 2,
            leftIcon: "",
            rightIcon: "",
            color: "",
          },
        },
      },
    ],
    linkCta: {
      text: "",
      primaryIcon: "",
      leftIcon: "",
      rightIcon: "",
      redirection: {
        url: "",
        action: "DEEP_LINK",
        data: {},
        ga: {},
      },
    },
    showTag: true,
  },
  render: (args) => (
    <div className="w-154.5">
      <InternalListCard {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Example using the exact schema provided in the data object.",
      },
    },
  },
};
