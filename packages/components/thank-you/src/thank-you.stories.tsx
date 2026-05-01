import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import ThankYouDialog from "./index";

const meta: Meta<typeof ThankYouDialog> = {
  title: "Components/ThankYouWidget",
  component: ThankYouDialog,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const DialogWrapper = (args: React.ComponentProps<typeof ThankYouDialog>) => {
  const [isOpen, setIsOpen] = useState(args.isOpen ?? false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Open Dialog
      </button>
      <ThankYouDialog
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};

export const PositiveDefault: Story = {
  render: (args) => <DialogWrapper {...args} />,
  args: {
    variant: "positive",
    data: {
      positive: {
        title: "That's awesome!",
        description:
          "Thanks for loving the experience. Would you like to share your review on Google?",
        cta: {
          text: "Share on Google",
        },
      },
    },
  },
};

export const NegativeDefault: Story = {
  render: (args) => <DialogWrapper {...args} />,
  args: {
    variant: "negative",
    data: {
      negative: {
        title: "Thankyou for your response!",
        description:
          "Thank you! Your feedback is valuable to us and helps us improve your experience.",
        cta: {
          text: "Thanks",
        },
      },
    },
  },
};

export const PositiveWithMedia: Story = {
  render: (args) => <DialogWrapper {...args} />,
  args: {
    variant: "positive",
    data: {
      positive: {
        title: "That's awesome!",
        description:
          "Thanks for loving the experience. Would you like to share your review on Google?",
        media: {
          id: "94872281-289e-46aa-a5b3-d8aec6faf6fa",
          alt: "celeb",
          url: "https://static-cdn.cars24.com/qa/cms/2026/02/04/eb4ee336-d00f-4d98-9e01-c6cb1a93bd5f%F0%9F%8E%89.png",
          lazy: true,
        },
        cta: {
          text: "Thanks",
        },
      },
    },
  },
};

export const NegativeWithMedia: Story = {
  render: (args) => <DialogWrapper {...args} />,
  args: {
    variant: "negative",
    data: {
      negative: {
        title: "Thankyou for your response!",
        description:
          "Thank you! Your feedback is valuable to us and helps us improve your experience.",
        media: {
          id: "fa574670-6a93-4509-8747-d07a86de963d",
          alt: "check",
          url: "https://static-cdn.cars24.com/qa/cms/2026/02/04/cfd115ac-d8f6-4529-9d47-72acd7f69a78Check%20image.png",
          lazy: true,
        },
        cta: {
          text: "Thanks",
        },
      },
    },
  },
};

export const WithoutCta: Story = {
  render: (args) => <DialogWrapper {...args} />,
  args: {
    variant: "positive",
    data: {
      positive: {
        title: "That's awesome!",
        description: "Thanks for your feedback.",
        media: {
          id: "94872281-289e-46aa-a5b3-d8aec6faf6fa",
          alt: "celeb",
          url: "https://static-cdn.cars24.com/qa/cms/2026/02/04/eb4ee336-d00f-4d98-9e01-c6cb1a93bd5f%F0%9F%8E%89.png",
          lazy: true,
        },
      },
    },
  },
};
