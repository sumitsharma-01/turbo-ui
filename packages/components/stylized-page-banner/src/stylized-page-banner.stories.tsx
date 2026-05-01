import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import StylizedPageBanner from "./index";

const meta: Meta<typeof StylizedPageBanner> = {
  title: "Components/StylizedPageBanner",
  component: StylizedPageBanner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    heading: {
      control: { type: "text" },
      description: "Main heading text",
    },
    subHeading: {
      control: { type: "text" },
      description: "Sub heading text",
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Theme variant",
    },
    imageSrc: {
      control: { type: "text" },
      description: "Image source URL",
    },
    buttonText: {
      control: { type: "text" },
      description: "Button text",
    },
    onButtonClick: {
      action: "button clicked",
      description: "Button click handler",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: "CARS24 Elite - Redefining pre-owned luxury",
    subHeading: "The next chapter deserves a better drive.",
    theme: "light",
    imageSrc:
      "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
    buttonText: "Explore used luxury cars",
    onButtonClick: () => console.log("Button clicked!"),
    onView: () => console.log("viewed"),
  },
};

export const LightTheme: Story = {
  args: {
    heading: "Premium Car Collection",
    subHeading: "Discover luxury vehicles with certified quality",
    theme: "light",
    imageSrc:
      "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
    buttonText: "View Collection",
  },
};

export const DarkTheme: Story = {
  args: {
    heading: "CARS24 Elite - Redefining pre-owned luxury",
    subHeading: "The next chapter deserves a better drive.",
    theme: "dark",
    imageSrc:
      "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
    buttonText: "Explore used luxury cars",
  },
};

export const NoImage: Story = {
  args: {
    heading: "Car Buying Made Simple",
    subHeading: "No hassle, no hidden fees, just great cars",
    theme: "light",
    buttonText: "Get Started",
  },
};

export const DarkThemeNoImage: Story = {
  args: {
    heading: "Night Mode Experience",
    subHeading: "Browse cars in our sleek dark interface",
    theme: "dark",
    buttonText: "Explore Now",
  },
};

export const ThemeComparison: Story = {
  render: () => (
    <div className="flex gap-8 items-start">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-center">Light Theme</h3>
        <StylizedPageBanner
          heading="Light Theme Banner"
          subHeading="Clean and bright interface"
          theme="light"
          imageSrc="https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg"
          buttonText="Light Action"
        />
      </div>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-center text-white">
          Dark Theme
        </h3>
        <StylizedPageBanner
          heading="Dark Theme Banner"
          subHeading="Sleek and modern interface"
          theme="dark"
          imageSrc="https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg"
          buttonText="Dark Action"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Side-by-side comparison of light and dark themes.",
      },
    },
  },
};

export const WithCustomStyling: Story = {
  args: {
    heading: "Custom Styled Banner",
    subHeading: "Enhanced with additional styling",
    theme: "light",
    imageSrc:
      "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
    buttonText: "Custom Action",
    className: "shadow-2xl border-2 border-blue-200",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how to extend the component with custom className styles.",
      },
    },
  },
};

export const WithCustomBackground: Story = {
  args: {
    heading: "Custom Background Banner",
    subHeading: "Using custom background color",
    theme: "dark",
    imageSrc:
      "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
    buttonText: "Explore Now",
    backgroundColor: "#1e293b",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how to use custom background color instead of theme default.",
      },
    },
  },
};
