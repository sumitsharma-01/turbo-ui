import React, { useState, useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import FormWidget from "./index";

const meta: Meta<typeof FormWidget> = {
  title: "Components/FormWidget",
  component: FormWidget,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const brandChoices = [
  {
    id: "honda",
    label: "Honda",
    icon: "icon-honda",
    topIcon:
      "https://media.cars24.com/cars24/brand/12330d28-b357-4010-8d0c-6141a3f82e48MARUTISUZUKI17.png",
  },
  { id: "volkswagen", label: "Volkswagen", icon: "icon-volkswagen" },
  { id: "chevrolet", label: "Chevrolet", icon: "icon-chevrolet" },
  { id: "hyundai", label: "Hyundai", icon: "icon-hyundai" },
];

const stateChoices = [
  { id: "vic", label: "VIC" },
  { id: "nsw", label: "NSW" },
  { id: "qld", label: "QLD" },
  { id: "tas", label: "TAS" },
  { id: "sa", label: "SA" },
  { id: "act", label: "ACT" },
  { id: "wa", label: "WA" },
  { id: "nt", label: "NT" },
];

export const Sell: Story = {
  args: {
    title: "Unlock your car's best price",
    regNumber: {
      isShowRegNumber: true,
      placeholder: "DL 03 AB XXXX",
      // No leadingIcon = will show local screw.svg as fallback
    },
    selectState: {
      showState: true,
      title: "Select state",
      stateChoices,
    },
    carBrandGroup: {
      showCarBrandGroup: true,
      title: "Select your brand",
      cta: {
        text: "View all brands",
        rightIcon: "chevron-right-outline",
      },
      brandChoices,
    },
    primaryCta: {
      text: "Start valuation",
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("Form submitted:", data);
        alert(JSON.stringify(data, null, 2));
      },
      onViewAllBrandsClick: () => {
        console.log("View all brands clicked");
      },
    },
  },
};

// With Pre-selected Values
export const WithPreselectedValues: Story = {
  args: {
    title: "Unlock your car's best price",
    regNumber: {
      isShowRegNumber: true,
      placeholder: "ENTER REGO • VIN",
      value: "ABC123", // Pre-filled
    },
    selectState: {
      showState: true,
      title: "Select state",
      stateChoices,
      selectedStateId: "vic", // Pre-selected
    },
    carBrandGroup: {
      showCarBrandGroup: true,
      title: "Select your brand",
      cta: {
        text: "View all brands",
        rightIcon: "chevron-right-outline",
      },
      brandChoices,
      selectedBrandId: "honda", // Pre-selected
    },
    primaryCta: {
      text: "Start valuation",
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("Form submitted with pre-selected values:", data);
        alert(JSON.stringify(data, null, 2));
      },
    },
  },
};

// CHR (Check history report) - with email input
export const CheckHistoryReport: Story = {
  args: {
    title: "Check history in minutes",
    regNumber: {
      isShowRegNumber: true,
      placeholder: "ENTER REGO • VIN",
      // No leadingIcon = will show local screw.svg as fallback
    },
    selectState: {
      showState: true,
      title: "Select state",
      stateChoices,
    },
    emailInput: {
      isShowEmail: true,
      placeholder: "Enter email address",
      helperText: "We will send your report to your email",
    },
    primaryCta: {
      text: "Get report",
    },
    linkCta: {
      text: "Download sample report",
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("CHR Form submitted:", data);
        alert(`Report requested!\n\n${JSON.stringify(data, null, 2)}`);
      },
      onDownloadReportClick: () => {
        console.log("Download sample report clicked");
        alert("Downloading sample report...");
      },
    },
  },
};

// Challan Details (not repeated user) - with trust badge
export const ChallanDetails: Story = {
  args: {
    title: "Get challan details",
    configuration: {
      isRepeatedUser: false,
    },
    regNumber: {
      isShowRegNumber: true,
      leadingIcon: "chakra",
      leadingIconBackgroundColor: "bg-brand-blue-300",
      placeholder: "DL 03 AB XXXX",
      helperText: "This is the same as your registration number",
    },
    primaryCta: {
      text: "Get challan details",
    },
    tryWithPhoneNumberCta: {
      text: "Try with phone number",
    },
    trustBadge: {
      media: {
        id: "trust-badge-1",
        type: "image",
        url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
        alt: "Trust badge",
        lazy: true,
      },
      amount: "₹96,45,37,740",
      description:
        "settled in challans, trusted by India's responsible citizens",
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("Challan form submitted:", data);
        alert(`Checking challan for: ${data.regNumber || "N/A"}`);
      },
      onTryWithPhoneNumberClick: () => {
        console.log("Try with phone number clicked");
        alert("Redirecting to phone number input...");
      },
    },
  },
};

