import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ContactUsFloater from "./index";
import BottomNav from "@cspl/bottom-nav";

const meta: Meta<typeof ContactUsFloater> = {
  title: "Components/ContactUsFloater",
  component: ContactUsFloater,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
      description:
        "Size of the floater (small: 28x28, medium: 44x44, large: 56x56)",
    },
    hideOnScroll: {
      control: { type: "boolean" },
      description:
        "Whether to move with scroll (synced with BottomNav behavior)",
    },
    bottomNavHeight: {
      control: { type: "number" },
      description: "Height of the BottomNav in pixels (default: 61)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleMedia = {
  url: "https://media.cars24.com/cars24/brand/12330d28-b357-4010-8d0c-6141a3f82e48MARUTISUZUKI17.png",
  alt: "Contact Us",
  fallbackUrl: "https://via.placeholder.com/56",
};

const whatsappMedia = {
  url: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",
  alt: "WhatsApp",
};

const callMedia = {
  url: "https://cdn-icons-png.flaticon.com/512/724/724664.png",
  alt: "Call Us",
};

export const Default: Story = {
  args: {
    media: sampleMedia,
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://example.com/contact",
      },
    },
    onClick: (redirection) => {
      console.log("=>floaterClicked", redirection);
      alert(`Redirecting to: ${JSON.stringify(redirection?.data)}`);
    },
  },
};

export const Small: Story = {
  args: {
    media: sampleMedia,
    size: "small",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://example.com/contact",
      },
    },
    onClick: (redirection) => {
      console.log("=>floaterClicked", redirection);
      alert(
        `Small floater clicked! Redirecting to: ${JSON.stringify(redirection?.data)}`,
      );
    },
  },
};

export const Medium: Story = {
  args: {
    media: sampleMedia,
    size: "medium",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://example.com/contact",
      },
    },
    onClick: (redirection) => {
      console.log("=>floaterClicked", redirection);
      alert(
        `Medium floater clicked! Redirecting to: ${JSON.stringify(redirection?.data)}`,
      );
    },
  },
};

export const Large: Story = {
  args: {
    media: sampleMedia,
    size: "large",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://example.com/contact",
      },
    },
    onClick: (redirection) => {
      console.log("=>floaterClicked", redirection);
      alert(
        `Large floater clicked! Redirecting to: ${JSON.stringify(redirection?.data)}`,
      );
    },
  },
};

export const WhatsAppFloater: Story = {
  args: {
    media: whatsappMedia,
    size: "large",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://wa.me/1234567890",
        appRedirection: "whatsapp://send?phone=1234567890",
      },
      ga: {
        eventAction: "whatsapp_click",
        eventCategory: "contact",
      },
    },
    onClick: (redirection) => {
      console.log("=>whatsappClicked", redirection);
      alert(`Opening WhatsApp: ${JSON.stringify(redirection?.data)}`);
    },
  },
};

export const CallFloater: Story = {
  args: {
    media: callMedia,
    size: "medium",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "tel:+1234567890",
      },
      ga: {
        eventAction: "call_click",
        eventCategory: "contact",
      },
    },
    onClick: (redirection) => {
      console.log("=>callClicked", redirection);
      alert(`Calling: ${JSON.stringify(redirection?.data)}`);
    },
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-gray-500">Small (28x28)</span>
        <div className="relative w-20 h-20 bg-gray-100 rounded flex items-center justify-center">
          <ContactUsFloater
            media={sampleMedia}
            size="small"
            className="static!"
            onClick={(redirection) => {
              console.log("=>smallClicked", redirection);
            }}
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-gray-500">Medium (44x44)</span>
        <div className="relative w-20 h-20 bg-gray-100 rounded flex items-center justify-center">
          <ContactUsFloater
            media={sampleMedia}
            size="medium"
            className="static!"
            onClick={(redirection) => {
              console.log("=>mediumClicked", redirection);
            }}
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-gray-500">Large (56x56)</span>
        <div className="relative w-20 h-20 bg-gray-100 rounded flex items-center justify-center">
          <ContactUsFloater
            media={sampleMedia}
            size="large"
            className="static!"
            onClick={(redirection) => {
              console.log("=>largeClicked", redirection);
            }}
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of all available sizes: small (28x28), medium (44x44), large (56x56).",
      },
    },
  },
};

