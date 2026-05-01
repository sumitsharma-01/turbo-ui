import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import MenuTree, { MenuTreeListItem } from "./index";
import type {
  MenuTreeProps,
  MenuTreeL2Section,
  MenuTreeListItemConfig,
} from "./index";

const meta: Meta<typeof MenuTree> = {
  title: "Components/MenuTree",
  component: MenuTree,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "340px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    expanded: {
      control: { type: "boolean" },
      description: "Whether the menu tree is expanded",
    },
    showDivider: {
      control: { type: "boolean" },
      description: "Show divider between L2 sections",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/* ─── Shared data ─── */

const defaultHeader: MenuTreeProps["header"] = {
  iconName: "car-front-view",
  heading: "Heading",
  subheading: "Subheading",
};

const listSections: MenuTreeL2Section[] = [
  {
    id: "section-1",
    label: "Label",
    contentType: "list",
    listItems: [
      { id: "item-1", label: "Label" },
      { id: "item-2", label: "Label" },
      { id: "item-3", label: "Label" },
      { id: "item-4", label: "Label" },
    ],
  },
];

const multiSections: MenuTreeL2Section[] = [
  {
    id: "buy-car",
    label: "Buy Car",
    contentType: "list",
    listItems: [
      { id: "buy-1", label: "Maruti Suzuki Cars" },
      { id: "buy-2", label: "Hyundai Cars" },
      { id: "buy-3", label: "Tata Cars" },
      { id: "buy-4", label: "Honda Cars" },
    ],
  },
  {
    id: "sell-car",
    label: "Sell Car",
    contentType: "list",
    listItems: [
      { id: "sell-1", label: "Sell Your Car" },
      { id: "sell-2", label: "Car Valuation" },
    ],
  },
];

const sampleListItem: MenuTreeListItemConfig = {
  id: "nav-1",
  iconName: "car-front-view",
  heading: "Heading",
  subheading: "Subheading",
  badge: "Badge",
};

/* ─── Stories ─── */

/** Default menu tree with list items (uncontrolled — click header to expand/collapse) */
export const Default: Story = {
  args: {
    header: defaultHeader,
    sections: listSections,
    showDivider: true,
  },
};

/** Controlled menu tree — parent manages expanded state */
export const Controlled: Story = {
  render: (args) => {
    const [expanded, setExpanded] = React.useState(true);
    return <MenuTree {...args} expanded={expanded} onToggle={setExpanded} />;
  },
  args: {
    header: defaultHeader,
    sections: listSections,
    showDivider: true,
  },
};

/** Menu tree with multiple L2 sections and a divider */
export const MultipleSections: Story = {
  args: {
    header: {
      iconName: "car-front-view",
      heading: "Buy Car",
      subheading: "Explore cars by brand",
    },
    sections: multiSections,
    showDivider: true,
  },
};

/** Standalone navigable list item with icon, badge, and chevron */
export const ListItemWithBadge: Story = {
  render: () => <MenuTreeListItem item={sampleListItem} />,
};

/** All variants overview */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-320">
      {/* Tree with list content */}
      <MenuTree
        header={defaultHeader}
        sections={listSections}
        showDivider={true}
      />

      {/* Standalone list item */}
      <MenuTreeListItem item={sampleListItem} />

      {/* List item without badge */}
      <MenuTreeListItem
        item={{
          id: "nav-2",
          iconName: "car-front-view",
          heading: "Heading",
          subheading: "Subheading",
        }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Overview of all available variants: expanded tree with list and standalone list items.",
      },
    },
  },
};

/* ─── CMS-driven story ─── */

interface CMSLink {
  id: string;
  label: string;
  redirection?: {
    data: { url: string; appRedirection: string; isSeo: boolean };
    action: string;
  };
}

interface CMSChild {
  id: string;
  label: string;
  childType: "group" | "link";
  links?: CMSLink[];
  redirection?: CMSLink["redirection"];
}

interface CMSItem {
  id: string;
  heading: string;
  children: CMSChild[];
  leftIcon?: string;
  rightIconCollapsed?: string;
  rightIconExpanded?: string;
}

