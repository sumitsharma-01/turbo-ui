import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import SeoBanner from "./index";
import { Modes } from "../../../../utils/mode";

const meta: Meta<typeof SeoBanner> = {
  title: "Components/SeoBanner",
  component: SeoBanner,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="p-400 bg-slate-900">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    media: {
      control: { type: "object" },
      description: "Media object containing url, type, alt, and fallbackUrl",
    },
    configuration: {
      control: { type: "object" },
      description:
        "Configuration object with theme, backgroundColor, and backgroundImage",
    },
    title: {
      control: { type: "object" },
      description:
        "Title object with text, description, and properties (characterLimit, lineLimit)",
    },
    downloadLinks: {
      control: { type: "object" },
      description: "Array of download links with media and redirection",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleImageUrl =
  "https://media.cars24.com.au/cms/b2c/cms/2025/12/15/9ce081a5-c95b-473e-95c7-75f0479f3c0bseo_banner.png";

const sampleBackgroundImage =
  "https://media.cars24.com.au/cms/b2c/cms/2025/12/16/9afd754a-6afa-4977-814d-b95f11e4b184seo_background.webp";

export const Default: Story = {
  args: {
    media: {
      url: sampleImageUrl,
      type: "image",
      alt: "Phone with QR code",
      fallbackUrl: "",
    },
    configuration: {
      theme: Modes.Light,
      backgroundColor: "#FFFFFF",
    },
    title: {
      text: "Title left H1 40px\nupto 2 lines",
      description: "Description of (H5) 20px",
      properties: {
        characterLimit: null,
        lineLimit: 2,
      },
    },
  },
};

export const WithBackgroundImage: Story = {
  args: {
    media: {
      url: sampleImageUrl,
      type: "image",
      alt: "Phone with QR code",
      fallbackUrl: "",
    },
    configuration: {
      theme: Modes.Light,
      backgroundImage: {
        url: sampleBackgroundImage,
        type: "image",
        alt: "Background pattern",
      },
    },
    title: {
      text: "Scan the QR code to\ndownload our app",
      description: "Get the best experience on mobile",
      properties: {
        characterLimit: null,
        lineLimit: 3,
      },
    },
  },
};

export const DarkTheme: Story = {
  args: {
    media: {
      url: sampleImageUrl,
      type: "image",
      alt: "Mobile app preview",
      fallbackUrl: "",
    },
    configuration: {
      theme: Modes.Dark,
      backgroundColor: "#1E293B",
    },
    title: {
      text: "Download Our App\nToday",
      description: "Get the best experience on mobile",
      properties: {
        characterLimit: null,
        lineLimit: 2,
      },
    },
  },
};

export const DarkWithBackgroundImage: Story = {
  args: {
    media: {
      url: sampleImageUrl,
      type: "image",
      alt: "App preview",
      fallbackUrl: "",
    },
    configuration: {
      theme: Modes.Dark,
      backgroundImage: {
        url: sampleBackgroundImage,
        type: "image",
        alt: "Background pattern",
      },
    },
    title: {
      text: "Experience the Future",
      description: "Join millions of satisfied users",
      properties: {
        characterLimit: null,
        lineLimit: 2,
      },
    },
  },
};

export const MinimalContent: Story = {
  args: {
    media: {
      url: sampleImageUrl,
      type: "image",
      alt: "Minimal design",
      fallbackUrl: "",
    },
    configuration: {
      theme: Modes.Light,
      backgroundColor: "#FFFFFF",
    },
    title: {
      text: "Simple & Clean",
      properties: {
        characterLimit: null,
        lineLimit: 1,
      },
    },
  },
};

export const WithDownloadLinks: Story = {
  args: {
    media: {
      url: sampleImageUrl,
      type: "image",
      alt: "This is a description 14px",
      fallbackUrl: "",
    },
    configuration: {
      theme: Modes.Light,
      backgroundColor: "#FFFFFF",
    },
    title: {
      text: "E-Challan Uttar Pradesh: Check & pay traffic challan",
      description: "",
      properties: {
        characterLimit: null,
        lineLimit: 3,
      },
    },
    downloadLinks: [
      {
        media: {
          url: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg",
          type: "image",
          alt: "Download on App Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://apps.apple.com" },
          ga: {},
        },
      },
      {
        media: {
          url: "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg",
          type: "image",
          alt: "Get it on Google Play",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://play.google.com" },
          ga: {},
        },
      },
    ],
  },
};
