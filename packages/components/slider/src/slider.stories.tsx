import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Slider from "./index";

const meta: Meta<typeof Slider> = {
  title: "Atoms/Slider",
  component: Slider,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    cardsPerView: {
      control: { type: "number", min: 1, max: 10, step: 0.1 },
      description: "How many cards should be visible (e.g., 2.5, 3.5)",
    },
    gap: {
      control: { type: "text" },
      description: "Gap between slides as CSS value (e.g., '1rem', '16px')",
    },
    onView: {
      action: "slide-changed",
      description: "Callback when slide changes",
    },
    showDots: {
      control: { type: "boolean" },
      description: "Show navigation dots below the slider",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Demo Card Component
const DemoCard = ({
  title,
  color,
  index,
  aspectRatio = "16/9",
}: {
  title: string;
  color: string;
  index: number;
  aspectRatio?: string;
}) => (
  <div
    className={`${color} text-white flex flex-col items-center justify-center p-6 h-full w-full`}
    style={{ aspectRatio }}
  >
    <div className="text-6xl font-bold mb-2">{index}</div>
    <div className="text-lg font-medium text-center">{title}</div>
  </div>
);

export const Default: Story = {
  args: {
    cardsPerView: 2.5,
    gap: "1rem",
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">
        Basic Carousel Slider (2.5 cards visible)
      </h3>
      <Slider {...args}>
        <DemoCard title="First Card" color="bg-blue-500" index={1} />
        <DemoCard title="Second Card" color="bg-green-500" index={2} />
        <DemoCard title="Third Card" color="bg-purple-500" index={3} />
        <DemoCard title="Fourth Card" color="bg-red-500" index={4} />
        <DemoCard title="Fifth Card" color="bg-yellow-500" index={5} />
        <DemoCard title="Sixth Card" color="bg-pink-500" index={6} />
      </Slider>
    </div>
  ),
};

export const FewCardsVisible: Story = {
  args: {
    cardsPerView: 1.2,
    gap: "0.5rem",
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">
        Few Cards Visible (1.2 cards shown)
      </h3>
      <Slider {...args}>
        <DemoCard
          title="Portrait 1"
          color="bg-indigo-500"
          index={1}
          aspectRatio="3/4"
        />
        <DemoCard
          title="Portrait 2"
          color="bg-teal-500"
          index={2}
          aspectRatio="3/4"
        />
        <DemoCard
          title="Portrait 3"
          color="bg-orange-500"
          index={3}
          aspectRatio="3/4"
        />
        <DemoCard
          title="Portrait 4"
          color="bg-rose-500"
          index={4}
          aspectRatio="3/4"
        />
      </Slider>
    </div>
  ),
};

export const ManyCardsVisible: Story = {
  args: {
    cardsPerView: 4.5,
    gap: "1.5rem",
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">
        Many Cards Visible (4.5 cards shown)
      </h3>
      <Slider {...args}>
        <DemoCard
          title="Card 1"
          color="bg-violet-500"
          index={1}
          aspectRatio="4/3"
        />
        <DemoCard
          title="Card 2"
          color="bg-cyan-500"
          index={2}
          aspectRatio="4/3"
        />
        <DemoCard
          title="Card 3"
          color="bg-emerald-500"
          index={3}
          aspectRatio="4/3"
        />
        <DemoCard
          title="Card 4"
          color="bg-amber-500"
          index={4}
          aspectRatio="4/3"
        />
        <DemoCard
          title="Card 5"
          color="bg-fuchsia-500"
          index={5}
          aspectRatio="4/3"
        />
        <DemoCard
          title="Card 6"
          color="bg-lime-500"
          index={6}
          aspectRatio="4/3"
        />
        <DemoCard
          title="Card 7"
          color="bg-sky-500"
          index={7}
          aspectRatio="4/3"
        />
        <DemoCard
          title="Card 8"
          color="bg-pink-500"
          index={8}
          aspectRatio="4/3"
        />
      </Slider>
    </div>
  ),
};

export const SquareCards: Story = {
  args: {
    cardsPerView: 3,
    gap: "1rem",
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">
        Square Cards (1:1 aspect ratio)
      </h3>
      <Slider {...args}>
        <DemoCard
          title="Square 1"
          color="bg-slate-500"
          index={1}
          aspectRatio="1/1"
        />
        <DemoCard
          title="Square 2"
          color="bg-gray-500"
          index={2}
          aspectRatio="1/1"
        />
        <DemoCard
          title="Square 3"
          color="bg-zinc-500"
          index={3}
          aspectRatio="1/1"
        />
        <DemoCard
          title="Square 4"
          color="bg-neutral-500"
          index={4}
          aspectRatio="1/1"
        />
        <DemoCard
          title="Square 5"
          color="bg-stone-500"
          index={5}
          aspectRatio="1/1"
        />
      </Slider>
    </div>
  ),
};

export const ProductCards: Story = {
  args: {
    cardsPerView: 2.2,
    gap: "1rem",
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">
        Product Card Example (2.2 cards visible)
      </h3>
      <Slider {...args}>
        <div
          className="bg-white border border-gray-200 rounded-xl shadow-sm h-full w-full overflow-hidden"
          style={{ aspectRatio: "5/6" }}
        >
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-32 flex items-center justify-center">
            <div className="text-white text-4xl">📱</div>
          </div>
          <div className="p-4">
            <h4 className="font-semibold text-gray-900 mb-2">iPhone 15 Pro</h4>
            <p className="text-gray-600 text-sm mb-3">
              Latest flagship smartphone
            </p>
            <div className="text-xl font-bold text-blue-600">$999</div>
          </div>
        </div>
        <div
          className="bg-white border border-gray-200 rounded-xl shadow-sm h-full w-full overflow-hidden"
          style={{ aspectRatio: "5/6" }}
        >
          <div className="bg-gradient-to-br from-green-400 to-green-600 h-32 flex items-center justify-center">
            <div className="text-white text-4xl">💻</div>
          </div>
          <div className="p-4">
            <h4 className="font-semibold text-gray-900 mb-2">MacBook Pro</h4>
            <p className="text-gray-600 text-sm mb-3">Professional laptop</p>
            <div className="text-xl font-bold text-green-600">$1,999</div>
          </div>
        </div>
        <div
          className="bg-white border border-gray-200 rounded-xl shadow-sm h-full w-full overflow-hidden"
          style={{ aspectRatio: "5/6" }}
        >
          <div className="bg-gradient-to-br from-purple-400 to-purple-600 h-32 flex items-center justify-center">
            <div className="text-white text-4xl">🎧</div>
          </div>
          <div className="p-4">
            <h4 className="font-semibold text-gray-900 mb-2">AirPods Pro</h4>
            <p className="text-gray-600 text-sm mb-3">Wireless earbuds</p>
            <div className="text-xl font-bold text-purple-600">$249</div>
          </div>
        </div>
        <div
          className="bg-white border border-gray-200 rounded-xl shadow-sm h-full w-full overflow-hidden"
          style={{ aspectRatio: "5/6" }}
        >
          <div className="bg-gradient-to-br from-orange-400 to-orange-600 h-32 flex items-center justify-center">
            <div className="text-white text-4xl">⌚</div>
          </div>
          <div className="p-4">
            <h4 className="font-semibold text-gray-900 mb-2">Apple Watch</h4>
            <p className="text-gray-600 text-sm mb-3">Smart fitness tracker</p>
            <div className="text-xl font-bold text-orange-600">$399</div>
          </div>
        </div>
      </Slider>
    </div>
  ),
};

export const GapVariations: Story = {
  render: () => (
    <div className="p-8 space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">No Gap</h3>
        <Slider cardsPerView={3} gap="0px">
          <DemoCard
            title="Card 1"
            color="bg-red-500"
            index={1}
            aspectRatio="4/3"
          />
          <DemoCard
            title="Card 2"
            color="bg-blue-500"
            index={2}
            aspectRatio="4/3"
          />
          <DemoCard
            title="Card 3"
            color="bg-green-500"
            index={3}
            aspectRatio="4/3"
          />
          <DemoCard
            title="Card 4"
            color="bg-purple-500"
            index={4}
            aspectRatio="4/3"
          />
        </Slider>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Large Gap (2rem)</h3>
        <Slider cardsPerView={3} gap="2rem">
          <DemoCard
            title="Card 1"
            color="bg-red-500"
            index={1}
            aspectRatio="4/3"
          />
          <DemoCard
            title="Card 2"
            color="bg-blue-500"
            index={2}
            aspectRatio="4/3"
          />
          <DemoCard
            title="Card 3"
            color="bg-green-500"
            index={3}
            aspectRatio="4/3"
          />
          <DemoCard
            title="Card 4"
            color="bg-purple-500"
            index={4}
            aspectRatio="4/3"
          />
        </Slider>
      </div>
    </div>
  ),
};

export const FullWidthCards: Story = {
  args: {
    cardsPerView: 1,
    gap: "0px",
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">
        Full Width Cards (cardsPerView = 1)
      </h3>
      <p className="text-gray-600 mb-4">
        When cardsPerView is 1, each card takes the full width of the container.
      </p>
      <Slider {...args}>
        <DemoCard
          title="Full Width 1"
          color="bg-gradient-to-r from-purple-500 to-pink-500"
          index={1}
          aspectRatio="21/9"
        />
        <DemoCard
          title="Full Width 2"
          color="bg-gradient-to-r from-blue-500 to-cyan-500"
          index={2}
          aspectRatio="21/9"
        />
        <DemoCard
          title="Full Width 3"
          color="bg-gradient-to-r from-green-500 to-emerald-500"
          index={3}
          aspectRatio="21/9"
        />
      </Slider>
    </div>
  ),
};

export const CustomStyling: Story = {
  args: {
    cardsPerView: 2.3,
    gap: "1.5rem",
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">Custom Styled Slider</h3>
      <p className="text-gray-600 mb-4">
        Example with custom background, padding, and rounded corners.
      </p>
      <Slider {...args}>
        <div
          className="bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center h-full w-full rounded-xl"
          style={{ aspectRatio: "5/4" }}
        >
          <div className="text-center">
            <div className="text-4xl mb-2">🌸</div>
            <div className="text-lg font-medium">Custom Card 1</div>
          </div>
        </div>
        <div
          className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white flex items-center justify-center h-full w-full rounded-xl"
          style={{ aspectRatio: "5/4" }}
        >
          <div className="text-center">
            <div className="text-4xl mb-2">🌊</div>
            <div className="text-lg font-medium">Custom Card 2</div>
          </div>
        </div>
        <div
          className="bg-gradient-to-br from-emerald-500 to-green-500 text-white flex items-center justify-center h-full w-full rounded-xl"
          style={{ aspectRatio: "5/4" }}
        >
          <div className="text-center">
            <div className="text-4xl mb-2">🌿</div>
            <div className="text-lg font-medium">Custom Card 3</div>
          </div>
        </div>
      </Slider>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how to extend the component with custom styling and CSS gap values.",
      },
    },
  },
};

