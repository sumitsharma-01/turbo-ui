import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Uibuilder from "./index";

const meta: Meta<typeof Uibuilder> = {
  title: "Components/UiBuilder",
  component: Uibuilder,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const schema = [
  {
    type: "LIST",
    key: "FeaturedList",
    observer: {
      enabled: true,
      threshold: 0.25,
      once: true,
    },
    props: {
      widgetHeader: { title: "Featured Cars", subTitle: "Handpicked for you" },
      configuration: { theme: "light" },
      items: [
        {
          title: { text: "Car 1" },
          subTitle: { text: "Great condition" },
          media: {
            url: "https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?q=80&w=128&auto=format&fit=crop",
            alt: "Car 1",
          },
        },
        {
          title: { text: "Car 2" },
          subTitle: { text: "Low mileage" },
          media: {
            url: "https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?q=80&w=128&auto=format&fit=crop",
            alt: "Car 2",
          },
        },
      ],
      cta: { text: "View All" },
      actions: {
        onItemClick: () => {
          console.log("item clicked");
        },
        onLinkClick: () => {
          console.log("link clicked");
        },
        onPrimaryButtonClick: () => {
          console.log("primary button clicked");
        },
        onInview: ({
          entries,
          key,
          type,
        }: {
          entries: IntersectionObserverEntry[];
          key: string;
          type: string;
        }) => {
          console.log("in view:", key, type, "entries:", entries.length);
        },
      },
    },
  },
];

const ErrorBoundary: React.FC<React.PropsWithChildren> = ({ children }) => {
  return <React.Fragment>{children}</React.Fragment>;
};

const segmentTabsSchema = [
  {
    type: "SEGMENT_TABS",
    key: "SegmentTabsExample",
    props: {
      tabs: [
        {
          label: "Featured",
          value: "featured",
          content: { text: "Featured content goes here" },
        },
        {
          label: "Popular",
          value: "popular",
          content: { text: "Popular content goes here" },
        },
        {
          label: "New",
          value: "new",
          content: { text: "New content goes here" },
        },
      ],
      initialActiveTab: "featured",
      variant: "primary",
      size: "medium",
      configuration: {
        backgroundColor: "#ffffff",
      },
      actions: {
        onTabChange: (tab: { label: string; value: string }) => {
          console.log("Tab changed to:", tab);
        },
      },
    },
  },
];

const infoTileSchema = [
  {
    type: "INFO_TILE",
    key: "InfoTileExample",
    props: {
      heading: "Heading",
      overheadText: "Overhead text",
      subtitle:
        "Subheading text can wrap up to two lines for this example tile in the UI builder.",
      badge: {
        text: "Label",
        variant: "information",
        appearance: "solid",
        size: "2xs",
      },
      infoMessage: "Add critical text here",
      infoMessageType: "negative",
      linkButton: {
        cta: { text: "Label", trailingIcon: "arrow-right-outline" },
      },
      leftSide: {
        type: "media",
        src: "https://placehold.co/64x64/e2e8f0/62748e?text=IMG",
        alt: "Thumbnail",
      },
      rightSide: {
        cta: { text: "Label", trailingIcon: "arrow-right-outline" },
      },
      divider: true,
    },
  },
];

const garageHeaderSchema = [
  {
    type: "GARAGE_HEADER",
    key: "GarageHeaderExample",
    props: {
      titleHeaderProps: {
        title: "My garage",
        leftIcon: "arrow-left-filled",
      },
      cars: [
        {
          id: "car-1",
          regNumber: "DL 5C A 3214",
          carName: "2022 Kia Sonet",
        },
      ],
      tabs: [
        {
          id: "alerts",
          text: "Alerts",
          icon: "alert-outline",
          selectedIcon: "alert-filled",
          color: "#4736fe",
          theme: "dark",
        },
        {
          id: "rc-details",
          text: "RC Details",
          icon: "document-outline",
          selectedIcon: "document-filled",
          color: "#4736fe",
          theme: "dark",
        },
        {
          id: "valuation",
          text: "Valuation",
          icon: "chart-outline",
          selectedIcon: "chart-filled",
          color: "#4736fe",
          theme: "dark",
        },
      ],
      config: { disableAnimation: true },
    },
  },
];

const paginatedVerticalCardsSchema = [
  {
    type: "PAGINATED_VERTICAL_CONTEXTUAL_CARDS",
    key: "PaginatedCardsExample",
    props: {
      configuration: {
        backgroundColor: "rgba(248, 250, 252, 1)",
      },
      items: [
        {
          id: "1",
          title: "Premium Sedan",
          description: "Luxury at its finest",
          media: {
            url: "https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?q=80&w=400&auto=format&fit=crop",
            aspectRatio: 16 / 9,
          },
          cta: { text: "View Details" },
        },
        {
          id: "2",
          title: "Sports Car",
          description: "Speed and performance",
          media: {
            url: "https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?q=80&w=400&auto=format&fit=crop",
            aspectRatio: 16 / 9,
          },
          cta: { text: "View Details" },
        },
      ],
      paginationConfig: {
        triggerOffset: 2,
        skeletonCount: 3,
      },
      action: {
        onCtaClick: (e: React.MouseEvent, item: unknown) => {
          console.log("CTA clicked:", item);
        },
        onCardClick: (e: React.MouseEvent, item: unknown) => {
          console.log("Card clicked:", item);
        },
      },
      maxHeight: "600px",
    },
  },
];

export const Playground: Story = {
  render: () => (
    <div className="space-y-120" style={{ width: 360 }}>
      <Uibuilder schema={schema} errorBoundary={ErrorBoundary} />
    </div>
  ),
};

export const WithSegmentTabs: Story = {
  render: () => (
    <div style={{ width: 600, margin: "0 auto" }}>
      <Uibuilder schema={segmentTabsSchema} errorBoundary={ErrorBoundary} />
    </div>
  ),
};

export const WithPaginatedVerticalCards: Story = {
  render: () => (
    <div style={{ width: 600, margin: "0 auto" }}>
      <Uibuilder
        schema={paginatedVerticalCardsSchema}
        errorBoundary={ErrorBoundary}
      />
    </div>
  ),
};

export const WithInfoTile: Story = {
  render: () => (
    <div style={{ width: 360, margin: "0 auto" }}>
      <Uibuilder schema={infoTileSchema} errorBoundary={ErrorBoundary} />
    </div>
  ),
};

export const WithGarageHeader: Story = {
  render: () => (
    <div className="min-h-[200vh]" style={{ maxWidth: 480, margin: "0 auto" }}>
      <Uibuilder schema={garageHeaderSchema} errorBoundary={ErrorBoundary} />
      <div className="p-4">
        <p className="text-gray-600 mb-4">
          Scroll the page to collapse the garage header; scroll back to expand.
        </p>
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className="p-4 mb-2 bg-gray-100 rounded-lg text-gray-500"
          >
            Content block {i + 1}
          </div>
        ))}
      </div>
    </div>
  ),
};
