import type { ThemeName } from "@cspl/theme";

export function ThemeWrapper({
  theme = "cars24",
  className,
  children,
}: {
  theme?: ThemeName;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div data-theme={theme} className={className}>
      {children}
    </div>
  );
}
