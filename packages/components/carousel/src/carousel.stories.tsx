import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Carousel from "./index";

const meta: Meta<typeof Carousel> = {
  title: "Components/Carousel",
  component: Carousel,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A smooth rotating carousel component with infinite scroll, auto-play functionality, and touch/drag support. Supports different aspect ratios and slide configurations.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[25rem] h-75">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description: "Configuration object for autoplay and padding settings",
    },
    slideWidth: {
      control: { type: "text" },
      description: "Width of the carousel container (percentage or pixels)",
    },
    aspectRatio: {
      control: { type: "select" },
      options: ["auto", "16/9", "4/3", "1/1", "3/4"],
      description: "Aspect ratio of the carousel slides",
    },
    onChange: {
      action: "slideChanged",
      description: "Callback fired when active slide changes",
    },
    onSlideClick: {
      action: "slideClicked",
      description: "Callback fired when a slide is clicked",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes for styling",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Demo slide components for stories
const DemoSlide: React.FC<{ title: string; color: string; index: number }> = ({
  title,
  color,
  index,
}) => (
  <div
    className={`w-full h-full ${color} rounded-lg flex items-center justify-center text-white font-semibold text-lg shadow-md`}
  >
    <div className="text-center">
      <div className="text-2xl">{title}</div>
      <div className="text-sm opacity-80">Slide {index + 1}</div>
    </div>
  </div>
);

const DemoCard: React.FC<{
  title: string;
  description: string;
  index: number;
}> = ({ title, description, index }) => (
  <div className="w-full h-full bg-white rounded-lg shadow-lg border p-6 flex flex-col justify-center items-center text-center">
    <div className="text-xl font-bold text-gray-800 mb-2">{title}</div>
    <div className="text-gray-600 text-sm">{description}</div>
    <div className="mt-2 text-xs text-gray-400">Card {index + 1}</div>
  </div>
);

export const Default: Story = {
  args: {
    configuration: {
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: false,
    },
    slideWidth: "100%",
    aspectRatio: "auto",
    children: [
      <DemoSlide key="1" title="First Slide" color="bg-blue-500" index={0} />,
      <DemoSlide key="2" title="Second Slide" color="bg-green-500" index={1} />,
      <DemoSlide key="3" title="Third Slide" color="bg-purple-500" index={2} />,
      <DemoSlide key="4" title="Fourth Slide" color="bg-red-500" index={3} />,
    ],
  },
};

export const AutoPlay: Story = {
  args: {
    configuration: {
      autoPlay: true,
      autoPlayInterval: 2000,
      addExtraPadding: false,
    },
    slideWidth: "100%",
    aspectRatio: "auto",
    children: [
      <DemoSlide
        key="1"
        title="Auto Slide 1"
        color="bg-indigo-500"
        index={0}
      />,
      <DemoSlide key="2" title="Auto Slide 2" color="bg-pink-500" index={1} />,
      <DemoSlide
        key="3"
        title="Auto Slide 3"
        color="bg-orange-500"
        index={2}
      />,
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Carousel with auto-play enabled, automatically advancing every 2 seconds.",
      },
    },
  },
};

export const FixedAspectRatio: Story = {
  args: {
    configuration: {
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: false,
    },
    slideWidth: "100%",
    aspectRatio: "16/9",
    children: [
      <DemoSlide key="1" title="Widescreen" color="bg-cyan-500" index={0} />,
      <DemoSlide key="2" title="16:9 Ratio" color="bg-teal-500" index={1} />,
      <DemoSlide
        key="3"
        title="Cinema Style"
        color="bg-emerald-500"
        index={2}
      />,
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "Carousel with fixed 16:9 aspect ratio for consistent sizing.",
      },
    },
  },
};

export const SquareAspectRatio: Story = {
  args: {
    configuration: {
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: false,
    },
    slideWidth: "100%",
    aspectRatio: "1/1",
    children: [
      <DemoSlide key="1" title="Square 1" color="bg-rose-500" index={0} />,
      <DemoSlide key="2" title="Square 2" color="bg-violet-500" index={1} />,
      <DemoSlide key="3" title="Square 3" color="bg-amber-500" index={2} />,
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Carousel with 1:1 square aspect ratio, perfect for profile images or social media content.",
      },
    },
  },
};

