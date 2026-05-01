import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import type { TestimonialData } from "./index";
import Testimonial from "./index";

const meta: Meta<typeof Testimonial> = {
  title: "Components/Testimonial",
  component: Testimonial,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div className="w-[390px] overflow-hidden">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: {
      control: "object",
    },
    configuration: {
      control: "object",
    },
    items: {
      control: "object",
    },
    cta: {
      control: "object",
    },
    onItemClick: { action: "item clicked" },
    onPrimaryCTAClick: { action: "cta clicked" },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
    },
    showInitials: {
      control: "boolean",
      description: "Show initials when no profile image is available",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample testimonial data
const createTestimonialData = (): TestimonialData => ({
  widgetHeader: {
    title: "Customer Reviews",
    subTitle: "What our clients say",
    description: "Honest feedback from satisfied customers",
    tag: "NEW",
  },
  configuration: {
    autoPlay: false,
    autoPlayInterval: 4000,

    addExtraPadding: false,
  },
  items: [
    {
      id: "1",
      text: "The car appeared to be in pristine condition, almost as if it had just rolled off the showroom floor. However, the report revealed that it had been involved in two accidents.the report revealed that it had been involved in two accidents.the report revealed that it had been it had been",
      title: "Mr. Pushkar Mehta",
      subTitle: {
        leftText: "bought vehicle history report",
        rightText: "12 Aug, 2025",
      },
      rating: { value: 4.5, totalCount: 5 },
      media: {
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        type: "image",
        alt: "Customer photo",
      },
    },
    {
      id: "2",
      text: "Outstanding service! The team went above and beyond to ensure everything was perfect. I couldn't be happier with the comprehensive results.",
      title: "Ms. Priya Sharma",
      subTitle: {
        leftText: "purchased premium package",
        rightText: "10 Aug, 2025",
      },
      rating: { value: 3.4, totalCount: 5 },
      media: {
        url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        type: "image",
        alt: "Customer photo",
      },
    },
    {
      id: "3",
      text: "Excellent experience from start to finish. The platform is user-friendly and the support team is very responsive. Highly recommend this service!",
      title: "Mr. Rajesh Kumar",
      subTitle: {
        leftText: "used inspection service",
        rightText: "8 Aug, 2025",
      },
      rating: { value: 2.5, totalCount: 5 },
      media: {
        url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        type: "image",
        alt: "Customer photo",
      },
    },
    {
      id: "4",
      text: "Professional service with exceptional attention to detail. The comprehensive report helped me make an informed decision about my purchase.",
      title: "Mrs. Anita Singh",
      subTitle: {
        leftText: "ordered detailed inspection",
        rightText: "6 Aug, 2025",
      },
      rating: { value: 2.1, totalCount: 5 },
      media: {
        url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        type: "image",
        alt: "Customer photo",
      },
    },
  ],
});

export const Default: Story = {
  args: {
    ...createTestimonialData(),
  },
};

export const WithAutoPlayEnabled: Story = {
  args: {
    ...createTestimonialData(),
    configuration: {
      ...createTestimonialData().configuration,
      autoPlay: true,
      autoPlayInterval: 4000,
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full h-screen">
        <Story />
      </div>
    ),
  ],
};

export const WithExtraPadding: Story = {
  args: {
    ...createTestimonialData(),
    configuration: {
      ...createTestimonialData().configuration,
      addExtraPadding: true,
    },
  },
};

export const NoAutoPlay: Story = {
  args: {
    ...createTestimonialData(),
    configuration: {
      ...createTestimonialData().configuration,
      autoPlay: false,
    },
  },
};

export const SingleTestimonial: Story = {
  args: {
    ...createTestimonialData(),
    items: [createTestimonialData().items[0]],
  },
};

export const CustomColors: Story = {
  args: {
    ...createTestimonialData(),
    configuration: {
      ...createTestimonialData().configuration,
      addExtraPadding: true,
    },
  },
};

export const FastAutoPlay: Story = {
  args: {
    ...createTestimonialData(),
    configuration: {
      ...createTestimonialData().configuration,
      autoPlayInterval: 2000,
    },
  },
};

export const WithoutHeaderCTA: Story = {
  args: {
    ...createTestimonialData(),
    widgetHeader: {
      ...createTestimonialData().widgetHeader,
      cta: undefined,
    },
  },
};

export const DarkTheme: Story = {
  args: {
    ...createTestimonialData(),
    configuration: {
      autoPlay: true,
      autoPlayInterval: 4000,
      theme: "dark",
      backgroundColor: "#000000",
      addExtraPadding: false,
    },
  },
};

export const MinimalHeader: Story = {
  args: {
    ...createTestimonialData(),
    widgetHeader: {
      title: "Reviews",
    },
  },
};

export const RatingShowcase: Story = {
  args: {
    ...createTestimonialData(),
    widgetHeader: {
      title: "Customer Ratings",
      subTitle: "See how our customers rate us",
      description: "Showcasing different rating values with star icons",
    },
    items: [
      {
        id: "1",
        text: "Perfect service! Everything exceeded my expectations. Highly recommend to everyone!",
        title: "John Smith",
        rating: { value: 3.5, totalCount: 5 },
        subTitle: {
          leftText: "premium service",
          rightText: "Today",
        },
        media: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          type: "image" as const,
          alt: "John Smith",
        },
      },
      {
        id: "2",
        text: "Great experience overall, just a small hiccup with delivery timing but resolved quickly.",
        title: "Sarah Johnson",
        rating: { value: 3.4, totalCount: 5 },
        subTitle: {
          leftText: "standard package",
          rightText: "Yesterday",
        },
        media: {
          url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
          type: "image" as const,
          alt: "Sarah Johnson",
        },
      },
      {
        id: "3",
        text: "Good service, met my expectations. Would use again for future needs.",
        title: "Mike Davis",
        rating: { value: 2.5, totalCount: 5 },
        subTitle: {
          leftText: "basic service",
          rightText: "2 days ago",
        },
        media: {
          url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          type: "image" as const,
          alt: "Mike Davis",
        },
      },
      {
        id: "4",
        text: "Decent service but room for improvement in customer communication.",
        title: "Lisa Wilson",
        rating: { value: 2.4, totalCount: 5 },
        subTitle: {
          leftText: "consultation",
          rightText: "3 days ago",
        },
        media: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
          type: "image" as const,
          alt: "Lisa Wilson",
        },
      },
      {
        id: "5",
        text: "Average experience, got the job done but nothing exceptional.",
        title: "Tom Brown",
        rating: { value: 3.0, totalCount: 5 },
        subTitle: {
          leftText: "basic check",
          rightText: "1 week ago",
        },
        media: {
          url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
          type: "image" as const,
          alt: "Tom Brown",
        },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story showcases the star rating system with different rating values (5.0, 4.5, 4.0, 3.5, 3.0) to demonstrate filled, half-filled, and empty star states.",
      },
    },
  },
};

