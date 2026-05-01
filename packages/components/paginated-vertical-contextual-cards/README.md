# PaginatedVerticalContextualCards Component

A component that combines pagination with vertical contextual cards for infinite scrolling. This component handles both the pagination logic and card rendering, with all business logic and data controlled from the parent.

## Features

- 📚 Vertical stacking layout with pagination
- ♾️ Infinite scroll support
- 📅 Date dividers for grouping cards by date
- 🎨 Configurable background color
- 🎯 Action handlers for clicks
- 📱 Fully responsive and scrollable
- 🔄 Fully controlled - state managed by parent
- 🖼️ Custom image loader support
- ⚡ Optimized performance with lazy loading

## Installation

```bash
npm install @cspl/paginated-vertical-contextual-cards
```

## Usage

### Basic Example with Infinite Scroll

```tsx
import { useState } from "react";
import PaginatedVerticalContextualCards from "@cspl/paginated-vertical-contextual-cards";

function MyComponent() {
  const [items, setItems] = useState(initialCards);
  const [nextItems, setNextItems] = useState(skeletonCards);
  const [hasMore, setHasMore] = useState(true);

  const handleLoadMore = () => {
    if (!hasMore) return;

    // Fetch more data
    fetchMoreCards().then((newCards) => {
      setItems((prev) => [...prev, ...newCards]);
      setNextItems(generateSkeletons()); // New skeleton cards

      if (newCards.length === 0) {
        setHasMore(false);
      }
    });
  };

  return (
    <PaginatedVerticalContextualCards
      configuration={{
        backgroundColor: "rgba(58, 44, 203, 1)",
      }}
      items={items}
      nextItems={nextItems}
      paginationConfig={{
        triggerOffset: 5,
        itemsPerPage: 20,
      }}
      action={{
        onCardClick: (e, item) => console.log("Card clicked:", item.title),
        onCtaClick: (e, item) => console.log("CTA clicked:", item.cta.text),
      }}
      onLoadMore={handleLoadMore}
    />
  );
}
```

### With Action Handlers

```tsx
<PaginatedVerticalContextualCards
  configuration={{
    backgroundColor: "rgba(58, 44, 203, 1)",
  }}
  items={cards}
  nextItems={skeletonCards}
  paginationConfig={{
    triggerOffset: 5,
  }}
  action={{
    onCardClick: (e, item) => navigateToDetail(item.id),
    onCtaClick: (e, item) => handleCTA(item),
    onIconButtonClick: (e, item) => handleIconClick(item),
  }}
  onLoadMore={loadMoreCards}
/>
```

### With Date Dividers

The component automatically renders date dividers when items include a `date` property. Cards are grouped by date, and a divider is shown between different date groups.

```tsx
const cardsWithDates = [
  {
    id: "1",
    date: "Wed, 22 Oct",
    title: "Your car expert is on the way for inspection",
    subTitle: "Vasundhara, Ghaziabad",
    // ... other card properties
  },
  {
    id: "2",
    date: "Wed, 22 Oct", // Same date, no divider
    title: "Test Drive Booked",
    // ... other card properties
  },
  {
    id: "3",
    date: "25 March", // Different date, divider will be shown
    title: "Book FREE inspection",
    // ... other card properties
  },
];

<PaginatedVerticalContextualCards
  configuration={{
    backgroundColor: "rgba(248, 250, 252, 1)",
  }}
  items={cardsWithDates}
  paginationConfig={{
    triggerOffset: 2,
  }}
  action={{
    onCardClick: (e, item) => console.log("Card clicked:", item),
    onCtaClick: (e, item) => console.log("CTA clicked:", item),
  }}
  maxHeight="600px"
/>;
```

### With Max Height Constraint

```tsx
<PaginatedVerticalContextualCards
  configuration={{
    backgroundColor: "rgba(58, 44, 203, 1)",
  }}
  items={cards}
  nextItems={skeletonCards}
  paginationConfig={{
    triggerOffset: 3,
  }}
  action={{}}
  onLoadMore={loadMoreCards}
  maxHeight="600px"
  gap="1rem"
/>
```

## Props

### PaginatedVerticalContextualCardsProps

| Prop               | Type                                     | Required | Description                                   |
| ------------------ | ---------------------------------------- | -------- | --------------------------------------------- |
| `configuration`    | `PaginatedVerticalContextualCardsConfig` | ✅       | Configuration object with backgroundColor     |
| `items`            | `ContextualCardItem[]`                   | ✅       | Array of contextual card items                |
| `nextItems`        | `ContextualCardItem[]`                   | -        | Array of skeleton/loading cards for next page |
| `paginationConfig` | `PaginationConfig`                       | ✅       | Pagination configuration                      |
| `action`           | `ActionHandlers`                         | ✅       | Object containing action handler callbacks    |
| `onLoadMore`       | `() => void`                             | -        | Callback when more items should be loaded     |
| `ImageLoader`      | `React.ComponentType`                    | -        | Custom image loader component (e.g., Next.js) |
| `trim`             | `string`                                 | -        | Image trim/transformation parameters          |
| `maxHeight`        | `string`                                 | -        | Maximum height for scrollable container       |
| `gap`              | `string`                                 | -        | Gap between cards (default: "0.75rem")        |

