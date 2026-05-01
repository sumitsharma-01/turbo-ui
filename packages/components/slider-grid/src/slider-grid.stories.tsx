import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import SliderGrid from "./index";

const meta: Meta<typeof SliderGrid> = {
  title: "Components/SliderGrid",
  component: SliderGrid,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    onItemClick: { action: "item clicked" },
    onPrimaryCtaClick: { action: "primary button clicked" },
    onView: { action: "item viewed" },
    showSideNavigation: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Base story data for reuse
const sampleItems = [
  [
    {
      id: "1",
      media: {
        url: "https://images.unsplash.com/photo-1489599828020-6b0e68b6f276?w=400&h=300&fit=crop",
        alt: "Technology",
      },
      title: { text: "Advanced Technology" },
      subTitle: { text: "Next-gen solutions" },
      description: { text: "Cutting-edge solutions" },
      tag: { text: "Tech" },
    },
    {
      id: "2",
      media: {
        url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
        alt: "Innovation",
      },
      title: { text: "Innovation Hub" },
      subTitle: { text: "Creative space" },
      description: { text: "Where ideas come to life" },
      tag: { text: "New" },
    },
  ],
  [
    {
      id: "3",
      media: {
        url: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
        alt: "Design",
      },
      title: { text: "Creative Design" },
      subTitle: { text: "Award-winning UI/UX" },
      description: { text: "Beautiful user experiences" },
      tag: { text: "Design" },
    },
    {
      id: "4",
      media: {
        url: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=300&fit=crop",
        alt: "Development",
      },
      title: { text: "Development Excellence" },
      subTitle: { text: "Clean architecture" },
      description: { text: "Quality code and architecture" },
      tag: { text: "Code" },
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
      cardsPerView: 2.5,
      itemTheme: "dark",
      textPlacement: "inside",
    },
    items: [
      [
        {
          id: "1",
          media: {
            url: "https://images.unsplash.com/photo-1489599828020-6b0e68b6f276?w=400&h=300&fit=crop",
            alt: "Action movie",
          },
          title: { text: "Epic Action Adventure" },
          subTitle: { text: "2024 Blockbuster" },
          description: { text: "Heart-pounding thrills await" },
        },
        {
          id: "2",
          media: {
            url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
            alt: "Drama movie",
          },
          title: { text: "Emotional Drama" },
          subTitle: { text: "Award Winner" },
          description: { text: "A touching story of love" },
        },
      ],
      [
        {
          id: "3",
          media: {
            url: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
            alt: "Comedy movie",
          },
          title: { text: "Hilarious Comedy" },
          subTitle: { text: "Box Office Hit" },
          description: { text: "Laugh until it hurts" },
        },
        {
          id: "4",
          media: {
            url: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=300&fit=crop",
            alt: "Romance movie",
          },
          title: { text: "Romantic Tale" },
          subTitle: { text: "Fan Favorite" },
          description: { text: "A love story for ages" },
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
      cardsPerView: 2.2,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "p1",
          media: {
            url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
            alt: "Red sneakers",
          },
          title: { text: "Premium Sneakers" },
          subTitle: { text: "$129.99" },
          description: { text: "Comfort meets style" },
        },
        {
          id: "p2",
          media: {
            url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
            alt: "Backpack",
          },
          title: { text: "Travel Backpack" },
          subTitle: { text: "$89.99" },
          description: { text: "Perfect for adventures" },
        },
      ],
    ],
    cta: { text: "View Full Catalog" },
  },
};

// 2x5 Grid Example - Demonstrates proper array of arrays structure
export const TwoByFiveGrid: Story = {
  args: {
    widgetHeader: {
      title: "2x5 Grid Layout",
      subTitle: "Two rows with five items each",
      description:
        "Demonstrates array of arrays structure with horizontal scrolling",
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
      cardsPerView: 3.3, // Shows 3.3 items at once for scrolling
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      // First row (5 items)
      [
        {
          id: "r1-1",
          media: {
            url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
            alt: "Red sneakers",
          },
          title: { text: "Row 1 - Item 1" },
          subTitle: { text: "Nike Air Max" },
          description: { text: "Red Sneakers" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com/item1" },
            ga: {},
          },
        },
        {
          id: "r1-2",
          media: {
            url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
            alt: "Backpack",
          },
          title: { text: "Row 1 - Item 2" },
          subTitle: { text: "Osprey 40L" },
          description: { text: "Travel Backpack" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com/item2" },
            ga: {},
          },
        },
        {
          id: "r1-3",
          media: {
            url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
            alt: "Sunglasses",
          },
          title: { text: "Row 1 - Item 3" },
          subTitle: { text: "Ray-Ban Classic" },
          description: { text: "Designer Sunglasses" },
        },
        {
          id: "r1-4",
          media: {
            url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
            alt: "Watch",
          },
          title: { text: "Row 1 - Item 4" },
          subTitle: { text: "Apple Watch SE" },
          description: { text: "Smart Watch" },
        },
        {
          id: "r1-5",
          media: {
            url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
            alt: "Headphones",
          },
          title: { text: "Row 1 - Item 5" },
          subTitle: { text: "Sony WH-1000XM5" },
          description: { text: "Wireless Headphones" },
        },
      ],
      // Second row (5 items)
      [
        {
          id: "r2-1",
          media: {
            url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
            alt: "Camera",
          },
          title: { text: "Row 2 - Item 1" },
          subTitle: { text: "Canon EOS R5" },
          description: { text: "Digital Camera" },
        },
        {
          id: "r2-2",
          media: {
            url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop",
            alt: "Laptop",
          },
          title: { text: "Row 2 - Item 2" },
          subTitle: { text: "ASUS ROG" },
          description: { text: "Gaming Laptop" },
        },
        {
          id: "r2-3",
          media: {
            url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
            alt: "Tablet",
          },
          title: { text: "Row 2 - Item 3" },
          subTitle: { text: "iPad Pro 12.9" },
          description: { text: "Tablet Device" },
        },
        {
          id: "r2-4",
          media: {
            url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
            alt: "Phone",
          },
          title: { text: "Row 2 - Item 4" },
          subTitle: { text: "iPhone 15 Pro" },
          description: { text: "Smartphone" },
        },
        {
          id: "r2-5",
          media: {
            url: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop",
            alt: "Speaker",
          },
          title: { text: "Row 2 - Item 5" },
          subTitle: { text: "JBL Flip 6" },
          description: { text: "Bluetooth Speaker" },
        },
      ],
    ],
    cta: { text: "Shop All Products" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Perfect example of 2x5 grid: First array contains 5 items (top row), second array contains 5 items (bottom row). Each vertical slice shows both rows with horizontal scrolling.",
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
        <SliderGrid
          {...args}
          onItemClick={(e, item, rowIndex, itemIndex) => {
            alert(
              `Clicked: ${item.title?.text} (Row ${rowIndex}, Item ${itemIndex})`,
            );
          }}
          onPrimaryCtaClick={() => alert("Primary button clicked!")}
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
          subTitle: { text: "Extended subtitle for testing truncation" },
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
          subTitle: { text: "Secondary info here" },
          description: {
            text: "Another long description to verify consistent text truncation behavior",
          },
        },
        {
          id: "long-3",
          media: { url: "https://picsum.photos/400/225?random=33" },
          title: { text: "Short title" },
          subTitle: { text: "Brief subtitle" },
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
          subTitle: { text: "Premium exclusive content" },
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
          subTitle: { text: "Featured selection" },
          description: {
            text: "Another long description for inside placement",
          },
          tag: { text: "Premium" },
        },
        {
          id: "inside-3",
          media: { url: "https://picsum.photos/400/225?random=43" },
          title: { text: "Short" },
          subTitle: { text: "Quick" },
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
  },
};

// OnView functionality demonstration
export const OnViewDemo: Story = {
  args: {
    widgetHeader: {
      title: "OnView Functionality Demo",
      subTitle: "Interactive View Detection",
      description: "Swipe to see onView callback with widget data and index",
      tag: "Interactive",
      cta: { text: "Learn more" },
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f0f9ff",
      cardsPerView: 2.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "r1-c1",
          media: {
            url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
            alt: "Row 1 Column 1",
          },
          title: { text: "Row 1 - Column 1" },
          subTitle: { text: "Position: (1,1)" },
          description: { text: "First row, first item" },
          tag: { text: "R1C1" },
        },
        {
          id: "r1-c2",
          media: {
            url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
            alt: "Row 1 Column 2",
          },
          title: { text: "Row 1 - Column 2" },
          subTitle: { text: "Position: (1,2)" },
          description: { text: "First row, second item" },
          tag: { text: "R1C2" },
        },
        {
          id: "r1-c3",
          media: {
            url: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
            alt: "Row 1 Column 3",
          },
          title: { text: "Row 1 - Column 3" },
          subTitle: { text: "Position: (1,3)" },
          description: { text: "First row, third item" },
          tag: { text: "R1C3" },
        },
        {
          id: "r1-c4",
          media: {
            url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
            alt: "Row 1 Column 4",
          },
          title: { text: "Row 1 - Column 4" },
          subTitle: { text: "Position: (1,4)" },
          description: { text: "First row, fourth item" },
          tag: { text: "R1C4" },
        },
      ],
      [
        {
          id: "r2-c1",
          media: {
            url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
            alt: "Row 2 Column 1",
          },
          title: { text: "Row 2 - Column 1" },
          subTitle: { text: "Position: (2,1)" },
          description: { text: "Second row, first item" },
          tag: { text: "R2C1" },
        },
        {
          id: "r2-c2",
          media: {
            url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop",
            alt: "Row 2 Column 2",
          },
          title: { text: "Row 2 - Column 2" },
          subTitle: { text: "Position: (2,2)" },
          description: { text: "Second row, second item" },
          tag: { text: "R2C2" },
        },
        {
          id: "r2-c3",
          media: {
            url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
            alt: "Row 2 Column 3",
          },
          title: { text: "Row 2 - Column 3" },
          subTitle: { text: "Position: (2,3)" },
          description: { text: "Second row, third item" },
          tag: { text: "R2C3" },
        },
        {
          id: "r2-c4",
          media: {
            url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
            alt: "Row 2 Column 4",
          },
          title: { text: "Row 2 - Column 4" },
          subTitle: { text: "Position: (2,4)" },
          description: { text: "Second row, fourth item" },
          tag: { text: "R2C4" },
        },
      ],
      [
        {
          id: "r3-c1",
          media: {
            url: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop",
            alt: "Row 3 Column 1",
          },
          title: { text: "Row 3 - Column 1" },
          subTitle: { text: "Position: (3,1)" },
          description: { text: "Third row, first item" },
          tag: { text: "R3C1" },
        },
        {
          id: "r3-c2",
          media: {
            url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
            alt: "Row 3 Column 2",
          },
          title: { text: "Row 3 - Column 2" },
          subTitle: { text: "Position: (3,2)" },
          description: { text: "Third row, second item" },
          tag: { text: "R3C2" },
        },
        {
          id: "r3-c3",
          media: {
            url: "https://images.unsplash.com/photo-1489599828020-6b0e68b6f276?w=400&h=300&fit=crop",
            alt: "Row 3 Column 3",
          },
          title: { text: "Row 3 - Column 3" },
          subTitle: { text: "Position: (3,3)" },
          description: { text: "Third row, third item" },
          tag: { text: "R3C3" },
        },
        {
          id: "r3-c4",
          media: {
            url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
            alt: "Row 3 Column 4",
          },
          title: { text: "Row 3 - Column 4" },
          subTitle: { text: "Position: (3,4)" },
          description: { text: "Third row, fourth item" },
          tag: { text: "R3C4" },
        },
      ],
    ],
    cta: { text: "Explore View Functionality" },
  },
  render: (args) => (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            OnView Demo Instructions
          </h3>
          <p className="text-blue-700 mb-2">
            Swipe left/right to navigate through slides. The onView callback
            will fire with widget data:
          </p>
          <ul className="list-disc list-inside text-blue-700 space-y-1">
            <li>
              <strong>Widget Header:</strong> Complete header configuration
              object
            </li>
            <li>
              <strong>Configuration:</strong> Slider configuration settings
            </li>
            <li>
              <strong>CTA:</strong> Call-to-action button data
            </li>
            <li>
              <strong>Index:</strong> Current slide position (1-based)
            </li>
          </ul>
          <p className="text-blue-700 mt-2">
            Check the browser console to see the detailed onView output, or open
            Storybook's Actions panel.
          </p>
        </div>
        <SliderGrid
          {...args}
          onItemClick={(e, item, rowIndex, itemIndex) => {
            console.log("Item clicked:", {
              item: item.title?.text,
              rowIndex,
              itemIndex,
            });
          }}
          onView={(item, index) => {
            console.log(`👁️ View callback triggered:`, {
              item,
              index,
            });
          }}
          onPrimaryCtaClick={() => {
            console.log("Primary button clicked");
          }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates the onView functionality:

**How it works:**
- When you swipe to a new slide, onView is called once with widget-level data
- Receives widgetHeader, configuration, cta, and current slide index (1-based)
- Simple and clean API focused on widget-level analytics rather than individual items
- Memoized for optimal performance

**Try it:**
1. Swipe left/right through the slides
2. Open browser console to see widget data outputs or use Storybook's Actions panel
3. Notice how onView provides complete widget context with each slide change

**Use cases:**
- Widget-level analytics tracking
- Understanding user engagement with slider components
- Slide position tracking for UX insights
- Widget configuration analysis
        `,
      },
    },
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
          subTitle: { text: "Mixed theme example" },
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
          subTitle: { text: "Visual impact" },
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
          subTitle: { text: "Tech forward" },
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
          subTitle: { text: "Industry leading" },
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

// Carousel with Navigation - demonstrating gap > 12px with chevron navigation
export const CarouselWithNavigation: Story = {
  args: {
    showSideNavigation: true,
    widgetHeader: {
      title: "With Carousel arrows",
      subTitle: "Browse by Category",
      description: "Explore our collection of vehicles by body type",
      cta: { text: "View all" },
    },
    configuration: {
      aspectRatioValue: "4/3",
      gap: 20, // > 12px to show navigation
      theme: "light",
      backgroundColor: "#ffffff",
      cardsPerView: 5.5,
      itemTheme: "light",
      textPlacement: "outside",
    },
    items: [
      [
        {
          id: "sedan",
          media: {
            url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
            alt: "Sedan",
          },
          title: { text: "Sedan" },
          subTitle: { text: "120+ available" },
        },
        {
          id: "convertible",
          media: {
            url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
            alt: "Convertible",
          },
          title: { text: "Convertible" },
          subTitle: { text: "45+ available" },
        },
        {
          id: "suv",
          media: {
            url: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop",
            alt: "SUV",
          },
          title: { text: "SUV" },
          subTitle: { text: "200+ available" },
        },
        {
          id: "utility",
          media: {
            url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
            alt: "Utility",
          },
          title: { text: "Utility" },
          subTitle: { text: "80+ available" },
        },
        {
          id: "van",
          media: {
            url: "https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400&h=300&fit=crop",
            alt: "VAN",
          },
          title: { text: "VAN" },
          subTitle: { text: "35+ available" },
        },
        {
          id: "sedan-2",
          media: {
            url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
            alt: "Sedan",
          },
          title: { text: "Sedan" },
          subTitle: { text: "Premium models" },
        },
        {
          id: "coupe",
          media: {
            url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
            alt: "Coupe",
          },
          title: { text: "Coupe" },
          subTitle: { text: "60+ available" },
        },
        {
          id: "hatchback",
          media: {
            url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
            alt: "Hatchback",
          },
          title: { text: "Hatchback" },
          subTitle: { text: "90+ available" },
        },
      ],
    ],
  },
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates the carousel navigation feature with chevron icons and gradient overlays.

**Key Features:**
- Navigation chevrons appear when gap > 12px (this example uses gap: 20)
- Left chevron hidden when at the beginning of the carousel
- Right chevron hidden when at the end of the carousel
- Gradient overlays (80px wide) on both sides for visual depth
- **One-by-one navigation**: Clicking arrows moves exactly one item at a time
- Smooth scroll behavior with automatic item width calculation
- Automatically updates visibility based on scroll position

**Styling:**
- Gradient: linear-gradient with white fade effect
- Icon buttons: circular white background with shadow
- Icons: chevron-right-outline (left icon rotated 180deg)
- Responsive to window resize and scroll events

**Behavior:**
- Each click scrolls by one item width plus gap
- Maintains consistent spacing during navigation
- Works with any cardsPerView configuration
        `,
      },
    },
  },
};