export const WithCallbacks: Story = {
  args: {
    cardsPerView: 2.5,
    gap: "1rem",
  },
  render: (args) => {
    const [slideChangeCount, setSlideChangeCount] = React.useState(0);
    const [clickCount, setClickCount] = React.useState(0);

    return (
      <div className="p-8">
        <h3 className="text-lg font-semibold mb-4">
          Interactive Slider with Callbacks
        </h3>
        <div className="mb-4 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Slide Changes:</strong> {slideChangeCount} (called once per
            slide passed)
          </p>
          <p className="text-sm text-gray-700">
            <strong>Clicks:</strong> {clickCount}
          </p>
          <button
            onClick={() => {
              setSlideChangeCount(0);
              setClickCount(0);
            }}
            className="mt-2 px-3 py-1 bg-gray-500 text-white text-xs rounded"
          >
            Reset Counters
          </button>
        </div>
        <Slider
          {...args}
          onView={() => {
            setSlideChangeCount((prev) => prev + 1);
          }}
        >
          <DemoCard title="Interactive Card 1" color="bg-blue-500" index={1} />
          <DemoCard title="Interactive Card 2" color="bg-green-500" index={2} />
          <DemoCard
            title="Interactive Card 3"
            color="bg-purple-500"
            index={3}
          />
          <DemoCard title="Interactive Card 4" color="bg-red-500" index={4} />
          <DemoCard
            title="Interactive Card 5"
            color="bg-yellow-500"
            index={5}
          />
          <DemoCard title="Interactive Card 6" color="bg-pink-500" index={6} />
          <DemoCard
            title="Interactive Card 7"
            color="bg-indigo-500"
            index={7}
          />
          <DemoCard title="Interactive Card 8" color="bg-teal-500" index={8} />
        </Slider>
        <p className="text-sm text-gray-600 mt-4">
          <strong>Try this:</strong> Scroll quickly from slide 1 to slide 5. The
          callback will be called 4 times (once for each slide passed). Scroll
          slowly and you'll see the counter increment for each slide boundary
          crossed.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates how onCurrentSlideChange is called when the user scrolls to different slides. The callback provides the current slide index.",
      },
    },
  },
};

