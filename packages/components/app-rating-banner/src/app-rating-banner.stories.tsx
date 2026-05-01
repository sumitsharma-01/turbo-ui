import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import AppRatingBanner from "./index";

const meta: Meta<typeof AppRatingBanner> = {
  title: "Components/AppRatingBanner",
  component: AppRatingBanner,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 336, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleHeroBackgroundUrl =
  "https://static-cdn.cars24.com/qa/cms/2026/03/13/d3d2213a-1a4f-4b5a-8499-e36d2c8526c5background.png";

const sampleBannerImage = {
  url: "https://static-cdn.cars24.com/qa/cms/2026/03/13/1db76910-ff98-40bc-88f8-7779d9cf3180iPhone%2014%20Pro.png",
  alt: "CARS24 mobile app",
};

const sampleRating = {
  score: 4.6,
  totalRatingsText: "42K+ Ratings",
};

const storeImages = [
  {
    imageUrl: "https://placehold.co/22x24/000000/ffffff?text=GP",
    alt: "Google Play",
    onClick: () => window.open("https://play.google.com", "_blank"),
  },
  {
    imageUrl: "https://placehold.co/24x24/000000/ffffff?text=AS",
    alt: "App Store",
    onClick: () => window.open("https://apps.apple.com", "_blank"),
  },
];

export const Default: Story = {
  args: {
    heroBackgroundUrl: sampleHeroBackgroundUrl,
    bannerImage: sampleBannerImage,
    rating: sampleRating,
    title: "CARS24 is better on app!",
    description:
      "Orbit services, Seamless car discovery, Exclusive deals and discounts, Easy EMI options",
    footerText: "Download app now",
    mediaImages: storeImages,
  },
};

export const WithRatingOnly: Story = {
  args: {
    rating: sampleRating,
    title: "Highly rated app!",
    description: "Trusted by millions of users.",
  },
};

export const WithBannerImageOnly: Story = {
  args: {
    bannerImage: sampleBannerImage,
    title: "Try our mobile app",
    footerText: "Download app now",
    mediaImages: storeImages,
  },
};

export const BackgroundOnly: Story = {
  args: {
    title: "CARS24 is better on app!",
    description:
      "Orbit services, Seamless car discovery, Exclusive deals and discounts, Easy EMI options",
    footerText: "Download app now",
    mediaImages: storeImages,
  },
};

export const FullStars: Story = {
  args: {
    rating: { score: 5, totalRatingsText: "100K+ Ratings" },
    title: "Perfect rating!",
  },
};

export const HalfStarRating: Story = {
  args: {
    bannerImage: sampleBannerImage,
    rating: { score: 3.5, totalRatingsText: "5K+ Ratings" },
    title: "Good rating",
    description: "We're working hard to improve.",
  },
};

export const MultipleMediaImages: Story = {
  args: {
    bannerImage: sampleBannerImage,
    rating: sampleRating,
    title: "Available everywhere",
    footerText: "Download app now",
    mediaImages: [
      ...storeImages,
      {
        imageUrl: "https://placehold.co/24x24/000000/ffffff?text=HW",
        alt: "Huawei AppGallery",
        onClick: () => window.open("https://appgallery.huawei.com", "_blank"),
      },
    ],
  },
};
