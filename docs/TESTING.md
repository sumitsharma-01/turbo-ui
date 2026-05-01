# Testing Strategy

> Testing standards for Turbo UI components.

## Framework

- **Jest** — Test runner
- **React Testing Library** — Component testing
- **Coverage** — Generated on build, displayed in Storybook

## Running Tests

```bash
npm run test                       # Test all components
npm run test:component [name]      # Test a specific component
npm run test:coverage              # Generate coverage report
npm run validate                   # Full validation (includes tests)
```

## Test Structure

```tsx
import { render, screen, fireEvent } from "@testing-library/react";
import MyComponent from ".";

describe("MyComponent", () => {
  it("renders without crashing", () => {
    render(<MyComponent />);
    expect(screen.getByRole("...")).toBeInTheDocument();
  });

  it("applies variant class", () => {
    render(<MyComponent variant="primary" />);
    expect(screen.getByRole("...")).toHaveClass("...");
  });

  it("calls onClick when clicked", () => {
    const onClick = jest.fn();
    render(<MyComponent onClick={onClick} />);
    fireEvent.click(screen.getByRole("..."));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("handles empty data gracefully", () => {
    render(<MyComponent items={[]} />);
  });
});
```

## What to Test

| Category       | What to Verify                               |
| -------------- | -------------------------------------------- |
| **Rendering**  | Component mounts, correct DOM structure      |
| **Props**      | Each prop changes output as expected         |
| **Variants**   | CVA variants apply correct classes           |
| **Events**     | onClick, onChange, onClose fire correctly    |
| **Edge cases** | Empty data, undefined props, boundary values |
