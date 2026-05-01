# @cspl/car-preview

Car preview block: optional registration plate, hero image, optional title, optional background — for use above flows (e.g. as `headerContent` in `@cspl/vertical-stepper`).

```tsx
import CarPreview from "@cspl/car-preview";

<VerticalStepper
  headerContent={
    <CarPreview
      url={carUrl}
      alt={carAlt}
      title={carTitle}
      regNumber={reg}
      backgroundImage={bgUrl}
    />
  }
  steps={steps}
  currentIndex={0}
/>;
```
