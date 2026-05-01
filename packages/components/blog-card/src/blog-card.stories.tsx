import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import BlogCard from "./index";

const meta: Meta<typeof BlogCard> = {
  title: "Components/BlogCard",
  component: BlogCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "288px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["small", "large"],
      description: "Size variant - large (200px) or small (160px) image height",
    },
    title: {
      control: { type: "text" },
      description: "Main title (line clamp 2)",
    },
    summary: {
      control: { type: "text" },
      description:
        "Description text (line clamp 2) - Only visible in large variant",
    },
    badge: {
      control: { type: "object" },
      description:
        "Optional badge to display at top left of card. Includes text (required) and variant (optional)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "large",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    title: "The Future of Electric Vehicles: A Comprehensive Guide",
    summary:
      "Explore the latest trends in electric vehicle technology and how they are shaping the automotive industry.",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-02-24 08:21:00",
    readTime: "5 min read",
  },
  parameters: {
    docs: {
      description: {
        story: "Default blog card with image only (no video).",
      },
    },
  },
};

export const LargeCard: Story = {
  args: {
    size: "large",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    video: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    title: "The Future of Electric Vehicles: A Comprehensive Guide",
    summary:
      "Explore the latest trends in electric vehicle technology and how they are shaping the automotive industry.",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-02-28 00:00:00",
    readTime: "5 min read",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Large card variant with 288x200px image, visible description, and video playback. Click the play button to watch the video.",
      },
    },
  },
};

export const SmallCard: Story = {
  args: {
    size: "small",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    title: "The Future of Electric Vehicles: A Comprehensive Guide",
    summary: "This description will not be visible in small variant",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-01-15 10:30:00",
    readTime: "5 min read",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Small card variant with 288x160px image. Description is hidden in this variant. No video in this example.",
      },
    },
  },
};

export const RealAPIExample: Story = {
  args: {
    title: "2025 Lexus LX 700h introduced in UAE - Check all details here",
    summary:
      "<p>Discover the latest Lexus LX 700h model with all its features and specifications.</p>",
    thumbnail: {
      caption: null,
      alternativeText: "2025 Lexus LX 700h",
      url: "https://media-ae.cars24.com/blog/uploads/2025/02/2025lx700hlaunchthumb1.jpg",
      mediaType: null,
    },
    readTime: null,
    publishedAt: "2025-02-28 00:00:00",
    authors: [
      {
        name: "Tejen",
        image: {
          caption: null,
          alternativeText: "Tejen Chaudhary author profile CARS24 UAE",
          url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/12/04a57d15-f6ea-4ce6-a9ee-4ed9728ec0c1Image%20%281%29.jpg",
          mediaType: null,
        },
      },
    ],
    size: "large",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example using real API response structure from CARS24 UAE blog API. Shows formatted date (28 2 2025) from publishedAt.",
      },
    },
  },
};

export const WithRedirection: Story = {
  args: {
    size: "large",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    title: "Click to Navigate - Deep Link Example",
    summary:
      "This card demonstrates deep link redirection. Click the card to navigate to the URL (opens in new tab).",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-02-24 08:21:00",
    readTime: "5 min read",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://www.cars24.com/blog",
        target: "_blank",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card with DEEP_LINK redirection. The card renders as an <a> tag with href, automatically handling navigation. Opens URL in new tab. Only DEEP_LINK action is supported (like slider-grid).",
      },
    },
  },
};

export const WithVideoAndRedirection: Story = {
  args: {
    size: "large",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    video: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    title: "Video with Redirection - Priority Handling",
    summary:
      "Click the play button to watch video (prevents navigation). Click anywhere else on the card to navigate to the URL.",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-02-28 00:00:00",
    readTime: "5 min read",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://www.cars24.com/blog",
        target: "_blank",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card with both video and DEEP_LINK redirection. Video controls have priority - clicking play/pause stops event propagation and prevents navigation. Clicking anywhere else on the card navigates to the URL. The card renders as an <a> tag for proper link semantics.",
      },
    },
  },
};

export const WithHTMLContent: Story = {
  args: {
    size: "large",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    title: "HTML Content in Summary - Rich Text Support",
    summary:
      "<p>This summary contains <strong>bold text</strong>, <em>italic text</em>, and even <a href='#'>links</a>. The component uses dangerouslySetInnerHTML to render HTML content.</p>",
    authors: [
      {
        name: "Jane Smith",
        image: {
          url: "https://i.pravatar.cc/150?img=5",
          alternativeText: "Jane Smith",
        },
      },
    ],
    publishedAt: "2025-02-15 10:30:00",
    readTime: "4 min read",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card with HTML content in the summary field. The summary uses dangerouslySetInnerHTML to render rich text including bold, italic, and links. This is useful when the API returns HTML-formatted content.",
      },
    },
  },
};

export const WithBadge: Story = {
  args: {
    size: "large",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    title: "Featured Article with Badge",
    summary: "This blog card displays a badge at the top left corner.",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-02-24 08:21:00",
    readTime: "5 min read",
    badge: {
      text: "Featured",
      variant: "feature",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card with a badge displayed at the top left corner of the image. Badge is prop-driven with text and variant options.",
      },
    },
  },
};

export const WithBadgeSuccess: Story = {
  args: {
    size: "large",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    title: "New Article - Success Badge Variant",
    summary: "This blog card shows a success variant badge.",
    authors: [
      {
        name: "Jane Smith",
        image: {
          url: "https://i.pravatar.cc/150?img=5",
          alternativeText: "Jane Smith",
        },
      },
    ],
    publishedAt: "2025-02-24 08:21:00",
    readTime: "3 min read",
    badge: {
      text: "New",
      variant: "success",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Blog card with a success variant badge showing 'New' text.",
      },
    },
  },
};

export const WithBadgeWarning: Story = {
  args: {
    size: "small",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    title: "Trending Article - Warning Badge",
    summary: "Small card with warning badge variant.",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-02-24 08:21:00",
    readTime: "2 min read",
    badge: {
      text: "Trending",
      variant: "warning",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Small blog card variant with a warning badge. Badge size is always 2xs.",
      },
    },
  },
};
