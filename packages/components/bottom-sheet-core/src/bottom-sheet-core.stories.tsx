import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import BottomSheetCore from "./index";
import type { BottomSheetCoreProps } from "./types";

const meta: Meta<typeof BottomSheetCore> = {
  title: "Components/BottomSheetCore",
  component: BottomSheetCore,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Low-level bottom sheet container that handles portal, overlay, animations and scroll lock. Compose any content via children.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: { type: "boolean" },
      description: "Controls the visibility of the bottom sheet",
    },
    id: {
      control: { type: "text" },
      description: "Portal container id",
    },
    className: {
      control: { type: "text" },
      description: "Class applied to the sheet content container",
    },
    overlayClassName: {
      control: { type: "text" },
      description: "Class applied to the overlay root",
    },
    closeOnOverlayClick: {
      control: { type: "boolean" },
      description: "Clicking backdrop closes the sheet",
    },
    preventScroll: {
      control: { type: "boolean" },
      description: "Locks body scroll when open",
    },
    onAnimationEnd: {
      table: { disable: true },
      description: "Callback fired after close animation completes",
    },
    backDropComponent: {
      table: { disable: true },
      description: "Custom backdrop component to replace the default backdrop",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper component for controlling state
const InteractiveBottomSheetCore = (args: BottomSheetCoreProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [actionLog, setActionLog] = useState<string[]>([]);

  const handleClose = () => setIsOpen(false);

  // Provide a sensible default child layout similar to BottomSheet stories
  const DefaultChildren = (
    <div className="px-4 pt-6 pb-8">
      <div className="mx-auto" style={{ maxWidth: "360px" }}>
        <h3 className="text-[21px] leading-7 font-semibold text-neutral-900">
          Stay on track with
        </h3>
        <h4 className="mt-1 text-base text-neutral-700">
          reminders and alerts
        </h4>
        <p className="mt-3 text-sm text-neutral-600">
          Get timely notification for all your activities and stay on top of
          things
        </p>

        <div className="mt-5 space-y-2">
          <button
            onClick={() => {
              setActionLog((prev) => [...prev, "Clicked: Primary Button"]);
              setIsOpen(false);
            }}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Primary Button
          </button>
          <button
            onClick={() => {
              setActionLog((prev) => [...prev, "Clicked: Secondary Button"]);
              setIsOpen(false);
            }}
            className="w-full px-4 py-3 bg-white text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Secondary Button
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      <div className="mx-auto space-y-4" style={{ maxWidth: "360px" }}>
        <h1 className="text-2xl font-bold text-center">
          Bottom Sheet Core Demo
        </h1>
        <p className="text-gray-600 text-center">
          Click the button below to open the bottom sheet
        </p>
        <div className="text-center">
          <button
            onClick={() => setIsOpen(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Open Bottom Sheet
          </button>
        </div>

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

      <BottomSheetCore {...args} isOpen={isOpen} onClose={handleClose}>
        {args.children ?? DefaultChildren}
      </BottomSheetCore>
    </div>
  );
};

export const Default: Story = {
  render: (args) => <InteractiveBottomSheetCore {...args} />,
  args: {
    id: "bottom-sheet-core-portal",
    closeOnOverlayClick: true,
    preventScroll: true,
    className: "bg-white rounded-t-2xl max-h-[90vh] overflow-y-auto",
  },
};

export const WithHorizontalButtons: Story = {
  render: (args) => (
    <InteractiveBottomSheetCore
      {...args}
      children={
        <div className="px-4 pt-6 pb-8">
          <div className="mx-auto" style={{ maxWidth: "360px" }}>
            <h3 className="text-[21px] leading-7 font-semibold text-neutral-900">
              Choose a time slot
            </h3>
            <p className="mt-3 text-sm text-neutral-600">
              Choose a time slot and we'll send our expert to your location in
              just 10 minutes!
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Primary Button
              </button>
              <button className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Primary Button
              </button>
            </div>
          </div>
        </div>
      }
    />
  ),
};

export const SimpleMessage: Story = {
  render: (args) => (
    <InteractiveBottomSheetCore
      {...args}
      children={
        <div className="px-4 pt-6 pb-8">
          <div className="mx-auto" style={{ maxWidth: "360px" }}>
            <h3 className="text-[21px] leading-7 font-semibold text-neutral-900">
              Download app
            </h3>
            <p className="mt-3 text-sm text-neutral-600">
              Get the best experience with our mobile app
            </p>
            <div className="mt-5">
              <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Download app
              </button>
            </div>
          </div>
        </div>
      }
    />
  ),
};

export const CloseOnOverlayDisabled: Story = {
  render: (args) => <InteractiveBottomSheetCore {...args} />,
  args: {
    closeOnOverlayClick: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Disables closing when clicking on the backdrop.",
      },
    },
  },
};

export const LongContent: Story = {
  render: (args) => (
    <InteractiveBottomSheetCore
      {...args}
      children={
        <div className="px-4 pt-6 pb-8">
          <div className="mx-auto" style={{ maxWidth: "360px" }}>
            <h3 className="text-[21px] leading-7 font-semibold text-neutral-900">
              Terms and Conditions
            </h3>
            <div className="mt-3 space-y-3 text-sm text-neutral-600">
              {Array.from({ length: 20 }).map((_, i) => (
                <p key={i}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              ))}
            </div>
            <div className="mt-5">
              <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                I Agree
              </button>
            </div>
          </div>
        </div>
      }
    />
  ),
};

export const WithoutPreventScroll: Story = {
  render: (args) => <InteractiveBottomSheetCore {...args} />,
  args: {
    preventScroll: false,
  },
};

export const WithCustomId: Story = {
  render: (args) => <InteractiveBottomSheetCore {...args} />,
  args: {
    id: "bottom-sheet-core-story-portal",
  },
};

export const WithAnimationEnd: Story = {
  render: (args) => (
    <InteractiveBottomSheetCore
      {...args}
      onAnimationEnd={() => {
        // This callback is provided to BottomSheetCore in the args
        // The Interactive wrapper does not need to handle it.
      }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Provides an onAnimationEnd callback which fires after the close animation completes.",
      },
    },
  },
};

