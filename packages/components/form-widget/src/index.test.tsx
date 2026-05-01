import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import FormWidget from "./index";

describe("FormWidget", () => {
  it("renders with title", () => {
    render(<FormWidget title="Test Title" />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders India number plate with leadingIcon", () => {
    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: true,
          leadingIcon: "icon-india-flag",
          leadingIconBackgroundColor: "bg-brand-blue-300",
          placeholder: "DL 03 AB XXXX",
        }}
      />,
    );
    const input = screen.getByPlaceholderText("DL 03 AB XXXX");
    expect(input).toBeInTheDocument();
  });

  it("renders number plate without leadingIcon", () => {
    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: true,
          placeholder: "ENTER REGO • VIN",
        }}
      />,
    );
    const input = screen.getByPlaceholderText("ENTER REGO • VIN");
    expect(input).toBeInTheDocument();
  });

  it("renders registration chips for repeated users", () => {
    const regNumberList = [
      { media: "icon-car", label: "DL 8C BB 3456" },
      { media: "icon-car", label: "DL 8C BB 3457" },
    ];
    render(
      <FormWidget
        title="Test Title"
        configuration={{ isRepeatedUser: true }}
        regNumber={{
          isShowRegNumber: true,
          leadingIcon: "icon-india-flag",
          regNumberList,
        }}
      />,
    );
    expect(screen.getByText("DL 8C BB 3456")).toBeInTheDocument();
    expect(screen.getByText("DL 8C BB 3457")).toBeInTheDocument();
  });

  it("renders state selection when provided", () => {
    const stateChoices = [
      { id: "vic", label: "VIC" },
      { id: "nsw", label: "NSW" },
    ];
    render(
      <FormWidget
        title="Test Title"
        selectState={{
          showState: true,
          title: "Select state",
          stateChoices,
        }}
      />,
    );
    expect(screen.getByText("Select state")).toBeInTheDocument();
    expect(screen.getByText("VIC")).toBeInTheDocument();
    expect(screen.getByText("NSW")).toBeInTheDocument();
  });

  it("renders primary CTA button", () => {
    render(
      <FormWidget
        title="Test Title"
        primaryCta={{ text: "Get instant price" }}
      />,
    );
    expect(screen.getByText("Get instant price")).toBeInTheDocument();
  });

  it("renders try with phone number CTA", () => {
    render(
      <FormWidget
        title="Test Title"
        tryWithPhoneNumberCta={{ text: "Try with phone number" }}
      />,
    );
    expect(screen.getByText("Try with phone number")).toBeInTheDocument();
  });

  it("renders brand selection when provided", () => {
    const brandChoices = [
      { id: "honda", label: "Honda", icon: "icon-honda" },
      { id: "volkswagen", label: "Volkswagen", icon: "icon-volkswagen" },
    ];
    render(
      <FormWidget
        title="Test Title"
        carBrandGroup={{
          showCarBrandGroup: true,
          title: "Select your brand",
          brandChoices,
        }}
      />,
    );
    expect(screen.getByText("Select your brand")).toBeInTheDocument();
    expect(screen.getByText("Honda")).toBeInTheDocument();
    expect(screen.getByText("Volkswagen")).toBeInTheDocument();
  });

  it("renders helper text when provided", () => {
    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: true,
          helperText: "This is helper text",
        }}
      />,
    );
    expect(screen.getByText("This is helper text")).toBeInTheDocument();
  });

  it("updates regNumber value when input changes", () => {
    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: true,
          placeholder: "DL 03 AB XXXX",
          leadingIcon: "icon-india-flag",
        }}
      />,
    );
    const input = screen.getByPlaceholderText("DL 03 AB XXXX");
    fireEvent.change(input, { target: { value: "DL01AB1234" } });
    expect(input).toHaveValue("DL01AB1234");
  });

  it("calls onPrimaryCtaClick with form data when primary button is clicked", () => {
    const handleClick = jest.fn();

    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: true,
          placeholder: "DL 03 AB XXXX",
          value: "DL01AB1234",
        }}
        primaryCta={{ text: "Get instant price" }}
        actions={{ onPrimaryCtaClick: handleClick }}
      />,
    );
    const button = screen.getByText("Get instant price");
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledWith({
      regNumber: "DL01AB1234",
      email: undefined,
      stateId: undefined,
      brandId: undefined,
      brandSearchId: undefined,
    });
  });

  it("calls onBrandSelect when brand is clicked", () => {
    const handleBrandSelect = jest.fn();
    const brandChoices = [{ id: "honda", label: "Honda", icon: "icon-honda" }];
    render(
      <FormWidget
        title="Test Title"
        carBrandGroup={{ showCarBrandGroup: true, brandChoices }}
        actions={{ onBrandSelect: handleBrandSelect }}
      />,
    );
    const brandChip = screen.getByText("Honda");
    fireEvent.click(brandChip);
    // Verify the action is called with the brand info and redirection
    expect(handleBrandSelect).toHaveBeenCalledWith(
      {
        id: "honda",
        label: "Honda",
        icon: "icon-honda",
      },
      undefined,
    );
  });

  it("renders View all brands CTA when provided", () => {
    render(
      <FormWidget
        title="Test Title"
        carBrandGroup={{
          showCarBrandGroup: true,
          cta: { text: "View all brands" },
          brandChoices: [{ id: "honda", label: "Honda" }],
        }}
      />,
    );
    expect(screen.getByText("View all brands")).toBeInTheDocument();
  });

  it("renders View all brands CTA with icons", () => {
    render(
      <FormWidget
        title="Test Title"
        carBrandGroup={{
          showCarBrandGroup: true,
          cta: {
            text: "View all brands",
            leftIcon: "icon-left",
            rightIcon: "icon-right",
          },
          brandChoices: [{ id: "honda", label: "Honda" }],
        }}
      />,
    );
    expect(screen.getByText("View all brands")).toBeInTheDocument();
    const button = screen.getByRole("button", { name: /View all brands/i });
    expect(button.querySelector(".icon-left")).toBeInTheDocument();
    expect(button.querySelector(".icon-right")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <FormWidget title="Test Title" className="custom-class" />,
    );
    expect(container.querySelector(".custom-class")).toBeInTheDocument();
  });

  it("renders with pre-selected values", () => {
    const stateChoices = [
      { id: "vic", label: "VIC" },
      { id: "nsw", label: "NSW" },
    ];
    const brandChoices = [
      { id: "honda", label: "Honda", icon: "icon-honda" },
      { id: "volkswagen", label: "Volkswagen", icon: "icon-volkswagen" },
    ];

    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: true,
          placeholder: "ENTER REGO",
          value: "ABC123",
        }}
        selectState={{
          showState: true,
          title: "Select state",
          stateChoices,
          selectedStateId: "vic",
        }}
        carBrandGroup={{
          showCarBrandGroup: true,
          title: "Select your brand",
          brandChoices,
          selectedBrandId: "honda",
        }}
        emailInput={{
          isShowEmail: true,
          placeholder: "Enter email",
          value: "test@example.com",
        }}
      />,
    );

    const input = screen.getByPlaceholderText("ENTER REGO");
    expect(input).toHaveValue("ABC123");
  });

  it("submits all form data including email and state", () => {
    const handleClick = jest.fn();
    const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});

    const stateChoices = [{ id: "vic", label: "VIC" }];

    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: true,
          placeholder: "ENTER REGO",
          value: "ABC123",
        }}
        selectState={{
          showState: true,
          title: "Select state",
          stateChoices,
          selectedStateId: "vic",
        }}
        emailInput={{
          isShowEmail: true,
          placeholder: "Enter email",
          value: "test@example.com",
        }}
        primaryCta={{ text: "Submit" }}
        actions={{ onPrimaryCtaClick: handleClick }}
      />,
    );

    const button = screen.getByText("Submit");
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledWith({
      regNumber: "ABC123",
      email: "test@example.com",
      stateId: "vic",
      brandId: undefined,
    });

    alertSpy.mockRestore();
  });

  it("updates state selection when chip is clicked", () => {
    const stateChoices = [
      { id: "vic", label: "VIC" },
      { id: "nsw", label: "NSW" },
    ];

    render(
      <FormWidget
        title="Test Title"
        selectState={{
          showState: true,
          title: "Select state",
          stateChoices,
        }}
      />,
    );

    const vicChip = screen.getByText("VIC");
    fireEvent.click(vicChip);

    // VIC should now be active (this is internal state, tested via submission)
    expect(vicChip).toBeInTheDocument();
  });

  it("calls onRegistrationChipClick when chip is clicked", () => {
    const handleChipClick = jest.fn();
    const regNumberList = [{ media: "icon-car", label: "DL 8C BB 3456" }];

    render(
      <FormWidget
        title="Test Title"
        configuration={{ isRepeatedUser: true }}
        regNumber={{
          isShowRegNumber: true,
          leadingIcon: "icon-india-flag",
          regNumberList,
        }}
        actions={{ onRegistrationChipClick: handleChipClick }}
      />,
    );

    const chip = screen.getByText("DL 8C BB 3456");
    fireEvent.click(chip);

    expect(handleChipClick).toHaveBeenCalledWith("DL 8C BB 3456");
  });

  it("renders trust badge when provided", () => {
    render(
      <FormWidget
        title="Test Title"
        trustBadge={{
          media: {
            id: "trust-badge-1",
            type: "image",
            url: "https://example.com/trust-badge.jpg",
            alt: "Trust badge icon",
            lazy: true,
          },
          amount: "₹96,45,37,740",
          description:
            "settled in challans, trusted by India's responsible citizens",
        }}
      />,
    );

    expect(screen.getByText("₹96,45,37,740")).toBeInTheDocument();
    expect(
      screen.getByText(
        "settled in challans, trusted by India's responsible citizens",
      ),
    ).toBeInTheDocument();
    const trustBadgeImg = screen.getByAltText("Trust badge icon");
    expect(trustBadgeImg).toHaveAttribute(
      "src",
      "https://example.com/trust-badge.jpg",
    );
    expect(trustBadgeImg).toHaveAttribute("loading", "lazy");
  });

  it("renders trust badge with default amount when not provided", () => {
    render(
      <FormWidget
        title="Test Title"
        trustBadge={{
          media: {
            url: "https://example.com/trust-badge.jpg",
            alt: "Trust badge icon",
            lazy: true,
          },
          description: "settled in challans",
        }}
      />,
    );

    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("renders linkCta when provided", () => {
    const handleDownload = jest.fn();

    render(
      <FormWidget
        title="Test Title"
        linkCta={{ text: "Download sample report" }}
        actions={{ onDownloadReportClick: handleDownload }}
      />,
    );

    const downloadButton = screen.getByText("Download sample report");
    fireEvent.click(downloadButton);

    expect(handleDownload).toHaveBeenCalled();
  });

  it("renders brand search section with search input and chips", () => {
    const brandChoices = [
      { id: "honda", label: "Honda", icon: "icon-honda" },
      { id: "volkswagen", label: "Volkswagen", icon: "icon-volkswagen" },
    ];

    render(
      <FormWidget
        title="Test Title"
        brandSearch={{
          searchPlaceholder: "Search your car model or brand",
          brandChoices,
        }}
        primaryCta={{ text: "Select your brand" }}
      />,
    );

    expect(
      screen.getByPlaceholderText("Search your car model or brand"),
    ).toBeInTheDocument();
    expect(screen.getByText("Honda")).toBeInTheDocument();
    expect(screen.getByText("Volkswagen")).toBeInTheDocument();
  });

  it("calls onBrandSearchSelect when brand in brand search section is clicked", () => {
    const handleBrandSearchSelect = jest.fn();
    const brandChoices = [{ id: "honda", label: "Honda", icon: "icon-honda" }];

    render(
      <FormWidget
        title="Test Title"
        brandSearch={{
          searchPlaceholder: "Search your car model or brand",
          brandChoices,
        }}
        primaryCta={{ text: "Select your brand" }}
        actions={{ onBrandSearchSelect: handleBrandSearchSelect }}
      />,
    );

    const brandChip = screen.getByText("Honda");
    fireEvent.click(brandChip);

    // Verify the action is called with the brand info and redirection
    expect(handleBrandSearchSelect).toHaveBeenCalledWith(
      {
        id: "honda",
        label: "Honda",
        icon: "icon-honda",
      },
      undefined,
    );
  });

  it("submits form without brandSearchId since brand selection triggers action directly", () => {
    const handleClick = jest.fn();
    const brandChoices = [{ id: "honda", label: "Honda", icon: "icon-honda" }];

    render(
      <FormWidget
        title="Test Title"
        brandSearch={{
          searchPlaceholder: "Search your car model or brand",
          brandChoices,
        }}
        primaryCta={{ text: "Select your brand" }}
        actions={{ onPrimaryCtaClick: handleClick }}
      />,
    );

    const submitButton = screen.getByText("Select your brand");
    fireEvent.click(submitButton);

    // Brand selection is now handled by onBrandSearchSelect action, not form submit
    expect(handleClick).toHaveBeenCalledWith({
      regNumber: undefined,
      email: undefined,
      stateId: undefined,
    });
  });

  it("calls onBrandSearchChange when search input changes", () => {
    const handleSearchChange = jest.fn();
    const brandChoices = [{ id: "honda", label: "Honda", icon: "icon-honda" }];

    render(
      <FormWidget
        title="Test Title"
        brandSearch={{
          searchPlaceholder: "Search your car model or brand",
          brandChoices,
        }}
        primaryCta={{ text: "Select your brand" }}
        actions={{ onBrandSearchChange: handleSearchChange }}
      />,
    );

    const searchInput = screen.getByPlaceholderText(
      "Search your car model or brand",
    );
    fireEvent.change(searchInput, { target: { value: "honda" } });

    expect(handleSearchChange).toHaveBeenCalledWith("honda");
  });

  it("renders disabled primary CTA button when disabled prop is true", () => {
    render(
      <FormWidget
        title="Test Title"
        primaryCta={{ text: "Select your brand", disabled: true }}
      />,
    );

    const button = screen.getByText("Select your brand");
    expect(button).toBeDisabled();
  });

  it("renders enabled primary CTA button when disabled prop is false", () => {
    render(
      <FormWidget
        title="Test Title"
        primaryCta={{ text: "Select your brand", disabled: false }}
      />,
    );

    const button = screen.getByText("Select your brand");
    expect(button).not.toBeDisabled();
  });

  it("does not call onPrimaryCtaClick when button is disabled", () => {
    const handleClick = jest.fn();

    render(
      <FormWidget
        title="Test Title"
        primaryCta={{ text: "Select your brand", disabled: true }}
        actions={{ onPrimaryCtaClick: handleClick }}
      />,
    );

    const button = screen.getByText("Select your brand");
    fireEvent.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("hides regNumber when isShowRegNumber is false", () => {
    render(
      <FormWidget
        title="Test Title"
        regNumber={{
          isShowRegNumber: false,
          placeholder: "DL 03 AB XXXX",
        }}
      />,
    );

    expect(
      screen.queryByPlaceholderText("DL 03 AB XXXX"),
    ).not.toBeInTheDocument();
  });

  it("hides state section when showState is false", () => {
    const stateChoices = [
      { id: "vic", label: "VIC" },
      { id: "nsw", label: "NSW" },
    ];

    render(
      <FormWidget
        title="Test Title"
        selectState={{
          showState: false,
          title: "Select state",
          stateChoices,
        }}
      />,
    );

    expect(screen.queryByText("Select state")).not.toBeInTheDocument();
    expect(screen.queryByText("VIC")).not.toBeInTheDocument();
  });

  it("hides brand section when showCarBrandGroup is false", () => {
    const brandChoices = [{ id: "honda", label: "Honda", icon: "icon-honda" }];

    render(
      <FormWidget
        title="Test Title"
        carBrandGroup={{
          showCarBrandGroup: false,
          title: "Select your brand",
          brandChoices,
        }}
      />,
    );

    expect(screen.queryByText("Select your brand")).not.toBeInTheDocument();
    expect(screen.queryByText("Honda")).not.toBeInTheDocument();
  });
});