// Text alignment: Center (default)
export const TextAlignmentCenter: Story = {
  args: {
    widgetHeader: {
      title: "Text Alignment Center",
      subTitle: "Default alignment",
      description: "Title and description are center-aligned by default",
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 3,
      textPlacement: "outside",
      textAlignment: "center",
    },
    items: [
      [
        {
          id: "1",
          media: {
            url: "https://images.unsplash.com/photo-1489599828020-6b0e68b6f276?w=400&h=300&fit=crop",
            alt: "Technology",
          },
          title: { text: "Advanced Technology" },
          subTitle: { text: "Next-gen solutions" },
          description: { text: "Cutting-edge solutions for modern challenges" },
          tag: { text: "Featured" },
        },
        {
          id: "2",
          media: {
            url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
            alt: "Innovation",
          },
          title: { text: "Innovation Hub" },
          subTitle: { text: "Creative space" },
          description: { text: "Where ideas come to life" },
        },
        {
          id: "3",
          media: {
            url: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
            alt: "Design",
          },
          title: { text: "Creative Design" },
          subTitle: { text: "Award-winning UI/UX" },
          description: { text: "Beautiful user experiences" },
        },
      ],
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the default center text alignment for titles and descriptions.",
      },
    },
  },
};

// Text alignment: Left
export const TextAlignmentLeft: Story = {
  args: {
    widgetHeader: {
      title: "Text Alignment Left",
      subTitle: "Left-aligned text",
      description: "Title and description are left-aligned",
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 3,
      textPlacement: "outside",
      textAlignment: "left",
    },
    items: sampleItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates left text alignment for titles and descriptions. Useful for content-heavy layouts.",
      },
    },
  },
};