// Repeated User - with registration chips
export const RepeatedUserWithChips: Story = {
  args: {
    title: "Get challan details",
    configuration: {
      isRepeatedUser: true,
    },
    regNumber: {
      isShowRegNumber: true,
      placeholder: "DL 03 AB XXXX",
      helperText: "This is the same as your registration number",
      regNumberList: [
        {
          media:
            "https://media.cars24.com/cars24/brand/b391b164-ebad-421a-9c8d-164c2adfb58dHONDAnew.png",
          label: "DL 8C BB 3456",
        },
        { media: "icon-car", label: "DL 8C BB 3457" },
        { media: "icon-car", label: "DL 8C BB 3458" },
      ],
    },
    primaryCta: {
      text: "Get challan details",
    },
    tryWithPhoneNumberCta: {
      text: "Try with phone number",
    },
    trustBadge: {
      media: {
        id: "trust-badge-2",
        type: "image",
        url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
        alt: "Trust badge",
        lazy: true,
      },
      amount: "₹96,45,37,740",
      description:
        "settled in challans, trusted by India's responsible citizens",
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("Repeated user form submitted:", data);
        alert(`Checking challan for: ${data.regNumber || "N/A"}`);
      },
      onRegistrationChipClick: (chipId) => {
        console.log("Registration chip clicked:", chipId);
        alert(`Selected registration: ${chipId}`);
      },
      onTryWithPhoneNumberClick: () => {
        console.log("Try with phone number clicked");
      },
    },
  },
};

// Vehicle History Report - with brand selection
export const VehicleHistoryReport: Story = {
  args: {
    title: "Get vehicle history report",
    configuration: {
      isRepeatedUser: false,
    },
    regNumber: {
      isShowRegNumber: true,
      placeholder: "DL 03 AB XXXX",
      helperText: "This is the same as your registration number",
    },
    primaryCta: {
      text: "Get report",
    },
    tryWithPhoneNumberCta: {
      text: "Try with phone number",
    },
    carBrandGroup: {
      showCarBrandGroup: true,
      title: "Select your brand",
      cta: {
        text: "View all brands",
        rightIcon: "chevron-right-outline",
      },
      brandChoices,
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("VHR form submitted:", data);
        alert(
          `Getting report for:\nReg: ${data.regNumber}\nBrand: ${data.brandId}`,
        );
      },
      onViewAllBrandsClick: () => {
        console.log("View all brands clicked");
        alert("Showing all brands...");
      },
    },
  },
};

// VHR Repeated User - with chips and brand selection
export const VHRRepeatedUser: Story = {
  args: {
    title: "Get vehicle history report",
    configuration: {
      isRepeatedUser: true,
    },
    regNumber: {
      isShowRegNumber: true,
      placeholder: "DL 03 AB XXXX",
      helperText: "This is the same as your registration number",
      regNumberList: [
        { media: "icon-car", label: "DL 8C BB 3456" },
        { media: "icon-car", label: "DL 8C BB 3457" },
        { media: "icon-car", label: "DL 8C BB 3458" },
      ],
    },
    primaryCta: {
      text: "Get report",
    },
    tryWithPhoneNumberCta: {
      text: "Try with phone number",
    },
    carBrandGroup: {
      showCarBrandGroup: true,
      title: "Select your brand",
      cta: {
        text: "View all brands",
        rightIcon: "chevron-right-outline",
      },
      brandChoices,
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("VHR repeated user form submitted:", data);
        alert(
          `Getting report for:\nReg: ${data.regNumber}\nBrand: ${data.brandId}`,
        );
      },
      onRegistrationChipClick: (chipId) => {
        console.log("Registration chip clicked:", chipId);
      },
    },
  },
};

