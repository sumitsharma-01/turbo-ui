import type { Meta, StoryObj } from "@storybook/react-vite";
import FetchedInfoCard from "./index";

const meta: Meta<typeof FetchedInfoCard> = {
  title: "Components/FetchedInfoCard",
  component: FetchedInfoCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Card title displayed in header",
    },
    showHeader: {
      control: "boolean",
      description: "Whether to show the header row",
    },
  },
};

export default meta;
type Story = StoryObj<typeof FetchedInfoCard>;

export const Default: Story = {
  args: {
    title: "Title",
    items: [
      {
        description: "Description",
        label: "Label",
      },
      {
        description: "Description",
        label: "Label",
      },
      {
        description: "Description",
        label: "Label which can go upto 2 lines",
      },
    ],
    linkButton: {
      widgetHeader: {
        cta: {
          text: "Label",
          leadingIcon: "sparkle-filled",
          trailingIcon: "arrow-right-outline",
        },
      },
      onLinkClick: () => console.log("Link clicked"),
    },
  },
};

export const WithoutHeader: Story = {
  args: {
    title: "Title",
    showHeader: false,
    items: [
      {
        description: "Description",
        label: "Label",
      },
      {
        description: "Description",
        label: "Label",
      },
    ],
  },
};

export const WithoutLinkButton: Story = {
  args: {
    title: "Title",
    items: [
      {
        description: "Description",
        label: "Label",
      },
      {
        description: "Description",
        label: "Label",
      },
    ],
  },
};

export const SingleItem: Story = {
  args: {
    title: "Title",
    items: [
      {
        description: "Description",
        label: "Label",
      },
    ],
    linkButton: {
      widgetHeader: {
        cta: {
          text: "Label",
          leadingIcon: "sparkle-filled",
        },
      },
      onLinkClick: () => console.log("Link clicked"),
    },
  },
};

export const WithCustomIcon: Story = {
  args: {
    title: "Title",
    items: [
      {
        description: "Description",
        label: "Label",
      },
      {
        description: "Description",
        label: "Label",
      },
    ],
    linkButton: {
      widgetHeader: {
        cta: {
          text: "View Details",
          leadingIcon: "sparkle-filled",
          trailingIcon: "arrow-right-outline",
        },
      },
      onLinkClick: () => console.log("View details clicked"),
    },
  },
};

export const TitleWithDescriptionOnly: Story = {
  args: {
    title: {
      description: "Card Header Description",
    },
    items: [
      {
        description: "Description",
        label: "Label",
      },
    ],
  },
};

export const TitleWithLabelOnly: Story = {
  args: {
    title: {
      label: "Card Header Label",
    },
    items: [
      {
        description: "Description",
        label: "Label",
      },
    ],
  },
};

export const TitleWithBoth: Story = {
  args: {
    title: {
      description: "Card Header Description",
      label: "Card Header Label",
    },
    items: [
      {
        description: "Description",
        label: "Label",
      },
    ],
    linkButton: {
      widgetHeader: {
        cta: {
          text: "Action",
          leadingIcon: "sparkle-filled",
        },
      },
    },
  },
};

export const TitleWithCustomStyling: Story = {
  args: {
    title: {
      description: "Styled Description",
      label: "Styled Label",
      className: "bg-gray-50 rounded-lg p-4",
      descriptionClassName: "text-purple-600 font-bold",
      labelClassName:
        "font-medium text-fs-130 leading-180 text-black w-full truncate text-blue-600",
    },
    items: [
      {
        description: "Description",
        label: "Label",
      },
    ],
  },
};

export const WithLongLabels: Story = {
  args: {
    title: "Long Label Truncation",
    items: [
      {
        description: "First Item",
        label:
          "This is an extremely long label text that should definitely truncate after one line with ellipsis because it exceeds the container width significantly",
      },
      {
        description: "Second Item",
        label:
          "Another incredibly long label that will also truncate after just one line with ellipsis at the end because the text is way too long",
      },
      {
        description: "Third Item",
        label:
          "This is the third item with an extremely long label that can wrap to a second line and then truncate with ellipsis if the text continues beyond two lines which it definitely will do here",
      },
      {
        description: "Fourth Item",
        label:
          "Fourth item also gets two lines for its label and will show ellipsis after the second line if the text is long enough which this text certainly is because we need to demonstrate the truncation behavior clearly",
      },
    ],
  },
};
