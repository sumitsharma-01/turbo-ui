import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FeedbackSlider from "./index";
import type { FeedbackSliderProps, FeedbackSliderItem } from "./index";

const mockFeedbackItems: FeedbackSliderItem[] = [
  {
    id: "feedback-1",
    properties: {
      user: {
        title: "Rahul Sharma",
        description: "Verified Buyer",
        media: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Rahul Sharma",
        },
      },
      rating: {
        star: 5,
        description: "Excellent Experience",
      },
      body: {
        header: "Best car buying experience ever!",
        description:
          "I bought a 2022 Honda City from CARS24 and the entire process was seamless. The car was in excellent condition, exactly as described. The documentation was hassle-free and the team was very helpful throughout.",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-2",
    properties: {
      user: {
        title: "Priya Patel",
        description: "First-time Buyer",
        media: {
          url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Priya Patel",
        },
      },
      rating: {
        star: 4.5,
        description: "Great Service",
      },
      body: {
        header: "Transparent pricing and quality cars",
        description:
          "As a first-time buyer, I was nervous about purchasing a used car. CARS24 made it easy with their detailed inspection reports and transparent pricing. The 7-day return policy gave me peace of mind.",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-3",
    properties: {
      user: {
        title: "Amit Kumar",
        description: "Repeat Customer",
        media: {
          url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Amit Kumar",
        },
      },
      rating: {
        star: 5,
        description: "Outstanding",
      },
      body: {
        header: "Third car from CARS24!",
        description:
          "This is my third purchase from CARS24 and they never disappoint. The financing options are competitive, the cars are well-maintained, and the customer service is top-notch. Highly recommend to everyone!",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-4",
    properties: {
      user: {
        title: "Sneha Reddy",
        description: "Business Owner",
        media: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Sneha Reddy",
        },
      },
      rating: {
        star: 4,
        description: "Very Good",
      },
      body: {
        header: "Quick and efficient process",
        description:
          "Needed a car urgently for my business and CARS24 delivered within 3 days. The online booking process was smooth and the delivery was on time. The car is running great!",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-5",
    properties: {
      user: {
        title: "Vikram Singh",
        description: "IT Professional",
        media: {
          url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Vikram Singh",
        },
      },
      rating: {
        star: 5,
        description: "Perfect",
      },
      body: {
        header: "Sold my old car and bought a new one",
        description:
          "I sold my 2018 Maruti Swift to CARS24 and got a great price. Then bought a 2021 Hyundai Creta from them. Both transactions were smooth and the staff was very professional.",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-6",
    properties: {
      user: {
        title: "Meera Joshi",
        description: "Teacher",
        media: {
          url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Meera Joshi",
        },
      },
      rating: {
        star: 4.5,
        description: "Highly Satisfied",
      },
      body: {
        header: "Great value for money",
        description:
          "Found my dream car at a much lower price than the showroom. The car had only 15,000 km on it and was like new. The free RC transfer was a nice bonus!",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
];

const meta: Meta<typeof FeedbackSlider> = {
  title: "Components/FeedbackSlider",
  component: FeedbackSlider,
  decorators: [
    (Story) => (
      <div style={{ width: "100%", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A carousel-based slider component for displaying FeedbackCard items with navigation, identical to the Testimonial component pattern.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      description: "Array of feedback items to display",
    },
    widgetHeader: {
      description: "Header configuration with title, subtitle, and CTA",
    },
    configuration: {
      description:
        "Slider configuration including theme, autoplay, and padding",
    },
    cta: {
      description: "Bottom call-to-action button configuration",
    },
    onItemClick: {
      action: "item-clicked",
      description: "Callback when a feedback card is clicked",
    },
    onView: {
      action: "item-viewed",
      description: "Callback when slide changes",
    },
    onPrimaryCTAClick: {
      action: "primary-cta-clicked",
      description: "Callback when primary CTA button is clicked",
    },
    onBodyToggle: {
      action: "body-toggled",
      description: "Callback when Read more/less is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<FeedbackSliderProps>;

export const Default: Story = {
  args: {
    widgetHeader: {
      title: "Customer Reviews",
      description: "What our customers say about us",
    },
    items: mockFeedbackItems,
    configuration: {
      theme: "light",
      showDivider: true,
    },
    cta: { text: "Read All Reviews" },
  },
};

export const WithHeaderCTA: Story = {
  args: {
    widgetHeader: {
      title: "Customer Feedback",
      description: "See what our customers have to say",
      cta: { text: "View All Reviews" },
    },
    items: mockFeedbackItems,
    configuration: {
      theme: "light",
      showDivider: true,
    },
    cta: { text: "Read All Reviews" },
  },
};

export const DarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "Customer Feedback",
      description: "See what our customers have to say",
    },
    items: mockFeedbackItems,
    configuration: {
      theme: "dark",
      backgroundColor: "#1f2937",
      showDivider: true,
    },
    cta: { text: "Read All Reviews" },
  },
  parameters: {
    docs: {
      description: {
        story: "FeedbackSlider with dark theme configuration.",
      },
    },
  },
};

export const AutoPlay: Story = {
  args: {
    widgetHeader: {
      title: "Customer Feedback",
      description: "Auto-playing carousel",
    },
    items: mockFeedbackItems,
    configuration: {
      theme: "light",
      showDivider: true,
      autoPlay: true,
      autoPlayInterval: 5000,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "FeedbackSlider with auto-play enabled (5 second interval).",
      },
    },
  },
};

export const WithExtraPadding: Story = {
  args: {
    widgetHeader: {
      title: "Customer Feedback",
      description: "With extra padding",
    },
    items: mockFeedbackItems,
    configuration: {
      theme: "light",
      showDivider: true,
      addExtraPadding: true,
    },
    cta: { text: "View All" },
  },
  parameters: {
    docs: {
      description: {
        story: "FeedbackSlider with extra vertical padding.",
      },
    },
  },
};

export const NoCTA: Story = {
  args: {
    widgetHeader: {
      title: "Customer Reviews",
      description: "What our customers say about us",
    },
    items: mockFeedbackItems.slice(0, 3),
    configuration: {
      theme: "light",
      showDivider: false,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "FeedbackSlider without a bottom CTA button.",
      },
    },
  },
};

export const SingleItem: Story = {
  args: {
    widgetHeader: {
      title: "Featured Review",
    },
    items: [mockFeedbackItems[0]],
    configuration: {
      theme: "light",
      showDivider: true,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "FeedbackSlider with a single item.",
      },
    },
  },
};

export const WithoutDivider: Story = {
  args: {
    widgetHeader: {
      title: "Customer Reviews",
      description: "Clean look without dividers",
    },
    items: mockFeedbackItems,
    configuration: {
      theme: "light",
      showDivider: false,
    },
    cta: { text: "See More Reviews" },
  },
  parameters: {
    docs: {
      description: {
        story: "FeedbackSlider without dividers between header and body.",
      },
    },
  },
};
