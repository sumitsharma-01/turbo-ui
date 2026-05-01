import React, { useState, useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import MobileHeader, { type MobileHeaderProps } from "./index";

const meta: Meta<typeof MobileHeader> = {
  title: "Components/MobileHeader",
  component: MobileHeader,
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#f5f5f5" },
        { name: "dark", value: "#1a1a1a" },
        { name: "transparent", value: "transparent" },
      ],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    headerWidget: {
      control: { type: "object" },
      description:
        "Header widget configuration with leftAction, rightActions, and theme",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    headerWidget: {
      leftAction: (
        <div className="flex items-center gap-2">
          <span>📍</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Gurugram</span>
            <span className="text-xs opacity-50 text-white">NCR, India</span>
          </div>
        </div>
      ),
      rightActions: [
        <button key="notification" className="text-lg">
          🔔
        </button>,
        <button key="menu" className="text-lg">
          ☰
        </button>,
      ],
      theme: "dark",
    },
  },
};

export const WithExampleData: Story = {
  args: {
    headerWidget: {
      leftAction: (
        <div
          className="flex items-center gap-2"
          onClick={() => console.log("Location clicked")}
        >
          <span>📍</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Gurgaon</span>
            <span className="text-xs opacity-50 text-white">M3M Mall</span>
          </div>
        </div>
      ),
      rightActions: [
        <div key="notification" className="relative">
          <button
            className="text-lg"
            onClick={() => console.log("Notification clicked")}
          >
            🔔
          </button>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
        </div>,
        <img
          key="profile"
          src="https://placehold.co/30"
          alt="John Doe"
          className="w-8 h-8 rounded-full cursor-pointer"
          onClick={() => console.log("Profile clicked")}
        />,
      ],
      theme: "dark",
    },
  },
};

export const WithCustomProfile: Story = {
  args: {
    headerWidget: {
      leftAction: (
        <div
          className="flex items-center gap-2"
          onClick={() => console.log("Location clicked")}
        >
          <span>📍</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-black">Mumbai</span>
            <span className="text-xs opacity-50 text-black">Bandra West</span>
          </div>
        </div>
      ),
      rightActions: [
        <div key="notification" className="relative">
          <button
            className="text-lg"
            onClick={() => console.log("Notification clicked")}
          >
            🔔
          </button>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
        </div>,
        <img
          key="profile"
          src="https://images.unsplash.com/photo-1494790108755-2616b612c6d4?w=150&h=150&fit=crop&crop=face"
          alt="Jane Smith"
          className="w-8 h-8 rounded-full cursor-pointer"
          onClick={() => console.log("Profile clicked")}
        />,
      ],
      theme: "light",
    },
  },
};

