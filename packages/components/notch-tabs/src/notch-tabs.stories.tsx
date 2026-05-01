import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import NotchTabs, { type NotchTabItem } from "./index";

const sampleTabs: NotchTabItem[] = [
  {
    id: "buy-used-car",
    key: "buy-used-car",
    text: "Buy used car",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/b8310482-0479-4c41-a7c1-f29b2db60244-buy_used_car_new2.png",
      alt: "Buy used car",
      type: "image",
      lazy: true,
    },
  },
  {
    id: "sell-car",
    key: "sell-car",
    text: "Sell car",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/613fb2cf-8a58-406c-b9da-fb60f387ad0c-Get_car_loan_new2.png",
      alt: "Sell car",
      type: "image",
      lazy: true,
    },
  },
  {
    id: "car-valuation",
    key: "car-valuation",
    text: "Car valuation",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/06/02/558214ac-51d1-47f3-ba73-9ab02af654a4-new-web-min.png",
      alt: "Car valuation",
      type: "image",
      lazy: true,
    },
  },
];

const tabsWithRedirection: NotchTabItem[] = [
  {
    id: "home",
    key: "home",
    text: "Home",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/01/07/54de1288-8179-44a2-aa81-368cbbba5619icons%20%285%29.png",
      alt: "Home",
      type: "image",
      lazy: true,
    },
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "/render_engine_page?pageId=all&webPath=/all",
        target: "_blank",
      },
      ga: {},
    },
  },
  {
    id: "buy-used-cars",
    key: "buy-used-cars",
    text: "Buy used cars",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/b8310482-0479-4c41-a7c1-f29b2db60244-buy_used_car_new2.png",
      alt: "Buy used cars",
      type: "image",
      lazy: true,
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "https://www.cars24.com/buy", target: "_blank" },
      ga: { eventAction: "click", eventCategory: "notch_tab" },
    },
  },
  {
    id: "sell-car",
    key: "sell-car",
    text: "Sell car",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/613fb2cf-8a58-406c-b9da-fb60f387ad0c-Get_car_loan_new2.png",
      alt: "Sell car",
      type: "image",
      lazy: true,
    },
    redirection: {
      action: "BOTTOM_SHEET",
      data: { sheetId: "sell-car" },
      ga: { eventAction: "click", eventCategory: "notch_tab" },
    },
  },
];

const meta: Meta<typeof NotchTabs> = {
  title: "Atoms/NotchTabs",
  component: NotchTabs,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof NotchTabs>;

export const Default: Story = {
  args: {
    items: sampleTabs,
    activeIndex: 0,
  },
};

export const Interactive: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);

    return (
      <div className="p-8">
        <NotchTabs
          items={sampleTabs}
          activeIndex={activeTab}
          onTabChange={(index) => {
            setActiveTab(index);
            console.log("Tab changed to:", index, sampleTabs[index].text);
          }}
          showIcon={true}
        />
        <div className="mt-8 p-4 bg-slate-100 rounded-lg">
          <p className="text-sm text-slate-600">
            Active Tab: <strong>{sampleTabs[activeTab].text}</strong> (Index:{" "}
            {activeTab})
          </p>
        </div>
      </div>
    );
  },
};

export const WithoutIcons: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(1);

    return (
      <NotchTabs
        items={sampleTabs}
        activeIndex={activeTab}
        onTabChange={(index) => setActiveTab(index)}
        showIcon={false}
      />
    );
  },
};

export const WithRedirection: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);

    return (
      <div className="p-8">
        <NotchTabs
          items={tabsWithRedirection}
          activeIndex={activeTab}
          onTabChange={(index, item) => {
            setActiveTab(index);
            console.log("Tab changed to:", index, item.text);
            console.log("Redirection:", item.redirection);
          }}
          showIcon={true}
        />
        <div className="mt-8 p-4 bg-slate-100 rounded-lg">
          <p className="text-sm text-slate-600">
            Active Tab: <strong>{tabsWithRedirection[activeTab].text}</strong>{" "}
            (Index: {activeTab})
          </p>
          <p className="text-sm text-slate-600 mt-2">
            Redirection:{" "}
            <strong>
              {tabsWithRedirection[activeTab].redirection?.action || "None"}
            </strong>
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Click a tab to see redirection handling. DEEP_LINK tabs will
            navigate to the URL, while BOTTOM_SHEET tabs will trigger a bottom
            sheet.
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates notch tabs with redirection handling. Tabs with DEEP_LINK redirection will navigate to the specified URL when clicked. Other redirection types (BOTTOM_SHEET, FULL_PAGE_MODAL) can be handled by the onTabChange callback.",
      },
    },
  },
};
