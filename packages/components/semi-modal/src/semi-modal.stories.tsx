import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import SemiModal from "./index";
import type { SemiModalProps, ButtonProps } from "./types";

const meta: Meta<typeof SemiModal> = {
  title: "Components/SemiModal",
  component: SemiModal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A semi-modal component built on BottomSheetCore that slides up from the bottom. The modal has a max height of 90vh, automatically adjusting to content. When content exceeds this limit, only the content slot becomes scrollable.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: { type: "boolean" },
      description: "Controls the visibility of the semi-modal",
    },
    title: {
      control: { type: "text" },
      description: "Main title text",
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
    contentSlotMaxHeight: {
      control: { type: "text" },
      description:
        "⚠️ DEPRECATED: This prop is no longer used and will be ignored. The modal now automatically handles height with a max of 90vh. Keep for backward compatibility only.",
      table: {
        type: { summary: "number | string" },
        defaultValue: { summary: "undefined (deprecated)" },
      },
      if: { arg: "showDeprecated", truthy: true },
    },
    contentSlot: {
      control: false,
      description:
        "Custom React node to render as scrollable content. The modal has a max height of 90vh, and if content exceeds this, only the content slot becomes scrollable.",
      table: {
        type: { summary: "React.ReactNode" },
      },
    },
    showDragHandle: {
      control: { type: "boolean" },
      description: "Show the grey drag handle indicator at the top",
      table: {
        defaultValue: { summary: "false" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper component for controlling state
const InteractiveSemiModal = (args: SemiModalProps) => {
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
    <div className="p-4 min-h-screen bg-gray-50">
      <div className="mx-auto space-y-4" style={{ maxWidth: "360px" }}>
        <h1 className="text-2xl font-bold text-center">Semi Modal Demo</h1>
        <p className="text-gray-600 text-center">
          Click the button below to open the semi-modal
        </p>
        <div className="text-center">
          <button
            onClick={() => setIsOpen(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Open Semi Modal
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
      <SemiModal
        {...enhancedArgs}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    title: "Stay on track with reminders and alerts",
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

export const WithDragHandle: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    title: "Choose a time slot",
    description:
      "Choose a time slot and we'll send our expert to your location in just 10 minutes!",
    showDragHandle: true,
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

export const WithContentSlot: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    title: "Choose your car inspection slot",
    description:
      "Select a convenient time. Scroll to see all available time slots",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/08/18/e9b6972c-277a-4f6d-9b45-51971e09ff7eFrame%202147231113%281%29.png",
      alt: "Car inspection service",
    },
    showDragHandle: true,
    contentSlot: (
      <div className="px-3 py-3 space-y-2">
        <div className="text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">
          Available Time Slots
        </div>
        {[
          {
            time: "9:00 AM - 11:00 AM",
            slots: "3 slots left",
            available: true,
          },
          {
            time: "11:00 AM - 1:00 PM",
            slots: "5 slots left",
            available: true,
          },
          { time: "1:00 PM - 3:00 PM", slots: "2 slots left", available: true },
          {
            time: "3:00 PM - 5:00 PM",
            slots: "Fully booked",
            available: false,
          },
          { time: "5:00 PM - 7:00 PM", slots: "4 slots left", available: true },
          { time: "7:00 PM - 9:00 PM", slots: "1 slot left", available: true },
        ].map((slot, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition-colors ${
              slot.available
                ? "border-gray-200 bg-white hover:bg-blue-50 hover:border-blue-300"
                : "border-gray-100 bg-gray-50 cursor-not-allowed opacity-60"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  slot.available ? "bg-blue-100" : "bg-gray-200"
                }`}
              >
                <span className="text-base">
                  {slot.available ? "🕒" : "❌"}
                </span>
              </div>
              <div>
                <p className="font-medium text-xs text-gray-900">{slot.time}</p>
                <p
                  className={`text-2xs ${
                    slot.available ? "text-green-600" : "text-gray-500"
                  }`}
                >
                  {slot.slots}
                </p>
              </div>
            </div>
            {slot.available && (
              <input
                type="radio"
                name="timeslot"
                className="w-3.5 h-3.5 text-blue-600"
              />
            )}
          </div>
        ))}
      </div>
    ),
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Confirm Booking",
          type: "PRIMARY",
        },
        {
          text: "Cancel",
          type: "SECONDARY",
        },
      ],
    },
  },
};

export const WithErrorMessage: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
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

export const WithPaymentMethods: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    title: "Choose your payment method",
    description: "Select a payment method to complete your purchase",
    contentSlot: (
      <div className="px-3 py-4 space-y-3">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-semibold">💳</span>
            </div>
            <div>
              <p className="font-medium text-sm">Credit Card</p>
              <p className="text-xs text-gray-500">Visa, Mastercard, Amex</p>
            </div>
          </div>
          <input type="radio" name="payment" className="w-4 h-4" />
        </div>
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold">🏦</span>
            </div>
            <div>
              <p className="font-medium text-sm">Net Banking</p>
              <p className="text-xs text-gray-500">All major banks</p>
            </div>
          </div>
          <input type="radio" name="payment" className="w-4 h-4" />
        </div>
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-semibold">📱</span>
            </div>
            <div>
              <p className="font-medium text-sm">UPI</p>
              <p className="text-xs text-gray-500">Pay using UPI apps</p>
            </div>
          </div>
          <input type="radio" name="payment" className="w-4 h-4" />
        </div>
      </div>
    ),
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Continue to Payment",
          type: "PRIMARY",
        },
        {
          text: "Cancel",
          type: "SECONDARY",
        },
      ],
    },
  },
};

export const WithFeedbackForm: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    title: "Add your feedback",
    description: "Help us improve by sharing your thoughts",
    contentSlot: (
      <div className="px-3 py-4">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="text-2xl hover:scale-110 transition-transform"
                >
                  ⭐
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your feedback
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Tell us what you think..."
            />
          </div>
        </form>
      </div>
    ),
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Submit Feedback",
          type: "PRIMARY",
        },
      ],
    },
  },
};

export const WithCitySelection: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    title: "Select your city",
    description: "Scroll to see more cities",
    contentSlot: (
      <div className="space-y-0">
        {[
          "Mumbai",
          "Delhi",
          "Bangalore",
          "Hyderabad",
          "Chennai",
          "Kolkata",
          "Pune",
          "Ahmedabad",
          "Jaipur",
          "Lucknow",
          "Kanpur",
          "Nagpur",
          "Indore",
          "Thane",
          "Bhopal",
          "Visakhapatnam",
          "Patna",
          "Vadodara",
          "Ghaziabad",
          "Ludhiana",
        ].map((city) => (
          <div
            key={city}
            className="py-3 px-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50"
          >
            <p className="text-sm font-medium text-gray-900">{city}</p>
          </div>
        ))}
      </div>
    ),
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Confirm Selection",
          type: "PRIMARY",
        },
      ],
    },
  },
};

export const WithTermsAndConditions: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    title: "Terms and Conditions",
    description: "Scroll to read the full content",
    contentSlot: (
      <div className="px-3 space-y-3 text-sm text-gray-700">
        <p>
          <strong>1. Introduction</strong>
        </p>
        <p>
          Welcome to our service. By accessing or using our service, you agree
          to be bound by these terms and conditions.
        </p>
        <p>
          <strong>2. User Responsibilities</strong>
        </p>
        <p>
          You are responsible for maintaining the confidentiality of your
          account and password. You agree to accept responsibility for all
          activities that occur under your account.
        </p>
        <p>
          <strong>3. Privacy Policy</strong>
        </p>
        <p>
          We respect your privacy and are committed to protecting your personal
          data. Please refer to our Privacy Policy for more information about
          how we collect, use, and share your information.
        </p>
        <p>
          <strong>4. Service Modifications</strong>
        </p>
        <p>
          We reserve the right to modify or discontinue, temporarily or
          permanently, the service with or without notice. You agree that we
          shall not be liable to you or to any third party for any modification,
          suspension, or discontinuance of the service.
        </p>
        <p>
          <strong>5. Limitation of Liability</strong>
        </p>
        <p>
          In no event shall we be liable for any indirect, incidental, special,
          consequential or punitive damages, including without limitation, loss
          of profits, data, use, goodwill, or other intangible losses.
        </p>
        <p>
          <strong>6. Governing Law</strong>
        </p>
        <p>
          These terms shall be governed and construed in accordance with the
          laws of the jurisdiction, without regard to its conflict of law
          provisions.
        </p>
        <p>
          <strong>7. Contact Information</strong>
        </p>
        <p>
          If you have any questions about these Terms, please contact us at
          support@example.com.
        </p>
        <p>
          You are responsible for maintaining the confidentiality of your
          account and password. You agree to accept responsibility for all
          activities that occur under your account.
        </p>
        <p>
          <strong>8. Additional Terms</strong>
        </p>
        <p>
          We respect your privacy and are committed to protecting your personal
          data. Please refer to our Privacy Policy for more information about
          how we collect, use, and share your information.
        </p>
        <p>
          <strong>9. Service Modifications</strong>
        </p>
        <p>
          We reserve the right to modify or discontinue, temporarily or
          permanently, the service with or without notice. You agree that we
          shall not be liable to you or to any third party for any modification,
          suspension, or discontinuance of the service.
        </p>
        <p>
          <strong>10. Final Terms</strong>
        </p>
        <p>
          In no event shall we be liable for any indirect, incidental, special,
          consequential or punitive damages, including without limitation, loss
          of profits, data, use, goodwill, or other intangible losses.
        </p>
      </div>
    ),
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "I Accept",
          type: "PRIMARY",
        },
        {
          text: "Decline",
          type: "SECONDARY",
        },
      ],
    },
  },
};

export const MediaOnlyWithRoundedCorners: Story = {
  render: (args) => <InteractiveSemiModal {...args} />,
  args: {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/08/18/e9b6972c-277a-4f6d-9b45-51971e09ff7eFrame%202147231113%281%29.png",
      alt: "Car inspection service",
    },
    ctaFooter: {
      align: "vertical",
      buttons: [
        {
          text: "Get Started",
          type: "PRIMARY",
        },
        {
          text: "Maybe Later",
          type: "SECONDARY",
        },
      ],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates media with rounded top corners (rounded-t-3xl) when no title, subtitle, or description is present.",
      },
    },
  },
};
