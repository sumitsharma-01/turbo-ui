import type { Meta, StoryObj } from "@storybook/react-vite";
import BlogCardSlider from "./index";

// Valid blog data matching the new API structure
const validBlogItems = [
  {
    title: "10 Essential Car Maintenance Tips Every Owner Should Know",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Car maintenance",
    },
    summary:
      "<p>Learn the key maintenance practices that will keep your car running smoothly for years to come.</p>",
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2024-12-01 10:00:00",
    readTime: "5 min read",
    redirection: {
      action: "DEEP_LINK" as const,
      data: {
        url: "https://www.cars24.com/blog/car-maintenance-tips",
        target: "_blank",
      },
    },
  },
  {
    title: "The Complete Guide to Electric Vehicles in 2024",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&h=300&fit=crop",
      alternativeText: "Electric vehicle",
    },
    summary:
      "<p>Everything you need to know about making the switch to <strong>electric vehicles</strong>.</p>",
    authors: [
      {
        name: "Jane Smith",
        image: {
          url: "https://i.pravatar.cc/150?img=5",
          alternativeText: "Jane Smith",
        },
      },
    ],
    publishedAt: "2024-11-28 14:30:00",
    readTime: "8 min read",
    video: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: {
        url: "https://www.cars24.com/blog/electric-vehicles-guide",
        target: "_blank",
      },
    },
  },
  {
    title: "Smart Tips for First-Time Car Buyers",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
      alternativeText: "Car buying",
    },
    summary:
      "<p>Navigate the car buying process with confidence using these expert tips.</p>",
    authors: [
      {
        name: "Mike Johnson",
        image: {
          url: "https://i.pravatar.cc/150?img=8",
          alternativeText: "Mike Johnson",
        },
      },
    ],
    publishedAt: "2024-11-25 09:15:00",
    readTime: "6 min read",
    redirection: {
      action: "DEEP_LINK" as const,
      data: {
        url: "https://www.cars24.com/blog/first-time-car-buyers",
        target: "_blank",
      },
    },
  },
  {
    title: "Understanding Car Insurance: A Complete Guide",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop",
      alternativeText: "Car insurance",
    },
    summary:
      "<p>Demystify car insurance with our comprehensive guide to coverage options and costs.</p>",
    authors: [
      {
        name: "Sarah Williams",
        image: {
          url: "https://i.pravatar.cc/150?img=10",
          alternativeText: "Sarah Williams",
        },
      },
    ],
    publishedAt: "2024-11-20 16:45:00",
    readTime: "7 min read",
    redirection: {
      action: "DEEP_LINK" as const,
      data: {
        url: "https://www.cars24.com/blog/car-insurance-guide",
        target: "_blank",
      },
    },
  },
];

const meta: Meta<typeof BlogCardSlider> = {
  title: "Components/BlogCardSlider",
  component: BlogCardSlider,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description:
        "Configuration for theme, background, padding, and card size",
    },
    items: {
      control: { type: "object" },
      description: "Array of blog card items",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Header configuration with title, subtitle, and CTA",
    },
    badge: {
      control: { type: "object" },
      description: "Badge configuration with text and variant",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const LargeCards: Story = {
  args: {
    widgetHeader: {
      title: "Latest Blog Posts",
      subTitle: "Stay updated with our latest articles",
      description: "Explore insights and tips from our experts",
      tag: "New",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/blog",
            target: "_blank",
          },
          ga: {},
        },
      },
    },
    configuration: {
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      theme: "light",
      size: "large",
      cardsPerView: 4.2,
    },
    items: validBlogItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with large cards (200px image height). Shows 1.2 cards per view for a peek-ahead effect. Shows title, summary, author info, date, and read time. Cards include DEEP_LINK redirection and support video content.",
      },
    },
  },
};

export const SmallCards: Story = {
  args: {
    widgetHeader: {
      title: "Quick Reads",
      subTitle: "Bite-sized automotive insights",
      description: "Quick tips and updates from our team",
      tag: "Trending",
      cta: {
        text: "See more",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/blog",
            target: "_blank",
          },
          ga: {},
        },
      },
    },
    configuration: {
      backgroundColor: "#F8FAFC",
      addExtraPadding: true,
      theme: "light",
      size: "small",
      cardsPerView: 3.5,
    },
    items: validBlogItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with small cards (160px image height). Shows 1.5 cards per view for more content visibility. Compact variant without summary text, perfect for quick browsing. Shows title, author, date, and read time only.",
      },
    },
  },
};