export const SimpleCallbackExample: Story = {
  args: {
    cardsPerView: 3,
    gap: "1rem",
  },
  render: (args) => {
    const [lastActivity, setLastActivity] =
      React.useState<string>("No activity yet");

    return (
      <div className="p-8">
        <h3 className="text-lg font-semibold mb-4">Simple Callback Example</h3>

        <div className="mb-4 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Last Activity:</strong> {lastActivity}
          </p>
        </div>

        <Slider
          {...args}
          onView={() => {
            setLastActivity(
              `Slider moved at ${new Date().toLocaleTimeString()}`,
            );
          }}
        >
          <DemoCard title="Simple Card 1" color="bg-indigo-500" index={1} />
          <DemoCard title="Simple Card 2" color="bg-teal-500" index={2} />
          <DemoCard title="Simple Card 3" color="bg-orange-500" index={3} />
          <DemoCard title="Simple Card 4" color="bg-rose-500" index={4} />
          <DemoCard title="Simple Card 5" color="bg-violet-500" index={5} />
          <DemoCard title="Simple Card 6" color="bg-cyan-500" index={6} />
        </Slider>

        <p className="text-sm text-gray-600 mt-4">
          Scroll through the slider or click on slides to see simple callback
          notifications.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing simplified callbacks that just notify when sliding or clicking occurs, without passing any parameters.",
      },
    },
  },
};