### PaginatedVerticalContextualCardsConfig

| Prop              | Type     | Required | Description                    |
| ----------------- | -------- | -------- | ------------------------------ |
| `backgroundColor` | `string` | ✅       | Background color (rgba or hex) |

### PaginationConfig

| Prop            | Type     | Required | Description                                        |
| --------------- | -------- | -------- | -------------------------------------------------- |
| `triggerOffset` | `number` | -        | Trigger loading when N items from end (default: 2) |
| `itemsPerPage`  | `number` | -        | Number of items per page (for reference)           |

### ActionHandlers

| Prop                | Type                                                      | Description                        |
| ------------------- | --------------------------------------------------------- | ---------------------------------- |
| `onCardClick`       | `(e: React.MouseEvent, item: ContextualCardItem) => void` | Called when card is clicked        |
| `onCtaClick`        | `(e: React.MouseEvent, item: ContextualCardItem) => void` | Called when CTA button is clicked  |
| `onIconButtonClick` | `(e: React.MouseEvent, item: ContextualCardItem) => void` | Called when icon button is clicked |

### ContextualCardItem

Extends the ContextualCard component props with an additional `date` field:

| Property | Type     | Required | Description                                                                |
| -------- | -------- | -------- | -------------------------------------------------------------------------- |
| `date`   | `string` | No       | Date label for grouping cards with dividers                                |
| ...      | ...      | ...      | All other ContextualCard props (see `@cspl/contextual-card` documentation) |

When the `date` property is provided and changes between consecutive items, a divider with the date label will be automatically rendered.

## How It Works

1. **Parent Controls Data**: You manage the `items` and `nextItems` arrays
2. **Pagination Triggers**: When user scrolls near the end (based on `triggerOffset`), `onLoadMore` is called
3. **Loading State**: Show skeleton cards in `nextItems` while loading
4. **Update Items**: When data loads, move `nextItems` to `items` and provide new `nextItems`

## Infinite Scroll Pattern

```tsx
const [items, setItems] = useState<ContextualCardItem[]>([]);
const [nextItems, setNextItems] = useState<ContextualCardItem[]>([]);
const [page, setPage] = useState(1);
const [hasMore, setHasMore] = useState(true);

const loadMoreCards = async () => {
  if (!hasMore) return;

  const newCards = await fetchCards(page);

  if (newCards.length === 0) {
    setHasMore(false);
    setNextItems([]);
    return;
  }

  // Move nextItems to items and set new nextItems
  setItems((prev) => [...prev, ...newCards]);
  setNextItems(generateSkeletonCards(20)); // Skeleton for next page
  setPage((prev) => prev + 1);
};

// Initial load
useEffect(() => {
  loadMoreCards();
}, []);
```

## Skeleton/Loading Cards

Create skeleton cards with loading state:

```tsx
const generateSkeletonCards = (count: number): ContextualCardItem[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `skeleton-${i}`,
    media: {
      url: "/placeholder.png",
      alt: "Loading...",
    },
    leftBadge: {
      iconBackgroundColor: "#e0e0e0",
      text: "...",
    },
    buName: "Loading...",
    buColor: "#e0e0e0",
    title: "Loading...",
    subTitle: "Please wait...",
    badges: [],
    cta: {
      text: "Loading",
      redirection: {},
    },
    // Add loading state styling
    className: "animate-pulse opacity-50",
  }));
};
```

## Styling

The component uses Tailwind CSS utility classes. The main container has:

- Full width (`w-full`)
- Vertical padding of 6 units (`py-6`)
- Horizontal padding of 3 units (`px-3`)
- Vertical scrolling (`overflow-y-auto`)
- Configurable background color
- Optional max height constraint

Cards are rendered by the Pagination component with configurable gap.

## Performance

- Uses Intersection Observer for efficient scroll detection
- Only 2 observers active at any time (trigger point + last item)
- Lazy loading support for images
- Optimized re-renders with React.useMemo
- Zero CLS (Cumulative Layout Shift) with skeleton cards

## Accessibility

- Proper semantic HTML structure
- Keyboard navigation support
- ARIA labels on interactive elements
- Feed role for pagination container

## Examples

### Activity Feed with Infinite Scroll

```tsx
<PaginatedVerticalContextualCards
  configuration={{
    backgroundColor: "rgba(248, 250, 252, 1)",
  }}
  items={activityCards}
  nextItems={loadingCards}
  paginationConfig={{
    triggerOffset: 5,
  }}
  action={{
    onCardClick: (e, item) => navigateToDetail(item.id),
  }}
  onLoadMore={loadMoreActivities}
/>
```

### Notification List

```tsx
<PaginatedVerticalContextualCards
  configuration={{
    backgroundColor: "rgba(255, 255, 255, 1)",
  }}
  items={notifications}
  paginationConfig={{
    triggerOffset: 3,
  }}
  action={{
    onCtaClick: (e, item) => handleNotificationAction(item),
    onIconButtonClick: (e, item) => dismissNotification(item.id),
  }}
  onLoadMore={loadMoreNotifications}
  maxHeight="500px"
/>
```

## License

MIT
