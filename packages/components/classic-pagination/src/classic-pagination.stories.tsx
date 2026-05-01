import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import ClassicPagination from "./index";
import type { ClassicPaginationProps } from "./types";

const meta: Meta<typeof ClassicPagination> = {
  title: "Components/ClassicPagination",
  component: ClassicPagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    currentPage: {
      control: { type: "number", min: 1 },
      description: "Current active page (1-indexed)",
    },
    totalItems: {
      control: { type: "number", min: 0 },
      description: "Total number of items",
    },
    limit: {
      control: { type: "number", min: 1 },
      description: "Number of items per page",
    },
    maxVisiblePages: {
      control: { type: "number", min: 1, max: 10 },
      description: "Maximum number of page buttons to show",
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
    },
    size: {
      control: { type: "select" },
      options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"],
      description: "Size of pagination buttons (xl = 32px)",
    },
    onPageChange: { action: "page changed" },
    onPrevClick: { action: "prev clicked" },
    onNextClick: { action: "next clicked" },
    onItemClick: { action: "item clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper component
const InteractivePagination: React.FC<ClassicPaginationProps> = (props) => {
  const [currentPage, setCurrentPage] = useState(props.currentPage);

  return (
    <ClassicPagination
      {...props}
      currentPage={currentPage}
      onPageChange={(page) => {
        setCurrentPage(page);
        props.onPageChange?.(page);
      }}
    />
  );
};

export const Default: Story = {
  args: {
    currentPage: 1,
    totalItems: 320,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
};

export const FirstPage: Story = {
  args: {
    currentPage: 1,
    totalItems: 320,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">
          Previous button is disabled on first page
        </p>
        <Story />
      </div>
    ),
  ],
};

export const LastPage: Story = {
  args: {
    currentPage: 32,
    totalItems: 320,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">
          Next button is disabled on last page
        </p>
        <Story />
      </div>
    ),
  ],
};

export const MiddlePage: Story = {
  args: {
    currentPage: 16,
    totalItems: 320,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">
          Both prev/next buttons are enabled
        </p>
        <Story />
      </div>
    ),
  ],
};

export const FewPages: Story = {
  args: {
    currentPage: 1,
    totalItems: 30,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">
          Only 3 pages - no ellipsis shown
        </p>
        <Story />
      </div>
    ),
  ],
};

export const ManyPages: Story = {
  args: {
    currentPage: 1,
    totalItems: 500,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">50 pages with ellipsis</p>
        <Story />
      </div>
    ),
  ],
};

export const CustomLimit: Story = {
  args: {
    currentPage: 1,
    totalItems: 100,
    limit: 25,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">
          25 items per page (4 pages total)
        </p>
        <Story />
      </div>
    ),
  ],
};

export const SinglePage: Story = {
  args: {
    currentPage: 1,
    totalItems: 5,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">
          Single page - pagination is hidden
        </p>
        <Story />
      </div>
    ),
  ],
};

export const LightTheme: Story = {
  args: {
    currentPage: 1,
    totalItems: 320,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-8 bg-white rounded-lg">
        <Story />
      </div>
    ),
  ],
};

export const LargeSize: Story = {
  args: {
    currentPage: 1,
    totalItems: 320,
    limit: 10,
    maxVisiblePages: 5,
    theme: "light",
    size: "xl",
  },
  render: (args) => <InteractivePagination {...args} />,
  decorators: [
    (Story) => (
      <div className="p-4">
        <p className="text-sm text-slate-500 mb-4">XL size (32px buttons)</p>
        <Story />
      </div>
    ),
  ],
};
