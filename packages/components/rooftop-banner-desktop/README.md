# Rooftop Banner Desktop Component

A comprehensive header component system consisting of three main parts: Location Header, Main Navigation, and Hot Link Bar, with an optional banner section.

## Components

### 1. RooftopBannerDesktop (Main Component)

The main wrapper component that combines all header elements with a banner section.

**Props:**

- `bannerUrl` (string, required): Background banner image URL
- `logoUrl` (string, optional): Brand logo URL for the banner section
- `showNotch` (boolean, optional): Toggle bottom notch visibility (default: true)
- `title` (string, optional): Banner title text
- `description` (string, optional): Banner description text
- `cta` (object, optional): Call-to-action button configuration
- `variant` ("neutral" | "inverse", optional): Visual theme variant (default: "neutral")
- `neutral`: Blue theme (brand-blue-400 for location header, brand-blue-300 for navigation/hot links)
- `inverse`: Light theme (slate-100 background with slate text colors)
- `notchItems` (array, optional): Navigation tabs for the notch section
- `locationHeader` (object, required): Location header configuration
- `mainNavigation` (object, required): Main navigation configuration
- `hotLinkBar` (object, required): Hot link bar configuration

### 2. LocationHeader

Displays location information with a modal for location selection.

**Props:**

- `flagUrl` (string, required): Country/region flag image URL
- `cityId` (string, required): Unique city identifier
- `cityName` (string, required): Display name of the city
- `areaName` (string, optional): Specific area/suburb name
- `phoneNumber` (string, required): Contact phone number
- `searchPlaceholder` (string, optional): Placeholder for location search
- `location` (array, required): Array of available locations
- `onSearchChange` (function, optional): Callback when search input changes
- `onLocationSelect` (function, optional): Callback when a location is selected
- `onPhoneCallClick` (function, optional): Callback when phone link is clicked
- `handleCurrentLocationClick` (function, optional): Callback for current location detection
- `variant` ("neutral" | "inverse", optional): Visual theme variant (default: "neutral")

### 3. MainNavigation

Main navigation bar with logo, search, and user actions.

**Props:**

- `logoUrl` (string, required): Logo image URL
- `logoRedirection` (object, optional): Redirection config for logo click
- `searchPlaceholder` (string, optional): Search input placeholder (default: "Search")
- `activity` (object, optional): Activity button configuration with `icon` and `redirection`
- `isLoggedIn` (boolean, optional): Toggle between login and account button (default: false)
- `loginRedirection` (object, optional): Redirection config for login button
- `userName` (string, optional): User name to display in account button
- `accountRedirection` (object, optional): Redirection config for account button
- `previousSearches` (array, optional): Previous search suggestions
- `trendingSearches` (array, optional): Trending search suggestions
- `theme` ("dark" | "light", optional): Visual theme (default: "dark")
- `call` (object, optional): Call button configuration
- `hotLinks` (array, optional): Hot links for mega menu navigation
- `actions` (object, optional): All handler callbacks grouped together
  - `onSearchChange` (function): Callback when search input changes
  - `onActivityClick` (function): Callback when activity button is clicked
  - `onAccountClick` (function): Callback when account button is clicked
  - `onPreviousSearchClick` (function): Callback when previous search is clicked
  - `onTrendingSearchClick` (function): Callback when trending search is clicked
  - `onClearSearchHistory` (function): Callback when clear history is clicked
  - `onPhoneCallClick` (function): Callback when phone call button is clicked

### 4. HotLinkBar

Top bar displaying quick access links.

**Props:**

- `links` (array, required): Array of link objects with `id`, `label`, `url`, and optional `onClick`
- `variant` ("neutral" | "inverse", optional): Visual theme variant (default: "neutral")

## Usage

```tsx
import RooftopBannerDesktop from "@cspl/rooftop-banner-desktop";

<RooftopBannerDesktop
  bannerUrl="https://example.com/banner.jpg"
  logoUrl="https://example.com/logo.png"
  title="Welcome"
  description="Find your perfect car"
  showNotch={true}
  variant="neutral" // or "inverse" for light theme
  locationHeader={{
    flagUrl: "https://flagcdn.com/w20/in.png",
    cityId: "melbourne",
    cityName: "Melbourne",
    areaName: "Granville NSW 2142",
    phoneNumber: "+61 0987654321",
    location: [
      {
        cityId: "sydney",
        cityName: "Sydney",
        cityImageUrl: "https://example.com/sydney.jpg",
        description: "NSW",
      },
    ],
  }}
  mainNavigation={{
    logoUrl: "https://example.com/logo.png",
    searchPlaceholder: "Search for cars",
    activity: {
      icon: "file-text-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/activity" },
        ga: {},
      },
    },
    isLoggedIn: false,
    userName: "JD",
  }}
  hotLinkBar={{
    links: [
      { id: "about", label: "About Us", url: "/about" },
      { id: "contact", label: "Contact", url: "/contact" },
    ],
  }}
/>;
```