export const DarkTheme: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const handleClose = () => setIsOpen(false);

    return (
      <div className="p-4 min-h-screen bg-gray-50">
        <div className="mx-auto space-y-4" style={{ maxWidth: "360px" }}>
          <h1 className="text-2xl font-bold text-center">Dark Theme Demo</h1>
          <div className="text-center">
            <button
              onClick={() => setIsOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Open Dark Bottom Sheet
            </button>
          </div>
        </div>

        <BottomSheetCore
          {...args}
          isOpen={isOpen}
          onClose={handleClose}
          className="bg-gray-900 rounded-t-lg max-h-[80vh] overflow-y-auto"
        >
          <div className="px-4 pt-6 pb-8">
            <div className="mx-auto" style={{ maxWidth: "360px" }}>
              <h3 className="text-[21px] leading-7 font-semibold text-white">
                Dark Theme Bottom Sheet
              </h3>
              <p className="mt-3 text-sm text-gray-300">
                This demonstrates how you can customize the appearance using the
                className prop.
              </p>
              <div className="mt-5 space-y-2">
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Primary Button
                </button>
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-gray-700 text-white border border-gray-600 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Secondary Button
                </button>
              </div>
            </div>
          </div>
        </BottomSheetCore>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates dark theme styling using custom className.",
      },
    },
  },
};

