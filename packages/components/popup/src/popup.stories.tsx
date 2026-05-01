import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import Popup from "./index";
import type { PopupProps, CtaButtonConfig } from "./types";

const meta: Meta<typeof Popup> = {
  title: "Components/Popup",
  component: Popup,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A desktop centered popup component with support for vertical, horizontal, and image-outside layouts across sm/md/lg/xl sizes.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: { control: { type: "boolean" } },
    orientation: {
      control: { type: "select" },
      options: ["vertical", "horizontal", "image-outside"],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg", "xl"],
    },
    header: { control: { type: "boolean" } },
    showScrollBar: { control: { type: "boolean" } },
    title: { control: { type: "text" } },
    subTitle: { control: { type: "text" } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SampleImage = () => (
  <div className="w-full h-full min-h-[190px] p-100 bg-linear-to-br from-blue-100 to-purple-100 flex items-center justify-center">
    <p className="text-purple-500 text-sm font-medium">Image Placeholder</p>
  </div>
);

const SampleContent = () => (
  <div className="space-y-120">
    <p className="text-sm text-slate-500">
      This is sample content inside the popup. You can pass any React node as
      the content slot.
    </p>
    <div className="p-120 bg-slate-50 rounded-80">
      <p className="text-xs text-slate-400">Nested content block</p>
    </div>
  </div>
);

const LongContent = () => (
  <div className="space-y-120">
    {Array.from({ length: 15 }, (_, i) => (
      <div key={i} className="p-120 bg-slate-50 rounded-80">
        <p className="text-sm text-slate-500 font-medium">Item {i + 1}</p>
        <p className="text-xs text-slate-400 mt-40">
          Scrollable content item to demonstrate overflow behavior.
        </p>
      </div>
    ))}
  </div>
);

const defaultCtaFooter = {
  align: "horizontal" as const,
  buttons: [
    { text: "Primary Button", variant: "primary" as const },
    { text: "Secondary Button", variant: "secondary" as const },
  ],
};

const defaultArgs: Partial<PopupProps> = {
  title: "Heading 28px",
  subTitle: "Sub heading 12px",
  orientation: "vertical",
  size: "xl",
  image: <SampleImage />,
  content: <SampleContent />,
  ctaFooter: defaultCtaFooter,
};

const PopupStory = (args: PopupProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const enhancedArgs = {
    ...args,
    ctaFooter: args.ctaFooter
      ? {
          ...args.ctaFooter,
          buttons: args.ctaFooter.buttons?.map((button: CtaButtonConfig) => ({
            ...button,
            onClick: () => setIsOpen(false),
          })),
        }
      : undefined,
  };

  return (
    <div className="p-200 bg-slate-50 min-h-screen flex items-center justify-center">
      <button
        onClick={() => setIsOpen(true)}
        className="px-200 py-120 bg-brand-blue-300 text-white rounded-80 cursor-pointer"
      >
        Open Popup
      </button>
      <Popup
        {...enhancedArgs}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs },
};

export const Horizontal: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs, orientation: "horizontal" },
};

export const ImageOutside: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs, orientation: "image-outside" },
};

export const SizeSmall: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs, size: "sm" },
};

export const SizeMedium: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs, size: "md" },
};

export const SizeLarge: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs, size: "lg" },
};

export const WithoutImage: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs, image: undefined },
};

export const WithoutHeader: Story = {
  render: (args) => <PopupStory {...args} />,
  args: { ...defaultArgs, header: false },
};

export const ScrollableContent: Story = {
  render: (args) => <PopupStory {...args} />,
  args: {
    ...defaultArgs,
    title: "Scrollable Content",
    subTitle: "Scroll down to see more",
    content: <LongContent />,
  },
};
