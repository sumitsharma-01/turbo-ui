import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ServiceCard from "./index";

const meta: Meta<typeof ServiceCard> = {
  title: "Components/ServiceCard",
  component: ServiceCard,
  parameters: {
    layout: "padded",
    viewport: {
      viewports: {
        mobile: {
          name: "Mobile",
          styles: {
            width: "360px",
            height: "640px",
          },
        },
      },
      defaultViewport: "mobile",
    },
    docs: {
      story: {
        inline: false,
        iframeHeight: 300,
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: "340px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "pointer"],
      description: "Visual style variant of the component",
    },
    title: {
      control: { type: "text" },
    },
    subTitle: {
      control: { type: "text" },
    },
    description: {
      control: { type: "text" },
    },
    bullets: {
      control: { type: "object" },
      description: "Pointer items list when variant is 'pointer'",
    },
    strip: {
      control: { type: "object" },
      description: "Strip configuration with media, text, and optional icon",
    },
    // statusLabel: {
    //   control: { type: "text" },
    // },
    leftBadge: {
      control: { type: "object" },
      description: "Badge configuration for default variant",
    },
    media: {
      control: { type: "object" },
      description: "Media configuration with URL and alt text",
    },
    overlayImage: {
      control: { type: "object" },
      description:
        "Overlay image configuration displayed over the left media area",
    },
    cornerBadge: {
      control: { type: "object" },
      description:
        "Corner badge configuration: { aspectRatio, badgeUrl, width }",
    },
    offer: {
      control: { type: "object" },
      description:
        "Offer configuration for pointer variant: { price, strikeThroughPrice, tag }",
    },
    shadow: {
      control: { type: "boolean" },
      description: "Toggle container shadow",
    },
    borderColor: {
      control: { type: "color" },
      description: "Custom border color for the card container",
    },
    widgetHeader: {
      control: { type: "object" },
      description:
        "Optional widget header forwarded to LineTitle rendered above the card",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
    title: "Title T1 15px 1 line only",
    subTitle: "Title T2 13px 1 line only",
    description:
      "Description line 11px will truncate after 3 lines - Description line 11px will truncate after 3 lines - Description line 11px will truncate after 3 lines -",
    strip: {
      text: "Highlighted information",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    // statusLabel: "Confirmed",
  },
};

export const DefaultWithBadge: Story = {
  args: {
    variant: "default",
    title: "Title T1 15px 1 line only",
    subTitle: "Title T2 13px 1 line only",
    description:
      "Description line 11px will truncate after 3 lines - Description line 11px will truncate after 3 lines - Description line 11px will truncate after 3 lines -",
    strip: {
      text: "Highlighted information",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    leftBadge: {
      text: "Active",
      variant: "success",
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service illustration",
      lazy: false,
    },
  },
};

export const Pointer: Story = {
  args: {
    variant: "pointer",
    title: "Title T1 15px 1 line only",
    bullets: [
      { title: "Pointer 1", tag: { text: "Badge", variant: "success" } },
      { title: "Pointer 2", tag: { text: "Badge", variant: "success" } },
    ],
    strip: {
      text: "Highlighted information",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    // statusLabel: "Confirmed",
  },
};

export const PointerWithBadges: Story = {
  args: {
    variant: "pointer",
    title: "Title T1 15px 1 line only",
    bullets: [
      {
        title: "Pointer with custom badge",
      },
      { title: "Pointer without badge" },
      {
        title: "₹199",
        tag: {
          variant: "success",
          text: "FREE",
        },
        meta: {
          titleStrike: true,
        },
      },
    ],
    strip: {
      text: "Highlighted information",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    // statusLabel: "Confirmed",
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service illustration",
      lazy: true,
    },
  },
};

export const PointerWithCornerBadge: Story = {
  args: {
    variant: "pointer",
    title: "Title T1 15px 1 line only",
    cornerBadge: {
      aspectRatio: 3.52,
      badgeUrl:
        "https://media.cars24.com/india/buy/bof/video-call/Upcoming.png",
      width: 95,
    },
    bullets: [
      {
        title: "Pointer with custom badge",
        icon: "play-filled",
        iconUrl:
          "https://static-cdn.cars24.com/qa/cms/2025/10/23/407a5d9f-3109-4280-8ba1-158fb5bba16bFrame.png",
      },
      {
        title: "Pointer without badge",
        icon: "play-filled",
        iconUrl:
          "https://static-cdn.cars24.com/qa/cms/2025/10/23/407a5d9f-3109-4280-8ba1-158fb5bba16bFrame.png",
      },
      {
        title: "₹199",
        tag: {
          variant: "success",
          text: "FREE",
        },
        meta: {
          titleStrike: true,
        },
      },
    ],
    strip: {
      text: "Highlighted information",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service illustration",
      lazy: true,
    },
  },
};

export const PointerWithOverlayImage: Story = {
  args: {
    variant: "pointer",
    title: "Title T1 15px 1 line only",
    cornerBadge: {
      aspectRatio: 3.52,
      badgeUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/10/23/da351539-df4e-428a-9125-db805a3ff121Corner%20badge%20%28New%29.png",
      width: 95,
    },
    bullets: [
      {
        title: "Pointer with custom badge",
        icon: "play-filled",
        iconUrl:
          "https://static-cdn.cars24.com/qa/cms/2025/10/23/407a5d9f-3109-4280-8ba1-158fb5bba16bFrame.png",
      },
      { title: "Pointer without badge", icon: "play-filled" },
      {
        title: "₹199",
        tag: {
          variant: "success",
          text: "FREE",
        },
        meta: {
          titleStrike: true,
        },
      },
    ],
    strip: {
      text: "Highlighted information",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    media: {
      url: "https://i.postimg.cc/MpjWTdNR/Frame-2147231828-1.png",
      alt: "Service illustration",
      lazy: true,
    },
    overlayImage: {
      url: "https://marketplace-cdn.cars24.com/production/10127703786/main image/2025-09-18/car_replace_bg_54f13984-ac74-46f5-a9a9-5c7343eb8e70.png",
      alt: "Overlay image",
    },
    offer: {
      price: "₹199",
      strikeThroughPrice: true,
      tag: {
        text: "FREE",
      },
    },
  },
};

export const WithMedia: Story = {
  args: {
    variant: "default",
    title: "Service with Media",
    subTitle: "Showcasing media integration",
    description:
      "This story demonstrates how the service card displays with media content from the provided URL.",
    strip: {
      text: "Media showcase",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service card media example",
      lazy: false,
    },
  },
};

export const WithMediaAndBadge: Story = {
  args: {
    variant: "default",
    title: "Complete Service Card",
    subTitle: "Media + Badge combination",
    description:
      "This story shows the service card with both media and badge elements working together.",
    strip: {
      text: "Complete example",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      icon: "location-outline",
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Complete service card example",
      lazy: false,
    },
    leftBadge: {
      text: "Featured",
      variant: "warning",
    },
  },
};

export const WithStripVariations: Story = {
  args: {
    variant: "default",
    title: "Strip Variations",
    subTitle: "Different strip configurations",
    description:
      "This story demonstrates different strip configurations with and without icons.",
    strip: {
      text: "Strip with custom icon",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Custom strip background",
      },
      icon: "star-outline",
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service illustration",
      lazy: false,
    },
  },
};

export const WithStripNoIcon: Story = {
  args: {
    variant: "default",
    title: "Strip Without Icon",
    subTitle: "Clean strip design",
    description: "This story shows a strip without an icon for a cleaner look.",
    strip: {
      text: "Strip without icon",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service illustration",
      lazy: false,
    },
  },
};

export const WithStripButton: Story = {
  args: {
    variant: "default",
    title: "Strip With Action",
    subTitle: "Strip row includes an action button",
    description:
      "This story shows the strip with a small icon button for quick actions.",
    strip: {
      text: "Open in Maps",
      icon: "location-outline",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      button: {
        icon: "arrow-right-outline",
        theme: "brand",
      },
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service illustration",
      lazy: false,
    },
  },
};

export const WithCustomBorderColor: Story = {
  args: {
    variant: "default",
    title: "Strip With Action",
    subTitle: "Strip row includes an action button",
    description:
      "This story shows the strip with a small icon button for quick actions.",
    borderColor: "#008236",
    strip: {
      text: "Open in Maps",
      icon: "location-outline",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/10/03/3db9aae5-a35a-4cbf-a56c-dbcee34e4ac0Frame%202147231865.png",
        alt: "Strip background",
      },
      button: {
        icon: "arrow-right-outline",
        theme: "brand",
      },
    },
    media: {
      url: "https://c.animaapp.com/z4SlV7h2/img/frame-2147231828-4.svg",
      alt: "Service illustration",
      lazy: false,
    },
  },
};