export const DarkMode: Story = {
  args: {
    headerWidget: {
      leftAction: (
        <div className="flex items-center gap-2">
          <span>📍</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Delhi</span>
            <span className="text-xs opacity-50 text-white">
              Connaught Place
            </span>
          </div>
        </div>
      ),
      rightActions: [
        <div key="notification" className="relative">
          <button className="text-lg">🔔</button>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
        </div>,
        <div
          key="profile"
          className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center"
        >
          <span className="text-xs text-white">AJ</span>
        </div>,
      ],
      theme: "dark",
    },
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

export const WithoutAvatar: Story = {
  args: {
    headerWidget: {
      leftAction: (
        <div className="flex items-center gap-2">
          <span>📍</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-black">Bangalore</span>
            <span className="text-xs opacity-50 text-black">Whitefield</span>
          </div>
        </div>
      ),
      rightActions: [
        <button key="notification" className="text-lg text-black">
          🔔
        </button>,
        <button key="menu" className="text-lg text-black">
          ☰
        </button>,
      ],
      theme: "light",
    },
  },
};

export const WithoutNotification: Story = {
  args: {
    headerWidget: {
      leftAction: (
        <div
          className="flex items-center gap-2"
          onClick={() => console.log("Location clicked")}
        >
          <span>📍</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Chennai</span>
            <span className="text-xs opacity-50 text-white">T. Nagar</span>
          </div>
        </div>
      ),
      rightActions: [
        <div
          key="profile"
          className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer"
          onClick={() => console.log("Profile clicked")}
        >
          <span className="text-xs text-white">RK</span>
        </div>,
      ],
      theme: "dark",
    },
  },
};

// JSON Playground Component
const JSONPlayground = () => {
  const defaultJSON = JSON.stringify(
    {
      theme: "dark",
      leftAction: {
        type: "location",
        city: "Mumbai",
        area: "Bandra West",
        onClick: "onClickLocation",
      },
      rightActions: [
        {
          type: "notification",
          hasNotification: true,
          onClick: "onClickNotification",
        },
        {
          type: "profile",
          name: "John Doe",
          imageSrc:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          onClick: "onClickProfile",
        },
      ],
    },
    null,
    2,
  );

  const [jsonInput, setJsonInput] = useState(defaultJSON);
  const [error, setError] = useState<string | null>(null);

  const parsedProps = useMemo(() => {
    try {
      const parsed = JSON.parse(jsonInput);
      setError(null);

      // Build headerWidget from parsed JSON
      const props: MobileHeaderProps = {
        headerWidget: {
          theme:
            parsed.theme === "light" || parsed.theme === "dark"
              ? parsed.theme
              : "dark",
          leftAction: parsed.leftAction ? (
            parsed.leftAction.type === "location" ? (
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => console.log("Location clicked")}
              >
                <span>📍</span>
                <div className="flex flex-col">
                  <span
                    className={`text-sm font-medium ${parsed.theme === "light" ? "text-black" : "text-white"}`}
                  >
                    {parsed.leftAction.city}
                  </span>
                  <span
                    className={`text-xs opacity-50 ${parsed.theme === "light" ? "text-black" : "text-white"}`}
                  >
                    {parsed.leftAction.area}
                  </span>
                </div>
              </div>
            ) : (
              <div>Custom Left Action</div>
            )
          ) : (
            <div>Default Left Action</div>
          ),
          rightActions: parsed.rightActions
            ? parsed.rightActions.map(
                (
                  action: {
                    type: string;
                    hasNotification?: boolean;
                    name?: string;
                    imageSrc?: string;
                  },
                  index: number,
                ) => {
                  if (action.type === "notification") {
                    return (
                      <div key={`notification-${index}`} className="relative">
                        <button
                          className="text-lg"
                          onClick={() => console.log("Notification clicked")}
                        >
                          🔔
                        </button>
                        {action.hasNotification && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                        )}
                      </div>
                    );
                  } else if (action.type === "profile") {
                    return action.imageSrc ? (
                      <img
                        key={`profile-${index}`}
                        src={action.imageSrc}
                        alt={action.name || "Profile"}
                        className="w-8 h-8 rounded-full cursor-pointer"
                        onClick={() => console.log("Profile clicked")}
                      />
                    ) : (
                      <div
                        key={`profile-${index}`}
                        className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer"
                        onClick={() => console.log("Profile clicked")}
                      >
                        <span className="text-xs text-white">
                          {action.name
                            ? action.name
                                .split(" ")
                                .map((n: string) => n[0])
                                .join("")
                            : "U"}
                        </span>
                      </div>
                    );
                  } else {
                    return (
                      <button key={`action-${index}`} className="text-lg">
                        •
                      </button>
                    );
                  }
                },
              )
            : [],
        },
      };

      return props;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON");
      return {
        headerWidget: {
          leftAction: <div>Error</div>,
          rightActions: [],
          theme: "dark" as const,
        },
      };
    }
  }, [jsonInput]);

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-900">
          Mobile Header JSON Playground
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* JSON Input */}
          <div className="space-y-4">
            <div>
              <label
                htmlFor="json-input"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                JSON Configuration
              </label>
              <textarea
                id="json-input"
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter JSON configuration..."
              />
            </div>

            {error && (
              <div className="p-3 bg-red-100 border border-red-300 rounded-lg">
                <p className="text-red-700 text-sm">
                  <strong>JSON Error:</strong> {error}
                </p>
              </div>
            )}

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="text-sm font-medium text-blue-900 mb-2">
                Available Properties:
              </h3>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>
                  <code>theme</code>: "light" | "dark"
                </li>
                <li>
                  <code>leftAction</code>:{" "}
                  {`{ type: "location", city: string, area: string }`}
                </li>
                <li>
                  <code>rightActions</code>: Array of objects:
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>
                      • {`{ type: "notification", hasNotification: boolean }`}
                    </li>
                    <li>
                      • {`{ type: "profile", name: string, imageSrc?: string }`}
                    </li>
                  </ul>
                </li>
              </ul>
              <div className="mt-3 p-2 bg-blue-100 rounded text-xs">
                <strong>Note:</strong> This playground converts the simplified
                JSON structure into the proper <code>headerWidget</code> format
                that MobileHeader expects.
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Preview
              </h3>
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                {/* Dark Theme Preview */}
                <div className="bg-gray-900 p-4">
                  <p className="text-white text-xs mb-2 opacity-75">
                    Dark Background
                  </p>
                  {parsedProps.headerWidget && (
                    <MobileHeader {...parsedProps} />
                  )}
                </div>

                {/* Light Theme Preview */}
                <div className="bg-gray-100 p-4">
                  <p className="text-gray-600 text-xs mb-2">Light Background</p>
                  {parsedProps.headerWidget && (
                    <MobileHeader {...parsedProps} />
                  )}
                </div>
              </div>
            </div>

            {/* Current Props Display */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Generated headerWidget Props
              </h3>
              <pre className="bg-gray-100 p-3 rounded-lg text-xs overflow-auto max-h-64 border">
                {JSON.stringify(
                  {
                    headerWidget: {
                      theme: parsedProps.headerWidget?.theme,
                      leftAction: parsedProps.headerWidget?.leftAction
                        ? "[React Element]"
                        : null,
                      rightActions: parsedProps.headerWidget?.rightActions
                        ? `[${parsedProps.headerWidget.rightActions.length} React Elements]`
                        : "[]",
                    },
                  },
                  null,
                  2,
                )}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const JSONPlaygroundStory: Story = {
  name: "JSON Playground",
  render: () => <JSONPlayground />,
  parameters: {
    layout: "fullscreen",
    backgrounds: { default: "transparent" },
    docs: {
      description: {
        story:
          "Interactive JSON playground where you can modify the mobile header configuration by editing JSON directly. The component will update in real-time as you change the JSON input.",
      },
    },
  },
};
