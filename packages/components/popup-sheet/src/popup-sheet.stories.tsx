import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import PopupSheet from "./index";
import type { PopupSheetProps } from "./types";

const meta: Meta<typeof PopupSheet> = {
  title: "Components/PopupSheet",
  component: PopupSheet,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A desktop centered popup sheet component with support for Vertical, Horizontal, and Image outside layouts across multiple sizes.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: { control: { type: "boolean" } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultPrimaryCta = { text: "Primary Button" };
const defaultSecondaryCta = { text: "Secondary Button" };
const defaultMedia = {
  url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  alt: "Red sports car parked outdoors",
  type: "image" as const,
};
const defaultIframeUrl = "https://example.com";

const InteractivePopupSheet = (args: PopupSheetProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Open Popup Sheet
      </button>
      <PopupSheet
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        primaryCtaClick={() => setIsOpen(false)}
        secondaryCtaClick={() => setIsOpen(false)}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Vertical", size: "XL" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const Horizontal: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Horizontal", size: "XL" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const ImageOutside: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Image outside", size: "XL" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const SizeSmall: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Vertical", size: "S" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const SizeMedium: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Vertical", size: "M" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const SizeLarge: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Vertical", size: "L" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const WithoutImage: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Vertical", size: "XL", showImage: false },
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const WithoutHeader: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    configuration: { orientation: "Vertical", size: "XL" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const ScrollableContent: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: {
      title: "Scrollable Content",
      subTitle: "Scroll down to see more",
    },
    configuration: { orientation: "Vertical", size: "XL", showScrollBar: true },
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const WithoutContent: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Vertical", size: "XL", showContent: false },
    media: defaultMedia,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const WithoutCta: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Vertical", size: "XL", bottomCta: false },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
  },
};

export const ImageOnly: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: {
      orientation: "Vertical",
      size: "XL",
      showContent: false,
      bottomCta: false,
    },
    media: defaultMedia,
  },
};

export const HorizontalSmall: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Horizontal", size: "S" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const HorizontalMedium: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Horizontal", size: "M" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const HorizontalLarge: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Horizontal", size: "L" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const ImageOutsideLarge: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Image outside", size: "L" },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const HorizontalWithoutImage: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: { orientation: "Horizontal", size: "XL", showImage: false },
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const ImageOutsideWithoutImage: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: {
      orientation: "Image outside",
      size: "XL",
      showImage: false,
    },
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const HorizontalWithoutContent: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: {
      orientation: "Horizontal",
      size: "XL",
      showContent: false,
    },
    media: defaultMedia,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const ImageOutsideWithoutContent: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: { title: "Heading 28px", subTitle: "Sub heading 12px" },
    configuration: {
      orientation: "Image outside",
      size: "XL",
      showContent: false,
    },
    media: defaultMedia,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};

export const ScrollableHorizontal: Story = {
  render: (args) => <InteractivePopupSheet {...args} />,
  args: {
    widgetHeader: {
      title: "Scrollable Content",
      subTitle: "Scroll down to see more",
    },
    configuration: {
      orientation: "Horizontal",
      size: "XL",
      showScrollBar: true,
    },
    media: defaultMedia,
    iframeUrl: defaultIframeUrl,
    primaryCta: defaultPrimaryCta,
    secondaryCta: defaultSecondaryCta,
  },
};
