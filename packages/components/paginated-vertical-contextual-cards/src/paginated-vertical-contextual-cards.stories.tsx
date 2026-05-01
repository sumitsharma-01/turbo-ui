import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import PaginatedVerticalContextualCards from "./index";
import type { ContextualCardItem } from "./index";

const meta: Meta<typeof PaginatedVerticalContextualCards> = {
  title: "Components/PaginatedVerticalContextualCards",
  component: PaginatedVerticalContextualCards,
  decorators: [
    (Story) => (
      <div style={{ width: "360px", height: "600px" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Helper function to generate mock cards
const generateCards = (
  startIndex: number,
  count: number,
  isLoading = false,
): ContextualCardItem[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `card-${startIndex + i}`,
    media: {
      url: isLoading
        ? "https://via.placeholder.com/300x200/e0e0e0/666666?text=Loading..."
        : `https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png`,
      alt: isLoading ? "Loading..." : `Car ${startIndex + i}`,
    },
    leftBadge: {
      iconBackgroundColor: isLoading
        ? "rgba(224, 224, 224, 1)"
        : "rgba(42, 107, 74, 1)",
      icon: isLoading ? undefined : "currency-rupee",
      text: isLoading ? "..." : `${5 + i}.5 Lakh`,
    },
    buName: isLoading ? "Loading..." : "BUY USED CAR",
    buColor: isLoading ? "rgba(224, 224, 224, 1)" : "rgba(78, 24, 141, 1)",
    title: isLoading ? "Loading..." : `Test drive scheduled: ${startIndex + i}`,
    subTitle: isLoading
      ? "Please wait..."
      : `2022 Skoda Kodiak ${startIndex + i}`,
    badges: isLoading
      ? []
      : [
          {
            id: "1",
            title: "Verified",
          },
        ],
    cta: {
      text: isLoading ? "..." : "Test drive details",
      redirection: {},
    },
    className: isLoading ? "animate-pulse opacity-50" : undefined,
  }));
};

export const Default: Story = {
  render: () => {
    const [items, setItems] = useState<ContextualCardItem[]>(
      generateCards(0, 10),
    );
    const [nextItems, setNextItems] = useState<ContextualCardItem[]>(
      generateCards(10, 5, true),
    );

    const handleLoadMore = () => {
      console.log("Loading more items...");
      // Simulate loading delay
      setTimeout(() => {
        const newCards = generateCards(items.length, 5);
        setItems((prev) => [...prev, ...newCards]);
        setNextItems(generateCards(items.length + 5, 5, true));
      }, 1000);
    };

    return (
      <PaginatedVerticalContextualCards
        configuration={{
          backgroundColor: "#F8FAFC",
        }}
        items={items}
        nextItems={nextItems}
        paginationConfig={{
          triggerOffset: 3,
          itemsPerPage: 5,
        }}
        action={{
          onCardClick: (e, item) => console.log("Card clicked:", item.title),
          onCtaClick: (e, item) => console.log("CTA clicked:", item.cta.text),
        }}
        onLoadMore={handleLoadMore}
        showCardBorder
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default paginated vertical contextual cards with infinite scroll and card borders. Scroll down to load more items.",
      },
    },
  },
};

export const WithMaxHeight: Story = {
  render: () => {
    const [items, setItems] = useState<ContextualCardItem[]>(
      generateCards(0, 8),
    );
    const [nextItems, setNextItems] = useState<ContextualCardItem[]>(
      generateCards(8, 3, true),
    );

    const handleLoadMore = () => {
      console.log("Loading more items...");
      setTimeout(() => {
        const newCards = generateCards(items.length, 3);
        setItems((prev) => [...prev, ...newCards]);
        setNextItems(generateCards(items.length + 3, 3, true));
      }, 1000);
    };

    return (
      <PaginatedVerticalContextualCards
        configuration={{
          backgroundColor: "#F8FAFC",
        }}
        items={items}
        nextItems={nextItems}
        paginationConfig={{
          triggerOffset: 2,
        }}
        action={{}}
        onLoadMore={handleLoadMore}
        maxHeight="500px"
        showCardBorder
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Paginated cards with maxHeight constraint and card borders. Container becomes scrollable.",
      },
    },
  },
};

