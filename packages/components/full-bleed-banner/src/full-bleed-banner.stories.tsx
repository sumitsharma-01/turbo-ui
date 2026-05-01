import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FullBleedBanner from "./index";

const meta: Meta<typeof FullBleedBanner> = {
  title: "Components/FullBleedBanner",
  component: FullBleedBanner,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A full-bleed banner component that displays images with configurable aspect ratios and themes. Perfect for edge-to-edge promotional content.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full h-full">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    media: {
      control: { type: "object" },
      description:
        "Media object containing URL, type, alt text, and fallback. For video type, use videoUrl for the video source (preferred); url is used as fallback or for poster.",
    },
    redirection: {
      control: { type: "object" },
      description: "Redirection configuration for when banner is clicked",
    },
    configuration: {
      control: { type: "object" },
      description: "Configuration including aspect ratio and theme settings",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Widget header with title, subtitle, description, and CTA",
    },
    onItemClick: {
      action: "banner-clicked",
      description: "Callback when the banner is clicked",
    },
    onHeaderCtaClick: {
      action: "header-cta-clicked",
      description: "Callback when the header CTA is clicked",
    },
    onVideoClick: {
      action: "video-clicked",
      description:
        "Callback when the video is clicked, returns event, media, and isPlaying state",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Base contract for stories
// const baseContract: BannerContract = {
//   key: "static_banner",
//   type: "STATIC_FULL_BLEED",
//   data: {
//     media: {
//       url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
//       type: "image",
//       alt: "Beautiful landscape with mountains and lake",
//       fallbackUrl: "",
//       id: "landscape-1",
//     },
//     redirection: {
//       action: "DEEP_LINK",
//       data: { url: "/landscape-details" },
//       ga: { event: "banner_click", category: "promotional" },
//     },
//     configuration: {
//       aspectRatio: 0.5625,
//       aspectRatioValue: "16/9",
//     },
//   },
//   viewGa: {
//     eventAction: "banner_view",
//     eventCategory: "super_app_sdk_home_page",
//     eventLabel: "hero_banner",
//   },
// };

// Card: 360x180px, Ratio: 2:1
export const Ratio2_1: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=360&h=180&fit=crop",
      type: "image",
      alt: "Card 360x180px, Ratio 2:1",
      fallbackUrl: "",
      id: "ratio-2-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/landscape-details" },
      ga: { event: "banner_click", category: "promotional" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        mediaId: media.id,
        mediaUrl: media.url,
      });
    },
  },
};

// Card: 360x240px, Ratio: 3:2
export const Ratio3_2: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=360&h=240&fit=crop",
      type: "image",
      alt: "Card 360x240px, Ratio 3:2",
      fallbackUrl: "",
      id: "ratio-3-2",
    },
    redirection: {
      action: "BOTTOM_SHEET",
      data: { url: "/forest-details" },
      ga: { event: "banner_click", category: "nature" },
    },
    configuration: {
      aspectRatio: 0.6667,
      aspectRatioValue: "3/2",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        mediaId: media.id,
        mediaUrl: media.url,
      });
    },
  },
};

// Card: 360x360px, Ratio: 1:1
export const Ratio1_1: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=360&h=360&fit=crop",
      type: "image",
      alt: "Card 360x360px, Ratio 1:1",
      fallbackUrl: "",
      id: "ratio-1-1",
    },
    redirection: {
      action: "FULL_PAGE_MODAL",
      data: { url: "/city-details" },
      ga: { event: "banner_click", category: "urban" },
    },
    configuration: {
      aspectRatio: 1.0,
      aspectRatioValue: "1/1",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        mediaId: media.id,
        mediaUrl: media.url,
      });
    },
  },
};

// Card: 360x450px, Ratio: 4:5
export const Ratio4_5: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=360&h=450&fit=crop",
      type: "image",
      alt: "Card 360x450px, Ratio 4:5",
      fallbackUrl: "",
      id: "ratio-4-5",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/architecture-details" },
      ga: { event: "banner_click", category: "architecture" },
    },
    configuration: {
      aspectRatio: 1.25,
      aspectRatioValue: "4/5",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        mediaId: media.id,
        mediaUrl: media.url,
      });
    },
  },
};

// With Header Light Theme
export const WithHeaderLightTheme: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
      type: "image",
      alt: "Featured promotional banner",
      fallbackUrl: "",
      id: "featured-banner",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/promotions" },
      ga: { event: "banner_click", category: "promotional" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
      theme: "light",
    },
    widgetHeader: {
      title: "Featured Promotions",
      subTitle: "Limited Time Offers",
      description: "Discover amazing deals and exclusive offers",
      cta: {
        text: "View All",
      },
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", media.id);
    },
    onHeaderCtaClick: () => {
      console.log("Header CTA clicked");
    },
  },
};

// With Header Dark Theme
export const WithHeaderDarkTheme: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=675&fit=crop",
      type: "image",
      alt: "Dark themed banner",
      fallbackUrl: "",
      id: "dark-banner",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/collections" },
      ga: { event: "banner_click", category: "collections" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
      theme: "dark",
      backgroundColor: "#1f2937",
    },
    widgetHeader: {
      title: "Exclusive Collections",
      subTitle: "Premium Selection",
      description: "Explore our curated collection of premium items",
      cta: {
        text: "Explore Now",
      },
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", media.id);
    },
    onHeaderCtaClick: () => {
      console.log("Header CTA clicked");
    },
  },
};

