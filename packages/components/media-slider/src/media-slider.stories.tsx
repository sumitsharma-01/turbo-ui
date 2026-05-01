import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import MediaSlider from "./index";

const meta: Meta<typeof MediaSlider> = {
  title: "Components/MediaSlider",
  component: MediaSlider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description: "Configuration for the slider",
    },
    items: {
      control: { type: "object" },
      description: "Media items to display",
    },
    onView: {
      description: "Callback when an item comes into view",
    },
    onWatch: {
      description: "Callback for tracking video watch progress",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Action handlers for demonstrating event callbacks
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onViewHandler = (item: any, index: number) => {
  console.log("onView called with index:", index, "item:", item);
};

export const Default: Story = {
  args: {
    configuration: {
      aspectRatioValue: "3/4",
    },
    items: [
      {
        id: "img-1",
        media: {
          id: "image-1",
          alt: "Beautiful Landscape",
          url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
          lazy: true,
          videoUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop",
        },
      },
      {
        id: "video-1",
        media: {
          id: "video-1",
          alt: "Big Buck Bunny",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
      },
      {
        id: "img-2",
        media: {
          id: "image-2",
          alt: "Ocean Sunset",
          url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=1200&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=600&fit=crop",
          lazy: true,
          videoUrl:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=1200&fit=crop",
        },
      },
      {
        id: "video-2",
        media: {
          id: "video-2",
          alt: "For Bigger Blazes",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
          lazy: true,
        },
      },
    ],
    onView: onViewHandler,
  },
};

export const SingleCardView: Story = {
  args: {
    configuration: {
      aspectRatioValue: "3/4",
    },
    items: [
      {
        id: "img-1",
        media: {
          id: "image-1",
          alt: "Beautiful Landscape",
          url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
          lazy: true,
        },
      },
      {
        id: "video-1",
        media: {
          id: "video-1",
          alt: "Big Buck Bunny",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
      },
      {
        id: "img-2",
        media: {
          id: "image-2",
          alt: "Ocean Sunset",
          url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=1200&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=600&fit=crop",
          lazy: true,
        },
      },
    ],
    onView: onViewHandler,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Displays one card at a time with navigation dots. Videos autoplay and loop with no controls.",
      },
    },
  },
};

export const ImagesOnly: Story = {
  args: {
    configuration: {
      aspectRatioValue: "16/9",
    },
    items: [
      {
        id: "img-1",
        media: {
          id: "image-1",
          alt: "Mountain Landscape",
          url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop",
          lazy: true,
        },
      },
      {
        id: "img-2",
        media: {
          id: "image-2",
          alt: "Ocean View",
          url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=450&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=225&fit=crop",
          lazy: true,
        },
      },
      {
        id: "img-3",
        media: {
          id: "image-3",
          alt: "Forest Path",
          url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=225&fit=crop",
          lazy: true,
        },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "A slider displaying only static images in a 16:9 aspect ratio.",
      },
    },
  },
};

export const VideosOnly: Story = {
  args: {
    configuration: {
      aspectRatioValue: "16/9",
    },
    items: [
      {
        id: "video-1",
        media: {
          id: "video-1",
          alt: "Big Buck Bunny",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
      },
      {
        id: "video-2",
        media: {
          id: "video-2",
          alt: "For Bigger Blazes",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
          lazy: true,
        },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "A slider with only autoplaying videos. Videos loop continuously and are muted.",
      },
    },
  },
};

export const VideoWithThumbnails: Story = {
  args: {
    configuration: {
      aspectRatioValue: "16/9",
    },
    items: [
      {
        id: "video-with-thumbnail-1",
        media: {
          id: "video-1",
          alt: "Big Buck Bunny with Thumbnail",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg", // Thumbnail image
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // Actual video
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
      },
      {
        id: "video-with-thumbnail-2",
        media: {
          id: "video-2",
          alt: "For Bigger Blazes with Thumbnail",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg", // Thumbnail image
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", // Actual video
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
          lazy: true,
        },
      },
      {
        id: "video-with-thumbnail-3",
        media: {
          id: "video-3",
          alt: "Elephant's Dream with Thumbnail",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg", // Thumbnail image
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", // Actual video
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
          lazy: true,
        },
      },
    ],
    onView: onViewHandler,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates video thumbnails in the media slider. Each video shows a thumbnail image before playing. Click on any video thumbnail to start playback. The thumbnail is defined by the 'url' property while the actual video is in 'videoUrl'. Thumbnails are loaded with eager loading for better performance.",
      },
    },
  },
};

export const WithCustomImageLoader: Story = {
  args: {
    configuration: {
      aspectRatioValue: "16/9",
    },
    items: [
      {
        id: "video-with-custom-loader-1",
        media: {
          id: "video-1",
          alt: "Video with Custom ImageLoader",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
      },
      {
        id: "image-with-custom-loader-1",
        media: {
          id: "image-1",
          alt: "Image with Custom ImageLoader",
          url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
          type: "image",
          fallbackUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop",
          lazy: false,
        },
      },
    ],
    // Custom ImageLoader that adds a border and loading indicator
    ImageLoader: ({ src, alt, className, loading, onError, ...props }) => {
      const [isLoading, setIsLoading] = React.useState(true);
      const [hasError, setHasError] = React.useState(false);

      return (
        <div className="relative w-full h-full">
          {isLoading && !hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-sm text-gray-500">Loading...</div>
            </div>
          )}
          <img
            {...props}
            src={src}
            alt={alt}
            loading={loading}
            className={`${className} border-2 border-blue-500`}
            onLoad={() => setIsLoading(false)}
            onError={(e) => {
              setIsLoading(false);
              setHasError(true);
              onError?.(e);
            }}
          />
        </div>
      );
    },
    onView: onViewHandler,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the MediaSlider with a custom ImageLoader component. The custom loader adds a blue border and loading indicator to all images and thumbnails. Video thumbnails are always loaded with eager loading regardless of the lazy property.",
      },
    },
  },
};

