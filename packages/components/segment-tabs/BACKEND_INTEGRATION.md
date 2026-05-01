# Backend Integration Guide

## Using SegmentTabs with Backend-Driven Data

This guide shows how to integrate the SegmentTabs component with your backend API that returns tab configuration.

## Backend Response Structure

Your backend returns data in this format:

```json
{
  "data": {
    "tabs": [
      {
        "id": "94dbd659-8ea4-4a19-8b32-2171e9c97c54",
        "key": "alerts",
        "name": "",
        "label": "Alerts",
        "emptyData": {
          "media": { "url": "", "aspectRatio": 1, "type": "IMAGE" },
          "title": "",
          "description": ""
        }
      },
      {
        "id": "35e65d27-0958-4690-917d-9830c10b5a21",
        "key": "appointments",
        "name": "",
        "label": "Appointments",
        "emptyData": {
          "media": { "url": "", "aspectRatio": 1, "type": "IMAGE" },
          "title": "",
          "description": ""
        }
      },
      {
        "id": "dc9aa65c-e2b7-4cbc-b70c-a061bc0e58bd",
        "key": "orders",
        "name": "",
        "label": "Orders",
        "emptyData": {
          "media": { "url": "", "aspectRatio": 1, "type": "IMAGE" },
          "title": "",
          "description": ""
        }
      }
    ],
    "items": {
      "alerts": {
        "content": [
          {
            "id": "69235492f8c8f45bddc37a64",
            "title": "Looking for a better price?",
            "date": "25 March",
            "badges": [{ "id": 0, "title": "Estimated price: ₹4.88L" }]
          }
        ]
      },
      "appointments": {},
      "orders": {
        "items": [{ "widgetKey": "NO_DATA" }]
      }
    }
  }
}
```

## Complete Implementation Example

### 1. Define TypeScript Interfaces

```tsx
interface BackendTabMedia {
  url: string;
  aspectRatio: number;
  type: "IMAGE" | "VIDEO";
}

interface BackendTabEmptyData {
  media: BackendTabMedia;
  title: string;
  description: string;
}

interface BackendTab {
  id: string;
  key: string;
  name: string;
  label: string;
  emptyData: BackendTabEmptyData;
}

interface AlertItem {
  id: string;
  title: string;
  subTitle?: string;
  date?: string;
  badges?: Array<{ id: number; title: string }>;
  media?: { url: string };
  cta?: {
    text: string;
    redirection: any;
  };
  // Add other fields as needed
}

interface BackendResponse {
  data: {
    tabs: BackendTab[];
    items: {
      alerts?: { content?: AlertItem[] };
      appointments?: { content?: any[] };
      orders?: { items?: Array<{ widgetKey: string }> };
    };
  };
}
```

### 2. Component Implementation

```tsx
import { useState, useEffect } from "react";
import SegmentTabs from "@cspl/segment-tabs";

function ActivityTabs() {
  const [backendData, setBackendData] = useState<BackendResponse | null>(null);
  const [activeTab, setActiveTab] = useState<string>("");
  const [loading, setLoading] = useState(true);

  // Fetch data from backend
  useEffect(() => {
    fetch("/api/activity-tabs")
      .then((res) => res.json())
      .then((response: BackendResponse) => {
        setBackendData(response);
        // Set first tab as active by default
        setActiveTab(response.data.tabs[0]?.key || response.data.tabs[0]?.id);
        setLoading(false);
      });
  }, []);

  if (loading || !backendData) {
    return <div>Loading...</div>;
  }

  const { tabs, items } = backendData.data;

  // Get current active tab's full data for empty state
  const activeTabData = tabs.find(
    (tab) => tab.key === activeTab || tab.id === activeTab,
  );

  // Get content for active tab
  const getTabContent = () => {
    switch (activeTab) {
      case "alerts":
        return items.alerts?.content || [];
      case "appointments":
        return items.appointments?.content || [];
      case "orders":
        return items.orders?.items || [];
      default:
        return [];
    }
  };

  const tabContent = getTabContent();
  const hasContent =
    tabContent.length > 0 &&
    !tabContent.some((item: any) => item.widgetKey === "NO_DATA");

  return (
    <div className="w-full">
      {/* Pass tabs directly - no transformation needed */}
      <SegmentTabs
        tabs={tabs}
        activeTabId={activeTab}
        onTabChange={setActiveTab}
        variant="light"
        size="md"
      />

      {/* Tab Content Area */}
      <div className="mt-4">
        {hasContent ? (
          <TabContent activeTab={activeTab} content={tabContent} />
        ) : (
          <EmptyState emptyData={activeTabData?.emptyData} />
        )}
      </div>
    </div>
  );
}
```

### 3. Tab Content Component

