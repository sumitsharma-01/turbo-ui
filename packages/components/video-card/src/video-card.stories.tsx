import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import VideoCard from "./index";

const PlayIcon = () => (
  <svg
    className="w-400 h-400 md:w-12 md:h-12"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 24C0 10.7452 10.7452 0 24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24Z"
      fill="#0F172B"
    />
    <path
      d="M21.2439 14.3676C19.4142 13.1836 17 14.497 17 16.6764V31.3238C17 33.5032 19.4142 34.8166 21.2439 33.6326L32.5624 26.3089C34.2371 25.2253 34.2372 22.775 32.5624 21.6913L21.2439 14.3676Z"
      fill="white"
    />
  </svg>
);

const meta: Meta<typeof VideoCard> = {
  title: "Atoms/VideoCard",
  component: VideoCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Title of the video card",
    },
    description: {
      control: { type: "text" },
      description: "Description of the video card",
    },
    value: {
      control: { type: "text" },
      description: "Value displayed on the right side",
    },
    subTitle: {
      control: { type: "text" },
      description: "Subtitle displayed below description",
    },
    videoProps: {
      control: { type: "object" },
      description: "Props to pass to the ReactPlayer component",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultVideoProps = {
  light: "https://cars24.com/static/default-thumbnail.jpg",
  playing: false,
  loop: true,
};

// Story 1: Title + Description + Value
export const WithTitleDescriptionValue: Story = {
  render: (args) => (
    <div className="w-[190px]">
      <VideoCard {...args} />
    </div>
  ),
  args: {
    title: "Car Overview",
    description: "2021 Hyundai Creta",
    value: "15,000 km",
    videoProps: defaultVideoProps,
    thumbnailIcon: <PlayIcon />,
  },
};

// Story 2: Title + Long Description + Value
export const WithLongDescription: Story = {
  render: (args) => (
    <div className="w-[190px]">
      <VideoCard {...args} />
    </div>
  ),
  args: {
    title: "Car Overview",
    description:
      "2021 Hyundai Creta SX Opt Diesel AT with panoramic sunroof and ventilated seats",
    value: "15,000 km",
    videoProps: defaultVideoProps,
    thumbnailIcon: <PlayIcon />,
  },
};

// Story 3: Long Title (truncated) + Description + Value
export const WithLongTitle: Story = {
  render: (args) => (
    <div className="w-[190px]">
      <VideoCard {...args} />
    </div>
  ),
  args: {
    title: "2021 Hyundai Creta SX Opt Diesel Automatic Transmission",
    description: "Diesel | Automatic",
    value: "15,000 km",
    videoProps: defaultVideoProps,
    thumbnailIcon: <PlayIcon />,
  },
};

// Story 4: Title + Value (no description)
export const WithTitleAndValue: Story = {
  render: (args) => (
    <div className="w-[190px]">
      <VideoCard {...args} />
    </div>
  ),
  args: {
    title: "Car Overview",
    value: "15,000 km",
    videoProps: defaultVideoProps,
    thumbnailIcon: <PlayIcon />,
  },
};