export const DarkThemeLarge: Story = {
  args: {
    widgetHeader: {
      title: "Featured Articles",
      subTitle: "Expert insights on automotive trends",
      description: "In-depth analysis and guides",
      cta: {
        text: "Explore all",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/blog",
            target: "_blank",
          },
          ga: {},
        },
      },
    },
    configuration: {
      backgroundColor: "#0A172F",
      addExtraPadding: true,
      theme: "dark",
      size: "large",
      cardsPerView: 4.2,
    },
    items: validBlogItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with dark theme and large cards. The LineTitle component adapts to dark mode while blog cards maintain their light appearance for better readability.",
      },
    },
  },
};

export const DarkThemeSmall: Story = {
  args: {
    widgetHeader: {
      title: "Trending Now",
      subTitle: "Popular reads this week",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/blog",
            target: "_blank",
          },
          ga: {},
        },
      },
    },
    configuration: {
      backgroundColor: "#1E293B",
      addExtraPadding: false,
      theme: "dark",
      size: "small",
      cardsPerView: 3.5,
    },
    items: validBlogItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with dark theme and small cards. Compact cards in a dark-themed container, ideal for homepage sections or sidebars.",
      },
    },
  },
};

export const WithVideoContent: Story = {
  args: {
    widgetHeader: {
      title: "Video Guides",
      subTitle: "Watch and learn",
      description: "Video tutorials and guides",
      tag: "Video",
    },
    configuration: {
      backgroundColor: "#ffffff",
      addExtraPadding: true,
      theme: "light",
      size: "large",
      cardsPerView: 3.2,
    },
    items: validBlogItems.map((item, index) => ({
      ...item,
      video:
        index % 2 === 0
          ? {
              url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            }
          : undefined,
    })),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with mixed content - some cards have videos, others don't. Video controls have priority over card redirection. Only one video can play at a time.",
      },
    },
  },
};

export const MinimalHeader: Story = {
  args: {
    widgetHeader: {
      title: "Latest Updates",
    },
    configuration: {
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      theme: "light",
      size: "large",
      cardsPerView: 3.2,
    },
    items: validBlogItems.slice(0, 3),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with minimal header (title only). Demonstrates the flexibility of the widgetHeader prop - all fields except title are optional.",
      },
    },
  },
};

export const NoHeader: Story = {
  args: {
    configuration: {
      backgroundColor: "#F8FAFC",
      addExtraPadding: true,
      theme: "light",
      size: "small",
      cardsPerView: 1.2,
    },
    items: validBlogItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider without any header. The widgetHeader prop is optional, allowing for a clean slider-only presentation.",
      },
    },
  },
};

export const WithBadge: Story = {
  args: {
    widgetHeader: {
      title: "Featured Articles",
      subTitle: "Handpicked content for you",
    },
    configuration: {
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      theme: "light",
      size: "large",
      cardsPerView: 4.2,
    },
    items: validBlogItems,
    badge: {
      text: "Featured",
      variant: "feature",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with badge applied to all cards. All cards in the slider display the same badge at the top left corner.",
      },
    },
  },
};

export const WithBadgeSuccess: Story = {
  args: {
    widgetHeader: {
      title: "New Articles",
      subTitle: "Fresh content just added",
      tag: "New",
    },
    configuration: {
      backgroundColor: "#F0FDF4",
      addExtraPadding: true,
      theme: "light",
      size: "large",
      cardsPerView: 3.2,
    },
    items: validBlogItems.slice(0, 3),
    badge: {
      text: "New",
      variant: "success",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with success variant badge showing 'New' on all cards.",
      },
    },
  },
};

export const WithBadgeDarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "Trending Now",
      subTitle: "Most popular reads",
    },
    configuration: {
      backgroundColor: "#0A172F",
      addExtraPadding: true,
      theme: "dark",
      size: "small",
      cardsPerView: 3.5,
    },
    items: validBlogItems,
    badge: {
      text: "Trending",
      variant: "warning",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Blog card slider with dark theme and warning variant badge showing 'Trending' on all cards.",
      },
    },
  },
};