export const WithInitials: Story = {
  args: {
    ...createTestimonialData(),
    widgetHeader: {
      title: "Customer Reviews",
      subTitle: "Testimonials with initials",
      description: "When no profile image is available, initials are shown",
    },
    showInitials: true,
    items: [
      {
        id: "1",
        text: "The car appeared to be in pristine condition, almost as if it had just rolled off the showroom floor. The detailed report helped me make an informed decision.",
        title: "Mr. Pushkar Mehta",
        subTitle: {
          leftText: "bought vehicle history report",
          rightText: "12 Aug, 2025",
        },
        rating: { value: 4.5, totalCount: 5 },
      },
      {
        id: "2",
        text: "Outstanding service! The team went above and beyond to ensure everything was perfect. I couldn't be happier with the comprehensive results.",
        title: "Ms. Priya Sharma",
        subTitle: {
          leftText: "purchased premium package",
          rightText: "10 Aug, 2025",
        },
        rating: { value: 5.0, totalCount: 5 },
      },
      {
        id: "3",
        text: "Excellent experience from start to finish. The platform is user-friendly and the support team is very responsive.",
        title: "Mr. Rajesh Kumar",
        subTitle: {
          leftText: "used inspection service",
          rightText: "8 Aug, 2025",
        },
        rating: { value: 4.0, totalCount: 5 },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates the showInitials feature where user initials are displayed in a circular badge when no profile image is available.",
      },
    },
  },
};