const cmsResponse = {
  data: {
    isSeo: false,
    items: [
      {
        id: "9cefc774-e7c9-46c9-8a04-5e157c87ef43",
        heading: "Buy used car",
        children: [
          {
            id: "268ae50f-b188-43ea-b7ec-d58515829553",
            label: "Browse by City",
            links: [
              {
                label: "Used Cars in Delhi NCR",
                redirection: {
                  data: {
                    isSeo: false,
                    url: "https://www.cars24.com/buy-used-cars-delhi-ncr/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-delhi-ncr/",
                  },
                  action: "DEEP_LINK",
                },
                id: "ffe1e0b5-3816-44ca-8159-39368d2b881e",
              },
              {
                id: "61ef1cf5-67cd-4ef4-aa71-53a944fd7279",
                label: "Used Cars in Bangalore",
                redirection: {
                  data: {
                    isSeo: false,
                    url: "https://www.cars24.com/buy-used-cars-bangalore/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-bangalore/",
                  },
                  action: "DEEP_LINK",
                },
              },
              {
                label: "Used Cars in New Delhi",
                redirection: {
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-new-delhi/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-new-delhi/",
                    isSeo: false,
                  },
                  action: "DEEP_LINK",
                },
                id: "7445dea8-b120-4818-ba78-b22f48ee5348",
              },
            ],
            childType: "group" as const,
          },
        ],
      },
      {
        id: "e0542038-eb05-4710-a5fa-8fa07703e8f0",
        heading: "Sell car",
        children: [
          {
            childType: "link" as const,
            redirection: {
              data: {
                isSeo: false,
                url: "https://www.cars24.com/used-car-valuation/",
                appRedirection: "https://www.cars24.com/used-car-valuation/",
              },
              action: "DEEP_LINK",
            },
            id: "fb25bd2f-77e8-4e15-a44d-7f86977dc649",
            label: "Used car valuation",
          },
          {
            redirection: {
              data: {
                appRedirection:
                  "https://www.cars24.com/sell-used-car-new-delhi/",
                isSeo: false,
                url: "https://www.cars24.com/sell-used-car-new-delhi/",
              },
              action: "DEEP_LINK",
            },
            id: "8f42cda4-625b-42d5-89c1-6659a4942945",
            label: "Sell car in Delhi",
            childType: "link" as const,
          },
          {
            id: "6a487d18-ac47-4def-a03b-b1ad072967f1",
            label: "Sell car in Mumbai",
            childType: "link" as const,
            redirection: {
              data: {
                url: "https://www.cars24.com/sell-used-car-mumbai/",
                appRedirection: "https://www.cars24.com/sell-used-car-mumbai/",
                isSeo: false,
              },
              action: "DEEP_LINK",
            },
          },
        ],
      },
      {
        id: "ee53b868-efe5-4ce7-a1ef-1c600ff299c2",
        heading: "Car finance",
        children: [
          {
            id: "2d849ffa-2217-4f75-b245-4babe652386b",
            label: "Used car loan",
            links: [
              {
                redirection: {
                  data: {
                    url: "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    appRedirection:
                      "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    isSeo: false,
                  },
                  action: "DEEP_LINK",
                },
                id: "ac934fd9-60de-40fd-974d-4036860eff96",
                label: "Overview",
              },
              {
                id: "09acd513-6d19-44c2-ae8d-0a0c6884176e",
                label: "Features & Benefits",
                redirection: {
                  data: {
                    appRedirection:
                      "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    isSeo: false,
                    url: "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                  },
                  action: "DEEP_LINK",
                },
              },
              {
                redirection: {
                  data: {
                    isSeo: false,
                    url: "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    appRedirection:
                      "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                  },
                  action: "DEEP_LINK",
                },
                id: "ff1f884c-2c3c-4e28-bd68-11f392ddd68c",
                label: "Application Process",
              },
            ],
            childType: "group" as const,
          },
          {
            id: "5c5ff247-2b05-4642-868f-cd034f29af04",
            label: "Loan against car",
            links: [
              {
                id: "11c8cedd-7e1b-476e-95f5-fad07c52661d",
                label: "Overview",
                redirection: {
                  data: {
                    appRedirection:
                      "https://www.loans24.co.in/loan-against-car/",
                    isSeo: false,
                    url: "https://www.loans24.co.in/loan-against-car/",
                  },
                  action: "DEEP_LINK",
                },
              },
            ],
            childType: "group" as const,
          },
          {
            links: [
              {
                id: "33818c76-c3d3-40bf-979c-b28e8d65fe03",
                label: "Overview",
                redirection: {
                  data: {
                    url: "https://www.loans24.co.in/personal-loan/",
                    appRedirection: "https://www.loans24.co.in/personal-loan/",
                    isSeo: false,
                  },
                  action: "DEEP_LINK",
                },
              },
              {
                id: "e999c409-5b9e-48b4-b47d-5ca236aba4ad",
                label: "Features & Benefits",
                redirection: {
                  data: {
                    appRedirection:
                      "https://www.loans24.co.in/personal-loan/features-and-benefits/",
                    isSeo: false,
                    url: "https://www.loans24.co.in/personal-loan/features-and-benefits/",
                  },
                  action: "DEEP_LINK",
                },
              },
            ],
            childType: "group" as const,
            id: "9e55f826-4276-4f82-9232-e338bc2b637b",
            label: "Personal loan",
          },
          {
            id: "60549edc-f6fe-4738-85f4-e4720b2cd226",
            label: "Credit cards",
            childType: "link" as const,
            redirection: {
              data: {
                url: "https://www.loans24.co.in/credit-card/",
                appRedirection: "https://www.loans24.co.in/credit-card/",
                isSeo: false,
              },
              action: "DEEP_LINK",
            },
          },
        ],
      },
      {
        id: "6ce70f9c-4c2f-4158-b9f1-c04a0b92b32c",
        heading: "New car",
        children: [
          {
            id: "b515d2aa-50cd-4ea2-b842-45aeacd66820",
            label: "Explore new car",
            childType: "link" as const,
            redirection: {
              data: {
                url: "https://www.cars24.com/new-cars/",
                appRedirection: "https://www.cars24.com/new-cars/",
                isSeo: false,
              },
              action: "DEEP_LINK",
            },
          },
          {
            label: "Compare",
            childType: "link" as const,
            redirection: {
              data: {
                url: "https://www.cars24.com/new-cars/compare-cars/",
                appRedirection: "https://www.cars24.com/new-cars/compare-cars/",
                isSeo: false,
              },
              action: "DEEP_LINK",
            },
            id: "d8bae150-5380-45f4-999d-0c07d67c2fe1",
          },
          {
            redirection: {
              data: {
                url: "https://www.cars24.com/news/",
                appRedirection: "https://www.cars24.com/news/",
                isSeo: false,
              },
              action: "DEEP_LINK",
            },
            id: "02587c48-ac24-4b4e-bcbe-5409af72d166",
            label: "News and Reviews",
            childType: "link" as const,
          },
        ],
      },
      {
        id: "3634c5b2-bd0f-425c-aa40-743b17435afc",
        heading: "Car services",
        children: [
          {
            childType: "link" as const,
            redirection: {
              data: {
                url: "https://www.cars24.com/traffic-challan/",
                appRedirection: "https://www.cars24.com/traffic-challan/",
                isSeo: false,
              },
              action: "DEEP_LINK",
            },
            id: "0c779577-0058-41c7-95c8-628bbef2234d",
            label: "View & Pay Challan",
          },
          {
            id: "44a8ce5b-d49e-47d1-b236-c57d1c7c4dd2",
            label: "Car Service History",
            childType: "link" as const,
            redirection: {
              data: {
                appRedirection: "https://www.cars24.com/car-service-history/",
                isSeo: false,
                url: "https://www.cars24.com/car-service-history/",
              },
              action: "DEEP_LINK",
            },
          },
          {
            label: "Car Scrap",
            childType: "link" as const,
            redirection: {
              data: {
                url: "https://www.cars24.com/scrap-cars/",
                appRedirection: "https://www.cars24.com/scrap-cars/",
                isSeo: false,
              },
              action: "DEEP_LINK",
            },
            id: "85c6e484-f961-4cc3-8863-94e5baf009fc",
          },
        ],
      },
    ],
    widgetHeader: {
      title: "Explore",
      isLoggedIn: true,
      isLoggedOut: true,
    },
  },
  label: "MenuTreeWidget",
  platform: ["MSITE"],
  widgetKey: "c24_profile_explore_msite",
  sectionType: "MenuTreeWidget",
  type: "MENU_TREE_WIDGET",
  title: "",
  description: "",
  isOverridden: false,
  key: "MenuTreeWidget",
  isActive: true,
  pageSectionId: 24272,
  id: 26533,
};

function transformCMSItemToProps(item: CMSItem): MenuTreeProps {
  const header: MenuTreeProps["header"] = {
    iconName:
      (item.leftIcon as MenuTreeProps["header"]["iconName"]) ??
      "car-front-view",
    heading: item.heading,
  };
  const sections: MenuTreeL2Section[] = [];

  const groupChildren = item.children.filter(
    (c) => c.childType === "group",
  ) as CMSChild[];
  const linkChildren = item.children.filter(
    (c) => c.childType === "link",
  ) as CMSChild[];

  for (const group of groupChildren) {
    sections.push({
      id: group.id ?? `${item.id}-${group.label}`,
      label: group.label,
      contentType: "list",
      listItems: (group.links ?? []).map((link) => ({
        id: link.id ?? `${group.label}-${link.label}`,
        label: link.label,
      })),
    });
  }

  if (linkChildren.length > 0) {
    sections.push({
      id: `${item.id}-links`,
      label: item.heading,
      showHeading: false,
      contentType: "list",
      listItems: linkChildren.map((link) => ({
        id: link.id ?? `${item.id}-${link.label}`,
        label: link.label,
      })),
    });
  }

  return {
    header,
    sections,
    showDivider: true,
    ...(item.rightIconCollapsed && {
      expandIconName:
        item.rightIconCollapsed as MenuTreeProps["expandIconName"],
    }),
  };
}

/** Full "Explore" widget rendered from a CMS MenuTreeWidget response */
export const CMSExploreWidget: Story = {
  render: () => {
    const items = cmsResponse.data.items as CMSItem[];
    return (
      <div className="flex flex-col">
        <p className="text-fs-200 font-semibold mb-160">
          {cmsResponse.data.widgetHeader.title}
        </p>
        {items.map((item) => {
          const props = transformCMSItemToProps(item);
          return <MenuTree key={item.id} {...props} />;
        })}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Renders the full Explore widget from a CMS MenuTreeWidget response. Includes Buy used car, Sell car, Car finance, New car, and Car services sections.",
      },
    },
  },
};

