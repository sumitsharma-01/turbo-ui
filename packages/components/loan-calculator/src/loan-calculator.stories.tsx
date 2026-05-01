import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import LoanCalculator from "./index";

const meta: Meta<typeof LoanCalculator> = {
  title: "Components/LoanCalculator",
  component: LoanCalculator,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "LoanCalculator widget component for calculating loan repayments with country-specific configurations for India, Australia, and UAE.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      description:
        "Configuration settings for theme, background, and display options",
    },
    countryData: {
      description:
        "Country-specific data including fields, labels, and breakdown display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof LoanCalculator>;

const defaultWidgetHeader = {
  title: "Loan Calculator",
  description: "Calculate your loan repayment amount",
};

const defaultPrimaryCta = {
  text: "Apply Now",
  variant: "primary" as const,
  size: "large" as const,
};

const defaultSecondaryCta = {
  text: "Learn More",
  variant: "secondary" as const,
  size: "large" as const,
};

const defaultDisclaimer =
  "Eum in minima dolorum voluptatem facere dolore et quasi eligendi. Et dicta dolores facere fuga veritatis ut est. Impedit commodi omnis. Eligendi ut consectetur alias qui optio. Illum et expedita modi nulla placeat beatae.";

const defaultComplianceLogo = {
  url: "https://via.placeholder.com/85x24",
  alt: "FastTrack Logo",
  type: "image",
};

// Background pattern image - in production, use your CDN URL
const defaultBackgroundPattern = {
  url: "https://www.figma.com/api/mcp/asset/faab2861-ae7d-4ac2-956d-021a328e0e97",
  alt: "Background pattern",
  type: "image",
};

const defaultConfiguration = {
  showComplianceLogo: true,
  backgroundPattern: defaultBackgroundPattern,
};

export const IndiaVariant: Story = {
  args: {
    widgetHeader: defaultWidgetHeader,
    configuration: defaultConfiguration,
    countryData: {
      country: "india",
      primaryCta: defaultPrimaryCta,
      secondaryCta: defaultSecondaryCta,
      disclaimer: defaultDisclaimer,
      complianceLogo: defaultComplianceLogo,
      labels: {
        estimatedAmountLabel: "Pre-month EMI",
      },
      breakdownDisplay: {
        show: true,
        staticRows: [
          {
            key: "loanAmount",
            label: "Car's drive away price",
            isCurrency: true,
          },
          {
            key: "interestAmount",
            label: "Interest",
            isCurrency: true,
          },
          {
            key: "total",
            label: "Total",
            totalValueKeys: {
              add: ["loanAmount", "interestAmount"],
              subtract: ["depositAmount"],
            },
            isCurrency: true,
            isTotal: true,
          },
        ],
      },
    },
    onPrimaryCta: (formData) => {
      console.log("Primary CTA clicked with form data:", formData);
      alert(
        `Loan Amount: ${formData.values.loanAmount}\nEstimated Repayment: ${formData.estimatedAmount.currency}${formData.estimatedAmount.emiValue}/${formData.estimatedAmount.period}`,
      );
    },
    onSecondaryCta: (formData) => {
      console.log("Secondary CTA clicked with form data:", formData);
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const AustraliaVariant: Story = {
  args: {
    widgetHeader: {
      title: "Estimate your car loan instantly",
      description: "FastTrack by Cars24",
      subTitleColor: "#4736fe",
    },
    configuration: defaultConfiguration,
    countryData: {
      country: "australia",
      breakdownDisplay: {
        show: true,
        staticRows: [
          {
            key: "driveAwayPrice",
            label: "Car's drive away price",
            valueKey: "loanAmount",
            isCurrency: true,
          },
          {
            key: "depositAmount",
            label: "Deposit amount",
            valueKey: "depositAmount",
            prefix: "+",
            isCurrency: true,
          },
          {
            key: "total",
            label: "Total",
            totalValueKeys: {
              add: ["loanAmount", "interestAmount"],
              subtract: ["depositAmount"],
            },
            isCurrency: true,
            isTotal: true,
          },
        ],
      },
      primaryCta: {
        text: "Get pre-approval now",
        variant: "primary" as const,
        size: "large" as const,
      },
      disclaimer:
        "* Above estimates may vary based on other circumstances like delivery location and additional products opted for in checkout\n** Getting pre-approved will help you get rates more personalised to your profile",
      complianceLogo: defaultComplianceLogo,
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

/**
 * UAE Variant - Works automatically like India/Australia
 *
 * Formula: Max EMI = (Salary × dbrPercentage) - Existing Loans - (Credit Card Limit × creditCardFactor)
 *
 * All calculation parameters come from parent via initialValues - no hardcoded values.
 */
export const UAEVariant: Story = {
  args: {
    widgetHeader: {
      title: "Estimate your loan budget instantly",
      description: "Trusted by 75% of our customers",
      subTitleColor: "#008000", // Green color for description
    },
    configuration: defaultConfiguration,
    countryData: {
      country: "uae",
      // All calculation parameters from CMS via initialValues
      initialValues: {
        dbrPercentage: 0.5, // 50% DBR - configurable from CMS
        creditCardFactor: 0.05, // 5% - configurable from CMS
        interestRate: 3.5,
        tenure: 5,
      },
      labels: {
        estimatedAmountLabel: "Max EMI",
        estimatedAmountSubtext: "based on your budget",
      },
      primaryCta: {
        text: "Explore cars in budget",
        variant: "primary" as const,
        size: "large" as const,
      },
      secondaryCta: {
        text: "Get pre-approval now",
        variant: "secondary" as const,
        size: "large" as const,
      },
      disclaimer:
        "*Loan approval is at the sole discretion of the finance partner. The actual funding amount, interest rate, and tenure will depend on finance partner, customer credit history and other car related parameters.",
      complianceLogo: defaultComplianceLogo,
      breakdownDisplay: {
        show: true,
        staticRows: [
          {
            key: "interestRate",
            label: "Interest rate",
            valueKey: "interestRate",
            prefix: "Calculated @",
            suffix: "%",
          },
          {
            key: "tenure",
            label: "Loan tenure",
            valueKey: "tenure",
            prefix: "Upto ",
            suffix: " years",
          },
        ],
      },
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const WithoutHeader: Story = {
  args: {
    configuration: {
      showComplianceLogo: false,
    },
    countryData: {
      country: "india",
      primaryCta: defaultPrimaryCta,
      secondaryCta: defaultSecondaryCta,
      disclaimer: defaultDisclaimer,
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const WithoutButtons: Story = {
  args: {
    widgetHeader: defaultWidgetHeader,
    configuration: defaultConfiguration,
    countryData: {
      country: "india",
      disclaimer: defaultDisclaimer,
      complianceLogo: defaultComplianceLogo,
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const MinimalConfiguration: Story = {
  args: {
    configuration: {},
    countryData: {
      country: "india",
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const WithCustomInitialValues: Story = {
  args: {
    widgetHeader: defaultWidgetHeader,
    configuration: defaultConfiguration,
    countryData: {
      country: "india",
      initialValues: {
        loanAmount: 100000,
        depositAmount: 20000,
        interestRate: 15,
        tenure: 7,
      },
      primaryCta: defaultPrimaryCta,
      secondaryCta: defaultSecondaryCta,
      disclaimer: defaultDisclaimer,
      complianceLogo: defaultComplianceLogo,
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const WithCallbacks: Story = {
  args: {
    widgetHeader: defaultWidgetHeader,
    configuration: defaultConfiguration,
    countryData: {
      country: "india",
      primaryCta: defaultPrimaryCta,
      secondaryCta: defaultSecondaryCta,
      disclaimer: defaultDisclaimer,
      complianceLogo: defaultComplianceLogo,
    },
    onChange: (values) => {
      console.log("Calculator values changed:", values);
    },
    onPrimaryCta: (formData, event) => {
      console.log("Primary CTA clicked", formData, event);
      alert("Apply Now clicked!");
    },
    onSecondaryCta: (formData, event) => {
      console.log("Secondary CTA clicked", formData, event);
      alert("Learn More clicked!");
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const WithCustomLabels: Story = {
  args: {
    widgetHeader: {
      title: "Custom Loan Calculator",
      description: "Fully customized labels",
    },
    configuration: defaultConfiguration,
    countryData: {
      country: "india",
      labels: {
        estimatedAmountLabel: "Estimated Monthly Payment",
        estimatedAmountSubtext: "Based on current rates",
      },
      primaryCta: defaultPrimaryCta,
      secondaryCta: defaultSecondaryCta,
      disclaimer: defaultDisclaimer,
      complianceLogo: defaultComplianceLogo,
    },
  },
  render: (args) => (
    <div className="w-full">
      <LoanCalculator {...args} />
    </div>
  ),
};

export const AllCountriesComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      <div>
        <h3 className="text-lg font-bold mb-2">India</h3>
        <div className="w-full">
          <LoanCalculator
            widgetHeader={{ title: "India Loan Calculator" }}
            configuration={{}}
            countryData={{
              country: "india",
              primaryCta: defaultPrimaryCta,
            }}
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-bold mb-2">Australia</h3>
        <div className="w-full">
          <LoanCalculator
            widgetHeader={{ title: "Australia Loan Calculator" }}
            configuration={{}}
            countryData={{
              country: "australia",
              primaryCta: defaultPrimaryCta,
            }}
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-bold mb-2">UAE</h3>
        <div className="w-full">
          <LoanCalculator
            widgetHeader={{ title: "UAE Loan Calculator" }}
            configuration={{}}
            countryData={{
              country: "uae",
              primaryCta: defaultPrimaryCta,
            }}
          />
        </div>
      </div>
    </div>
  ),
};
