import type { Meta, StoryObj } from "@storybook/react-vite";
import SeoSectionExpandableList from "./index";

// Example CMS-like payload matching the requested format
const cmsData = {
  key: "SEO_SECTION_EXPANDABLE_LIST",
  type: "SEO_SECTION_EXPANDABLE_LIST",
  data: {
    widgetHeader: {
      title: "Pay traffic challan in other states",
      subTitle: "",
      description: "",
      tag: "",
      cta: {},
    },
    configuration: {
      gap: 12,
      theme: "dark",
      backgroundColor: "#000000",
      addExtraPadding: false,
      numberOfItems: "5",
    },
    items: [
      {
        url: "dl/traffic-challan/delhi",
        description: "Pay traffic challan in Delhi",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "mh/traffic-challan/mumbai",
        description: "Pay traffic challan in Mumbai",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "ka/traffic-challan/bengaluru",
        description: "Pay traffic challan in Bengaluru",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "tn/traffic-challan/chennai",
        description: "Pay traffic challan in Chennai",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "gj/traffic-challan/ahmedabad",
        description: "Pay traffic challan in Ahmedabad",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "pb/traffic-challan/chandigarh",
        description: "Pay traffic challan in Chandigarh",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "up/traffic-challan/lucknow",
        description: "Pay traffic challan in Lucknow",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "rj/traffic-challan/jaipur",
        description: "Pay traffic challan in Jaipur",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "hr/traffic-challan/gurgaon",
        description: "Pay traffic challan in Gurgaon",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "wb/traffic-challan/kolkata",
        description: "Pay traffic challan in Kolkata",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "dl/traffic-challan/delhi",
        description: "Pay traffic challan in Delhi",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "mh/traffic-challan/mumbai",
        description: "Pay traffic challan in Mumbai",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "ka/traffic-challan/bengaluru",
        description: "Pay traffic challan in Bengaluru",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "tn/traffic-challan/chennai",
        description: "Pay traffic challan in Chennai",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "gj/traffic-challan/ahmedabad",
        description: "Pay traffic challan in Ahmedabad",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "pb/traffic-challan/chandigarh",
        description: "Pay traffic challan in Chandigarh",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "up/traffic-challan/lucknow",
        description: "Pay traffic challan in Lucknow",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "rj/traffic-challan/jaipur",
        description: "Pay traffic challan in Jaipur",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "hr/traffic-challan/gurgaon",
        description: "Pay traffic challan in Gurgaon",
        trailingIcon: "chevron-right-outline",
      },
      {
        url: "wb/traffic-challan/kolkata",
        description: "Pay traffic challan in Kolkata",
        trailingIcon: "chevron-right-outline",
      },
    ],
  },
  cta: {
    text: "View all states",
    leftIcon: "",
    rightIcon: "chevron-right-outline",
    redirection: {
      action: "DEEP_LINK",
      data: {},
      ga: {},
    },
  },
};

const mapCMSPayloadToProps = (payload: typeof cmsData) => {
  return {
    widgetHeader: payload.data.widgetHeader,
    items: payload.data.items,
    configuration: {
      numberOfItems: payload.data.configuration
        ?.numberOfItems as unknown as number,
      theme: payload.data.configuration?.theme,
      backgroundColor: payload.data.configuration?.backgroundColor,
    },
    cta: payload.cta,
    secondaryCta: {
      text: "View less",
      rightIcon: "chevron-right-outline",
      redirection: {
        action: "DEEP_LINK",
        data: {},
        ga: {},
      },
    },
  };
};

const meta: Meta<typeof SeoSectionExpandableList> = {
  title: "Components/SeoSectionExpandableList",
  component: SeoSectionExpandableList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const FromCMSPayload: Story = {
  args: {
    ...mapCMSPayloadToProps(cmsData),
  },
};

export const CollapsedByThree: Story = {
  args: {
    ...mapCMSPayloadToProps({
      ...cmsData,
      data: {
        ...cmsData.data,
        configuration: { ...cmsData.data.configuration, numberOfItems: "5" },
      },
    }),
  },
};

export const CollapsedBySix: Story = {
  args: {
    ...mapCMSPayloadToProps({
      ...cmsData,
      data: {
        ...cmsData.data,
        configuration: { ...cmsData.data.configuration, numberOfItems: "6" },
      },
    }),
  },
};

export const WithOnItemClick: Story = {
  args: {
    ...mapCMSPayloadToProps({
      ...cmsData,
      data: {
        ...cmsData.data,
        items: cmsData.data.items.map((item) => ({
          ...item,
          trailingIcon: "chevron-right-outline",
        })),
      },
      cta: {
        ...cmsData.cta,
        text: "View all states",
        leftIcon: "",
        rightIcon: "chevron-right-outline",
      },
    }),
    onItemClick: (e, item, itemIndex) => {
      e.preventDefault();

      console.log("Item clicked:", { item, itemIndex });
    },
  },
};

export const LightTheme: Story = {
  args: {
    ...mapCMSPayloadToProps({
      ...cmsData,
      data: {
        ...cmsData.data,
        configuration: {
          ...cmsData.data.configuration,
          theme: "light",
          backgroundColor: "#f8fafc",
        },
      },
    }),
  },
};

export const WithViewAllCallback: Story = {
  args: {
    ...mapCMSPayloadToProps(cmsData),
    onViewAllClick: (isExpanded) => {
      console.log("View all clicked, was expanded:", isExpanded);
    },
  },
};

export const SmallList: Story = {
  args: {
    widgetHeader: cmsData.data.widgetHeader,
    items: cmsData.data.items.slice(0, 3),
    configuration: {
      numberOfItems: 2,
      theme: "light",
    },
    cta: cmsData.cta,
    secondaryCta: {
      text: "View less",
      rightIcon: "chevron-right-outline",
    },
  },
};