export const MixedWithAndWithoutImages: Story = {
  args: {
    ...createTestimonialData(),
    widgetHeader: {
      title: "Customer Reviews",
      subTitle: "Mixed testimonials",
      description: "Some with images, some with initials",
    },
    showInitials: true,
    items: [
      {
        id: "1",
        text: "Great service with detailed inspection report. Very satisfied with the outcome and professionalism shown throughout.",
        title: "Mr. Amit Verma",
        subTitle: {
          leftText: "bought vehicle history report",
          rightText: "15 Aug, 2025",
        },
        rating: { value: 4.5, totalCount: 5 },
        media: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          type: "image" as const,
          alt: "Amit Verma",
        },
      },
      {
        id: "2",
        text: "Outstanding service! The team was professional and thorough. Highly recommend to anyone looking for quality work.",
        title: "Ms. Sneha Patel",
        subTitle: {
          leftText: "purchased premium package",
          rightText: "13 Aug, 2025",
        },
        rating: { value: 5.0, totalCount: 5 },
      },
      {
        id: "3",
        text: "Very happy with the detailed inspection. Everything was explained clearly and the report was comprehensive.",
        title: "Mr. Karthik Reddy",
        subTitle: {
          leftText: "used inspection service",
          rightText: "11 Aug, 2025",
        },
        rating: { value: 4.0, totalCount: 5 },
        media: {
          url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          type: "image" as const,
          alt: "Karthik Reddy",
        },
      },
      {
        id: "4",
        text: "Excellent experience overall. The process was smooth and the results exceeded my expectations.",
        title: "Mrs. Deepa Nair",
        subTitle: {
          leftText: "ordered detailed inspection",
          rightText: "9 Aug, 2025",
        },
        rating: { value: 4.5, totalCount: 5 },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story shows a combination of testimonials with profile images and those displaying initials, demonstrating the fallback behavior.",
      },
    },
  },
};

export const InitialsWithoutRating: Story = {
  args: {
    ...createTestimonialData(),
    widgetHeader: {
      title: "Customer Testimonials",
      subTitle: "Feedback without ratings",
      description:
        "Showcasing initials feature with testimonials that have no star ratings",
    },
    showInitials: true,
    items: [
      {
        id: "1",
        text: "The service was excellent and the team was very professional. They answered all my questions and provided detailed information about the vehicle history. I felt confident in my purchase decision thanks to their comprehensive report.",
        title: "Mr. Vikram Singh",
        subTitle: {
          leftText: "bought vehicle history report",
          rightText: "14 Aug, 2025",
        },
        rating: {
          value: 4.5,
          totalCount: 5,
        },
      },
      {
        id: "2",
        text: "Highly impressed with the level of detail in the inspection report. The team was punctual, thorough, and very knowledgeable. Would definitely recommend their services to friends and family.",
        title: "Ms. Neha Kapoor",
        subTitle: {
          leftText: "purchased inspection service",
          rightText: "12 Aug, 2025",
        },
        rating: {
          value: 4.5,
          totalCount: 5,
        },
      },
      {
        id: "3",
        text: "Professional service from start to finish. The report was delivered on time and contained all the information I needed. Very satisfied with the overall experience and attention to detail.",
        title: "Mr. Arjun Malhotra",
        subTitle: {
          leftText: "ordered premium package",
          rightText: "10 Aug, 2025",
        },
        rating: {
          value: 4.5,
          totalCount: 5,
        },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates testimonials with initials but without star ratings, showing more text space for the testimonial content.",
      },
    },
  },
};