export const DifferentBusinessUnits: Story = {
  render: () => {
    const mixedCards: ContextualCardItem[] = [
      {
        id: "1",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          icon: "currency-rupee",
          text: "5.5 Lakh",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(78, 24, 141, 1)",
        title: "Test drive scheduled",
        subTitle: "2022 Skoda Kodiak",
        badges: [{ id: "1", title: "Verified" }],
        cta: { text: "Test drive details", redirection: {} },
      },
      {
        id: "2",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(220, 38, 127, 1)",
          icon: "currency-rupee",
          text: "12.5 Lakh",
        },
        buName: "SELL YOUR CAR",
        buColor: "rgba(220, 38, 127, 1)",
        title: "Car inspection completed",
        subTitle: "2021 Honda City",
        badges: [{ id: "1", title: "Premium" }],
        cta: { text: "Get Best Price", redirection: {} },
      },
      {
        id: "3",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(25, 118, 210, 1)",
          icon: "currency-rupee",
          text: "8.2 Lakh",
        },
        buName: "FINANCE",
        buColor: "rgba(25, 118, 210, 1)",
        title: "Loan approved",
        subTitle: "Quick loan process",
        badges: [{ id: "1", title: "Low Interest" }],
        cta: { text: "Apply Now", redirection: {} },
      },
    ];

    const [items, setItems] = useState<ContextualCardItem[]>(mixedCards);
    const [nextItems, setNextItems] = useState<ContextualCardItem[]>(
      generateCards(3, 2, true),
    );

    const handleLoadMore = () => {
      setTimeout(() => {
        const newCards = generateCards(items.length, 2);
        setItems((prev) => [...prev, ...newCards]);
        setNextItems(generateCards(items.length + 2, 2, true));
      }, 1000);
    };

    return (
      <PaginatedVerticalContextualCards
        configuration={{
          backgroundColor: "#F8FAFC",
        }}
        items={items}
        nextItems={nextItems}
        paginationConfig={{
          triggerOffset: 2,
        }}
        action={{
          onCardClick: (e, item) => console.log("Card clicked:", item.title),
        }}
        onLoadMore={handleLoadMore}
        showCardBorder
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Paginated cards showcasing different business units: BUY, SELL, and FINANCE with card borders.",
      },
    },
  },
};

export const WithCustomGap: Story = {
  render: () => {
    const [items] = useState<ContextualCardItem[]>(generateCards(0, 5));
    const [nextItems] = useState<ContextualCardItem[]>(
      generateCards(5, 2, true),
    );

    return (
      <PaginatedVerticalContextualCards
        configuration={{
          backgroundColor: "#F8FAFC",
        }}
        items={items}
        nextItems={nextItems}
        paginationConfig={{
          triggerOffset: 2,
        }}
        action={{}}
        onLoadMore={() => console.log("Load more")}
        gap="1.5rem"
        showCardBorder
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Paginated cards with custom gap between items (1.5rem) and card borders.",
      },
    },
  },
};

export const EmptyState: Story = {
  args: {
    configuration: {
      backgroundColor: "#F8FAFC",
    },
    items: [],
    nextItems: [],
    paginationConfig: {
      triggerOffset: 2,
    },
    action: {},
    showCardBorder: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Paginated cards with no items (empty state).",
      },
    },
  },
};

export const InteractiveExample: Story = {
  render: () => {
    const [items, setItems] = useState<ContextualCardItem[]>(
      generateCards(0, 6),
    );
    const [nextItems, setNextItems] = useState<ContextualCardItem[]>(
      generateCards(6, 3, true),
    );
    const [loadCount, setLoadCount] = useState(0);
    const [clickedCard, setClickedCard] = useState<string | null>(null);

    const handleLoadMore = () => {
      console.log("Loading more items...");
      setLoadCount((prev) => prev + 1);

      setTimeout(() => {
        const newCards = generateCards(items.length, 3);
        setItems((prev) => [...prev, ...newCards]);
        setNextItems(generateCards(items.length + 3, 3, true));
      }, 1000);
    };

    return (
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-600">
            <strong>Total Items:</strong> {items.length}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Load Count:</strong> {loadCount}
          </p>
          {clickedCard && (
            <p className="text-sm text-gray-600">
              <strong>Last Clicked:</strong> {clickedCard}
            </p>
          )}
        </div>

        <PaginatedVerticalContextualCards
          configuration={{
            backgroundColor: "#F8FAFC",
          }}
          items={items}
          nextItems={nextItems}
          paginationConfig={{
            triggerOffset: 2,
          }}
          action={{
            onCardClick: (e, item) => {
              setClickedCard(item.title);
              console.log("Card clicked:", item.title);
            },
            onCtaClick: (e, item) => {
              alert(`CTA clicked: ${item.cta.text}`);
            },
          }}
          onLoadMore={handleLoadMore}
          maxHeight="400px"
          showCardBorder
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example demonstrating infinite scroll with state tracking and card borders.",
      },
    },
  },
};