export const WithDots: Story = {
  args: {
    cardsPerView: 2.5,
    gap: "1rem",
    showDots: true,
  },
  render: (args) => (
    <div className="p-8 bg-gray-900 rounded-lg">
      <h3 className="text-lg font-semibold mb-4 text-white">
        Slider with Navigation Dots
      </h3>
      <p className="text-gray-300 mb-4">
        Click the dots below to navigate or scroll the slider manually.
      </p>
      <Slider {...args}>
        <DemoCard title="Slide 1" color="bg-blue-500" index={1} />
        <DemoCard title="Slide 2" color="bg-green-500" index={2} />
        <DemoCard title="Slide 3" color="bg-purple-500" index={3} />
        <DemoCard title="Slide 4" color="bg-red-500" index={4} />
        <DemoCard title="Slide 5" color="bg-yellow-500" index={5} />
        <DemoCard title="Slide 6" color="bg-pink-500" index={6} />
      </Slider>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Shows the slider with navigation dots enabled. Dots appear below the slider and allow clicking to navigate to specific slides. The active dot is highlighted.",
      },
    },
  },
};

export const DotsWithFullWidth: Story = {
  args: {
    cardsPerView: 1,
    gap: "0px",
    showDots: true,
  },
  render: (args) => (
    <div className="p-8 bg-slate-800 rounded-lg">
      <h3 className="text-lg font-semibold mb-4 text-white">
        Full Width Cards with Dots
      </h3>
      <p className="text-slate-300 mb-4">
        Perfect for full-width image carousels or hero sections.
      </p>
      <Slider {...args}>
        <DemoCard
          title="Hero 1"
          color="bg-gradient-to-r from-purple-500 to-pink-500"
          index={1}
          aspectRatio="21/9"
        />
        <DemoCard
          title="Hero 2"
          color="bg-gradient-to-r from-blue-500 to-cyan-500"
          index={2}
          aspectRatio="21/9"
        />
        <DemoCard
          title="Hero 3"
          color="bg-gradient-to-r from-green-500 to-emerald-500"
          index={3}
          aspectRatio="21/9"
        />
        <DemoCard
          title="Hero 4"
          color="bg-gradient-to-r from-orange-500 to-red-500"
          index={4}
          aspectRatio="21/9"
        />
      </Slider>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example of full-width slides with dots navigation - ideal for hero carousels or full-width image galleries.",
      },
    },
  },
};