export const BottomSheet: Story = {
  args: {
    media: sampleMedia,
    size: "large",
    redirection: {
      action: "BOTTOM_SHEET",
      data: {
        sheetId: "contact-options",
        title: "Contact Options",
      },
    },
    onClick: (redirection) => {
      console.log("=>bottomSheetClicked", redirection);
      alert(`Opening bottom sheet: ${JSON.stringify(redirection?.data)}`);
    },
  },
};

// Navigation items for the BottomNav demo
const navItems = [
  { id: "home", label: "Home", icon: "icon-home" },
  { id: "search", label: "Search", icon: "icon-search" },
  { id: "favorites", label: "Favorites", icon: "icon-heart" },
  { id: "profile", label: "Profile", icon: "icon-user" },
];

/**
 * Demonstrates the ContactUsFloater working alongside BottomNav.
 * Both components use the same scroll threshold (10px) and move together.
 * Scroll down to see both hide, scroll up to see both appear.
 */
export const WithBottomNav: Story = {
  render: () => (
    <div style={{ height: "200vh", paddingTop: "20px" }}>
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f3f4f6",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ marginBottom: "10px", fontWeight: "bold" }}>
          Scroll Behavior Demo
        </h3>
        <p style={{ fontSize: "14px", color: "#666" }}>
          Scroll down to see both the ContactUsFloater and BottomNav hide
          together. Scroll up to see them reappear. Both use the same scroll
          threshold (10px).
        </p>
      </div>

      {/* Spacer content to enable scrolling */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          style={{
            padding: "20px",
            marginBottom: "10px",
            backgroundColor: i % 2 === 0 ? "#e5e7eb" : "#f9fafb",
            borderRadius: "8px",
          }}
        >
          <p>Content block {i + 1}</p>
        </div>
      ))}

      {/* BottomNav */}
      <BottomNav
        navItems={navItems}
        activeTab="home"
        onTabChange={(tabId) => {
          console.log("=>tabChanged", tabId);
        }}
        hideOnScroll={true}
      />

      {/* ContactUsFloater - positioned above BottomNav */}
      <ContactUsFloater
        media={whatsappMedia}
        size="large"
        hideOnScroll={true}
        bottomNavHeight={61}
        redirection={{
          action: "DEEP_LINK",
          data: {
            url: "https://wa.me/1234567890",
          },
        }}
        onClick={(redirection) => {
          console.log("=>floaterClicked", redirection);
          alert(`Opening: ${JSON.stringify(redirection?.data)}`);
        }}
      />
    </div>
  ),
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Demonstrates the ContactUsFloater working with BottomNav. Both components hide/show together on scroll using the same threshold.",
      },
    },
  },
};

/**
 * Floater without scroll behavior - stays fixed above BottomNav
 */
export const StaticWithBottomNav: Story = {
  render: () => (
    <div style={{ height: "150vh", paddingTop: "20px" }}>
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f3f4f6",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ marginBottom: "10px", fontWeight: "bold" }}>
          Static Floater (no scroll hide)
        </h3>
        <p style={{ fontSize: "14px", color: "#666" }}>
          The floater stays visible while scrolling. Set hideOnScroll=false to
          disable scroll behavior.
        </p>
      </div>

      {/* Spacer content */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          style={{
            padding: "20px",
            marginBottom: "10px",
            backgroundColor: i % 2 === 0 ? "#e5e7eb" : "#f9fafb",
            borderRadius: "8px",
          }}
        >
          <p>Content block {i + 1}</p>
        </div>
      ))}

      {/* BottomNav */}
      <BottomNav
        navItems={navItems}
        activeTab="home"
        onTabChange={(tabId) => {
          console.log("=>tabChanged", tabId);
        }}
        hideOnScroll={true}
      />

      {/* ContactUsFloater - does NOT hide on scroll */}
      <ContactUsFloater
        media={callMedia}
        size="large"
        hideOnScroll={false}
        bottomNavHeight={61}
        redirection={{
          action: "DEEP_LINK",
          data: {
            url: "tel:+1234567890",
          },
        }}
        onClick={(redirection) => {
          console.log("=>floaterClicked", redirection);
          alert(`Calling: ${JSON.stringify(redirection?.data)}`);
        }}
      />
    </div>
  ),
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Floater with hideOnScroll=false stays fixed above BottomNav even when scrolling.",
      },
    },
  },
};
