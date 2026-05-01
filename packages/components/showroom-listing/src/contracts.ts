/**
 * Contract data for Showroom Listing component
 * Uses the same structure as ShowroomCard to ensure compatibility
 */
import type { ShowroomCardProps } from "@cspl/showroom-card";

/**
 * Mock showroom data that follows the proper ShowroomCard contract
 * This ensures compatibility between showroom-listing and showroom-card components
 */
export const mockShowroomCardData: ShowroomCardProps[] = [
  {
    id: "1",
    location: {
      leftText: "4.5km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    locationRedirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://maps.app.goo.gl/example1",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory: "Piyush Mahendra Mall | showroom_location_click",
        eventLabel: "showroom_location_click",
      },
    },
    media: {
      alt: "Piyush Mahendra Mall Showroom",
      fallbackUrl:
        "https://images.pexels.com/photos/346529/pexels-photo-346529.jpeg",
      type: "image",
    },
    numberOfCars: "135+ cars",
    primaryCta: {
      redirection: {
        action: "DEEP_LINK",
        data: {
          code: "LC_1",
          url: "https://example.com/showroom/1",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "Piyush Mahendra Mall | view_all_click",
          eventLabel: "view_all_click",
        },
      },
      text: "View showroom",
    },
    secondaryCta: {
      leftIcon: "call-outline",
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "+919876543210",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "Piyush Mahendra Mall | call_click",
          eventLabel: "call_click",
        },
      },
      text: "Call us now",
    },
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 8 PM",
      statusColor: "#008236",
    },
    viewGa: {
      eventAction: "user_car",
      eventCategory: "super_app_sdk_home_page",
      eventLabel: "all",
    },
    title: "Piyush Mahendra Mall",
    subTitle: "Sector 56, Gurgaon",
  },
  {
    id: "2",
    location: {
      leftText: "2.1km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    locationRedirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://maps.app.goo.gl/example2",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory: "DLF Cyber City | showroom_location_click",
        eventLabel: "showroom_location_click",
      },
    },
    media: {
      alt: "DLF Cyber City Showroom",
      fallbackUrl:
        "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg",
      type: "image",
    },
    numberOfCars: "89+ cars",
    primaryCta: {
      redirection: {
        action: "DEEP_LINK",
        data: {
          code: "LC_2",
          url: "https://example.com/showroom/2",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "DLF Cyber City | view_all_click",
          eventLabel: "view_all_click",
        },
      },
      text: "View showroom",
    },
    secondaryCta: {
      leftIcon: "call-outline",
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "+919876543211",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "DLF Cyber City | call_click",
          eventLabel: "call_click",
        },
      },
      text: "Call us now",
    },
    showroomStatus: {
      leftText: "Closed",
      rightText: "Opens at 10 AM",
      statusColor: "#DC2626",
    },
    viewGa: {
      eventAction: "user_car",
      eventCategory: "super_app_sdk_home_page",
      eventLabel: "all",
    },
    title: "DLF Cyber City",
    subTitle: "Sector 24, Gurgaon",
  },
];
