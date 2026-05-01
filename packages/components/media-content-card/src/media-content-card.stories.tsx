import type { Meta, StoryObj } from "@storybook/react-vite";
import MediaContentCard from "./index";

const meta: Meta<typeof MediaContentCard> = {
  title: "Components/MediaContentCard",
  component: MediaContentCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: {
      text: "Title",
      icon: { name: "placeholder-generate-outline" },
    },
    description: {
      text: "Description which can go upto 2 lines of text",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      underline: true,
      widgetHeader: {
        cta: {
          text: "Link Button",
          leadingIcon: "placeholder-generate-outline",
          trailingIcon: "placeholder-generate-outline",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "upload",
      icon: { name: "placeholder-generate-outline" },
      caption: "Description",
    },
  },
};

export const WithLoadedImage: Story = {
  args: {
    title: {
      text: "Media Content Card",
    },
    description: {
      text: "This card shows a loaded image in the media tile",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Learn More",
          trailingIcon: "chevron-right",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "loaded",
      imageUrl:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=80&h=80&fit=crop",
      alt: "Car image",
    },
  },
};

export const WithLoadedVideo: Story = {
  args: {
    title: {
      text: "Media Content Card",
    },
    description: {
      text: "This card shows a loaded video in the media tile",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Watch",
          trailingIcon: "chevron-right",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "loaded",
      videoUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      alt: "Flower video",
    },
  },
};

export const WithoutLinkButton: Story = {
  args: {
    title: {
      text: "Card Without Link Button",
    },
    description: {
      text: "This variation shows the card without a link button",
    },
    mediaTile: {
      state: "upload",
      icon: { name: "placeholder-generate-outline" },
      caption: "Description",
    },
  },
};

export const WithTitleIcon: Story = {
  args: {
    title: {
      text: "Title with Icon",
      icon: { name: "car-filled" },
    },
    description: {
      text: "This card has an icon on the right of the title",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Explore",
          trailingIcon: "chevron-right-outline",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "upload",
      icon: { name: "placeholder-generate-outline" },
      caption: "Description",
    },
  },
};

export const LoadingState: Story = {
  args: {
    title: {
      text: "Loading Content",
      icon: { name: "placeholder-generate-outline" },
    },
    description: {
      text: "Media tile in loading state",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "View Details",
          trailingIcon: "chevron-right",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "loading",
      loadingIndicator: "loader",
    },
  },
};

export const LinkButtonLeftIconOnly: Story = {
  args: {
    title: {
      text: "Back Navigation",
      icon: { name: "car-filled" },
    },
    description: {
      text: "Link button with left icon only (back action)",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Back",
          leadingIcon: "arrow-left-outline",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "upload",
      icon: { name: "placeholder-generate-outline" },
      caption: "Description",
    },
  },
};

export const LinkButtonRightIconOnly: Story = {
  args: {
    title: {
      text: "Forward Navigation",
      icon: { name: "car-filled" },
    },
    description: {
      text: "Link button with right icon only (forward action)",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Next",
          trailingIcon: "chevron-right-outline",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "upload",
      icon: { name: "placeholder-generate-outline" },
      caption: "Description",
    },
  },
};

export const PreviewWithVideoThumbnail: Story = {
  args: {
    title: {
      text: "Video Preview",
      icon: { name: "video-camera-filled" },
    },
    description: {
      text: "Preview state shows video thumbnail with play button overlay",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Watch Full Video",
          trailingIcon: "chevron-right-outline",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "preview",
      videoUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      alt: "Video preview",
      overlayAction: {
        icon: { name: "video-camera-movie-play-outline" },
        onClick: () => console.log("Play video"),
      },
    },
  },
};

export const PreviewWithImageThumbnail: Story = {
  args: {
    title: {
      text: "Image Preview",
      icon: { name: "image-filled" },
    },
    description: {
      text: "Preview state shows image thumbnail with edit button overlay",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Edit Image",
          trailingIcon: "chevron-right-outline",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "preview",
      imageUrl:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=80&h=80&fit=crop",
      alt: "Image preview",
      overlayAction: {
        icon: { name: "edit-outline" },
        onClick: () => console.log("Edit image"),
      },
    },
  },
};

export const UploadableMediaTile: Story = {
  args: {
    title: {
      text: "Upload Media",
      icon: { name: "car-filled" },
    },
    description: {
      text: "Click the media tile to upload images or videos",
    },
    linkButton: {
      tone: "neutral",
      size: "sm",
      widgetHeader: {
        cta: {
          text: "Browse Files",
          trailingIcon: "chevron-right-outline",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "#" },
          },
        },
      },
    },
    mediaTile: {
      state: "upload",
      icon: { name: "placeholder-generate-outline" },
      caption: "Upload",
      onFileUpload: (file: File) => console.log("File uploaded:", file.name),
      acceptedFileTypes: "image/*,video/*",
    },
  },
};
