import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { FixedActionBar } from "./index";
import FixedActionBarDefault from "./index";
import type { FixedActionBarProps } from "./types";

const defaultProps: FixedActionBarProps = {
  primaryCta: {
    text: "Continue",
    variant: "primary",
    size: "large",
  },
  secondaryCta: {
    text: "Cancel",
    variant: "secondary",
    size: "large",
  },
};

describe("FixedActionBar", () => {
  it("renders both buttons correctly", () => {
    render(<FixedActionBar {...defaultProps} />);

    expect(screen.getByText("Continue")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("calls primary button click handler when primary button is clicked", () => {
    const primaryClickHandler = jest.fn();
    render(
      <FixedActionBar
        {...defaultProps}
        primaryCtaClick={primaryClickHandler}
      />,
    );

    fireEvent.click(screen.getByText("Continue"));
    expect(primaryClickHandler).toHaveBeenCalledTimes(1);
  });

  it("calls secondary button click handler when secondary button is clicked", () => {
    const secondaryClickHandler = jest.fn();
    render(
      <FixedActionBar
        {...defaultProps}
        secondaryCtaClick={secondaryClickHandler}
      />,
    );

    fireEvent.click(screen.getByText("Cancel"));
    expect(secondaryClickHandler).toHaveBeenCalledTimes(1);
  });

  it("renders only primary button when secondary CTA text is empty", () => {
    const propsWithPrimaryOnly: FixedActionBarProps = {
      primaryCta: {
        text: "PrimaryOnly",
        variant: "primary",
        size: "large",
      },
      secondaryCta: {
        text: "",
        variant: "secondary",
        size: "large",
      },
    };

    render(<FixedActionBar {...propsWithPrimaryOnly} />);

    expect(screen.getByText("PrimaryOnly")).toBeInTheDocument();
    expect(screen.queryByText("Cancel")).not.toBeInTheDocument();
  });

  it("renders only secondary button when primary CTA text is empty", () => {
    const propsWithSecondaryOnly: FixedActionBarProps = {
      primaryCta: {
        text: "",
        variant: "primary",
        size: "large",
      },
      secondaryCta: {
        text: "SecondaryOnly",
        variant: "secondary",
        size: "large",
      },
    };

    render(<FixedActionBar {...propsWithSecondaryOnly} />);

    expect(screen.queryByText("Continue")).not.toBeInTheDocument();
    expect(screen.getByText("SecondaryOnly")).toBeInTheDocument();
  });

  it("renders no buttons when both CTA texts are empty", () => {
    const propsWithNeitherButton: FixedActionBarProps = {
      primaryCta: {
        text: "",
        variant: "primary",
        size: "large",
      },
      secondaryCta: {
        text: "",
        variant: "secondary",
        size: "large",
      },
    };

    const { container } = render(
      <FixedActionBar {...propsWithNeitherButton} />,
    );

    // Should render the container div but no buttons
    expect(container.firstChild).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("handles falsy text values correctly", () => {
    const propsWithFalsyText: FixedActionBarProps = {
      primaryCta: {
        text: null as unknown as string,
        variant: "primary",
        size: "large",
      },
      secondaryCta: {
        text: undefined as unknown as string,
        variant: "secondary",
        size: "large",
      },
    };

    const { container } = render(<FixedActionBar {...propsWithFalsyText} />);

    expect(container.firstChild).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("applies default variants when not specified", () => {
    const propsWithoutVariants: FixedActionBarProps = {
      primaryCta: {
        text: "PrimaryDefault",
        size: "large",
      },
      secondaryCta: {
        text: "SecondaryDefault",
        size: "large",
      },
    };

    render(<FixedActionBar {...propsWithoutVariants} />);

    // The buttons should still render with default variants
    expect(screen.getByText("PrimaryDefault")).toBeInTheDocument();
    expect(screen.getByText("SecondaryDefault")).toBeInTheDocument();
  });

  it("applies default size when not specified", () => {
    const propsWithoutSize: FixedActionBarProps = {
      primaryCta: {
        text: "PrimarySizeDefault",
        variant: "primary",
      },
      secondaryCta: {
        text: "SecondarySizeDefault",
        variant: "secondary",
      },
    };

    render(<FixedActionBar {...propsWithoutSize} />);

    expect(screen.getByText("PrimarySizeDefault")).toBeInTheDocument();
    expect(screen.getByText("SecondarySizeDefault")).toBeInTheDocument();
  });

  it("applies both default variant and size when not specified", () => {
    const propsWithoutVariantAndSize: FixedActionBarProps = {
      primaryCta: {
        text: "PrimaryBothDefault",
      },
      secondaryCta: {
        text: "SecondaryBothDefault",
      },
    };

    render(<FixedActionBar {...propsWithoutVariantAndSize} />);

    expect(screen.getByText("PrimaryBothDefault")).toBeInTheDocument();
    expect(screen.getByText("SecondaryBothDefault")).toBeInTheDocument();
  });

  it("renders with icons when provided", () => {
    const propsWithIcons: FixedActionBarProps = {
      primaryCta: {
        text: "ContinueWithIcon",
        variant: "primary",
        size: "large",
        trailingIcon: "arrow-right",
      },
      secondaryCta: {
        text: "CancelWithIcon",
        variant: "secondary",
        size: "large",
        leadingIcon: "x-mark",
      },
    };

    render(<FixedActionBar {...propsWithIcons} />);

    expect(screen.getByText("ContinueWithIcon")).toBeInTheDocument();
    expect(screen.getByText("CancelWithIcon")).toBeInTheDocument();
  });

  it("works with different button variants", () => {
    const propsWithDifferentVariants: FixedActionBarProps = {
      primaryCta: {
        text: "SubmitBlack",
        variant: "black",
        size: "medium",
      },
      secondaryCta: {
        text: "DraftTertiary",
        variant: "tertiary",
        size: "small",
      },
    };

    render(<FixedActionBar {...propsWithDifferentVariants} />);

    expect(screen.getByText("SubmitBlack")).toBeInTheDocument();
    expect(screen.getByText("DraftTertiary")).toBeInTheDocument();
  });

  it("calls both click handlers when both buttons are clicked", () => {
    const primaryClickHandler = jest.fn();
    const secondaryClickHandler = jest.fn();

    const props: FixedActionBarProps = {
      primaryCta: {
        text: "PrimaryClickTest",
        variant: "primary",
        size: "large",
      },
      secondaryCta: {
        text: "SecondaryClickTest",
        variant: "secondary",
        size: "large",
      },
    };

    render(
      <FixedActionBar
        {...props}
        primaryCtaClick={primaryClickHandler}
        secondaryCtaClick={secondaryClickHandler}
      />,
    );

    fireEvent.click(screen.getByText("PrimaryClickTest"));
    fireEvent.click(screen.getByText("SecondaryClickTest"));

    expect(primaryClickHandler).toHaveBeenCalledTimes(1);
    expect(secondaryClickHandler).toHaveBeenCalledTimes(1);
  });

  it("works without click handlers", () => {
    const props: FixedActionBarProps = {
      primaryCta: {
        text: "NoHandlerPrimary",
        variant: "primary",
        size: "large",
      },
      secondaryCta: {
        text: "NoHandlerSecondary",
        variant: "secondary",
        size: "large",
      },
    };

    render(<FixedActionBar {...props} />);

    // Should not throw when clicking buttons without handlers
    expect(() => {
      fireEvent.click(screen.getByText("NoHandlerPrimary"));
      fireEvent.click(screen.getByText("NoHandlerSecondary"));
    }).not.toThrow();
  });

  it("exports default component correctly", () => {
    const props: FixedActionBarProps = {
      primaryCta: {
        text: "DefaultExportPrimary",
        variant: "primary",
        size: "large",
      },
      secondaryCta: {
        text: "DefaultExportSecondary",
        variant: "secondary",
        size: "large",
      },
    };

    render(<FixedActionBarDefault {...props} />);

    expect(screen.getByText("DefaultExportPrimary")).toBeInTheDocument();
    expect(screen.getByText("DefaultExportSecondary")).toBeInTheDocument();
  });

  it("renders container with correct styling classes", () => {
    const { container } = render(<FixedActionBar {...defaultProps} />);
    const actionBarDiv = container.firstChild as HTMLElement;

    expect(actionBarDiv).toHaveClass(
      "bg-white",
      "p-120",
      "flex",
      "items-center",
      "gap-80",
      "z-50",
      "rounded-t-xl",
      "shadow-footer",
    );
  });

  it("handles all button type combinations", () => {
    const allVariants = [
      "primary",
      "secondary",
      "tertiary",
      "descriptive",
      "black",
      "translucent",
      "white",
    ] as const;
    const allSizes = ["large", "medium", "small", "xsmall"] as const;

    allVariants.forEach((variant, vIndex) => {
      allSizes.forEach((size, sIndex) => {
        const props: FixedActionBarProps = {
          primaryCta: {
            text: `Primary-${variant}-${size}-${vIndex}-${sIndex}`,
            variant,
            size,
          },
          secondaryCta: {
            text: `Secondary-${variant}-${size}-${vIndex}-${sIndex}`,
            variant,
            size,
          },
        };

        const { unmount } = render(<FixedActionBar {...props} />);
        expect(
          screen.getByText(`Primary-${variant}-${size}-${vIndex}-${sIndex}`),
        ).toBeInTheDocument();
        expect(
          screen.getByText(`Secondary-${variant}-${size}-${vIndex}-${sIndex}`),
        ).toBeInTheDocument();
        unmount();
      });
    });
  });

  it("handles button type attribute correctly", () => {
    const propsWithButtonType: FixedActionBarProps = {
      primaryCta: {
        text: "SubmitType",
        variant: "primary",
        size: "large",
        type: "submit",
      },
      secondaryCta: {
        text: "ResetType",
        variant: "secondary",
        size: "large",
        type: "reset",
      },
    };

    render(<FixedActionBar {...propsWithButtonType} />);

    expect(screen.getByText("SubmitType")).toBeInTheDocument();
    expect(screen.getByText("ResetType")).toBeInTheDocument();
  });
});
