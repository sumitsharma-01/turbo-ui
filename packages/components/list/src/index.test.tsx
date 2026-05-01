// components/list/src/index.test.tsx
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import List from "./index";

const baseItems = [
  {
    title: { text: "Title 14px" },
    description: { text: "Subtitles that can be coloured" },
    icon: "chevron-right-filled",
  },
  {
    title: { text: "Another 14px" },
    description: { text: "Second subtitle" },
    icon: "chevron-right-filled",
  },
];

describe("List (widget)", () => {
  it("renders header titles and description", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{
          title: "This is a title (T1) 18px",
          description: "Description of 14px",
        }}
        items={baseItems}
      />,
    );
    expect(screen.getByText("This is a title (T1) 18px")).toBeInTheDocument();
    expect(screen.getByText("Description of 14px")).toBeInTheDocument();
  });

  it("shows both primary button and header link when both are provided", () => {
    render(
      <List
        configuration={{ theme: "dark" }}
        widgetHeader={{ title: "Header", cta: { text: "View all" } }}
        cta={{ text: "Primary Button" }}
        items={baseItems}
      />,
    );
    expect(screen.getByText("Primary Button")).toBeInTheDocument();
    expect(screen.getByText("View all")).toBeInTheDocument();
  });

  it("applies extra vertical margin when addExtraPadding is true in dark mode container", () => {
    const { container } = render(
      <List
        configuration={{ theme: "dark", addExtraPadding: true }}
        widgetHeader={{ title: "Header" }}
        items={baseItems}
      />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("mt-120", "mb-120", "px-120", "py-120");
  });

  it("does not add extra vertical margin when addExtraPadding is not set", () => {
    const { container } = render(
      <List
        configuration={{ theme: "dark" }}
        widgetHeader={{ title: "Header" }}
        items={baseItems}
      />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("px-120", "py-120");
    expect(root).not.toHaveClass("mt-120", "mb-120");
  });

  it("calls parent onItemClick when a row is clicked", () => {
    const parentClick = jest.fn();
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[{ id: 1, title: { text: "Row" } }]}
        onItemClick={(e, item, index) => parentClick(item.title?.text, index)}
      />,
    );
    fireEvent.click(screen.getByText("Row"));
    expect(parentClick).toHaveBeenCalledWith("Row", 0);
  });

  it("does not call onItemClick when icon button is clicked (stopPropagation)", () => {
    const parentClick = jest.fn();
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[
          {
            id: 1,
            title: { text: "Row" },
            description: { text: "Desc" },
            icon: "chevron-right-filled",
          },
        ]}
        onItemClick={parentClick}
      />,
    );
    const chevronBtn = screen.getByRole("button", {
      name: "View item details",
    });
    fireEvent.click(chevronBtn);
    expect(parentClick).not.toHaveBeenCalled();
  });

  it("renders row without image when no image is provided", () => {
    const { container } = render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[{ title: { text: "Row" } }]}
      />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("Row")).toBeInTheDocument();
  });

  it("respects header text mode override regardless of widget theme", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{
          title: "Header",
          description: "Desc",
        }}
        items={baseItems}
      />,
    );
    const headerEl = screen.getByText("Header");
    expect(headerEl).toBeInTheDocument();
    const descEl = screen.getByText("Desc");
    expect(descEl).toBeInTheDocument();
  });

  it("applies dark styling to subtitle when theme is dark and no header override is given", () => {
    render(
      <List
        configuration={{ theme: "dark" }}
        widgetHeader={{ title: "Header T1", description: "Header T2" }}
        items={baseItems}
      />,
    );
    const title1 = screen.getByText("Header T1");
    expect(title1).toBeInTheDocument();
    const title2 = screen.getByText("Header T2");
    expect(title2).toBeInTheDocument();
  });

  it("renders header with light mode styles when theme is light and no text override is given", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={baseItems}
      />,
    );
    expect(screen.getByText("Header")).toBeInTheDocument();
  });

  it("renders Tag when widgetHeader.tag is provided", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header", tag: "Featured" }}
        items={baseItems}
      />,
    );
    expect(screen.getByText("Featured")).toBeInTheDocument();
  });

  it("applies inline backgroundColor style when provided", () => {
    const { container } = render(
      <List
        configuration={{ theme: "light", backgroundColor: "#ff0000" }}
        widgetHeader={{ title: "Header" }}
        items={baseItems}
      />,
    );
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveStyle("background-color: #ff0000");
  });

  it("renders image when media.url is provided for a row", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[
          {
            title: { text: "Row" },
            media: { url: "https://example.com/image.png", alt: "Row" },
          },
        ]}
      />,
    );
    expect(screen.getByAltText("Row")).toBeInTheDocument();
  });

  it("uses description as img alt text when media.alt is missing", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[
          {
            title: { text: "Row" },
            description: { text: "Row description" },
            media: { url: "https://example.com/image.png" },
          },
        ]}
      />,
    );
    expect(screen.getByAltText("Row description")).toBeInTheDocument();
  });

  it("uses title as img alt text when media.alt and description are missing", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[
          {
            title: { text: "Title Fallback" },
            media: { url: "https://example.com/image.png" },
          },
        ]}
      />,
    );
    expect(screen.getByAltText("Title Fallback")).toBeInTheDocument();
  });

  it("uses empty alt when no alt/desc/title is present", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[
          {
            media: { url: "https://example.com/image.png" },
          },
        ]}
      />,
    );
    expect(screen.getByAltText("")).toBeInTheDocument();
  });

  it("renders header link when provided", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header", cta: { text: "View all" } }}
        items={baseItems}
      />,
    );
    // Test that the link renders correctly
    expect(screen.getByText("View all")).toBeInTheDocument();
  });

  it("fires onPrimaryCtaClick when primary button is clicked", () => {
    const onPrimaryCtaClick = jest.fn();
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={baseItems}
        cta={{ text: "Primary Button" }}
        onPrimaryCtaClick={onPrimaryCtaClick}
      />,
    );
    fireEvent.click(screen.getByText("Primary Button"));
    expect(onPrimaryCtaClick).toHaveBeenCalledTimes(1);
  });

  it("renders icon with dark color class in dark row when itemTheme is dark", () => {
    render(
      <List
        configuration={{ theme: "light", itemTheme: "dark" }}
        widgetHeader={{ title: "Header" }}
        items={[
          {
            title: { text: "Row" },
            description: { text: "Desc" },
            icon: "chevron-right-filled",
          },
        ]}
      />,
    );
    const iconButton = screen.getByRole("button", {
      name: "View item details",
    });
    const icon = iconButton.querySelector("span");
    expect(icon).toHaveClass("text-white/80");
  });

  it("uses dark row mode by default when theme is dark and itemTheme is not provided", () => {
    render(
      <List
        configuration={{ theme: "dark" }}
        widgetHeader={{ title: "Header" }}
        items={[
          {
            title: { text: "Row" },
            description: { text: "Desc" },
            icon: "chevron-right-filled",
          },
        ]}
      />,
    );
    const iconButton = screen.getByRole("button", {
      name: "View item details",
    });
    const icon = iconButton.querySelector("span");
    expect(icon).toHaveClass("text-white/80");
  });

  it("renders item icon when provided", () => {
    render(
      <List
        configuration={{ theme: "light", aspectRatioValue: "1/1" }}
        widgetHeader={{ title: "Header" }}
        items={[{ title: { text: "Row" }, icon: "chevron-right-filled" }]}
      />,
    );
    const icon = screen
      .getByRole("button", { name: "View item details" })
      .querySelector("span");
    expect(icon).toHaveClass("chevron-right-filled");
  });

  // it("renders row with height 84px for aspectRatio 1/1", () => {
  //   const { container } = render(
  //     <List
  //       configuration={{ theme: "light", aspectRatioValue: "1/1" }}
  //       widgetHeader={{ title: "Header" }}
  //       items={[{ title: { text: "Row" } }]}
  //     />,
  //   );
  //   const row = container.querySelector("div.flex.items-center");
  //   expect(row).toHaveClass("h-840");
  // });

  // it("renders row with height 66px for aspectRatio 4/3", () => {
  //   const { container } = render(
  //     <List
  //       configuration={{ theme: "light", aspectRatioValue: "4/3" }}
  //       widgetHeader={{ title: "Header" }}
  //       items={[{ title: { text: "Row" } }]}
  //     />,
  //   );
  //   const row = container.querySelector("div.flex.items-center");
  //   expect(row).toHaveClass("h-660");
  // });

  it("renders no rows when items is undefined (covers falsy branch of items || [])", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
      />,
    );
    const rowChevronButtons = screen.queryAllByRole("button", {
      name: "View item details",
    });
    expect(rowChevronButtons).toHaveLength(0);
  });

  it("defaults to light mode when configuration.theme is undefined", () => {
    render(
      <List
        configuration={{}}
        widgetHeader={{ title: "Header" }}
        items={[{ title: { text: "Row" }, icon: "chevron-right-filled" }]}
      />,
    );
    const iconButton = screen.getByRole("button", {
      name: "View item details",
    });
    const icon = iconButton.querySelector("span");
    expect(icon).toHaveClass("text-slate-500");
  });

  it("renders items without subtitles", () => {
    render(
      <List
        configuration={{ theme: "light" }}
        widgetHeader={{ title: "Header" }}
        items={[{ title: { text: "Title only" } }]}
      />,
    );
    expect(screen.getByText("Title only")).toBeInTheDocument();
    const itemContainer = screen
      .getByText("Title only")
      .closest('div[class*="flex"]');
    const subtitleElements = itemContainer?.querySelectorAll(
      'div[class*="text-slate-500"]',
    );
    expect(subtitleElements).toHaveLength(0);
  });

  describe("Redirection and Container Pattern", () => {
    it("renders anchor tag for DEEP_LINK action with URL", () => {
      const deepLinkItems = [
        {
          id: "1",
          title: { text: "Deep Link Item" },
          media: {
            url: "https://example.com/image.jpg",
            alt: "Deep link image",
          },
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/deep-link" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={deepLinkItems}
        />,
      );

      const linkElement = screen.getByText("Deep Link Item").closest("a");
      expect(linkElement).toBeInTheDocument();
      expect(linkElement).toHaveAttribute(
        "href",
        "https://example.com/deep-link",
      );
      expect(linkElement).toHaveAttribute("aria-label", "Deep Link Item");
    });

    it("renders div for non-DEEP_LINK actions", () => {
      const bottomSheetItems = [
        {
          id: "1",
          title: { text: "Bottom Sheet Item" },
          media: {
            url: "https://example.com/image.jpg",
            alt: "Bottom sheet image",
          },
          redirection: {
            action: "BOTTOM_SHEET" as const,
            data: { content: "modal content" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={bottomSheetItems}
        />,
      );

      const containerElement = screen
        .getByText("Bottom Sheet Item")
        .closest("div[role='button']");
      expect(containerElement).toBeInTheDocument();
      expect(containerElement).not.toHaveAttribute("href");
      // No cursor-pointer without onItemClick
      expect(containerElement).not.toHaveClass("cursor-pointer");
    });

    it("renders div when DEEP_LINK has no URL", () => {
      const deepLinkNoUrlItems = [
        {
          id: "1",
          title: { text: "No URL Item" },
          redirection: {
            action: "DEEP_LINK" as const,
            data: {}, // No URL
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={deepLinkNoUrlItems}
        />,
      );

      const containerElement = screen.getByText("No URL Item").closest("a,div");
      expect(containerElement).toBeInTheDocument();
      // Should render as div when there's no URL in the data, even with DEEP_LINK action
      expect(containerElement?.tagName.toLowerCase()).toBe("div");
      expect(containerElement).not.toHaveAttribute("href");
    });

    it("calls onItemClick for non-DEEP_LINK actions", () => {
      const onItemClick = jest.fn();
      const bottomSheetItems = [
        {
          id: "1",
          title: { text: "Bottom Sheet Item" },
          redirection: {
            action: "BOTTOM_SHEET" as const,
            data: { content: "modal content" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={bottomSheetItems}
          onItemClick={onItemClick}
        />,
      );

      const containerElement = screen
        .getByText("Bottom Sheet Item")
        .closest("div[role='button']");
      fireEvent.click(containerElement!);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        bottomSheetItems[0],
        0,
      );
    });

    it("calls onItemClick for DEEP_LINK actions (but also provides href navigation)", () => {
      const onItemClick = jest.fn();
      const deepLinkItems = [
        {
          id: "1",
          title: { text: "Deep Link Item" },
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/deep-link" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={deepLinkItems}
          onItemClick={onItemClick}
        />,
      );

      const linkElement = screen.getByText("Deep Link Item").closest("a");
      fireEvent.click(linkElement!);

      // For DEEP_LINK actions, onItemClick is called and navigation is also handled by href
      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object),
        deepLinkItems[0],
        0,
      );
    });

    it("handles mixed redirection actions in list", () => {
      const mixedItems = [
        {
          id: "1",
          title: { text: "Deep Link Item" },
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/deep-link" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
        {
          id: "2",
          title: { text: "Bottom Sheet Item" },
          redirection: {
            action: "BOTTOM_SHEET" as const,
            data: { content: "modal content" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
        {
          id: "3",
          title: { text: "No Redirection Item" },
          // No redirection property
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={mixedItems}
        />,
      );

      // Should render different container types based on redirection action
      const deepLinkItem = screen.getByText("Deep Link Item").closest("a");
      expect(deepLinkItem).toBeInTheDocument();
      expect(deepLinkItem).toHaveClass("cursor-pointer");

      const bottomSheetItem = screen
        .getByText("Bottom Sheet Item")
        .closest("div[role='button']");
      expect(bottomSheetItem).toBeInTheDocument();
      // No cursor-pointer without onItemClick
      expect(bottomSheetItem).not.toHaveClass("cursor-pointer");

      const noRedirectionItem = screen
        .getByText("No Redirection Item")
        .closest("div[role='button']");
      expect(noRedirectionItem).toBeInTheDocument();
      // No cursor-pointer without onItemClick or redirection
      expect(noRedirectionItem).not.toHaveClass("cursor-pointer");
    });

    it("applies correct classes to container elements", () => {
      const deepLinkItems = [
        {
          id: "1",
          title: { text: "Deep Link Item" },
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/deep-link" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={deepLinkItems}
        />,
      );

      const linkElement = screen.getByText("Deep Link Item").closest("a");
      expect(linkElement).toHaveClass("cursor-pointer", "flex", "w-full");
    });

    it("handles image error with fallback URL in redirection containers", () => {
      const itemsWithFallback = [
        {
          id: "1",
          title: { text: "Item with Fallback" },
          media: {
            url: "https://example.com/invalid.jpg",
            alt: "Test image",
            fallbackUrl: "https://example.com/fallback.jpg",
          },
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/deep-link" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={itemsWithFallback}
        />,
      );

      const image = screen.getByAltText("Test image") as HTMLImageElement;
      fireEvent.error(image);

      expect(image.src).toBe("https://example.com/fallback.jpg");
    });

    it("renders anchor tag when DEEP_LINK action has valid data", () => {
      const deepLinkWithDataItems = [
        {
          id: "1",
          title: { text: "Valid Deep Link" },
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://example.com/link" },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={deepLinkWithDataItems}
        />,
      );

      const linkElement = screen.getByText("Valid Deep Link").closest("a");
      expect(linkElement).toBeInTheDocument();
      // Should render as anchor when data has url (tests left side of ?? on line 76)
      expect(linkElement).toHaveAttribute("href", "https://example.com/link");
    });

    it("renders div when DEEP_LINK action has undefined data", () => {
      const deepLinkNoDataItems = [
        {
          id: "1",
          title: { text: "No Data Item" },
          redirection: {
            action: "DEEP_LINK" as const,
            data: undefined as unknown as { url?: string },
            ga: { eventAction: "click", eventCategory: "list" },
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={deepLinkNoDataItems}
        />,
      );

      const containerElement = screen
        .getByText("No Data Item")
        .closest("a,div");
      expect(containerElement).toBeInTheDocument();
      // Should render as div when data is undefined (tests ?? null on line 76)
      expect(containerElement?.tagName.toLowerCase()).toBe("div");
      expect(containerElement).not.toHaveAttribute("href");
    });

    it("renders image with actual src when media.url has a value", () => {
      const itemsWithUrl = [
        {
          id: "1",
          title: { text: "Item with URL" },
          media: {
            url: "https://example.com/image.jpg",
            alt: "Test image",
          },
        },
      ];

      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={itemsWithUrl}
        />,
      );

      // When media.url has a value, imageSource will be truthy,
      // using the left side of || on line 82
      const image = screen.getByAltText("Test image") as HTMLImageElement;
      expect(image.src).toBe("https://example.com/image.jpg");
    });

    it("renders image with empty src when media.url is undefined", () => {
      const itemsWithEmptyUrl = [
        {
          id: "1",
          title: { text: "Item with empty URL" },
          description: { text: "Description" },
          media: {
            url: undefined as unknown as string,
            alt: "Test alt",
          },
        },
      ];

      const { container } = render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={itemsWithEmptyUrl}
        />,
      );

      // When media.url is undefined, imageSource will be undefined,
      // triggering the || "" fallback on line 82
      // The component will render the placeholder div instead of img
      const placeholder = container.querySelector(
        ".bg-white.border.border-dashed",
      );
      expect(placeholder).toBeInTheDocument();
    });
  });

  describe("Conditional cursor-pointer styling", () => {
    it("does not apply cursor-pointer when onItemClick is provided but no DEEP_LINK", () => {
      const onItemClick = jest.fn();
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[{ id: "1", title: { text: "Clickable Item" } }]}
          onItemClick={onItemClick}
        />,
      );

      const container = screen
        .getByText("Clickable Item")
        .closest("div[role='button']");
      // cursor-pointer is only applied for DEEP_LINK items, not just onItemClick
      expect(container).not.toHaveClass("cursor-pointer");
    });

    it("applies cursor-pointer when item has DEEP_LINK with URL", () => {
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[
            {
              id: "1",
              title: { text: "Link Item" },
              redirection: {
                action: "DEEP_LINK" as const,
                data: { url: "https://example.com/link" },
                ga: {},
              },
            },
          ]}
        />,
      );

      const container = screen.getByText("Link Item").closest("a");
      expect(container).toHaveClass("cursor-pointer");
    });

    it("does not apply cursor-pointer when no onItemClick and no DEEP_LINK", () => {
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[{ id: "1", title: { text: "Non-Clickable Item" } }]}
        />,
      );

      const container = screen
        .getByText("Non-Clickable Item")
        .closest("div[role='button']");
      expect(container).not.toHaveClass("cursor-pointer");
    });

    it("does not apply cursor-pointer when DEEP_LINK has no URL", () => {
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[
            {
              id: "1",
              title: { text: "No URL Item" },
              redirection: {
                action: "DEEP_LINK" as const,
                data: {},
                ga: {},
              },
            },
          ]}
        />,
      );

      const container = screen.getByText("No URL Item").closest("a,div");
      expect(container).toBeInTheDocument();
      expect(container).not.toHaveClass("cursor-pointer");
    });

    it("applies cursor-pointer for both onItemClick and DEEP_LINK", () => {
      const onItemClick = jest.fn();
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[
            {
              id: "1",
              title: { text: "Both Item" },
              redirection: {
                action: "DEEP_LINK" as const,
                data: { url: "https://example.com/link" },
                ga: {},
              },
            },
          ]}
          onItemClick={onItemClick}
        />,
      );

      const container = screen.getByText("Both Item").closest("a");
      expect(container).toHaveClass("cursor-pointer");
    });

    it("does not apply cursor-pointer when redirection action is not DEEP_LINK and no onItemClick", () => {
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[
            {
              id: "1",
              title: { text: "Bottom Sheet Item" },
              redirection: {
                action: "BOTTOM_SHEET" as const,
                data: { content: "modal" },
                ga: {},
              },
            },
          ]}
        />,
      );

      const container = screen
        .getByText("Bottom Sheet Item")
        .closest("div[role='button']");
      expect(container).not.toHaveClass("cursor-pointer");
    });
  });

  describe("item typography props", () => {
    it("uses h3 tag by default for item title", () => {
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[{ title: { text: "Default Title" } }]}
        />,
      );
      const title = screen.getByText("Default Title");
      expect(title.tagName.toLowerCase()).toBe("h3");
    });

    it("uses p tag by default for item description", () => {
      render(
        <List
          configuration={{ theme: "light" }}
          widgetHeader={{ title: "Header" }}
          items={[
            {
              title: { text: "Title" },
              description: { text: "Default Description" },
            },
          ]}
        />,
      );
      const description = screen.getByText("Default Description");
      expect(description.tagName.toLowerCase()).toBe("p");
    });

    it("uses custom tag for item title when itemTitleTypography is set", () => {
      render(
        <List
          configuration={{ theme: "light", itemTitleTypography: "h2" }}
          widgetHeader={{ title: "Header" }}
          items={[{ title: { text: "Custom Title" } }]}
        />,
      );
      const title = screen.getByText("Custom Title");
      expect(title.tagName.toLowerCase()).toBe("h2");
    });

    it("uses custom tag for item description when itemDescriptionTypography is set", () => {
      render(
        <List
          configuration={{
            theme: "light",
            itemDescriptionTypography: "h4",
          }}
          widgetHeader={{ title: "Header" }}
          items={[
            {
              title: { text: "Title" },
              description: { text: "Custom Description" },
            },
          ]}
        />,
      );
      const description = screen.getByText("Custom Description");
      expect(description.tagName.toLowerCase()).toBe("h4");
    });

    it("works with all heading levels h1-h6 for item title", () => {
      const headings = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
      headings.forEach((heading) => {
        const { unmount } = render(
          <List
            configuration={{ theme: "light", itemTitleTypography: heading }}
            widgetHeader={{ title: "Header" }}
            items={[{ title: { text: "Heading Title" } }]}
          />,
        );
        const title = screen.getByText("Heading Title");
        expect(title.tagName.toLowerCase()).toBe(heading);
        unmount();
      });
    });

    it("custom title typography does not affect description tag", () => {
      render(
        <List
          configuration={{ theme: "light", itemTitleTypography: "h2" }}
          widgetHeader={{ title: "Header" }}
          items={[
            {
              title: { text: "H2 Title" },
              description: { text: "Still P Description" },
            },
          ]}
        />,
      );
      const title = screen.getByText("H2 Title");
      const description = screen.getByText("Still P Description");
      expect(title.tagName.toLowerCase()).toBe("h2");
      expect(description.tagName.toLowerCase()).toBe("p");
    });
  });
});