// Pre-Delivery Inspection - with brand search (flex-wrap)
export const PreDeliveryInspection: Story = {
  args: {
    title: "Get Pre-Delivery Inspection done",
    configuration: {
      isRepeatedUser: false,
    },
    brandSearch: {
      searchPlaceholder: "Search your car model or brand",
      brandChoices: [
        {
          id: "honda",
          label: "Honda",
          icon: "https://media.cars24.com/cars24/brand/12330d28-b357-4010-8d0c-6141a3f82e48MARUTISUZUKI17.png",
        },
        {
          id: "volkswagen",
          label: "Volkswagen",
          icon: "https://example.com/vw-icon.png",
        },
        {
          id: "chevrolet",
          label: "Chevrolet",
          icon: "https://example.com/chevy-icon.png",
        },
        {
          id: "hyundai",
          label: "Hyundai",
          icon: "https://example.com/hyundai-icon.png",
        },
        {
          id: "mercedes",
          label: "Mercedes",
          icon: "https://example.com/mercedes-icon.png",
        },
        {
          id: "lexus",
          label: "Lexus",
          icon: "https://example.com/lexus-icon.png",
        },
        { id: "rolls-royce", label: "Rolls Royce", icon: "icon-rolls-royce" },
        { id: "ford", label: "Ford", icon: "icon-ford" },
        { id: "mg-motors", label: "MG Motors", icon: "icon-mg" },
      ],
    },
    primaryCta: {
      text: "Select your brand",
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("PDI form submitted:", data);
        alert(
          `Pre-Delivery Inspection requested for:\n\nBrand: ${data.brandSearchId || "Not selected"}`,
        );
      },
      onBrandSearchChange: (searchValue) => {
        console.log("Brand search input changed:", searchValue);
        // You can implement filtering logic here
      },
    },
  },
};

// Pre-Delivery Inspection - with disabled button
export const PreDeliveryInspectionDisabled: Story = {
  args: {
    title: "Get Pre-Delivery Inspection done",
    configuration: {
      isRepeatedUser: false,
    },
    brandSearch: {
      searchPlaceholder: "Search your car model or brand",
      brandChoices: [
        {
          id: "honda",
          label: "Honda",
          icon: "https://media.cars24.com/cars24/brand/12330d28-b357-4010-8d0c-6141a3f82e48MARUTISUZUKI17.png",
        },
        {
          id: "volkswagen",
          label: "Volkswagen",
          icon: "https://example.com/vw-icon.png",
        },
        {
          id: "chevrolet",
          label: "Chevrolet",
          icon: "https://example.com/chevy-icon.png",
        },
        {
          id: "hyundai",
          label: "Hyundai",
          icon: "https://example.com/hyundai-icon.png",
        },
        {
          id: "mercedes",
          label: "Mercedes",
          icon: "https://example.com/mercedes-icon.png",
        },
        {
          id: "lexus",
          label: "Lexus",
          icon: "https://example.com/lexus-icon.png",
        },
        { id: "rolls-royce", label: "Rolls Royce", icon: "icon-rolls-royce" },
        { id: "ford", label: "Ford", icon: "icon-ford" },
        { id: "mg-motors", label: "MG Motors", icon: "icon-mg" },
      ],
    },
    primaryCta: {
      text: "Select your brand",
      disabled: true, // Button is disabled
    },
    actions: {
      onPrimaryCtaClick: (data) => {
        console.log("PDI form submitted:", data);
        alert(
          `Pre-Delivery Inspection requested for:\n\nBrand: ${data.brandSearchId || "Not selected"}`,
        );
      },
      onBrandSearchChange: (searchValue) => {
        console.log("Brand search input changed:", searchValue);
      },
    },
  },
};

/**
 * Mandatory Fields Validation Story
 *
 * This story demonstrates the pattern for disabling the submit button
 * based on mandatory field validation. The `isMandatory` prop indicates
 * which fields are required.
 *
 * The disabled logic:
 * - If regNumber.isMandatory is true and regNumber value is empty -> disabled
 * - If emailInput.isMandatory is true and email value is empty -> disabled
 * - If selectState.isMandatory is true and no state is selected -> disabled
 * - If brandSearch.isMandatory is true and no brand is selected -> disabled
 */
