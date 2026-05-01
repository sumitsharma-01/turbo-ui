import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import Observer from "./index";

const meta: Meta<typeof Observer> = {
  title: "Components/Observer",
  component: Observer,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    callback: {
      action: "intersected",
      description: "Callback function called when intersection changes occur",
    },
    options: {
      control: { type: "object" },
      description:
        "Observer options including intersection observer options and component-specific options",
    },
    children: {
      control: { type: "text" },
      description: "Content to display inside the component",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicExample: Story = {
  render: () => {
    const [isVisible, setIsVisible] = useState(false);

    return (
      <div className="min-h-screen p-8">
        <h2 className="text-2xl font-bold mb-4">Basic Intersection Observer</h2>
        <p className="mb-4">Scroll down to see the observer in action!</p>
        <div className="h-screen bg-gray-100 flex items-center justify-center mb-8">
          <p className="text-lg">Scroll down past this section...</p>
        </div>

        <Observer
          callback={(entries) => {
            entries.forEach((entry) => {
              setIsVisible(entry.isIntersecting);
            });
          }}
          options={{
            threshold: 0.5,
            className: `p-8 rounded-lg transition-all duration-500 ${
              isVisible
                ? "bg-green-100 border-green-500 border-2 scale-105"
                : "bg-red-100 border-red-500 border-2"
            }`,
          }}
        >
          <h3 className="text-xl font-semibold mb-2">
            {isVisible ? "✅ I am visible!" : "❌ I am not visible"}
          </h3>
          <p>
            This component changes when 50% of it becomes visible in the
            viewport.
          </p>
        </Observer>

        <div className="h-96 bg-gray-100 mt-8 flex items-center justify-center">
          <p>More content below...</p>
        </div>
      </div>
    );
  },
};

const ImagePlaceholder = ({
  id,
  src,
  alt,
  isLoaded,
  onLoad,
}: {
  id: number;
  src: string;
  alt: string;
  isLoaded: boolean;
  onLoad: (id: number) => void;
}) => {
  return (
    <Observer
      callback={(entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onLoad(id);
          }
        });
      }}
      options={{
        threshold: 0.1,
        once: true,
        className:
          "w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center",
      }}
    >
      {isLoaded ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover rounded-lg"
          onLoad={() => console.log(`Image ${id} loaded`)}
        />
      ) : (
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-2 mx-auto"></div>
          <p className="text-gray-600">Loading image {id}...</p>
        </div>
      )}
    </Observer>
  );
};

export const LazyLoading: Story = {
  render: () => {
    const [loadedImages, setLoadedImages] = useState(new Set<number>());

    const handleImageLoad = React.useCallback((id: number) => {
      setLoadedImages((prev) => new Set([...prev, id]));
    }, []);

    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Lazy Loading Images</h2>
        <p className="mb-6 text-gray-600">
          Images load only when they come into view
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 9 }, (_, i) => (
            <ImagePlaceholder
              key={i}
              id={i}
              src={`https://picsum.photos/300/200?random=${i}`}
              alt={`Random image ${i + 1}`}
              isLoaded={loadedImages.has(i)}
              onLoad={handleImageLoad}
            />
          ))}
        </div>
      </div>
    );
  },
};

export const ScrollProgress: Story = {
  render: () => {
    const [progress, setProgress] = useState(0);

    return (
      <div className="min-h-screen">
        {/* Fixed progress bar */}
        <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
          <div
            className="h-full bg-blue-500 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="p-8 pt-16">
          <h2 className="text-2xl font-bold mb-6">Scroll Progress Indicator</h2>
          <p className="mb-8 text-gray-600">
            The blue bar at the top shows reading progress
          </p>

          {/* Content sections */}
          {Array.from({ length: 10 }, (_, i) => (
            <Observer
              key={i}
              callback={(entries) => {
                entries.forEach((entry) => {
                  // Calculate progress based on intersection ratio and section position
                  const sectionProgress =
                    ((i + entry.intersectionRatio) / 10) * 100;
                  setProgress(Math.max(progress, sectionProgress));
                });
              }}
              options={{
                threshold: [0, 0.25, 0.5, 0.75, 1],
                className: "mb-8 p-6 bg-white rounded-lg shadow-md",
              }}
            >
              <h3 className="text-xl font-semibold mb-4">Section {i + 1}</h3>
              <p className="text-gray-700 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur.
              </p>
              <br />
              <p className="text-gray-700 leading-relaxed">
                Excepteur sint occaecat cupidatat non proident, sunt in culpa
                qui officia deserunt mollit anim id est laborum. Sed ut
                perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium.
              </p>
            </Observer>
          ))}
        </div>
      </div>
    );
  },
};

