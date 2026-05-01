import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React, { useState } from "react";

export interface AccordionProps {
  title: string;
  description: React.ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onToggle?: (isOpen: boolean) => void;
  disabled?: boolean;
  className?: string;
  theme?: "light" | "dark";
  leadingIcon?: string;
  leadingIconColor?: string;
}

const accordionVariants = cva("border rounded-alt-md overflow-hidden", {
  variants: {
    theme: {
      light: "border-primary bg-primary",
      dark: "border-primary-inverse bg-primary-inverse",
    },
    disabled: {
      true: "opacity-50 cursor-not-allowed",
      false: "",
    },
  },
  defaultVariants: {
    theme: "light",
    disabled: false,
  },
});

const headerVariants = cva(
  "w-full text-left p-16 rounded-alt-md flex items-center justify-between cursor-pointer transition-colors gap-12",
  {
    variants: {
      theme: {
        light: "text-primary hover:bg-primary-hover",
        dark: "text-primary-inverse hover:bg-primary-inverse-hover",
      },
      disabled: {
        true: "cursor-not-allowed hover:bg-transparent",
        false: "",
      },
    },
    defaultVariants: {
      theme: "light",
      disabled: false,
    },
  },
);

const contentVariants = cva("overflow-hidden", {
  variants: {
    theme: {
      light: "text-secondary",
      dark: "text-secondary-inverse",
    },
    isOpen: {
      true: "h-fit opacity-100",
      false: "max-h-0 opacity-0",
    },
  },
  defaultVariants: {
    theme: "light",
    isOpen: false,
  },
});

const Accordion: React.FC<AccordionProps> = ({
  title,
  description,
  isOpen: controlledIsOpen,
  defaultOpen = false,
  onToggle,
  disabled = false,
  className,
  theme = "light",
  leadingIcon,
  leadingIconColor,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);

  const isOpen =
    controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  const handleToggle = () => {
    if (disabled) /* istanbul ignore file */ return;

    const newIsOpen = !isOpen;

    if (controlledIsOpen === undefined) {
      setInternalIsOpen(newIsOpen);
    }

    onToggle?.(newIsOpen);
  };

  return (
    <div
      className={cn(
        accordionVariants({
          theme,
          disabled,
        }),
        className,
      )}
    >
      <div className={cn(leadingIcon && "grid grid-cols-[auto_1fr] gap-6")}>
        {leadingIcon && (
          <div className="pt-16 pl-16">
            <i
              className={cn("w-18 h-18 shrink-0 icon-primary", leadingIcon)}
              style={leadingIconColor ? { color: leadingIconColor } : undefined}
            />
          </div>
        )}
        <div className={cn(!leadingIcon && "col-span-2")}>
          <button
            type="button"
            className={cn(
              headerVariants({
                theme,
                disabled,
              }),
              "clickBlur",
              leadingIcon && "pl-0!",
            )}
            onClick={handleToggle}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-controls={`accordion-content-${title}`}
          >
            <span className={"text-label-2-semibold text-left"}>{title}</span>
            {isOpen ? (
              <svg
                className={cn(
                  "w-20 h-20 shrink-0 icon-secondary",
                  theme === "dark" && "icon-secondary-inverse",
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 12H4"
                />
              </svg>
            ) : (
              <svg
                className={cn(
                  "w-20 h-20 shrink-0 icon-secondary",
                  theme === "dark" && "icon-secondary-inverse",
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            )}
          </button>

          <div
            id={`accordion-content-${title}`}
            className={cn(
              contentVariants({
                theme,
                isOpen,
              }),
            )}
          >
            <div
              className={cn("p-16 pt-0 text-body-2", leadingIcon && "pl-0!")}
            >
              {description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