```tsx
interface TabContentProps {
  activeTab: string;
  content: any[];
}

function TabContent({ activeTab, content }: TabContentProps) {
  switch (activeTab) {
    case "alerts":
      return (
        <div className="space-y-4">
          {content.map((alert: AlertItem) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      );

    case "appointments":
      return (
        <div className="space-y-4">
          {content.map((appointment: any) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </div>
      );

    case "orders":
      return (
        <div className="space-y-4">
          {content.map((order: any) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      );

    default:
      return null;
  }
}

// Example: Alert Card Component
function AlertCard({ alert }: { alert: AlertItem }) {
  return (
    <div className="bg-white rounded-lg border p-4 shadow-sm">
      {alert.date && (
        <div className="text-xs text-slate-500 mb-2">{alert.date}</div>
      )}

      {alert.media?.url && (
        <img
          src={alert.media.url}
          alt={alert.title}
          className="w-full h-40 object-cover rounded-md mb-3"
        />
      )}

      <h3 className="font-semibold text-slate-900 mb-2">{alert.title}</h3>

      {alert.subTitle && (
        <p className="text-sm text-slate-600 mb-3">{alert.subTitle}</p>
      )}

      {alert.badges && alert.badges.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {alert.badges.map((badge) => (
            <span
              key={badge.id}
              className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
            >
              {badge.title}
            </span>
          ))}
        </div>
      )}

      {alert.cta && (
        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
          {alert.cta.text}
        </button>
      )}
    </div>
  );
}

// Similar implementations for AppointmentCard and OrderCard
```

### 4. Empty State Component

```tsx
function EmptyState({ emptyData }: { emptyData: BackendTabEmptyData }) {
  // Check if all emptyData fields are empty
  const hasMedia = emptyData.media?.url && emptyData.media.url.trim() !== "";
  const hasTitle = emptyData.title && emptyData.title.trim() !== "";
  const hasDescription =
    emptyData.description && emptyData.description.trim() !== "";
  const hasAnyContent = hasMedia || hasTitle || hasDescription;

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {hasMedia && (
        <div className="mb-6 w-32 h-32">
          {emptyData.media.type === "IMAGE" ? (
            <img
              src={emptyData.media.url}
              alt={emptyData.title}
              className="w-full h-full object-contain"
              style={{ aspectRatio: emptyData.media.aspectRatio }}
            />
          ) : (
            <video
              src={emptyData.media.url}
              className="w-full h-full object-contain"
              style={{ aspectRatio: emptyData.media.aspectRatio }}
              autoPlay
              loop
              muted
            />
          )}
        </div>
      )}

      {hasTitle ? (
        <h3 className="text-lg font-semibold text-slate-900 mb-2 text-center">
          {emptyData.title}
        </h3>
      ) : (
        !hasAnyContent && (
          <h3 className="text-lg font-semibold text-slate-900 mb-2 text-center">
            No items
          </h3>
        )
      )}

      {hasDescription ? (
        <p className="text-sm text-slate-600 text-center max-w-md">
          {emptyData.description}
        </p>
      ) : (
        !hasAnyContent && (
          <p className="text-sm text-slate-600 text-center max-w-md">
            There are no items to display at the moment.
          </p>
        )
      )}
    </div>
  );
}
```

**Handling Empty Data:**

- If all `emptyData` fields are empty/blank strings (as in your backend response), the component shows a default "No items" message
- If any field has content, it displays that content
- This prevents showing an empty container when backend returns empty strings

## Data Flow Summary

**How it works with your backend:**

1. **Backend returns** `data.tabs` (tab definitions) and `data.items` (tab content)
2. **SegmentTabs component** renders the tabs from `data.tabs` array
3. **Parent component** manages which tab is active
4. **Content logic** checks if active tab has data:
   - `alerts` → checks `items.alerts.content` array
   - `appointments` → checks `items.appointments.content` array
   - `orders` → checks `items.orders.items` array
5. **Render decision**:
   - If content exists and is not `NO_DATA` widget → render `<TabContent />`
   - Otherwise → render `<EmptyState />` with backend's `emptyData`

**Handling different states:**

- ✅ **Alerts with data** → Shows alert cards
- ❌ **Appointments (empty object)** → Shows empty state
- ❌ **Orders with NO_DATA widget** → Shows empty state

## Key Points

1. **Pass backend data directly**: No transformation needed - component accepts backend format natively
2. **Automatic key preference**: Component uses `key` field (e.g., "alerts", "orders") when available, falls back to `id`
3. **Content area separate**: Component only renders tabs, you handle content area based on `items` object
4. **Empty state handling**: Check for actual data or `NO_DATA` widget, show `EmptyState` component accordingly
5. **Backend-driven**: All tab configuration and content comes from API
6. **Controlled state**: Parent component manages which tab is active

## URL Integration (Optional)

Sync active tab with URL for better UX:

```tsx
import { useSearchParams } from "react-router-dom";

function TabsContainer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || backendData?.tabs[0]?.key;

  const handleTabChange = (tabId: string) => {
    setSearchParams({ tab: tabId });
  };

  return (
    <SegmentTabs
      tabs={tabs}
      activeTabId={activeTab}
      onTabChange={handleTabChange}
    />
  );
}
```

This keeps the URL in sync: `/page?tab=alerts`, `/page?tab=appointments`, etc.