export const InfiniteScroll: Story = {
  render: () => {
    const [items, setItems] = useState(
      Array.from({ length: 20 }, (_, i) => i + 1),
    );
    const [loading, setLoading] = useState(false);

    const loadMore = () => {
      if (loading) return;

      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setItems((prev) => [
          ...prev,
          ...Array.from({ length: 10 }, (_, i) => prev.length + i + 1),
        ]);
        setLoading(false);
      }, 1000);
    };

    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Infinite Scroll</h2>
        <p className="mb-6 text-gray-600">
          New items load automatically as you scroll to the bottom
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item}
              className="p-4 bg-white rounded-lg shadow-md border"
            >
              <h3 className="font-semibold mb-2">Item {item}</h3>
              <p className="text-gray-600">
                This is item number {item} in the infinite scroll list.
              </p>
            </div>
          ))}
        </div>

        {/* Load more trigger */}
        <Observer
          callback={(entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !loading) {
                loadMore();
              }
            });
          }}
          options={{
            threshold: 0.1,
            className: "mt-8 p-4 flex justify-center",
          }}
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
              <span>Loading more items...</span>
            </div>
          ) : (
            <span className="text-gray-500">Scroll to load more</span>
          )}
        </Observer>
      </div>
    );
  },
};

export const DetailedVisibility: Story = {
  render: () => {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const [intersectionRatio, setIntersectionRatio] = useState(0);

    return (
      <div className="min-h-screen p-8">
        <h2 className="text-2xl font-bold mb-4">
          Detailed Visibility Tracking
        </h2>
        <p className="mb-4">
          Track exact visibility percentage with fine-grained thresholds
        </p>

        <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg border">
          <h3 className="font-semibold mb-2">Observer Status:</h3>
          <p
            className={`font-mono ${isIntersecting ? "text-green-600" : "text-red-600"}`}
          >
            Intersecting: {isIntersecting ? "Yes" : "No"}
          </p>
          <p className="font-mono">Visibility: {intersectionRatio}%</p>
        </div>

        <div className="h-screen bg-gray-100 flex items-center justify-center mb-8">
          <p className="text-lg">Scroll down to the target element...</p>
        </div>

        <Observer
          callback={(entries) => {
            entries.forEach((entry) => {
              setIsIntersecting(entry.isIntersecting);
              setIntersectionRatio(Math.round(entry.intersectionRatio * 100));
            });
          }}
          options={{
            threshold: Array.from({ length: 101 }, (_, i) => i / 100), // 0, 0.01, 0.02, ..., 1.0
            rootMargin: "20px",
            className: `p-8 rounded-lg transition-all duration-300 ${
              isIntersecting
                ? "bg-gradient-to-r from-green-400 to-blue-500 text-white transform scale-105"
                : "bg-gray-200 text-gray-800"
            }`,
            style: {
              opacity: Math.max(0.3, intersectionRatio / 100),
            },
          }}
        >
          <h3 className="text-2xl font-bold mb-4">Target Element</h3>
          <p className="mb-2">
            This element tracks detailed visibility with 101 different threshold
            points.
          </p>
          <p>
            Current visibility:{" "}
            <span className="font-mono font-bold">{intersectionRatio}%</span>
          </p>
        </Observer>

        <div className="h-screen bg-gray-100 mt-8 flex items-center justify-center">
          <p>End of content</p>
        </div>
      </div>
    );
  },
};

export const AdvancedOptions: Story = {
  args: {
    callback: undefined,
    options: {
      threshold: [0, 0.25, 0.5, 0.75, 1],
      rootMargin: "100px 0px",
      once: false,
      enabled: true,
    },
  },
  render: () => {
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (message: string) => {
      setLogs((prev) => [
        ...prev.slice(-4),
        `${new Date().toLocaleTimeString()}: ${message}`,
      ]);
    };

    return (
      <div className="min-h-screen p-8">
        <h2 className="text-2xl font-bold mb-4">Advanced Configuration</h2>
        <p className="mb-4">
          Demonstrating advanced intersection observer options
        </p>

        <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg border max-w-xs">
          <h3 className="font-semibold mb-2">Event Log:</h3>
          <div className="space-y-1 text-sm font-mono">
            {logs.map((log, i) => (
              <div key={i} className="text-gray-600">
                {log}
              </div>
            ))}
          </div>
        </div>

        <div className="h-screen bg-gray-100 flex items-center justify-center mb-8">
          <p className="text-lg">
            Scroll down (rootMargin: 100px means detection starts 100px
            early)...
          </p>
        </div>

        <Observer
          callback={(entries) => {
            entries.forEach((entry) => {
              const ratio = Math.round(entry.intersectionRatio * 100);
              addLog(
                `${entry.isIntersecting ? "Entering" : "Exiting"} at ${ratio}% visible`,
              );
            });
          }}
          options={{
            threshold: [0, 0.25, 0.5, 0.75, 1],
            rootMargin: "100px 0px",
            once: false,
            enabled: true,
            className:
              "p-8 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-lg",
          }}
        >
          <h3 className="text-2xl font-bold mb-4">Advanced Observer Target</h3>
          <p className="mb-2">This observer is configured with:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Multiple thresholds: [0, 0.25, 0.5, 0.75, 1]</li>
            <li>
              Root margin: 100px (triggers 100px before entering viewport)
            </li>
            <li>Check the event log to see all threshold crossings</li>
          </ul>
        </Observer>

        <div className="h-screen bg-gray-100 mt-8 flex items-center justify-center">
          <p>Keep scrolling to see exit events...</p>
        </div>
      </div>
    );
  },
};
