export interface CTAProps {
  text?: string;
  icon?: string;
  theme?:
    | "light"
    | "dark"
    | "brand"
    | "brand-gradient"
    | "black"
    | "black-inverse"
    | "secondary-outline"
    | "secondary-outline-inverse"
    | "white"
    | "white-inverse"
    | "gray"
    | "gray-inverse"
    | "gray-secondary"
    | "gray-secondary-inverse"
    | "tertiary"
    | "tertiary-inverse"
    | "brand-secondary"
    | "brand-secondary-inverse";
  redirection?: unknown;
}

export interface InlineButtonGroupProps {
  buttons?: CTAProps[];
  size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
  style?: "rounded" | "square";
  onClick?: (
    event: React.MouseEvent<HTMLButtonElement>,
    item: CTAProps,
  ) => void;
}
