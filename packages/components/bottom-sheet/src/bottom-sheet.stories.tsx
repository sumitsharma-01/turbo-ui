import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import BottomSheet from "./index";
import type { BottomSheetProps, ButtonProps } from "./types";

const meta: Meta<typeof BottomSheet> = {
  title: "Components/BottomSheet",
  component: BottomSheet,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A modal bottom sheet component that slides up from the bottom of the screen with smooth animations.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: { type: "boolean" },
      description: "Controls the visibility of the bottom sheet",
    },
    title: {
      control: { type: "text" },
      description: "Main title text",
    },
    subTitle: {
      control: { type: "text" },
      description: "Subtitle text",
    },
    description: {
      control: { type: "text" },
      description: "Description text",
    },
    media: {
      control: { type: "object" },
      description: "Media object with url and optional alt text",
    },
    ctaFooter: {
      control: { type: "object" },
      description: "Call-to-action footer with buttons",
    },
    errorText: {
      control: { type: "text" },
      description: "Error message text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample content for background scrolling test
const sampleCards = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Card ${i + 1}`,
  description: `This is a sample card to demonstrate background scrolling behavior when the bottom sheet is open. Card number ${i + 1}.`,
}));

// Interactive wrapper component for controlling state
const InteractiveBottomSheet = (args: BottomSheetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [actionLog, setActionLog] = useState<string[]>([]);

  const handleButtonClick = (buttonText: string) => {
    setActionLog((prev) => [...prev, `Clicked: ${buttonText}`]);
    setIsOpen(false);
  };

  // Create enhanced args with proper button handlers
  const enhancedArgs = {
    ...args,
    ctaFooter: args.ctaFooter
      ? {
          ...args.ctaFooter,
          buttons: args.ctaFooter.buttons?.map((button: ButtonProps) => ({
            ...button,
            onClick: () => handleButtonClick(button.text),
          })),
        }
      : undefined,
  };

  return (
    <div className="p-4 bg-gray-50">
      <div className="mx-auto space-y-4" style={{ maxWidth: "360px" }}>
        <div className="sticky top-0 z-10 bg-gray-50 py-4">
          <h1 className="text-2xl font-bold text-center">Bottom Sheet Demo</h1>
          <p className="text-gray-600 text-center text-sm mt-2">
            Scroll down to see more content. Open the bottom sheet to test
            scroll prevention.
          </p>
          <div className="text-center mt-4">
            <button
              onClick={() => setIsOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Open Bottom Sheet
            </button>
          </div>

          {/* Action log */}
          {actionLog.length > 0 && (
            <div className="mt-4 p-3 bg-white rounded-lg shadow">
              <h3 className="font-medium text-sm text-gray-900 mb-2">
                Action Log:
              </h3>
              <div className="space-y-1">
                {actionLog.slice(-3).map((action, index) => (
                  <p key={index} className="text-xs text-gray-600">
                    {action}
                  </p>
                ))}
              </div>
              <button
                onClick={() => setActionLog([])}
                className="mt-2 text-xs text-blue-600 hover:text-blue-700"
              >
                Clear log
              </button>
            </div>
          )}
        </div>

        {/* Background content for scroll testing */}
        <div className="space-y-4 pt-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Background Content (Scroll Test)
          </h2>
          <p className="text-sm text-gray-500">
            Try scrolling this content when the bottom sheet is open - it should
            be prevented.
          </p>
          {sampleCards.map((card) => (
            <div
              key={card.id}
              className="p-4 bg-white rounded-xl shadow-sm border border-gray-100"
            >
              <h3 className="font-semibold text-gray-900">{card.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{card.description}</p>
              <div className="mt-3 flex gap-2">
                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                  Tag {card.id}
                </span>
                <span className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full">
                  Sample
                </span>
              </div>
            </div>
          ))}
          <div className="py-8 text-center text-gray-400 text-sm">
            — End of content —
          </div>
        </div>
      </div>
      <BottomSheet
        {...enhancedArgs}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <InteractiveBottomSheet {...args} />,
  args: {
    title: "Stay on track with",
    subTitle: "reminders and alerts",
    description:
      "Get timely notification for all your activities and stay on top of things",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/08/18/e9b6972c-277a-4f6d-9b45-51971e09ff7eFrame%202147231113%281%29.png",
    },
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "My current location",
          type: "SECONDARY",
        },
        {
          text: "Select manually",
          type: "PRIMARY",
        },
      ],
    },
  },
};

export const WithHorizontalButtons: Story = {
  render: (args) => <InteractiveBottomSheet {...args} />,
  args: {
    title: "Choose a time slot",
    description:
      "Choose a time slot and we'll send our expert to your location in just 10 minutes!",
    ctaFooter: {
      align: "horizontal",
      buttons: [
        {
          text: "Primary Button",
          type: "PRIMARY",
        },
        {
          text: "Primary Button",
          type: "PRIMARY",
        },
      ],
    },
  },
};

export const SimpleMessage: Story = {
  render: (args) => <InteractiveBottomSheet {...args} />,
  args: {
    title: "Download app",
    description: "Get the best experience with our mobile app",
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Download app",
          type: "PRIMARY",
        },
      ],
    },
  },
};

export const WithoutMedia: Story = {
  render: (args) => <InteractiveBottomSheet {...args} />,
  args: {
    title: "Title size 21 pixels",
    subTitle: "Title 02",
    description:
      "Choose a time slot and we'll send our expert to your location in just 10 minutes!",
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "My current location",
          type: "SECONDARY",
        },
        {
          text: "Select manually",
          type: "PRIMARY",
        },
      ],
    },
  },
};

export const SingleAction: Story = {
  render: (args) => <InteractiveBottomSheet {...args} />,
  args: {
    title: "Single Action",
    description:
      "This bottom sheet demonstrates a single action use case with close button always visible",
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Continue",
          type: "PRIMARY",
        },
      ],
    },
  },
};

export const WithErrorMessage: Story = {
  render: (args) => <InteractiveBottomSheet {...args} />,
  args: {
    title: "Something went wrong",
    description: "We encountered an issue while processing your request.",
    errorText:
      "Network connection failed. Please check your internet connection and try again.",
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Try Again",
          type: "PRIMARY",
          disabled: true,
        },
        {
          text: "Cancel",
          type: "SECONDARY",
        },
      ],
    },
  },
};
