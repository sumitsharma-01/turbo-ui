import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FileUploadCard from "./index";
import type { FileUploadCardItem } from "./types";

const defaultItems: FileUploadCardItem[] = [
  {
    id: "rc-copy",
    title: { text: "RC Copy" },
    description: {
      text: "Official document issued by the government to register a company",
    },
    badgeText: { text: "Pending" },
    variant: "pending",
    uploadLabel: { text: "Upload" },
  },
  {
    id: "insurance",
    title: { text: "Insurance" },
    description: {
      text: "Official document issued by the government to register a company",
    },
    badgeText: { text: "Pending" },
    variant: "pending",
    uploadLabel: { text: "Upload" },
  },
];

const uploadedPreviewImage = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#a855f7'/>
      <stop offset='100%' stop-color='#2563eb'/>
    </linearGradient>
  </defs>
  <rect width='80' height='80' fill='url(#g)'/>
  <circle cx='60' cy='20' r='18' fill='white' fill-opacity='0.25'/>
</svg>
`)}`;

const meta: Meta<typeof FileUploadCard> = {
  title: "Components/FileUploadCard",
  component: FileUploadCard,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[360px] p-120">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    widgetHeader: { control: "object" },
    configuration: { control: "object" },
    items: { control: "object" },
    onUploadClick: { action: "upload-click" },
    onViewAllClick: { action: "view-all-click" },
  },
  args: {
    widgetHeader: {
      title: "Upload documents",
      cta: {
        text: "View all",
      },
    },
    configuration: {
      ctaText: "View all",
    },
    items: defaultItems,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithStatusVariants: Story = {
  args: {
    items: [
      {
        id: "rc-copy",
        title: { text: "RC Copy" },
        description: {
          text: "Official document issued by the government to register a company",
        },
        badgeText: { text: "Uploaded" },
        variant: "uploaded",
        previewMedia: {
          url: uploadedPreviewImage,
          alt: "Uploaded RC copy",
          type: "image",
        },
      },
      {
        id: "insurance",
        title: { text: "Insurance" },
        description: {
          text: "Official document issued by the government to register a company",
        },
        badgeText: { text: "Uploading" },
        variant: "uploading",
      },
    ],
  },
};

export const CallbackOnlyInteraction: Story = {
  render: (args) => {
    const [items, setItems] = React.useState<FileUploadCardItem[]>(
      args.items ?? [],
    );
    const uploadTimeoutRef = React.useRef<Record<string, number>>({});

    React.useEffect(() => {
      setItems(args.items ?? []);
    }, [args.items]);

    React.useEffect(
      () => () => {
        Object.values(uploadTimeoutRef.current).forEach((timeoutId) => {
          window.clearTimeout(timeoutId);
        });
      },
      [],
    );

    return (
      <FileUploadCard
        {...args}
        items={items}
        onUploadClick={(event, item, index) => {
          args.onUploadClick?.(event, item, index);

          const existingTimeout = uploadTimeoutRef.current[item.id];
          if (existingTimeout) {
            window.clearTimeout(existingTimeout);
          }

          setItems((prev) =>
            prev.map((entry, entryIndex) =>
              entryIndex === index
                ? {
                    ...entry,
                    variant: "uploading",
                    badgeText: {
                      text: "Uploading",
                    },
                  }
                : entry,
            ),
          );

          uploadTimeoutRef.current[item.id] = window.setTimeout(() => {
            setItems((prev) =>
              prev.map((entry, entryIndex) =>
                entryIndex === index
                  ? {
                      ...entry,
                      variant: "uploaded",
                      badgeText: { text: "Uploaded" },
                      previewMedia: {
                        url: uploadedPreviewImage,
                        alt: "Uploaded preview",
                        type: "image",
                      },
                    }
                  : entry,
              ),
            );
          }, 900);
        }}
      />
    );
  },
};