export const InteractiveWithEventTracking: Story = {
  render: () => {
    const [viewedItems, setViewedItems] = React.useState<
      Array<{ index: number; id: string; type: string; timestamp: string }>
    >([]);
    const [watchEvents, setWatchEvents] = React.useState<
      Array<{ id: string; percentage: number; timestamp: string }>
    >([]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleView = (item: any, index: number) => {
      const timestamp = new Date().toLocaleTimeString();
      setViewedItems((prev) => [
        ...prev,
        {
          index,
          id: item.id,
          type: item.media.type,
          timestamp,
        },
      ]);
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleWatch = (item: any, lengthWatched: number) => {
      console.log(`📹 onWatch: ${item.id} - ${lengthWatched}%`, item);
      const timestamp = new Date().toLocaleTimeString();
      setWatchEvents((prev) => [
        ...prev,
        {
          id: item.id,
          percentage: lengthWatched,
          timestamp,
        },
      ]);
    };

    const items = [
      {
        id: "img-1",
        media: {
          id: "image-1",
          alt: "Mountain Landscape",
          url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop",
          type: "image" as const,
          fallbackUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
          lazy: true,
        },
      },
      {
        id: "video-1",
        media: {
          id: "video-1",
          alt: "Big Buck Bunny",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video" as const,
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
      },
      {
        id: "img-2",
        media: {
          id: "image-2",
          alt: "Ocean Sunset",
          url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=1200&fit=crop",
          type: "image" as const,
          fallbackUrl:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=600&fit=crop",
          lazy: true,
        },
      },
      {
        id: "video-2",
        media: {
          id: "video-2",
          alt: "For Bigger Blazes",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          type: "video" as const,
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
          lazy: true,
        },
      },
      {
        id: "img-3",
        media: {
          id: "image-3",
          alt: "Forest Path",
          url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=1200&fit=crop",
          type: "image" as const,
          fallbackUrl:
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop",
          lazy: true,
        },
      },
    ];

    return (
      <div className="space-y-4">
        <MediaSlider
          configuration={{
            aspectRatioValue: "3/4",
          }}
          items={items}
          onView={handleView}
          onWatch={handleWatch}
        />

        <div className="mt-6 space-y-4">
          {/* onView Events */}
          <div className="bg-slate-100 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                📍 onView Events ({viewedItems.length})
              </h3>
              {viewedItems.length > 0 && (
                <button
                  onClick={() => setViewedItems([])}
                  className="text-xs text-slate-600 hover:text-slate-900"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {viewedItems.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Scroll the slider to trigger onView events
                </p>
              ) : (
                viewedItems.map((event, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded p-2 text-xs border border-slate-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-900">
                        Slide {event.index}: {event.id}
                      </span>
                      <span className="text-slate-500">{event.timestamp}</span>
                    </div>
                    <div className="text-slate-600 mt-1">
                      Type:{" "}
                      <span
                        className={
                          event.type === "video"
                            ? "text-purple-600"
                            : "text-green-600"
                        }
                      >
                        {event.type}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* onWatch Events */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-blue-900">
                ⏱️ onWatch Events ({watchEvents.length})
              </h3>
              {watchEvents.length > 0 && (
                <button
                  onClick={() => setWatchEvents([])}
                  className="text-xs text-blue-600 hover:text-blue-900"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {watchEvents.length === 0 ? (
                <p className="text-xs text-blue-600">
                  Wait for videos to play - tracks at 0%, 20%, 40%, 60%, 80%,
                  100%
                </p>
              ) : (
                watchEvents.map((event, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded p-2 text-xs border border-blue-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-blue-900">
                        {event.id}
                      </span>
                      <span className="text-blue-600">{event.timestamp}</span>
                    </div>
                    <div className="text-blue-700 mt-1">
                      Watch Progress: {event.percentage}%
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-amber-50 rounded-lg p-4">
            <h4 className="text-xs font-semibold text-amber-900 mb-2">
              💡 How to Test
            </h4>
            <ul className="text-xs text-amber-800 space-y-1 list-disc list-inside">
              <li>Scroll through the slider to trigger onView events</li>
              <li>Click the dots to navigate and see events fire</li>
              <li>
                Each slide that comes into view triggers an onView callback
              </li>
              <li>
                onWatch events would track video progress (not yet implemented)
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive story demonstrating event callbacks. Scroll through the slider to see onView events being triggered. The event log shows which items come into view along with their type and timestamp.",
      },
    },
  },
};
