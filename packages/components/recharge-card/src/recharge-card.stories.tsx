import type { Meta, StoryObj } from "@storybook/react-vite";
import RechargeCard from "./index";

const mockRechargeInfo = {
  title: "Bank name",
  subtitle: "AB 12 CC 3456",
  description: "Car Name",
  logo: "https://placehold.co/40x40",
};

const mockBalanceInfo = {
  label: "Current balance",
  balance: 500,
  trailingIcon: "arrow-rotate-left-right-outline",
  trailingIconOnClick: "refresh-balance",
};

const mockAmountInputField = {
  label: "Label",
  placeholder: "0",
  min: 100,
  max: 5000,
  defaultValue: 500,
  errorMessage: "Please enter a valid amount",
  minErrorMessage: "Minimum recharge amount is ₹100",
  maxErrorMessage: "Maximum recharge amount is ₹5,000",
};

const mockPreSetAmountChips = [
  { amount: 500 },
  { amount: 1000 },
  { amount: 1500 },
  { amount: 2000 },
];

const mockErrorState = {
  title: "Error",
  description: "Something went wrong. Please try again.",
  media: {
    url: "https://placehold.co/232x148",
    alt: "Error illustration",
  },
  configuration: {
    aspectRatio: "232/148",
    objectProperty: "cover" as const,
  },
};

const meta: Meta<typeof RechargeCard> = {
  title: "Components/RechargeCard",
  component: RechargeCard,
  parameters: {
    layout: "centered",
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full" style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    rechargeInfo: {
      description:
        "Recharge information including title, logo, subtitle, and description (required)",
    },
    balanceInfo: {
      description:
        "Balance information with label, amount, and optional trailing icon (required)",
    },
    amountInputField: {
      description:
        "Amount input field configuration with label and placeholder (required)",
    },
    preSetAmountChips: {
      description: "Pre-set amount chips for quick selection (required)",
    },
    isError: {
      control: { type: "boolean" },
      description: "Whether to show error state",
    },
    errorState: {
      description:
        "Error state configuration with title, description, and optional image",
    },
    onAmountChange: {
      action: "amount changed",
      description: "Callback when amount changes",
    },
    onRefreshBalance: {
      action: "refresh balance",
      description: "Callback when refresh balance button is clicked",
    },
    onValidationError: {
      action: "validation error",
      description: "Callback when validation error changes",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS class names",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const InputCase: Story = {
  name: "Input Case - Recharge Flow",
  args: {
    rechargeInfo: mockRechargeInfo,
    balanceInfo: mockBalanceInfo,
    amountInputField: mockAmountInputField,
    preSetAmountChips: mockPreSetAmountChips,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default recharge flow with amount input field and preset amount chips. Shows header with bank info, current balance with refresh icon, input field, and amount selection chips.",
      },
    },
  },
};

export const LowBalanceCase: Story = {
  name: "Input Case - Low Balance",
  args: {
    rechargeInfo: mockRechargeInfo,
    balanceInfo: {
      ...mockBalanceInfo,
      balance: 30,
      isLowBalance: true,
    },
    amountInputField: mockAmountInputField,
    preSetAmountChips: mockPreSetAmountChips,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows balance in red when isLowBalance is true.",
      },
    },
  },
};

export const ErrorCase: Story = {
  name: "Error State",
  args: {
    rechargeInfo: mockRechargeInfo,
    balanceInfo: mockBalanceInfo,
    amountInputField: mockAmountInputField,
    preSetAmountChips: mockPreSetAmountChips,
    isError: true,
    errorState: mockErrorState,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Error state shown when isError is true. Header remains visible but balance section, input field, and chips are replaced with error image and message.",
      },
    },
  },
};

export const InputWithMinError: Story = {
  name: "Input Case - Min Validation Error",
  args: {
    rechargeInfo: mockRechargeInfo,
    balanceInfo: mockBalanceInfo,
    amountInputField: {
      label: "Label",
      placeholder: "0",
      defaultValue: 50,
      min: 100,
      max: 5000,
      errorMessage: "Please enter a valid amount",
      minErrorMessage: "Minimum recharge amount is ₹100",
      maxErrorMessage: "Maximum recharge amount is ₹5,000",
    },
    preSetAmountChips: mockPreSetAmountChips,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows validation error when entered amount is below the minimum allowed value. Enter a value less than ₹100 to see the error.",
      },
    },
  },
};

export const InputWithMaxError: Story = {
  name: "Input Case - Max Validation Error",
  args: {
    rechargeInfo: mockRechargeInfo,
    balanceInfo: mockBalanceInfo,
    amountInputField: {
      label: "Label",
      placeholder: "0",
      defaultValue: 6000,
      min: 100,
      max: 5000,
      errorMessage: "Please enter a valid amount",
      minErrorMessage: "Minimum recharge amount is ₹100",
      maxErrorMessage: "Maximum recharge amount is ₹5,000",
    },
    preSetAmountChips: mockPreSetAmountChips,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows validation error when entered amount exceeds the maximum allowed value. Enter a value greater than ₹5,000 to see the error.",
      },
    },
  },
};