export const WithSideNavigation: Story = {
  args: {
    cardsPerView: 2.5,
    gap: "1rem",
    controls: {
      showControls: true,
      showGradient: true,
    },
  },
  render: (args) => (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">
        Slider with Side Navigation Controls
      </h3>
      <Slider {...args}>
        <DemoCard title="First Card" color="bg-blue-500" index={1} />
        <DemoCard title="Second Card" color="bg-green-500" index={2} />
        <DemoCard title="Third Card" color="bg-purple-500" index={3} />
        <DemoCard title="Fourth Card" color="bg-red-500" index={4} />
        <DemoCard title="Fifth Card" color="bg-yellow-500" index={5} />
        <DemoCard title="Sixth Card" color="bg-pink-500" index={6} />
      </Slider>
    </div>
  ),
};

export const VisibilityTracking: Story = {
  args: {
    cardsPerView: 2.5,
    gap: "1rem",
    showDots: true,
  },
  render: (args) => {
    const [viewLog, setViewLog] = React.useState<number[]>([]);
    const viewLogRef = React.useRef<number[]>([]);

    return (
      <div className="p-8">
        <h3 className="text-lg font-semibold mb-4">
          View Tracking with onView
        </h3>
        <p className="text-gray-600 mb-4">
          Scroll through the slider to see each item that comes into view.
        </p>

        {/* View Log */}
        <div className="bg-gray-100 p-4 rounded-lg mb-6">
          <h4 className="font-medium mb-2">
            Items that came into view (latest first):
          </h4>
          <div className="flex flex-wrap gap-2">
            {viewLog.length > 0 ? (
              viewLog.slice(0, 5).map((itemIndex, logIndex) => (
                <span
                  key={`${itemIndex}-${logIndex}`}
                  className="px-3 py-1 bg-green-500 text-white rounded-full text-sm"
                >
                  Card {itemIndex + 1}
                </span>
              ))
            ) : (
              <span className="text-gray-500">No views yet</span>
            )}
          </div>
        </div>

        <Slider
          {...args}
          onView={(item) => {
            // Use ref to ensure we don't lose events due to state batching
            viewLogRef.current = [item, ...viewLogRef.current];
            setViewLog([...viewLogRef.current]);
          }}
        >
          <DemoCard title="Card 1" color="bg-red-500" index={1} />
          <DemoCard title="Card 2" color="bg-blue-500" index={2} />
          <DemoCard title="Card 3" color="bg-green-500" index={3} />
          <DemoCard title="Card 4" color="bg-purple-500" index={4} />
          <DemoCard title="Card 5" color="bg-orange-500" index={5} />
          <DemoCard title="Card 6" color="bg-pink-500" index={6} />
          <DemoCard title="Card 7" color="bg-indigo-500" index={7} />
          <DemoCard title="Card 8" color="bg-teal-500" index={8} />
        </Slider>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the onView callback that fires each time an item comes into view. Perfect for analytics tracking, measuring scroll behavior, or triggering animations.",
      },
    },
  },
};
