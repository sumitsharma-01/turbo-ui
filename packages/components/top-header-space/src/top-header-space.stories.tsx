import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import TopHeaderSpace, { type MediaData, type IconData } from "./index";

const meta: Meta<typeof TopHeaderSpace> = {
  title: "Components/TopHeaderSpace",
  component: TopHeaderSpace,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      description: "Configuration options for the component",
    },
    loop: {
      description: "When true, the media carousel loops infinitely",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    autoScroll: {
      description:
        "When true, the media carousel auto-advances every 4 seconds in a loop",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
  },
  args: {
    loop: false,
    autoScroll: false,
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
      aspectRatioValue: "60/37",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] overflow-hidden">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample media data matching the contract
const sampleMedia: MediaData[] = [
  {
    id: "9a55e774-1343-40f3-808b-b22fb89edef1",
    alt: "care+",
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/26/37f06882-f79d-4ccb-acab-c802e1bda636Care%2B%20%281%29.png",
    type: "image",
    redirection: {},
    lazy: true,
  },
  {
    id: "img-2",
    alt: "Banner 2",
    url: "https://media.cars24.com/india/cms/qa/banners/Banner_V3/2025/09/05/3d8f0cfb-45d2-4cef-b412-3a043b4f5344-gst_banner_msite.png",
    type: "image",
    lazy: true,
  },
  {
    id: "img-3",
    alt: "Banner 3",
    url: "https://static-cdn.cars24.com/qa/cms/2026/02/18/d7494f45-60bc-414a-8cd5-42259dad121dHeader%20banner%20%286%29.png",
    type: "image",
    lazy: true,
  },
];

// Sample icon data matching the contract
const sampleIcon: IconData = {
  id: "bf86240e-615a-4b1d-bb0d-e654fd77dba4",
  alt: "elite",
  url: "https://static-cdn.cars24.com/qa/cms/2025/11/26/a066514d-9bfe-47e6-8b72-6695fc510373Frame%202147233649.png",
  lazy: true,
  type: "image",
};

// Shared actions
const defaultActions = {
  onLocationClick: () => console.log("clicked location"),
  onMenuClick: () => console.log("clicked menu"),
  onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
    console.log("search clicked:", e),
  onView: (media: MediaData, index: number) =>
    console.log("viewed:", media, index),
  onItemClick: (e: React.MouseEvent<HTMLDivElement>, item: MediaData) =>
    console.log("item clicked:", item, e),
  onIconClick: () => console.log("icon clicked"),
  onBackClick: () => console.log("back clicked"),
};

export const Default: Story = {
  args: {
    header: {
      location: {
        selectedCity: "Gurugram",
      },
      theme: "dark",
    },
    placeholder: {
      fixed: "Search for",
      animated: [
        "Buy used car",
        "Swift",
        "Alto",
        "Creta",
        "Baleno",
        "Thar",
        "Ertiga",
        "Mahindra cars",
      ],
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
      aspectRatioValue: "60/37",
    },
    media: sampleMedia,
    icon: sampleIcon,
    actions: defaultActions,
  },
  render: (args) => (
    <div className="w-[360px] overflow-hidden">
      <TopHeaderSpace {...args} />
    </div>
  ),
};

export const WithoutMedia: Story = {
  args: {
    header: {
      location: {
        selectedCity: "Delhi",
        area: "Connaught Place",
      },
      theme: "dark",
    },
    placeholder: {
      fixed: "Search for",
      animated: ["BMW X5", "Mercedes", "Audi Q7", "Honda City"],
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#1a1a2e",
    },
    icon: sampleIcon,
    actions: defaultActions,
  },
  render: (args) => (
    <div className="w-[400px] overflow-hidden">
      <TopHeaderSpace {...args} />
    </div>
  ),
};

export const ScrollBehavior: Story = {
  args: {
    header: {
      location: {
        selectedCity: "Mumbai",
        area: "Andheri West",
      },
      theme: "dark",
    },
    placeholder: {
      fixed: "Search for",
      animated: ["BMW X5", "Mercedes", "Audi Q7", "Honda City"],
    },
    configuration: {
      theme: "light",
      backgroundColor: "#4736fe",
      aspectRatioValue: "60/37",
    },
    media: sampleMedia,
    icon: sampleIcon,
    actions: defaultActions,
  },
  render: (args) => (
    <div className="w-[360px] min-h-screen bg-slate-100">
      <TopHeaderSpace {...args} />
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-lg p-4 shadow">
          <h3 className="font-semibold text-lg mb-2">Scroll Behavior Test</h3>
          <p className="text-sm text-gray-600">
            <strong>How it works:</strong>
          </p>
          <ul className="text-sm text-gray-600 list-disc pl-4 mt-2 space-y-1">
            <li>Scroll down - the whole component scrolls up first</li>
            <li>After 56px, the search bar becomes sticky</li>
            <li>The rest of the component (carousel) continues scrolling</li>
            <li>When scrolled enough, search bar gets a white background</li>
          </ul>
        </div>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="bg-white rounded-lg p-4 shadow">
            <h4 className="font-medium">Card {i + 1}</h4>
            <p className="text-sm text-gray-500 mt-1">
              Sample content to enable scrolling and test sticky behavior.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const WithLoop: Story = {
  args: {
    header: {
      location: {
        selectedCity: "Gurugram",
      },
      theme: "dark",
    },
    placeholder: {
      fixed: "Search for",
      animated: ["BMW X5", "Mercedes", "Audi Q7", "Honda City"],
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
      aspectRatioValue: "60/37",
    },
    media: sampleMedia,
    icon: sampleIcon,
    actions: defaultActions,
    loop: true,
  },
  render: (args) => (
    <div className="w-[360px] overflow-hidden">
      <TopHeaderSpace {...args} />
    </div>
  ),
};

export const WithAutoScroll: Story = {
  args: {
    header: {
      location: {
        selectedCity: "Gurugram",
      },
      theme: "dark",
    },
    placeholder: {
      fixed: "Search for",
      animated: ["BMW X5", "Mercedes", "Audi Q7", "Honda City"],
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
      aspectRatioValue: "60/37",
    },
    media: sampleMedia,
    icon: sampleIcon,
    actions: defaultActions,
    autoScroll: true,
  },
  render: (args) => (
    <div className="w-[360px] overflow-hidden">
      <TopHeaderSpace {...args} />
    </div>
  ),
};

export const WithLoopVideo: Story = {
  args: {
    header: {
      location: {
        selectedCity: "Mumbai",
        area: "Andheri West",
      },
      theme: "dark",
    },
    placeholder: {
      fixed: "Search for",
      animated: ["Hyundai Creta", "Maruti Swift", "Tata Nexon"],
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#1a1a2e",
      aspectRatioValue: "60/37",
    },
    media: [
      {
        id: "vid-1",
        alt: "Promo Video",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        type: "video",
      },
      ...sampleMedia,
    ],
    icon: sampleIcon,
    actions: defaultActions,
    loop: true,
  },
  render: (args) => (
    <div className="w-[360px] overflow-hidden">
      <TopHeaderSpace {...args} />
    </div>
  ),
};

export const DifferentAspectRatios: Story = {
  args: {
    header: {
      location: {
        selectedCity: "Bangalore",
      },
      theme: "dark",
    },
    placeholder: {
      fixed: "Search for",
      animated: ["Hyundai Creta", "Maruti Swift", "Tata Nexon"],
    },
    configuration: {
      theme: "light",
      backgroundColor: "#4736fe",
      aspectRatioValue: "4/3",
    },
    media: sampleMedia,
    icon: sampleIcon,
    actions: defaultActions,
  },
  render: (args) => (
    <div className="space-y-8 p-4 bg-slate-200">
      <div>
        <h3 className="text-sm font-medium mb-2">Aspect Ratio: 60/37</h3>
        <div className="w-[360px] overflow-hidden">
          <TopHeaderSpace
            {...args}
            configuration={{ ...args.configuration, aspectRatioValue: "60/37" }}
          />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Aspect Ratio: 4/3</h3>
        <div className="w-[360px] overflow-hidden">
          <TopHeaderSpace
            {...args}
            configuration={{ ...args.configuration, aspectRatioValue: "4/3" }}
          />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Aspect Ratio: 1/1</h3>
        <div className="w-[360px] overflow-hidden">
          <TopHeaderSpace
            {...args}
            configuration={{ ...args.configuration, aspectRatioValue: "1/1" }}
          />
        </div>
      </div>
    </div>
  ),
};
