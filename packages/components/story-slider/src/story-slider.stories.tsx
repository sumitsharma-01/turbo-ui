import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import StorySlider from "./index";

const meta: Meta<typeof StorySlider> = {
  title: "Components/StorySlider",
  component: StorySlider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    onItemClick: { action: "item clicked" },
    onLinkClick: { action: "header link clicked" },
    onPrimaryButtonClick: { action: "primary button clicked" },
    onCurrentSlideChange: { action: "slide changed" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Base story data for reuse - single row with circular avatar-style images
const sampleItems = [
  [
    {
      id: "1",
      media: { url: "https://i.pravatar.cc/360?img=1", alt: "User 1" },
      title: { text: "User 1" },
    },
    {
      id: "2",
      media: { url: "https://i.pravatar.cc/360?img=2", alt: "User 2" },
      title: { text: "User 2" },
    },
    {
      id: "3",
      media: { url: "https://i.pravatar.cc/360?img=3", alt: "User 3" },
      title: { text: "User 3" },
    },
    {
      id: "4",
      media: { url: "https://i.pravatar.cc/360?img=4", alt: "User 4" },
      title: { text: "User 4" },
    },
    {
      id: "5",
      media: { url: "https://i.pravatar.cc/360?img=5", alt: "User 5" },
      title: { text: "User 5" },
    },
    {
      id: "6",
      media: { url: "https://i.pravatar.cc/360?img=6", alt: "User 6" },
      title: { text: "User 6" },
    },
    {
      id: "7",
      media: { url: "https://i.pravatar.cc/360?img=7", alt: "User 7" },
      title: { text: "User 7" },
    },
    {
      id: "8",
      media: { url: "https://i.pravatar.cc/360?img=8", alt: "User 8" },
      title: { text: "User 8" },
    },
  ],
];

// Dark theme with textPlacement: 'inside' - demonstrating new configuration
export const DarkThemeInside: Story = {
  args: {
    widgetHeader: {
      title: "Featured Movies",
      subTitle: "Trending Now",
      description: "Discover the most popular movies this week",
      tag: "New",
      cta: { text: "View all" },
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "dark",
      backgroundColor: "#1f2937",
      cardsPerView: 3.5,
      itemTheme: "dark",
      textPlacement: "inside",
    },
    items: [
      [
        {
          id: "u1",
          media: { url: "https://i.pravatar.cc/360?img=11", alt: "User 11" },
          title: { text: "User 11" },
        },
        {
          id: "u2",
          media: { url: "https://i.pravatar.cc/360?img=12", alt: "User 12" },
          title: { text: "User 12" },
        },
        {
          id: "u3",
          media: { url: "https://i.pravatar.cc/360?img=13", alt: "User 13" },
          title: { text: "User 13" },
        },
        {
          id: "u4",
          media: { url: "https://i.pravatar.cc/360?img=14", alt: "User 14" },
          title: { text: "User 14" },
        },
        {
          id: "u5",
          media: { url: "https://i.pravatar.cc/360?img=15", alt: "User 15" },
          title: { text: "User 15" },
        },
      ],
    ],
    cta: { text: "Browse All Movies" },
  },
};

// Light theme with textPlacement: 'outside'
export const LightThemeOutside: Story = {
  args: {
    widgetHeader: {
      title: "Product Showcase",
      subTitle: "Best Sellers",
      description: "Check out our most popular products",
      tag: "Popular",
      cta: { text: "Shop all" },
    },
    configuration: {
      aspectRatioValue: "4/3",
      gap: 20,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 3.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "p1",
          media: { url: "https://i.pravatar.cc/360?img=21", alt: "User 21" },
          title: { text: "User 21" },
        },
        {
          id: "p2",
          media: { url: "https://i.pravatar.cc/360?img=22", alt: "User 22" },
          title: { text: "User 22" },
        },
        {
          id: "p3",
          media: { url: "https://i.pravatar.cc/360?img=23", alt: "User 23" },
          title: { text: "User 23" },
        },
      ],
    ],
    cta: { text: "View Full Catalog" },
  },
};