export const WithDateDividers: Story = {
  render: () => {
    const cardsWithDates: ContextualCardItem[] = [
      // Wed, 22 Oct group
      {
        id: "card-1",
        date: "Wed, 22 Oct",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "Car 1",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          text: "DL 10 CQ7291",
        },
        buName: "SELL CAR",
        buColor: "rgba(42, 107, 74, 1)",
        title: "Your car expert is on the way for inspection",
        subTitle: "Vasundhara, Ghaziabad",
        cta: {
          text: "View details",
          redirection: {},
        },
      },
      {
        id: "card-2",
        date: "Wed, 22 Oct",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "Car 2",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          icon: "currency-rupee",
          text: "5.5 Lakh",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(78, 24, 141, 1)",
        title: "Test Drive Booked · 12 Aug, 12 PM · 2021 Tiago",
        subTitle: "5km away · M3M Urbana showroom",
        badges: [
          {
            id: "1",
            title: "23,500 Km",
          },
          {
            id: "2",
            title: "Petrol",
          },
          {
            id: "3",
            title: "Manual",
          },
        ],
        cta: {
          text: "View test drive details",
          redirection: {},
        },
      },
      // 25 March group
      {
        id: "card-3",
        date: "25 March",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "Car 3",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          icon: "currency-rupee",
          text: "4.88L",
        },
        buName: "SELL YOUR CAR",
        buColor: "rgba(42, 107, 74, 1)",
        title: "Book FREE inspection",
        subTitle: "Honda City 2018",
        badges: [
          {
            id: "0",
            title: "Estimated price: ₹4.88L - ₹5.34L",
          },
        ],
        cta: {
          text: "Book FREE inspection",
          redirection: {},
        },
      },
      {
        id: "card-4",
        date: "25 March",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "Car 4",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(78, 24, 141, 1)",
          icon: "currency-rupee",
          text: "6.2 Lakh",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(78, 24, 141, 1)",
        title: "2020 Hyundai Creta",
        subTitle: "3km away · Sector 18 showroom",
        badges: [
          {
            id: "1",
            title: "18,000 Km",
          },
          {
            id: "2",
            title: "Diesel",
          },
          {
            id: "3",
            title: "Automatic",
          },
        ],
        cta: {
          text: "View details",
          redirection: {},
        },
      },
    ];

    return (
      <PaginatedVerticalContextualCards
        configuration={{
          backgroundColor: "#F8FAFC",
        }}
        items={cardsWithDates}
        paginationConfig={{
          triggerOffset: 2,
        }}
        action={{
          onCardClick: (e, item) => console.log("Card clicked:", item.title),
          onCtaClick: (e, item) => console.log("CTA clicked:", item.cta?.text),
        }}
        maxHeight="600px"
        showCardBorder
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing date dividers that separate cards by date with card borders. Useful for showing appointments, bookings, or time-based groupings.",
      },
    },
  },
};

export const WithVisibilityTracking: Story = {
  render: () => {
    const [items] = useState<ContextualCardItem[]>(generateCards(0, 10));
    const [viewedCards, setViewedCards] = useState<
      Array<{ index: number; id: string; title: string }>
    >([]);

    const handleCardView = (index: number, item: ContextualCardItem) => {
      console.log(
        `Card viewed - Index: ${index}, ID: ${item.id}, Title: ${item.title}`,
      );
      setViewedCards((prev) => [
        ...prev,
        { index, id: item.id, title: item.title },
      ]);
    };

    return (
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow max-h-[150px] overflow-y-auto">
          <h3 className="text-sm font-semibold mb-2">
            Viewed Cards (GA Events):
          </h3>
          {viewedCards.length === 0 ? (
            <p className="text-xs text-gray-500">
              Scroll down to see cards being tracked...
            </p>
          ) : (
            <ul className="space-y-1">
              {viewedCards.map((card, idx) => (
                <li key={idx} className="text-xs text-gray-600">
                  <strong>#{card.index}</strong> - {card.title} ({card.id})
                </li>
              ))}
            </ul>
          )}
        </div>

        <PaginatedVerticalContextualCards
          configuration={{
            backgroundColor: "#F8FAFC",
          }}
          items={items}
          paginationConfig={{
            triggerOffset: 3,
          }}
          action={{
            onCardClick: (e, item) => console.log("Card clicked:", item.title),
          }}
          onView={handleCardView}
          maxHeight="400px"
          showCardBorder
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the onView callback for tracking card visibility. Useful for GA events and analytics. Each card is tracked only once when it becomes 50% visible. Check the console and the viewed cards list above.",
      },
    },
  },
};

