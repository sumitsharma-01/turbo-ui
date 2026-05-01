# @cspl/radio-button

Accessible radio button component for Turbo UI. Mirrors the `@cspl/checkbox` API where appropriate:

- `checked`, `disabled`, `size`, `label`, `required`, `id`, `onChange`, `onClick`
- Radio-specific: clicking when already checked will not toggle off

## Usage

```tsx
import RadioButton from "@cspl/radio-button";

export function Example() {
  const [selected, setSelected] = React.useState(false);
  return (
    <RadioButton
      id="example-radio"
      checked={selected}
      onChange={(checked) => setSelected(checked)}
      label="Example radio"
      required
    />
  );
}
```