// 2x5 Grid Example - Demonstrates proper array of arrays structure
export const SingleRowFive: Story = {
  args: {
    widgetHeader: {
      title: "Single Row (5 items)",
      subTitle: "Horizontal scrolling",
      description: "Single row with five items",
      tag: "Grid",
      cta: {
        text: "View all",
      },
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 3.3,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "r1-1",
          media: { url: "https://i.pravatar.cc/360?img=31", alt: "User 31" },
          title: { text: "User 31" },
        },
        {
          id: "r1-2",
          media: { url: "https://i.pravatar.cc/360?img=32", alt: "User 32" },
          title: { text: "User 32" },
        },
        {
          id: "r1-3",
          media: { url: "https://i.pravatar.cc/360?img=33", alt: "User 33" },
          title: { text: "User 33" },
        },
        {
          id: "r1-4",
          media: { url: "https://i.pravatar.cc/360?img=34", alt: "User 34" },
          title: { text: "User 34" },
        },
        {
          id: "r1-5",
          media: { url: "https://i.pravatar.cc/360?img=35", alt: "User 35" },
          title: { text: "User 35" },
        },
      ],
    ],
    cta: { text: "Shop All Products" },
  },
  parameters: {
    docs: {
      description: {
        story: "Single row with five items for horizontal scrolling.",
      },
    },
  },
};

// Slider Callbacks - demonstrating slider interaction controls
export const SliderCallbacks: Story = {
  args: {
    widgetHeader: {
      title: "Slider Callback Controls",
      subTitle: "Interactive Slide Management",
      description:
        "Demonstrates currentSlide, onCurrentSlideChange, and onSlideClick functionality",
      tag: "Interactive",
      cta: { text: "View all" },
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 2.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: sampleItems,
  },
};

// Interactive example
export const Interactive: Story = {
  args: {
    ...DarkThemeInside.args,
  },
  render: (args) => (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <StorySlider
          {...args}
          onItemClick={(item, rowIndex, itemIndex) => {
            alert(
              `Clicked: ${item.title?.text} (Row ${rowIndex}, Item ${itemIndex})`,
            );
          }}
          onLinkClick={() => alert("Header link clicked!")}
          onPrimaryButtonClick={() => alert("Primary button clicked!")}
        />
      </div>
    </div>
  ),
};

// Edge case: Long text with outside placement
export const LongTextOutside: Story = {
  args: {
    widgetHeader: {
      title: "Long Text Edge Case - Outside Placement",
      description:
        "Testing text truncation with very long titles and descriptions",
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#ffffff",
      cardsPerView: 2.2,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "long-1",
          media: { url: "https://picsum.photos/400/225?random=31" },
          title: {
            text: "This is an extremely long title that should be truncated to exactly two lines to test the line-clamp functionality",
          },
          description: {
            text: "This is an extremely long description that should also be truncated to exactly two lines to demonstrate proper text overflow handling in the outside placement configuration",
          },
          tag: { text: "Long Tag Name" },
        },
        {
          id: "long-2",
          media: { url: "https://picsum.photos/400/225?random=32" },
          title: {
            text: "Another very long title to test truncation behavior across multiple cards",
          },
          description: {
            text: "Another long description to verify consistent text truncation behavior",
          },
        },
        {
          id: "long-3",
          media: { url: "https://picsum.photos/400/225?random=33" },
          title: { text: "Short title" },
          description: { text: "Short desc" },
          tag: { text: "Tag" },
        },
      ],
    ],
  },
};

// Edge case: Long text with inside placement
export const LongTextInside: Story = {
  args: {
    widgetHeader: {
      title: "Long Text Edge Case - Inside Placement",
      description: "Testing text truncation with inside overlay placement",
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "dark",
      backgroundColor: "#1f2937",
      cardsPerView: 2.5,
      itemTheme: "dark",
      textPlacement: "inside",
    },
    items: [
      [
        {
          id: "inside-1",
          media: { url: "https://picsum.photos/400/225?random=41" },
          title: {
            text: "This is an extremely long title that should be truncated to exactly two lines when displayed inside the overlay",
          },
          description: {
            text: "This is an extremely long description that should also be truncated to exactly two lines in the inside overlay placement",
          },
          tag: { text: "Exclusive" },
        },
        {
          id: "inside-2",
          media: { url: "https://picsum.photos/400/225?random=42" },
          title: {
            text: "Another very long title for inside placement testing",
          },
          description: {
            text: "Another long description for inside placement",
          },
          tag: { text: "Premium" },
        },
        {
          id: "inside-3",
          media: { url: "https://picsum.photos/400/225?random=43" },
          title: { text: "Short" },
          description: { text: "Brief" },
        },
      ],
    ],
  },
};

// Edge case: Mixed content with missing data
export const MissingContentEdgeCase: Story = {
  args: {
    widgetHeader: {
      title: "Missing Content Edge Case",
      description: "Testing cards with missing titles, descriptions, or images",
    },
    configuration: {
      aspectRatioValue: "4/3",
      gap: 20,
      theme: "light",
      backgroundColor: "#f0f9ff",
      cardsPerView: 3,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "missing-1",
          media: { url: "https://picsum.photos/400/300?random=51" },
          title: { text: "Has everything" },
          description: { text: "Complete card with all content" },
          tag: { text: "Complete" },
        },
        {
          id: "missing-2",
          // No media
          title: { text: "Missing image" },
          description: { text: "This card has no image" },
          tag: { text: "No Image" },
        },
        {
          id: "missing-3",
          media: { url: "https://picsum.photos/400/300?random=52" },
          // No title
          description: { text: "This card has no title" },
        },
        {
          id: "missing-4",
          media: { url: "https://picsum.photos/400/300?random=53" },
          title: { text: "No description" },
          // No description
          tag: { text: "Minimal" },
        },
        {
          id: "missing-5",
          media: { url: "https://picsum.photos/400/300?random=54" },
          // Only image, no text content
        },
      ],
    ],
  },
};