export const WithVisibilityAndInfiniteScroll: Story = {
  render: () => {
    const [items, setItems] = useState<ContextualCardItem[]>(
      generateCards(0, 8),
    );
    const [nextItems, setNextItems] = useState<ContextualCardItem[]>(
      generateCards(8, 3, true),
    );
    const [viewedCards, setViewedCards] = useState<Set<string>>(new Set());
    const [viewEvents, setViewEvents] = useState<
      Array<{ timestamp: string; index: number; id: string }>
    >([]);

    const handleLoadMore = () => {
      console.log("Loading more items...");
      setTimeout(() => {
        const newCards = generateCards(items.length, 4);
        setItems((prev) => [...prev, ...newCards]);
        setNextItems(generateCards(items.length + 4, 3, true));
      }, 1000);
    };

    const handleCardView = (index: number, item: ContextualCardItem) => {
      const timestamp = new Date().toLocaleTimeString();
      console.log(`[${timestamp}] GA Event - Card View:`, {
        index,
        id: item.id,
        title: item.title,
      });

      setViewedCards((prev) => new Set(prev).add(item.id));
      setViewEvents((prev) =>
        [{ timestamp, index, id: item.id }, ...prev].slice(0, 10),
      ); // Keep last 10 events
    };

    return (
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <p className="text-xs text-gray-500">Total Cards</p>
              <p className="text-lg font-semibold">{items.length}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Viewed Cards</p>
              <p className="text-lg font-semibold">{viewedCards.size}</p>
            </div>
          </div>

          <div className="border-t pt-3">
            <h4 className="text-xs font-semibold mb-2">Recent View Events:</h4>
            <div className="max-h-[100px] overflow-y-auto">
              {viewEvents.length === 0 ? (
                <p className="text-xs text-gray-400">No events yet</p>
              ) : (
                <ul className="space-y-1">
                  {viewEvents.map((event, idx) => (
                    <li key={idx} className="text-xs text-gray-600">
                      <span className="text-gray-400">{event.timestamp}</span> -
                      Card #{event.index} ({event.id})
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <PaginatedVerticalContextualCards
          configuration={{
            backgroundColor: "#F8FAFC",
          }}
          items={items}
          nextItems={nextItems}
          paginationConfig={{
            triggerOffset: 2,
          }}
          action={{
            onCardClick: (e, item) => console.log("Card clicked:", item.title),
          }}
          onLoadMore={handleLoadMore}
          onView={handleCardView}
          maxHeight="450px"
          showCardBorder
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Combines visibility tracking with infinite scroll. Shows real-time GA event tracking as you scroll and load more cards. Each card view is tracked only once, even after scrolling back.",
      },
    },
  },
};

export const VisibilityTrackingSimulation: Story = {
  render: () => {
    const [items] = useState<ContextualCardItem[]>(generateCards(0, 15));
    const [gaEvents, setGaEvents] = useState<
      Array<{
        event: string;
        card_index: number;
        card_id: string;
        card_title: string;
        timestamp: number;
      }>
    >([]);

    const handleCardView = (index: number, item: ContextualCardItem) => {
      // Simulate GA event structure
      const gaEvent = {
        event: "card_view",
        card_index: index,
        card_id: item.id,
        card_title: item.title,
        timestamp: Date.now(),
      };

      // This is where you would call your actual GA library
      // Example: gtag('event', 'card_view', gaEvent);
      console.log("GA Event:", gaEvent);

      setGaEvents((prev) => [gaEvent, ...prev].slice(0, 20));
    };

    return (
      <div className="space-y-4">
        <div className="bg-linear-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">
            📊 GA Event Simulator
          </h3>
          <p className="text-xs text-blue-700 mb-3">
            This demonstrates how onView can be used to fire Google Analytics
            events. Scroll to see cards being tracked.
          </p>

          <div className="bg-white rounded p-3 max-h-[200px] overflow-y-auto">
            <h4 className="text-xs font-mono font-semibold mb-2">
              gtag('event', 'card_view', ...)
            </h4>
            {gaEvents.length === 0 ? (
              <p className="text-xs text-gray-400 italic">
                No events fired yet. Start scrolling!
              </p>
            ) : (
              <div className="space-y-2">
                {gaEvents.map((event, idx) => (
                  <div
                    key={idx}
                    className="text-xs font-mono bg-gray-50 p-2 rounded border border-gray-200"
                  >
                    <div className="text-green-600">event: "{event.event}"</div>
                    <div className="text-blue-600">
                      card_index: {event.card_index}
                    </div>
                    <div className="text-purple-600">
                      card_id: "{event.card_id}"
                    </div>
                    <div className="text-gray-500 text-[10px] mt-1">
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <PaginatedVerticalContextualCards
          configuration={{
            backgroundColor: "#F8FAFC",
          }}
          items={items}
          paginationConfig={{
            triggerOffset: 3,
          }}
          action={{}}
          onView={handleCardView}
          maxHeight="400px"
          showCardBorder
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Real-world example showing how to integrate with Google Analytics. The onView callback fires GA events when cards become visible. Perfect for tracking user engagement and content visibility.",
      },
    },
  },
};
