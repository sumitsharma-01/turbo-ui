/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import PageCaption from "./index";

const meta: Meta<typeof PageCaption> = {
  title: "Atoms/PageCaption",
  component: PageCaption,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A compact line title component with heading, dotted divider, description, and optional read more link. Perfect for section headers with supplementary information.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title text displayed at the top",
    },
    description: {
      control: "text",
      description: "Description HTML content",
    },
    isCollapsable: {
      control: "boolean",
      description:
        "Whether description should be collapsible with read more/less (shows inline button when collapsed)",
    },
    onReadMoreClick: {
      action: "read-more-clicked",
      description: "Click handler for read more/less button",
    },
    children: {
      control: false,
      description: "Optional children to render after the description",
    },
  },
};

export default meta;
type Story = StoryObj<typeof PageCaption>;

const sampleShortContent = `
  <h2>Buy used car</h2>
  <p>This is a description text that can be collapsed. Browse through our curated selection of products. We offer a wide range of categories to suit your needs.</p>
`;

const sampleLongContent = `
  <h2>Trusted pre-owned vehicles in India</h2>
  <p>CARS24 offers certified, high-quality used cars in India that have been thoroughly inspected on 140 parameters, with an optional extended warranty up to 3 years alongside standard coverage, and a 7-day return policy.</p>

  <h3>Why does CARS24 stand out for used cars in India?</h3>
  <p><strong>Wide selection of pre-owned cars:</strong> CARS24 boasts of a wide range of used cars in India, ranging from hatchbacks, sedans, and SUVs with various fuel types such as petrol, diesel, and CNG, including manual and automatic transmissions.</p>

  <p><strong>CARS24 certified cars:</strong> CARS24 thoroughly inspects every car in our inventory, evaluating the cars against a 140-point checklist.</p>
`;

// Default - Non-collapsible
export const Default: Story = {
  args: {
    title: "Featured Categories",
    description: sampleShortContent,
    isCollapsable: false,
  },
};

export const TitleAsH1Html: Story = {
  args: {
    title: "<h1>Featured Categories</h1>",
    description: sampleShortContent,
    isCollapsable: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Title provided as an HTML string (e.g. "<h1>...") — component renders the actual tag and applies the same typography styles.',
      },
    },
  },
};

// Collapsible with short content
export const Collapsible: Story = {
  args: {
    title: "Section Title",
    description: sampleShortContent,
    isCollapsable: true,
  },
};

// Collapsible with long content
export const CollapsibleLongContent: Story = {
  args: {
    title: "About Used Cars",
    description: sampleLongContent,
    isCollapsable: true,
  },
};

// Non-collapsible with long content
export const NonCollapsibleLongContent: Story = {
  args: {
    title: "Product Information",
    description: sampleLongContent,
    isCollapsable: false,
  },
};

// Without title
export const WithoutTitle: Story = {
  args: {
    description: sampleShortContent,
    isCollapsable: true,
  },
};

// With callback
export const WithCallback: Story = {
  args: {
    title: "Interactive Example",
    description: sampleShortContent,
    isCollapsable: true,
  },
  render: (args) => (
    <PageCaption
      {...args}
      onReadMoreClick={() => console.log("Read more clicked!")}
    />
  ),
};

// With children
export const WithChildren: Story = {
  args: {
    title: "Featured Products",
    description: sampleShortContent,
    isCollapsable: true,
  },
  render: (args) => (
    <PageCaption {...args}>
      <div className="flex gap-80 mt-120">
        <div className="px-120 py-80 bg-blue-50 rounded-lg flex-1">
          <h3 className="text-fs-110 font-semibold text-blue-900 mb-40">
            Custom Content
          </h3>
          <p className="text-fs-90 text-blue-700">
            This is custom content rendered as children after the description.
          </p>
        </div>
        <div className="px-120 py-80 bg-green-50 rounded-lg flex-1">
          <h3 className="text-fs-110 font-semibold text-green-900 mb-40">
            Another Section
          </h3>
          <p className="text-fs-90 text-green-700">
            You can pass any React components as children.
          </p>
        </div>
      </div>
    </PageCaption>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Children are rendered after the description text. You can pass any React components or elements.",
      },
    },
  },
};

// With children only (no description)
export const WithChildrenNoDescription: Story = {
  args: {
    title: "Custom Layout",
    isCollapsable: false,
  },
  render: (args) => (
    <PageCaption {...args}>
      <div className="grid grid-cols-3 gap-80 mt-120">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="px-120 py-80 bg-slate-100 rounded-lg text-center"
          >
            <div className="text-fs-140 font-bold text-slate-700 mb-40">
              {item}
            </div>
            <p className="text-fs-90 text-slate-600">Card {item}</p>
          </div>
        ))}
      </div>
    </PageCaption>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Children can be used without a description to create custom layouts below the title.",
      },
    },
  },
};

// With children and buttons
export const WithChildrenAndActions: Story = {
  args: {
    title: "Products & Actions",
    description: sampleShortContent,
    isCollapsable: true,
  },
  render: (args) => (
    <PageCaption {...args}>
      <div className="flex gap-80 items-center mt-120">
        <button className="px-120 py-60 bg-blue-600 text-white rounded-lg text-fs-90 font-medium hover:bg-blue-700">
          View All
        </button>
        <button className="px-120 py-60 bg-slate-200 text-slate-700 rounded-lg text-fs-90 font-medium hover:bg-slate-300">
          Filter
        </button>
        <button className="px-120 py-60 bg-slate-200 text-slate-700 rounded-lg text-fs-90 font-medium hover:bg-slate-300">
          Sort
        </button>
      </div>
    </PageCaption>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example showing action buttons rendered as children after the description.",
      },
    },
  },
};
