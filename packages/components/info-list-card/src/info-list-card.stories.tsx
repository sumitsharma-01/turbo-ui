import type { Meta, StoryObj } from "@storybook/react-vite";
import InfoListCard from "./index";

const figmaRows = Array.from({ length: 6 }, (_, index) => ({
  id: `row-${index + 1}`,
  icon: { name: "placeholder-generate-outline" },
  title: { text: "Title 13px medium" },
  subTitle: { text: "Body 15px medium" },
  ctas: [
    { text: "Link button", rightIcon: "arrow-right-outline" },
    { text: "Link button", rightIcon: "arrow-right-outline" },
  ],
}));

const widgetHeader = {
  title: "Inspection details",
};

const meta: Meta<typeof InfoListCard> = {
  title: "Components/InfoListCard",
  component: InfoListCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const themes = [
  { name: "cars24" as const, label: "Cars24", accent: "#4736fe" },
  { name: "carsinfo" as const, label: "CarsInfo", accent: "#13c2c2" },
  { name: "vehicleinfo" as const, label: "Vehicle Info", accent: "#456dff" },
];

export const FigmaDefault: Story = {
  args: {
    widgetHeader,
    configuration: { theme: "light" },
    items: figmaRows,
  },
  render: (args) => (
    <div className="w-full max-w-336">
      <InfoListCard {...args} />
    </div>
  ),
};

export const SingleLinkPerRow: Story = {
  args: {
    widgetHeader,
    configuration: { theme: "light" },
    items: figmaRows,
    maxLinksPerRow: 1,
  },
  render: (args) => (
    <div className="w-full max-w-336">
      <InfoListCard {...args} />
    </div>
  ),
};

export const WithoutSlot: Story = {
  args: {
    widgetHeader,
    configuration: { theme: "light" },
    items: figmaRows.map((row) => ({
      ...row,
      showSlot: false,
    })),
  },
  render: (args) => (
    <div className="w-full max-w-336">
      <InfoListCard {...args} />
    </div>
  ),
};

export const WithBackendSlotImage: Story = {
  args: {
    widgetHeader,
    configuration: { theme: "light" },
    items: figmaRows.map((row, index) => ({
      ...row,
      media: {
        url: `https://picsum.photos/seed/info-list-card-${index + 1}/40/40`,
        alt: `Inspection media ${index + 1}`,
      },
    })),
  },
  render: (args) => (
    <div className="w-full max-w-336">
      <InfoListCard {...args} />
    </div>
  ),
};

export const WithSampleIcon: Story = {
  args: {
    widgetHeader,
    configuration: { theme: "light" },
    items: figmaRows.map((row) => ({
      ...row,
      icon: {
        name: "arrow-right-outline",
      },
    })),
  },
  render: (args) => (
    <div className="w-full max-w-336">
      <InfoListCard {...args} />
    </div>
  ),
};

export const ThemeShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        width: "100%",
      }}
    >
      {themes.map((theme) => (
        <div
          key={theme.name}
          data-theme={theme.name}
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "16px",
            background: "#fff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                background: theme.accent,
              }}
            />
            <strong style={{ fontSize: "12px" }}>{theme.label}</strong>
          </div>
          <InfoListCard items={figmaRows} />
        </div>
      ))}
    </div>
  ),
};

export const DarkTheme: Story = {
  args: {
    widgetHeader,
    configuration: { theme: "dark" },
    items: figmaRows,
  },
  render: (args) => (
    <div className="w-full max-w-336">
      <InfoListCard {...args} />
    </div>
  ),
};
