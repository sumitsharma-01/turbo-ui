import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CarHeroDisplayCard from "./index";

const meta: Meta<typeof CarHeroDisplayCard> = {
  title: "Components/CarHeroDisplayCard",
  component: CarHeroDisplayCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title text to display (max 35 characters, 1 line only)",
    },
    regPlateText: {
      control: "text",
      description: "Registration plate number (optional)",
    },
    logo: {
      control: false,
      description: "Logo content or React element to display in the logo slot",
    },
    imageContent: {
      control: false,
      description:
        "Image content or React element to display in the image slot",
    },
    linkButton: {
      control: "object",
      description: "Link button configuration (optional)",
    },
    onLinkClick: {
      action: "linkClicked",
      description: "Click handler for link button",
    },
    theme: {
      control: "select",
      options: ["light", "dark"],
      description: "Theme variant - light or dark",
    },
  },
  decorators: [
    (Story) => (
      <div className="p-200">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample logo component
const SampleLogo = () => (
  <div className="w-full h-full flex items-center justify-center bg-brand-blue-50 rounded-80 border border-brand-blue-300 border-dashed">
    <span className="text-brand-blue-300 text-2xs font-medium">Logo</span>
  </div>
);

// Sample car image component
const SampleCarImage = () => (
  <div className="w-full h-full flex items-center justify-center bg-slate-100 border border-slate-300 border-dashed rounded-80">
    <span className="text-slate-500 text-xs font-medium">Car Image</span>
  </div>
);

export const Default: Story = {
  args: {
    title: "Title Mobile/Heading 5 - 15 1 line only",
    regPlateText: "DL 10 CQ7291",
    logo: <SampleLogo />,
    imageContent: <SampleCarImage />,
    linkButton: {
      cta: {
        text: "Link Button",
        leadingIcon: "arrow-right-outline",
        trailingIcon: "arrow-right-outline",
      },
    },
    theme: "light",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default car hero display card with all elements: logo, title, link button, registration plate, and image slot.",
      },
    },
  },
};

export const MinimalCard: Story = {
  args: {
    title: "2019 Honda Civic EXL",
    logo: <SampleLogo />,
    imageContent: <SampleCarImage />,
    theme: "light",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Minimal car hero display card with only logo, title, and image.",
      },
    },
  },
};

export const WithRealCarImage: Story = {
  args: {
    title: "2019 Tata Nexon XMA ZXi Plus",
    regPlateText: "HR 26 AB1234",
    logo: (
      <img
        src="https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png"
        alt="Tata Logo"
        className="w-full h-full object-contain"
      />
    ),
    imageContent: (
      <img
        src="https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png"
        alt="Tata Nexon"
        className="w-full h-full object-contain"
      />
    ),
    linkButton: {
      cta: {
        text: "View Details",
        trailingIcon: "chevron-right-outline",
      },
    },
    theme: "light",
  },
  parameters: {
    docs: {
      description: {
        story: "Car hero display card with real car and logo images.",
      },
    },
  },
};

export const LongTitle: Story = {
  args: {
    title: "2019 Mercedes-Benz GLE-Class GLE 300d 4MATIC",
    regPlateText: "DL 08 XY9999",
    logo: <SampleLogo />,
    imageContent: <SampleCarImage />,
    linkButton: {
      cta: {
        text: "Explore",
        trailingIcon: "arrow-right-outline",
      },
    },
    theme: "light",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Car hero display card with long title text to demonstrate truncation (max 35 characters, 1 line).",
      },
    },
  },
};

export const DarkTheme: Story = {
  args: {
    title: "2021 BMW X3 xDrive20d M Sport",
    regPlateText: "DL 10 CQ7291",
    logo: <SampleLogo />,
    imageContent: <SampleCarImage />,
    linkButton: {
      cta: {
        text: "View Details",
        trailingIcon: "arrow-right-outline",
      },
    },
    theme: "dark",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Car hero display card with dark theme styling for dark mode interfaces.",
      },
    },
  },
};

export const ThemeComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-240">
      <div>
        <h3 className="text-base font-semibold mb-120">Light Theme</h3>
        <CarHeroDisplayCard
          title="2019 Honda Civic EXL"
          regPlateText="DL 10 CQ7291"
          logo={<SampleLogo />}
          imageContent={<SampleCarImage />}
          linkButton={{
            cta: {
              text: "View Details",
              trailingIcon: "arrow-right-outline",
            },
          }}
          theme="light"
        />
      </div>
      <div>
        <h3 className="text-base font-semibold mb-120">Dark Theme</h3>
        <CarHeroDisplayCard
          title="2019 Honda Civic EXL"
          regPlateText="DL 10 CQ7291"
          logo={<SampleLogo />}
          imageContent={<SampleCarImage />}
          linkButton={{
            cta: {
              text: "View Details",
              trailingIcon: "arrow-right-outline",
            },
          }}
          theme="dark"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of light and dark theme car hero display cards.",
      },
    },
  },
};