## Mega Menu

The hot link bar supports mega menus with a flexible column-based structure:

```tsx
hotLinkBar={{
  links: [
    {
      label: "Buy Used Car",
      url: "/buy",
      megaMenu: {
        sections: [
          {
            type: "slider-grid" as const,
            title: "Buy Used Cars",
            sliderGridConfig: {
              items: [brandLogos],
              cardsPerView: 12,
            },
          },
          {
            type: "links" as const,
            columns: [
              {
                linkGroups: [
                  {
                    title: "Browse by city",
                    links: [
                      { text: "Delhi", redirection: { action: "DEEP_LINK", data: { url: "/delhi" } } },
                    ],
                  },
                ],
              },
              {
                linkGroups: [
                  {
                    title: "Browse by price",
                    links: [
                      { text: "Under ₹5 Lakh", redirection: { action: "DEEP_LINK", data: { url: "/under-5" } } },
                    ],
                  },
                  {
                    title: "Browse by body type",
                    links: [
                      { text: "SUV", redirection: { action: "DEEP_LINK", data: { url: "/suv" } } },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
  ],
}}
```

**Key Features:**

- Each column can contain multiple link groups
- Flexible layout - combine small groups or keep large ones separate
- Automatic dividers between columns
- Supports slider-grid, links, and image-grid sections
- Titles can have redirections (shows arrow icon)
- Image grid wraps like links section

**Section Types:**

1. **slider-grid**: Brand logos or cards in a carousel
2. **links**: Organized link groups in columns
3. **image-grid**: Promotional images (279px × 279px, 24px border radius)

**Title with Redirection:**

```tsx
{
  title: "Loan options",
  titleRedirection: { action: "DEEP_LINK", data: { url: "/all-loans" } },
  links: [...]
}
```

**Image Grid Section:**

```tsx
{
  type: "image-grid",
  images: [
    {
      url: "https://example.com/image.jpg",
      alt: "Description",
      redirection: { action: "DEEP_LINK", data: { url: "/promo" } }
    }
  ]
}
```

## Individual Component Usage

You can also use the sub-components independently:

```tsx
import { HotLinkBar, MainNavigation, LocationHeader } from "@cspl/rooftop-banner-desktop";

// Use HotLinkBar alone
<HotLinkBar
  links={[
    { id: "about", label: "About", url: "/about" }
  ]}
/>

// Use MainNavigation alone
<MainNavigation
  logoUrl="https://example.com/logo.png"
  isLoggedIn={false}
  userName="JD"
/>

// Use LocationHeader alone
<LocationHeader
  flagUrl="https://flagcdn.com/w20/in.png"
  cityId="melbourne"
  cityName="Melbourne"
  phoneNumber="+61 0987654321"
  location={[]}
/>
```

## Storybook

View all component variants and interact with props in Storybook:

- `Components/RooftopBannerDesktop` - Main component stories
- `Components/RooftopBannerDesktop/HotLinkBar` - Hot link bar stories
- `Components/RooftopBannerDesktop/MainNavigation` - Main navigation stories

## Testing

All components have comprehensive test coverage:

- `hot-link-bar.test.tsx` - HotLinkBar component tests
- `main-navigation.test.tsx` - MainNavigation component tests
- `location-header.test.tsx` - LocationHeader component tests
- `index.test.tsx` - RooftopBannerDesktop integration tests
- `icons.test.tsx` - Icon component tests

Run tests:

```bash
npm test -- packages/components/rooftop-banner-desktop/src
```

## Design Specs

Based on Figma design specifications with the following key elements:

1. **Hot Link Bar** - Top utility navigation (height: 32px)
2. **Location Header** - Location selector with modal
3. **Main Navigation** - Primary navigation with search (height: 72px)
4. **Banner Section** - Hero banner with optional notch tabs

## Styling

Components use Tailwind CSS with CVA (class-variance-authority) for variant management.

### Color Schemes

**Neutral Variant (Default):**

- Location Header: `bg-brand-blue-400`
- Main Navigation & Hot Link Bar: `bg-brand-blue-300`
- Text: `text-white-500`

**Inverse Variant:**

- All Headers: `bg-slate-100`
- City Name: `text-slate-900`
- Area & Phone: `text-slate-500`

### Style Files

Each component has a dedicated styles file using CVA:

- `location-header.styles.ts` - Location header variants
- `main-navigation.styles.ts` - Main navigation variants
- `hot-link-bar.styles.ts` - Hot link bar variants

All components are fully responsive and follow the design system guidelines.