/* ─── MSITE CMS-driven story (full response with icons + all browse groups) ─── */

const cmsResponseMsite = {
  key: "MenuTreeWidget",
  data: {
    isSeo: false,
    items: [
      {
        rightIconCollapsed: "chevron-down-large-outline",
        id: "9cefc774-e7c9-46c9-8a04-5e157c87ef43",
        heading: "Buy used car",
        leftIcon: "car-front-view",
        rightIconExpanded: "chevron-large-top-outline",
        children: [
          {
            label: "Browse by Model",
            childType: "group" as const,
            links: [
              {
                label: "Used Hyundai Creta Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-hyundai-creta-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-hyundai-creta-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Maruti Ritz Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-maruti-ritz-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-maruti-ritz-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Toyota Innova Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-toyota-innova-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-toyota-innova-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Maruti Alto K10 Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-maruti-alto-k10-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-maruti-alto-k10-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Maruti Zen Estilo Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-maruti-zen-estilo-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-maruti-zen-estilo-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Mahindra SCORPIO CLASSIC Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-mahindra-scorpio-classic-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-mahindra-scorpio-classic-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Toyota Fortuner Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-toyota-fortuner-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-toyota-fortuner-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Maruti Baleno Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-maruti-baleno-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-maruti-baleno-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Maruti Ertiga Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-maruti-ertiga-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-maruti-ertiga-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Premier 1.38D Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-premier-1-38d-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-premier-1-38d-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            label: "Browse by Make",
            childType: "group" as const,
            links: [
              {
                label: "Used Maruti Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-maruti-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-maruti-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Toyota Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-toyota-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-toyota-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Hyundai Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-hyundai-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-hyundai-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Mahindra Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-mahindra-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-mahindra-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Premier Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-premier-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-premier-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Jaguar Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-jaguar-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-jaguar-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Audi Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-audi-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-audi-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used BMW Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-bmw-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-bmw-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Volkswagen Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-volkswagen-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-volkswagen-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Chevrolet Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-chevrolet-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-chevrolet-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            label: "Browse by Price",
            childType: "group" as const,
            links: [
              {
                label: "Used Cars Under 2 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-2-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-2-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 3 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-3-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-3-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 4 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-4-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-4-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 5 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-5-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-5-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 7 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-7-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-7-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 8 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-8-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-8-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 10 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-10-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-10-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 12 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-12-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-12-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 15 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-15-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-15-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars Under 20 lakhs in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-under-20-lakhs-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-under-20-lakhs-gurgaon/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            label: "Browse by Body Type",
            childType: "group" as const,
            links: [
              {
                label: "Used SUV Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-suv-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-suv-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Hatchback Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-hatchback-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-hatchback-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Sedan Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-sedan-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-sedan-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            label: "Browse by Fuel Type",
            childType: "group" as const,
            links: [
              {
                label: "Used Diesel Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-diesel-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-diesel-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Petrol Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-petrol-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-petrol-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used CNG Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cng-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cng-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            label: "Browse by Transmission",
            childType: "group" as const,
            links: [
              {
                label: "Used Manual Cars",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-manual-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-manual-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Automatic Cars",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-automatic-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-automatic-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            label: "Browse by City",
            childType: "group" as const,
            links: [
              {
                label: "Used Cars in Delhi NCR",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-delhi-ncr/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-delhi-ncr/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Bengaluru",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-bengaluru/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-bengaluru/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Gurgaon",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-gurgaon/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-gurgaon/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Mumbai",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-mumbai/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-mumbai/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Pune",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-pune/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-pune/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Hyderabad",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-hyderabad/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-hyderabad/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Chennai",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-chennai/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-chennai/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Ahmedabad",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-ahmedabad/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-ahmedabad/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in New Delhi",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-new-delhi/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-new-delhi/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Noida",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-noida/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-noida/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Kolkata",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-kolkata/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-kolkata/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Chandigarh",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-chandigarh/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-chandigarh/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Chandigarh Tricity",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-chandigarh-tricity/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-chandigarh-tricity/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Lucknow",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-lucknow/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-lucknow/",
                    isSeo: false,
                  },
                },
              },
              {
                label: "Used Cars in Jaipur",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/buy-used-cars-jaipur/",
                    appRedirection:
                      "https://www.cars24.com/buy-used-cars-jaipur/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
        ],
      },
      {
        leftIcon: "banknote-2-money-bill-outline",
        rightIconExpanded: "chevron-large-top-outline",
        rightIconCollapsed: "chevron-down-large-outline",
        id: "e0542038-eb05-4710-a5fa-8fa07703e8f0",
        heading: "Sell car",
        children: [
          {
            id: "fb25bd2f-77e8-4e15-a44d-7f86977dc649",
            label: "Used car valuation",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/used-car-valuation/",
                appRedirection: "https://www.cars24.com/used-car-valuation/",
                isSeo: false,
              },
            },
          },
          {
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/sell-used-car-new-delhi/",
                appRedirection:
                  "https://www.cars24.com/sell-used-car-new-delhi/",
                isSeo: false,
              },
            },
            id: "8f42cda4-625b-42d5-89c1-6659a4942945",
            label: "Sell car in Delhi",
          },
          {
            label: "Sell car in Mumbai",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/sell-used-car-mumbai/",
                appRedirection: "https://www.cars24.com/sell-used-car-mumbai/",
                isSeo: false,
              },
            },
            id: "6a487d18-ac47-4def-a03b-b1ad072967f1",
          },
        ],
      },
      {
        rightIconExpanded: "chevron-large-top-outline",
        rightIconCollapsed: "chevron-down-large-outline",
        id: "ee53b868-efe5-4ce7-a1ef-1c600ff299c2",
        heading: "Car finance",
        leftIcon: "money-hand-coins-pay-outline",
        children: [
          {
            id: "2d849ffa-2217-4f75-b245-4babe652386b",
            label: "Used car loan",
            childType: "group" as const,
            links: [
              {
                id: "ac934fd9-60de-40fd-974d-4036860eff96",
                label: "Overview",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    appRedirection:
                      "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    isSeo: false,
                  },
                },
              },
              {
                id: "09acd513-6d19-44c2-ae8d-0a0c6884176e",
                label: "Features & Benefits",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    appRedirection:
                      "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    isSeo: false,
                  },
                },
              },
              {
                id: "ff1f884c-2c3c-4e28-bd68-11f392ddd68c",
                label: "Application Process",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    appRedirection:
                      "https://www.cars24.com/used-car-loan/#CF_LANDING_BANNER",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            id: "5c5ff247-2b05-4642-868f-cd034f29af04",
            label: "Loan against car",
            childType: "group" as const,
            links: [
              {
                id: "11c8cedd-7e1b-476e-95f5-fad07c52661d",
                label: "Overview",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.loans24.co.in/loan-against-car/",
                    appRedirection:
                      "https://www.loans24.co.in/loan-against-car/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            id: "9e55f826-4276-4f82-9232-e338bc2b637b",
            label: "Personal loan",
            childType: "group" as const,
            links: [
              {
                id: "33818c76-c3d3-40bf-979c-b28e8d65fe03",
                label: "Overview",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.loans24.co.in/personal-loan/",
                    appRedirection: "https://www.loans24.co.in/personal-loan/",
                    isSeo: false,
                  },
                },
              },
              {
                id: "e999c409-5b9e-48b4-b47d-5ca236aba4ad",
                label: "Features & Benefits",
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://www.loans24.co.in/personal-loan/features-and-benefits/",
                    appRedirection:
                      "https://www.loans24.co.in/personal-loan/features-and-benefits/",
                    isSeo: false,
                  },
                },
              },
            ],
          },
          {
            id: "60549edc-f6fe-4738-85f4-e4720b2cd226",
            label: "Credit cards",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.loans24.co.in/credit-card/",
                appRedirection: "https://www.loans24.co.in/credit-card/",
                isSeo: false,
              },
            },
          },
        ],
      },
      {
        leftIcon: "new-car-outline",
        rightIconExpanded: "chevron-large-top-outline",
        rightIconCollapsed: "chevron-down-large-outline",
        id: "6ce70f9c-4c2f-4158-b9f1-c04a0b92b32c",
        heading: "New car",
        children: [
          {
            id: "b515d2aa-50cd-4ea2-b842-45aeacd66820",
            label: "Explore new car",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/new-cars/",
                appRedirection: "https://www.cars24.com/new-cars/",
                isSeo: false,
              },
            },
          },
          {
            id: "d8bae150-5380-45f4-999d-0c07d67c2fe1",
            label: "Compare",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/new-cars/compare-cars/",
                appRedirection: "https://www.cars24.com/new-cars/compare-cars/",
                isSeo: false,
              },
            },
          },
          {
            id: "02587c48-ac24-4b4e-bcbe-5409af72d166",
            label: "News and Reviews",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/news/",
                appRedirection: "https://www.cars24.com/news/",
                isSeo: false,
              },
            },
          },
        ],
      },
      {
        id: "3634c5b2-bd0f-425c-aa40-743b17435afc",
        heading: "Car services",
        leftIcon: "maintenance-outline",
        rightIconExpanded: "chevron-down-large-outline",
        rightIconCollapsed: "chevron-down-large-outline",
        children: [
          {
            id: "0c779577-0058-41c7-95c8-628bbef2234d",
            label: "View & Pay Challan",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/traffic-challan/",
                appRedirection: "https://www.cars24.com/traffic-challan/",
                isSeo: false,
              },
            },
          },
          {
            id: "44a8ce5b-d49e-47d1-b236-c57d1c7c4dd2",
            label: "Car Service History",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/car-service-history/",
                appRedirection: "https://www.cars24.com/car-service-history/",
                isSeo: false,
              },
            },
          },
          {
            id: "85c6e484-f961-4cc3-8863-94e5baf009fc",
            label: "Car Scrap",
            childType: "link" as const,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/scrap-cars/",
                appRedirection: "https://www.cars24.com/scrap-cars/",
                isSeo: false,
              },
            },
          },
        ],
      },
    ],
    widgetHeader: {
      isLoggedOut: true,
      title: "Explore",
      isLoggedIn: true,
    },
  },
  label: "MenuTreeWidget",
  sectionType: "MenuTreeWidget",
  isOverridden: false,
  isActive: true,
  type: "MENU_TREE_WIDGET",
  platform: ["MSITE"],
  description: "",
  id: 26533,
  title: "",
  widgetKey: "c24_profile_explore_msite",
  pageSectionId: 24272,
};

/**
 * Full "Explore" widget rendered from the MSITE CMS MenuTreeWidget response.
 * Uses per-item `leftIcon` and `rightIconCollapsed` from the API response.
 * Includes all browse groups for "Buy used car" (Model, Make, Price, Body Type, Fuel Type, Transmission, City).
 */
export const CMSExploreWidgetMsite: Story = {
  render: () => {
    const items = cmsResponseMsite.data.items as CMSItem[];
    return (
      <div className="flex flex-col">
        <p className="text-fs-200 font-semibold mb-160">
          {cmsResponseMsite.data.widgetHeader.title}
        </p>
        {items.map((item) => {
          const props = transformCMSItemToProps(item);
          return <MenuTree key={item.id} {...props} />;
        })}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Renders the full MSITE Explore widget from a MenuTreeWidget CMS response (widgetKey: c24_profile_explore_msite). Uses per-item icons from the API. 'Buy used car' expands into 7 groups: Browse by Model, Make, Price, Body Type, Fuel Type, Transmission, and City.",
      },
    },
  },
};
