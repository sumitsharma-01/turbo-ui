import React, { useState, useCallback } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";

export interface SwitchProps {
  size?: "default" | "small";
  disabled?: boolean;
  label?: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChecked?: (checked: boolean) => void;
}

const switchContainerVariants = cva(
  "flex relative items-center transition-all duration-200",
  {
    variants: {
      size: {
        default: "w-fit h-full",
        small: "w-fit h-full",
      },
      hasLabel: {
        true: "items-start gap-8",
        false: "justify-center",
      },
      disabled: {
        true: "cursor-not-allowed",
        false: "cursor-pointer",
      },
    },
    defaultVariants: {
      size: "default",
      hasLabel: false,
      disabled: false,
    },
  },
);

const switchTrackVariants = cva(
  "relative inline-flex items-center rounded-full focus:outline-none",
  {
    variants: {
      size: {
        default: "w-32 h-20",
        small: "w-24 h-16",
      },
      checked: {
        true: "bg-brand-base",
        false: "bg-tertiary",
      },
      disabled: {
        true: "",
        false: "",
      },
      focus: {
        true: "ring-2 ring-border-brand-base ring-offset-2 transition-none",
        false: "",
      },
    },
    compoundVariants: [
      {
        checked: false,
        disabled: true,
        className: "bg-disabled",
      },
      {
        checked: true,
        disabled: true,
        className: "bg-brand-subtle",
      },
    ],
    defaultVariants: {
      size: "default",
      checked: false,
      disabled: false,
      focus: false,
    },
  },
);

const switchThumbVariants = cva(
  "absolute rounded-full transition-all duration-200 bg-primary",
  {
    variants: {
      size: {
        default: "h-16 w-16",
        small: "h-12 w-12",
      },
      checked: {
        true: "",
        false: "",
      },
      disabled: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        size: "default",
        checked: false,
        className: "left-0.5",
      },
      {
        size: "default",
        checked: true,
        className: "left-[14px]",
      },
      {
        size: "small",
        checked: false,
        className: "left-0.5",
      },
      {
        size: "small",
        checked: true,
        className: "left-[10px]",
      },
      {
        checked: false,
        disabled: true,
        className: "bg-disabled-alpha",
      },
    ],
    defaultVariants: {
      size: "default",
      checked: false,
      disabled: false,
    },
  },
);

const switchLabelVariants = cva("", {
  variants: {
    size: {
      default: "text-label-1-medium",
      small: "text-label-3-medium",
    },
    disabled: {
      true: "text-disabled",
      false: "text-primary",
    },
  },
  defaultVariants: {
    size: "default",
    disabled: false,
  },
});

const switchDescriptionVariants = cva("text-body-3", {
  variants: {
    size: {
      default: "",
      small: "",
    },
    disabled: {
      true: "text-disabled",
      false: "text-secondary",
    },
  },
  defaultVariants: {
    size: "default",
    disabled: false,
  },
});

const Switch: React.FC<SwitchProps> = ({
  size = "default",
  disabled = false,
  label,
  description,
  checked: controlledChecked,
  defaultChecked = false,
  onChecked,
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const [focused, setFocused] = useState(false);

  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;

  const handleToggle = useCallback(() => {
    if (disabled) return;

    const newChecked = !checked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    onChecked?.(newChecked);

    (document.activeElement as HTMLElement)?.blur();
  }, [checked, disabled, onChecked, isControlled]);

  const hasLabel = Boolean(label);

  return (
    <div
      className={cn(
        switchContainerVariants({
          size,
          hasLabel,
          disabled,
        }),
      )}
      onClick={handleToggle}
    >
      <div
        className={cn(
          switchTrackVariants({
            size,
            checked,
            disabled,
            focus: focused,
          }),
        )}
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : 0}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <div
          className={cn(
            switchThumbVariants({
              size,
              checked,
              disabled,
            }),
          )}
        />
      </div>

      {hasLabel && (
        <div className="flex flex-col gap-4 flex-1">
          {label && (
            <div
              className={cn(
                switchLabelVariants({
                  size,
                  disabled,
                }),
              )}
            >
              {label}
            </div>
          )}

          {description && (
            <p
              className={cn(
                switchDescriptionVariants({
                  size,
                  disabled,
                }),
              )}
            >
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Switch;
