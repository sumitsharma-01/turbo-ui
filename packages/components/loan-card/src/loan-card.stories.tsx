import type { Meta, StoryObj } from "@storybook/react-vite";
import LoanCard from "./index";

const meta: Meta<typeof LoanCard> = {
  title: "Components/LoanCard",
  component: LoanCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Main title (H5)",
    },
    registrationNumber: {
      control: { type: "text" },
      description: "Vehicle registration number (shows RegPlate badge)",
    },
    description: {
      control: { type: "text" },
      description:
        "Plain description text below title (when no registration number)",
    },
    onClick: {
      action: "clicked",
      description: "Click handler for card/navigation",
    },
    rightIcon: {
      control: { type: "text" },
      description:
        "Icon name for right side button (e.g. chevron-right-outline, edit-outline)",
    },
    iconButtonClassName: {
      control: { type: "text" },
      description:
        "Override classes for the icon button (e.g. bg-slate-100 for a grey button)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultDetails = [
  { label: "Loan Amount", value: "₹7,95,100" },
  { label: "EMI", value: "₹7,95,100" },
  { label: "Tenure", value: "₹7,95,100" },
];

export const Default: Story = {
  args: {
    title: "Honda City 2023",
    registrationNumber: "DL 10 CQ7291",
    details: defaultDetails,
    onClick: () => {},
    rightIcon: "chevron-right-outline",
  },
};

export const WithImage: Story = {
  args: {
    image: {
      url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=136&h=96&fit=crop",
      alt: "Honda City",
    },
    title: "Honda City 2023",
    registrationNumber: "DL 10 CQ7291",
    details: defaultDetails,
    onClick: () => {},
    rightIcon: "chevron-right-outline",
  },
};

export const WithoutRegistrationNumber: Story = {
  args: {
    title: "Maruti Suzuki Swift",
    details: defaultDetails,
    onClick: () => {},
    rightIcon: "chevron-right-outline",
  },
};

export const WithDescription: Story = {
  args: {
    title: "ICICI Bank",
    description: "1234 5678 9876 5432",
    details: [
      { label: "EMI amount", value: "₹15,000" },
      { label: "EMI due date", value: "4th of every month" },
      { label: "First EMI on", value: "4th December 2025" },
    ],
    onClick: () => {},
    rightIcon: "chevron-right-outline",
  },
};

export const WithoutImage: Story = {
  args: {
    title: "Toyota Innova Crysta",
    registrationNumber: "KA 01 AB 1234",
    details: defaultDetails,
    onClick: () => {},
    rightIcon: "chevron-right-outline",
  },
};

export const SingleDetail: Story = {
  args: {
    title: "Loan Summary",
    registrationNumber: "DL 10 CQ7291",
    details: [{ label: "Total Amount", value: "₹12,50,000" }],
    onClick: () => {},
    rightIcon: "chevron-right-outline",
  },
};

export const NonInteractive: Story = {
  args: {
    title: "Honda City 2023",
    registrationNumber: "DL 10 CQ7291",
    details: defaultDetails,
    rightIcon: "chevron-right-outline",
  },
};

export const WithEditIcon: Story = {
  args: {
    title: "ICICI Bank",
    description: "1234 5678 9876 5432",
    rightIcon: "edit-outline",
    details: [
      { label: "EMI amount", value: "₹15,000" },
      { label: "EMI due date", value: "4th of every month" },
    ],
    onClick: () => {},
  },
};

export const CustomOverrides: Story = {
  args: {
    title: "Honda City 2023",
    registrationNumber: "DL 10 CQ7291",
    details: defaultDetails,
    onClick: () => {},
    rightIcon: "arrow-right-outline",
    className: "bg-brand-blue-25 border border-brand-blue-100",
    iconButtonClassName: "bg-brand-blue-100",
  },
};