// Custom item typography for SEO
export const CustomItemTypography: Story = {
  args: {
    widgetHeader: {
      title: "Custom Typography Tags",
      subTitle: "SEO-friendly heading tags",
      description:
        "Item titles render as h2, subtitles as h3, descriptions as h4",
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "light",
      backgroundColor: "#f8fafc",
      cardsPerView: 2.5,
      itemTheme: "light",
      textPlacement: "inside",
      itemTitleTypography: "h2",
      itemSubTitleTypography: "h3",
      itemDescriptionTypography: "h4",
    },
    items: [
      [
        {
          id: "1",
          media: {
            url: "https://images.unsplash.com/photo-1489599828020-6b0e68b6f276?w=400&h=300&fit=crop",
            alt: "Technology",
          },
          title: { text: "Advanced Technology" },
          subTitle: { text: "Next-gen solutions" },
          description: { text: "Cutting-edge solutions for modern challenges" },
        },
        {
          id: "2",
          media: {
            url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
            alt: "Innovation",
          },
          title: { text: "Innovation Hub" },
          subTitle: { text: "Creative space" },
          description: { text: "Where ideas come to life" },
        },
      ],
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates itemTitleTypography, itemSubTitleTypography, and itemDescriptionTypography for parent-driven SEO control. Inspect DOM to verify h2/h3/h4 tags.",
      },
    },
  },
};

// Text alignment with dark theme
export const TextAlignmentLeftDark: Story = {
  args: {
    widgetHeader: {
      title: "Left Aligned Dark Theme",
      subTitle: "Dark mode with left alignment",
      description: "Combining dark theme with left text alignment",
    },
    configuration: {
      aspectRatioValue: "16/9",
      gap: 16,
      theme: "dark",
      backgroundColor: "#1f2937",
      cardsPerView: 3,
      itemTheme: "dark",
      textPlacement: "outside",
      textAlignment: "left",
    },
    items: sampleItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates left text alignment with dark theme. The description uses line-clamp-4 on desktop screens.",
      },
    },
  },
};