// LineTitle integration test - demonstrating new header component
export const LineTitleIntegration: Story = {
  args: {
    widgetHeader: {
      title: "LineTitle Component Integration",
      subTitle: "Enhanced Header Experience",
      description:
        "Testing the new LineTitle component integration with slider-grid",
      tag: "Enhanced",
      cta: { text: "Learn more" },
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#ffffff",
      cardsPerView: 2.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: sampleItems,
    cta: { text: "Explore LineTitle Features" },
    // Demonstrate slider callbacks with simple logging
    onCurrentSlideChange: (slideIndex: number) =>
      console.log(`Slide changed to: ${slideIndex}`),
  },
};

// Light theme with dark itemTheme - demonstrating mixed configuration
export const LightThemeDarkItems: Story = {
  args: {
    widgetHeader: {
      title: "Mixed Theme Example",
      subTitle: "Light Background, Dark Items",
      description: "Light theme slider with dark themed item cards",
      tag: "Mixed",
      cta: { text: "View all" },
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 2.5,
      itemTheme: "dark",
      textPlacement: "inside",
    },
    items: [
      [
        {
          id: "mixed-1",
          media: {
            url: "https://images.unsplash.com/photo-1489599828020-6b0e68b6f276?w=400&h=300&fit=crop",
            alt: "Technology showcase",
          },
          title: { text: "Dark Card on Light Background" },
          description: { text: "Demonstrating contrast styling" },
          tag: { text: "Premium" },
        },
        {
          id: "mixed-2",
          media: {
            url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
            alt: "Design showcase",
          },
          title: { text: "High Contrast Design" },
          description: { text: "Perfect for visual emphasis" },
          tag: { text: "Featured" },
        },
      ],
      [
        {
          id: "mixed-3",
          media: {
            url: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
            alt: "Innovation showcase",
          },
          title: { text: "Innovation Hub" },
          description: { text: "Where creativity meets technology" },
          tag: { text: "New" },
        },
        {
          id: "mixed-4",
          media: {
            url: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=300&fit=crop",
            alt: "Excellence showcase",
          },
          title: { text: "Excellence Standard" },
          description: { text: "Setting the bar higher" },
          tag: { text: "Elite" },
        },
      ],
    ],
    cta: { text: "Explore Mixed Themes" },
  },
};

// Comprehensive Light vs Dark Theme Comparison
export const LightVsDarkComparison: Story = {
  args: {
    widgetHeader: {
      title: "Theme Comparison",
      description: "Light and dark theme examples",
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 2.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: sampleItems,
    cta: { text: "View All Themes" },
  },
};

// Uses media objects containing a videoUrl field (single row, 360px container)
export const WithVideoMediaObjects: Story = {
  args: {
    widgetHeader: {
      title: "Stories",
      description: "Media includes videoUrl (HLS)",
      tag: "Video",
      cta: { text: "View all" },
    },
    configuration: {
      aspectRatioValue: "1/1",
      gap: 12,
      theme: "light",
      backgroundColor: "#ffffff",
      cardsPerView: 3.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "vid-1",
          media: {
            id: "bfa80437-2535-4caa-882e-7a85020d3aa4",
            alt: "BMW M2",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            type: "image",
            // Additional field beyond SliderGrid's Media type - used by story use-cases
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/d7532892-526e-4fd2-8fb6-ff21283a9ba420250828_1424_BMW%20M2%20Unleashed_storyboard_01k3qy55p2efa9rsc9zp4n22pk.m3u8",
            fallbackUrl:
              "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: { text: "BMW M2" },
        },
        {
          id: "vid-2",
          media: {
            id: "bfa80437-2535-4caa-882e-7a85020d3aa5",
            alt: "BMW M2",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/d7532892-526e-4fd2-8fb6-ff21283a9ba420250828_1424_BMW%20M2%20Unleashed_storyboard_01k3qy55p2efa9rsc9zp4n22pk.m3u8",
            fallbackUrl:
              "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: { text: "BMW M2" },
        },
        {
          id: "vid-3",
          media: {
            id: "bfa80437-2535-4caa-882e-7a85020d3aa6",
            alt: "BMW M2",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/d7532892-526e-4fd2-8fb6-ff21283a9ba420250828_1424_BMW%20M2%20Unleashed_storyboard_01k3qy55p2efa9rsc9zp4n22pk.m3u8",
            fallbackUrl:
              "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: { text: "BMW M2" },
        },
        {
          id: "vid-4",
          media: {
            id: "bfa80437-2535-4caa-882e-7a85020d3aa7",
            alt: "BMW M2",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/d7532892-526e-4fd2-8fb6-ff21283a9ba420250828_1424_BMW%20M2%20Unleashed_storyboard_01k3qy55p2efa9rsc9zp4n22pk.m3u8",
            fallbackUrl:
              "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: { text: "BMW M2" },
        },
        {
          id: "vid-5",
          media: {
            id: "bfa80437-2535-4caa-882e-7a85020d3aa8",
            alt: "BMW M2",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/d7532892-526e-4fd2-8fb6-ff21283a9ba420250828_1424_BMW%20M2%20Unleashed_storyboard_01k3qy55p2efa9rsc9zp4n22pk.m3u8",
            fallbackUrl:
              "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: { text: "BMW M2" },
        },
      ],
    ],
  },
};

export const WithRenaultTriberItems: Story = {
  args: {
    widgetHeader: {
      title: "Stories",
      description: "Renault Triber sample with videoUrl",
      tag: "Sample",
      cta: { text: "View all" },
    },
    configuration: {
      aspectRatioValue: "1/1",
      gap: 12,
      theme: "light",
      backgroundColor: "#ffffff",
      cardsPerView: 3.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "b4399d73-99c5-4aa8-afd2-0c835bb77f86",
          media: {
            id: "e60baa48-f094-4fa7-8fdf-8168fd9286b1",
            alt: "Ranult",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/29/40f29661-643b-496e-a913-640ecb1df094Medium%20Circle.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/8e147be4-05cf-40a5-b41c-a5649b7f7c28new%20%23Renault%20%23Kiger%20_%20redefining%20agility%20-%20rethink%20performance.%20%281%29.m3u8",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: {
            text: "Renault Triber",
          },
        },
        {
          id: "b4399d73-99c5-4aa8-afd2-0c835bb77f87",
          media: {
            id: "e60baa48-f094-4fa7-8fdf-8168fd9286b2",
            alt: "Ranult",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/29/40f29661-643b-496e-a913-640ecb1df094Medium%20Circle.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/8e147be4-05cf-40a5-b41c-a5649b7f7c28new%20%23Renault%20%23Kiger%20_%20redefining%20agility%20-%20rethink%20performance.%20%281%29.m3u8",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: {
            text: "Renault Triber",
          },
        },
        {
          id: "b4399d73-99c5-4aa8-afd2-0c835bb77f88",
          media: {
            id: "e60baa48-f094-4fa7-8fdf-8168fd9286b3",
            alt: "Ranult",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/29/40f29661-643b-496e-a913-640ecb1df094Medium%20Circle.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/8e147be4-05cf-40a5-b41c-a5649b7f7c28new%20%23Renault%20%23Kiger%20_%20redefining%20agility%20-%20rethink%20performance.%20%281%29.m3u8",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: {
            text: "Renault Triber",
          },
        },
        {
          id: "b4399d73-99c5-4aa8-afd2-0c835bb77f89",
          media: {
            id: "e60baa48-f094-4fa7-8fdf-8168fd9286b4",
            alt: "Ranult",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/29/40f29661-643b-496e-a913-640ecb1df094Medium%20Circle.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/8e147be4-05cf-40a5-b41c-a5649b7f7c28new%20%23Renault%20%23Kiger%20_%20redefining%20agility%20-%20rethink%20performance.%20%281%29.m3u8",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: {
            text: "Renault Triber",
          },
        },
        {
          id: "b4399d73-99c5-4aa8-afd2-0c835bb77f8a",
          media: {
            id: "e60baa48-f094-4fa7-8fdf-8168fd9286b5",
            alt: "Ranult",
            url: "https://static-cdn.cars24.com/qa/cms/2025/08/29/40f29661-643b-496e-a913-640ecb1df094Medium%20Circle.png",
            type: "image",
            videoUrl:
              "https://static-cdn.cars24.com/qa/cms/hls/2025/08/28/8e147be4-05cf-40a5-b41c-a5649b7f7c28new%20%23Renault%20%23Kiger%20_%20redefining%20agility%20-%20rethink%20performance.%20%281%29.m3u8",
            lazy: true,
          } as unknown as { url: string; alt?: string },
          title: {
            text: "Renault Triber",
          },
        },
      ],
    ],
  },
};