export const FullHeight: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const handleClose = () => setIsOpen(false);

    return (
      <div className="p-4 min-h-screen bg-gray-50">
        <div className="mx-auto space-y-4" style={{ maxWidth: "360px" }}>
          <h1 className="text-2xl font-bold text-center">Full Height Demo</h1>
          <div className="text-center">
            <button
              onClick={() => setIsOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Open Full Height Sheet
            </button>
          </div>
        </div>

        <BottomSheetCore
          {...args}
          isOpen={isOpen}
          onClose={handleClose}
          className="bg-white rounded-none h-full"
        >
          <div className="px-4 pt-6 pb-8 h-full flex flex-col">
            <div className="mx-auto flex-1" style={{ maxWidth: "360px" }}>
              <h3 className="text-[21px] leading-7 font-semibold text-neutral-900">
                Full Height Bottom Sheet
              </h3>
              <p className="mt-3 text-sm text-neutral-600">
                This bottom sheet takes up the full height of the screen.
              </p>
              <div className="mt-5 flex-1 flex items-end">
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </BottomSheetCore>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates full-height styling with no rounded corners.",
      },
    },
  },
};

export const CustomStyling: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const handleClose = () => setIsOpen(false);

    return (
      <div className="p-4 min-h-screen bg-gray-50">
        <div className="mx-auto space-y-4" style={{ maxWidth: "360px" }}>
          <h1 className="text-2xl font-bold text-center">
            Custom Styling Demo
          </h1>
          <div className="text-center">
            <button
              onClick={() => setIsOpen(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Open Custom Styled Sheet
            </button>
          </div>
        </div>

        <BottomSheetCore
          {...args}
          isOpen={isOpen}
          onClose={handleClose}
          className="bg-gradient-to-b from-blue-50 to-white rounded-t-3xl max-h-[85vh] overflow-y-auto border-t-4 border-blue-500"
        >
          <div className="px-6 pt-8 pb-8">
            <div className="mx-auto" style={{ maxWidth: "360px" }}>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-[21px] leading-7 font-semibold text-neutral-900">
                  Custom Styled Bottom Sheet
                </h3>
                <p className="mt-3 text-sm text-neutral-600">
                  This shows how flexible the component is with custom styling
                  including gradients, borders, and custom spacing.
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
                >
                  Get Started
                </button>
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-white text-blue-700 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </BottomSheetCore>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates advanced custom styling with gradients, custom borders, and spacing.",
      },
    },
  },
};

export const WithImageBackdrop: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const handleClose = () => setIsOpen(false);

    // Custom backdrop component with image
    const imageBackdrop = (
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
        }}
        onClick={handleClose}
      />
    );

    return (
      <div className="relative min-h-screen">
        {/* Content overlay */}
        <div className="relative z-10 p-4 min-h-screen flex items-center justify-center">
          <div className="mx-auto space-y-4" style={{ maxWidth: "360px" }}>
            <h1 className="text-2xl font-bold text-center text-white drop-shadow-lg">
              Mountain View Bottom Sheet
            </h1>
            <p className="text-white/90 text-center drop-shadow-md">
              Experience the bottom sheet with a beautiful mountain backdrop
            </p>
            <div className="text-center">
              <button
                onClick={() => setIsOpen(true)}
                className="px-6 py-3 bg-white/90 backdrop-blur-sm text-gray-900 rounded-lg hover:bg-white transition-colors shadow-lg"
              >
                Open Bottom Sheet
              </button>
            </div>
          </div>
        </div>

        <BottomSheetCore
          {...args}
          isOpen={isOpen}
          onClose={handleClose}
          className="bg-white/95 backdrop-blur-md rounded-t-2xl max-h-[90vh] overflow-y-auto border-t border-white/20"
          backDropComponent={imageBackdrop}
        >
          <div className="px-6 pt-8 pb-8 bg-white">
            <div className="mx-auto" style={{ maxWidth: "360px" }}>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-[21px] leading-7 font-semibold text-gray-900">
                  Beautiful Mountain View
                </h3>
                <p className="mt-3 text-sm text-gray-600">
                  This bottom sheet demonstrates how it works with rich visual
                  backgrounds using the backDropComponent prop. The backdrop
                  blur effect creates a beautiful glass-morphism appearance.
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
                >
                  Explore More
                </button>
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-white text-blue-700 border-2 border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  Learn About This View
                </button>
              </div>
            </div>
          </div>
        </BottomSheetCore>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the bottom sheet with a custom backdrop component prop, showcasing how to use rich visual backgrounds with the backDropComponent prop.",
      },
    },
  },
};