export const CustomWidth: Story = {
  args: {
    configuration: {
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: false,
    },
    slideWidth: "18.75rem",
    aspectRatio: "auto",
    children: [
      <DemoSlide key="1" title="300px Wide" color="bg-gray-700" index={0} />,
      <DemoSlide key="2" title="Fixed Width" color="bg-gray-600" index={1} />,
      <DemoSlide key="3" title="Custom Size" color="bg-gray-500" index={2} />,
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Carousel with custom fixed width of 300px instead of full width.",
      },
    },
  },
};

export const CardCarousel: Story = {
  args: {
    configuration: {
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: true,
    },
    slideWidth: "100%",
    aspectRatio: "auto",
    children: [
      <DemoCard
        key="1"
        title="Product Card"
        description="High-quality product with amazing features and great value."
        index={0}
      />,
      <DemoCard
        key="2"
        title="Service Card"
        description="Professional services designed to meet your business needs."
        index={1}
      />,
      <DemoCard
        key="3"
        title="Feature Card"
        description="Advanced features that will transform your workflow."
        index={2}
      />,
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Carousel displaying card-style content with extra padding and proper spacing.",
      },
    },
  },
};

export const ManySlides: Story = {
  args: {
    configuration: {
      autoPlay: true,
      autoPlayInterval: 1500,
      addExtraPadding: false,
    },
    slideWidth: "100%",
    aspectRatio: "4/3",
    children: [
      <DemoSlide key="1" title="Slide 1" color="bg-red-400" index={0} />,
      <DemoSlide key="2" title="Slide 2" color="bg-orange-400" index={1} />,
      <DemoSlide key="3" title="Slide 3" color="bg-yellow-400" index={2} />,
      <DemoSlide key="4" title="Slide 4" color="bg-green-400" index={3} />,
      <DemoSlide key="5" title="Slide 5" color="bg-blue-400" index={4} />,
      <DemoSlide key="6" title="Slide 6" color="bg-indigo-400" index={5} />,
      <DemoSlide key="7" title="Slide 7" color="bg-purple-400" index={6} />,
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Carousel with many slides demonstrating smooth infinite scrolling with auto-play.",
      },
    },
  },
};

export const InteractiveCarousel: Story = {
  render: (args) => {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const [clickedSlide, setClickedSlide] = React.useState<number | null>(null);

    return (
      <div className="space-y-4">
        <div className="text-center text-sm text-gray-600">
          <p>Current Slide: {currentSlide + 1}</p>
          {clickedSlide !== null && (
            <p>Last Clicked: Slide {clickedSlide + 1}</p>
          )}
        </div>
        <Carousel
          {...args}
          onChange={setCurrentSlide}
          onSlideClick={(_e, index) => setClickedSlide(index)}
          children={[
            <DemoSlide
              key="1"
              title="Interactive 1"
              color="bg-emerald-600"
              index={0}
            />,
            <DemoSlide
              key="2"
              title="Interactive 2"
              color="bg-sky-600"
              index={1}
            />,
            <DemoSlide
              key="3"
              title="Interactive 3"
              color="bg-violet-600"
              index={2}
            />,
          ]}
        />
        <div className="text-center text-xs text-gray-500">
          Try clicking on the slides or swiping to see the interactions!
        </div>
      </div>
    );
  },
  args: {
    configuration: {
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: false,
    },
    slideWidth: "100%",
    aspectRatio: "auto",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive carousel demonstrating onChange and onSlideClick callbacks with live state updates.",
      },
    },
  },
};

export const CustomStyling: Story = {
  args: {
    configuration: {
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: false,
    },
    slideWidth: "100%",
    aspectRatio: "auto",
    className:
      "border-2 border-dashed border-purple-300 bg-purple-50 rounded-xl",
    children: [
      <DemoSlide
        key="1"
        title="Styled Carousel"
        color="bg-purple-700"
        index={0}
      />,
      <DemoSlide
        key="2"
        title="Custom Border"
        color="bg-purple-600"
        index={1}
      />,
      <DemoSlide
        key="3"
        title="Enhanced Look"
        color="bg-purple-500"
        index={2}
      />,
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how to apply custom styling using the className prop.",
      },
    },
  },
};