const MandatoryFieldsValidationComponent = () => {
  const [regNumberValue, setRegNumberValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [selectedStateId, setSelectedStateId] = useState<string | undefined>(
    undefined,
  );
  const [selectedBrandId, setSelectedBrandId] = useState<string | undefined>(
    undefined,
  );

  // Configuration for mandatory fields
  const mandatoryConfig = {
    regNumber: true,
    email: true,
    state: true,
    brandSearch: true,
  };

  // Compute if button should be disabled based on mandatory fields
  const isButtonDisabled = (() => {
    if (mandatoryConfig.regNumber && !regNumberValue) return true;
    if (mandatoryConfig.email && !emailValue) return true;
    if (mandatoryConfig.state && !selectedStateId) return true;
    if (mandatoryConfig.brandSearch && !selectedBrandId) return true;
    return false;
  })();

  useEffect(() => {
    console.log("=>isButtonDisabled", isButtonDisabled);
    console.log("=>regNumberValue", regNumberValue);
    console.log("=>emailValue", emailValue);
    console.log("=>selectedStateId", selectedStateId);
    console.log("=>selectedBrandId", selectedBrandId);
  }, [
    isButtonDisabled,
    regNumberValue,
    emailValue,
    selectedStateId,
    selectedBrandId,
  ]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Debug panel to show current state */}
      <div
        style={{
          padding: "16px",
          backgroundColor: "#f3f4f6",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      >
        <p style={{ fontWeight: "bold", marginBottom: "8px" }}>
          Mandatory Field Values (Debug):
        </p>
        <p>Reg Number: {regNumberValue || "(empty)"}</p>
        <p>Email: {emailValue || "(empty)"}</p>
        <p>State: {selectedStateId || "(not selected)"}</p>
        <p>Brand: {selectedBrandId || "(not selected)"}</p>
        <p style={{ marginTop: "8px", fontWeight: "bold" }}>
          Button Disabled: {isButtonDisabled ? "Yes" : "No"}
        </p>
      </div>

      {/* FormWidget with mandatory fields configured */}
      <FormWidget
        title="Form with Mandatory Fields"
        regNumber={{
          isShowRegNumber: true,
          placeholder: "Enter registration number *",
          helperText: "Required field",
          isMandatory: true,
        }}
        emailInput={{
          isShowEmail: true,
          placeholder: "Enter email address *",
          helperText: "Required field",
          isMandatory: true,
        }}
        selectState={{
          showState: true,
          title: "Select state *",
          stateChoices: stateChoices,
          isMandatory: true,
        }}
        brandSearch={{
          searchPlaceholder: "Search your car model or brand *",
          brandChoices: [
            {
              id: "honda",
              label: "Honda",
              icon: "https://media.cars24.com/cars24/brand/12330d28-b357-4010-8d0c-6141a3f82e48MARUTISUZUKI17.png",
            },
            { id: "volkswagen", label: "Volkswagen" },
            { id: "chevrolet", label: "Chevrolet" },
            { id: "hyundai", label: "Hyundai" },
          ],
          selectedBrandId: selectedBrandId,
          isMandatory: true,
        }}
        primaryCta={{
          text: isButtonDisabled ? "Fill all mandatory fields" : "Submit Form",
          disabled: isButtonDisabled,
        }}
        actions={{
          onRegNumberChange: (value) => {
            console.log("=>regNumberChange", value);
            setRegNumberValue(value);
          },
          onEmailChange: (value) => {
            console.log("=>emailChange", value);
            setEmailValue(value);
          },
          onStateSelect: (stateId) => {
            console.log("=>stateSelect", stateId);
            setSelectedStateId(stateId);
          },
          onBrandSearchSelect: (brand) => {
            console.log("=>brandSearchSelect", brand);
            setSelectedBrandId(brand.id);
          },
          onPrimaryCtaClick: (data) => {
            console.log("=>formData", data);
            alert(
              `Form submitted successfully!\n\n${JSON.stringify(data, null, 2)}`,
            );
          },
        }}
      />
    </div>
  );
};

export const MandatoryFieldsValidation: Story = {
  render: () => <MandatoryFieldsValidationComponent />,
};