// Video Banner Story
export const VideoBanner: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
      type: "video",
      alt: "Video banner with play controls",
      fallbackUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
      id: "video-banner",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/video-details" },
      ga: { event: "video_click", category: "video" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
      theme: "light",
    },
    onItemClick: (event, media) => {
      console.log("=>media", media);
    },
    onVideoClick: (event, media, isPlaying) => {
      console.log("=>isPlaying", isPlaying);
      console.log("=>media", media);
    },
  },
};

// Video Banner with Header
export const VideoBannerWithHeader: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=675&fit=crop",
      type: "video",
      alt: "Featured video content",
      fallbackUrl:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=675&fit=crop",
      id: "featured-video",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=675&fit=crop",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/featured-video" },
      ga: { event: "video_click", category: "featured" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
      theme: "dark",
      backgroundColor: "#1f2937",
    },
    widgetHeader: {
      title: "Featured Videos",
      subTitle: "Watch Now",
      description: "Explore our curated video collection",
      cta: {
        text: "View All Videos",
      },
    },
    onItemClick: (event, media) => {
      console.log("=>media", media);
    },
    onVideoClick: (event, media, isPlaying) => {
      console.log("=>isPlaying", isPlaying);
      console.log("=>media", media);
    },
    onHeaderCtaClick: () => {
      console.log("Header CTA clicked");
    },
  },
};

// Video Banner with Autoplay (scroll down to see the video auto-play)
export const VideoBannerAutoplayOnScroll: StoryObj = {
  render: () => (
    <div className="w-full">
      {/* First fold - Image banners */}
      <FullBleedBanner
        media={{
          url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
          type: "image",
          alt: "Mountain landscape banner 1",
          fallbackUrl: "",
          id: "banner-1",
        }}
        redirection={{
          action: "DEEP_LINK",
          data: { url: "/banner-1" },
          ga: { event: "banner_click", category: "promotional" },
        }}
        configuration={{
          aspectRatio: 0.5625,
          aspectRatioValue: "16/9",
          theme: "light",
        }}
        widgetHeader={{
          title: "Welcome to Our Store",
          subTitle: "Scroll down to see auto-playing video",
          description:
            "The video below will auto-play when it enters the viewport",
        }}
      />

      <FullBleedBanner
        media={{
          url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=675&fit=crop",
          type: "image",
          alt: "Forest landscape banner 2",
          fallbackUrl: "",
          id: "banner-2",
        }}
        redirection={{
          action: "DEEP_LINK",
          data: { url: "/banner-2" },
          ga: { event: "banner_click", category: "nature" },
        }}
        configuration={{
          aspectRatio: 0.5625,
          aspectRatioValue: "16/9",
          theme: "dark",
          backgroundColor: "#1f2937",
        }}
        widgetHeader={{
          title: "Explore Nature",
          subTitle: "Keep scrolling...",
        }}
      />

      <FullBleedBanner
        media={{
          url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=675&fit=crop",
          type: "image",
          alt: "City skyline banner 3",
          fallbackUrl: "",
          id: "banner-3",
        }}
        redirection={{
          action: "DEEP_LINK",
          data: { url: "/banner-3" },
          ga: { event: "banner_click", category: "urban" },
        }}
        configuration={{
          aspectRatio: 0.5625,
          aspectRatioValue: "16/9",
          theme: "light",
        }}
        widgetHeader={{
          title: "Urban Adventures",
          subTitle: "Almost there...",
        }}
      />

      {/* Second fold - Video banner with autoplay */}
      <FullBleedBanner
        media={{
          url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
          type: "video",
          alt: "Auto-playing video banner",
          fallbackUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
          id: "autoplay-video",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          thumbnailUrl:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
        }}
        redirection={{
          action: "DEEP_LINK",
          data: { url: "/autoplay-video" },
          ga: { event: "video_autoplay", category: "video" },
        }}
        configuration={{
          aspectRatio: 0.5625,
          aspectRatioValue: "16/9",
          theme: "dark",
          backgroundColor: "#0f172a",
          autoplay: true,
        }}
        widgetHeader={{
          title: "🎬 Auto-Playing Video",
          subTitle: "This video auto-plays when visible!",
          description:
            "The video automatically plays when 50% of it is visible in the viewport and pauses when scrolled away.",
        }}
        onVideoClick={(event, media, isPlaying) => {
          console.log("=>isPlaying", isPlaying);
          console.log("=>media", media);
        }}
      />

      {/* Additional banners after video */}
      <FullBleedBanner
        media={{
          url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=675&fit=crop",
          type: "image",
          alt: "Shopping banner",
          fallbackUrl: "",
          id: "banner-4",
        }}
        redirection={{
          action: "DEEP_LINK",
          data: { url: "/banner-4" },
          ga: { event: "banner_click", category: "shopping" },
        }}
        configuration={{
          aspectRatio: 0.5625,
          aspectRatioValue: "16/9",
          theme: "light",
        }}
        widgetHeader={{
          title: "Continue Shopping",
          subTitle: "Scroll back up to pause the video",
        }}
      />
    </div>
  ),
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "**Scroll down to see the autoplay feature in action!** The video is placed in the second fold. When you scroll down and the video becomes 50% visible, it automatically starts playing. When you scroll away, it pauses. This demonstrates the `autoplay: true` configuration option.",
      },
    },
  },
};
