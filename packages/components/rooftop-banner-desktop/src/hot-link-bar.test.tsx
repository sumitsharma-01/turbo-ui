import React from "react";
import "@testing-library/jest-dom";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import type { HotLink } from "./types";
import { HotLinkBar } from "./hot-link-bar";

// Mock the MegaMenu component
jest.mock("./mega-menu", () => ({
  MegaMenu: ({
    sections,
    isOpen,
    onMouseEnter,
    onMouseLeave,
  }: {
    sections: Array<{ type: string; title?: string }>;
    isOpen: boolean;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
  }) => (
    <div
      data-testid="mega-menu"
      data-open={isOpen}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {sections.map((section, idx: number) => (
        <div key={idx} data-testid={`section-${section.type}`}>
          {section.title}
        </div>
      ))}
    </div>
  ),
}));

describe("HotLinkBar", () => {
  const defaultLinks = [
    { label: "About Us", url: "/about" },
    { label: "Contact", url: "/contact" },
    { label: "Help", url: "/help" },
  ];

  const defaultTheme = "dark" as const;

  it("renders the hot link bar", () => {
    render(<HotLinkBar links={defaultLinks} theme={defaultTheme} />);
    expect(screen.getByTestId("hot-link-bar")).toBeInTheDocument();
  });

  describe("Home tab", () => {
    it("renders Home link when showAfterScroll=true and showHomeTabOnScroll=false", () => {
      render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/", showAfterScroll: true },
            ...defaultLinks,
          ]}
          showHomeTabOnScroll={false}
          theme={defaultTheme}
        />,
      );

      const home = screen.getByTestId("hot-link-0");
      expect(home).toBeInTheDocument();
      expect(home).toHaveAttribute("href", "/");
      expect(home).toHaveTextContent("Home");
    });

    it("filters Home link when showAfterScroll=true, showHomeTabOnScroll=true, and isScrolled=false", () => {
      render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/", showAfterScroll: true },
            ...defaultLinks,
          ]}
          showHomeTabOnScroll={true}
          isScrolled={false}
          theme={defaultTheme}
        />,
      );

      // Home link should be filtered out, so first link is About Us at index 0
      const firstLink = screen.getByTestId("hot-link-0");
      expect(firstLink).toHaveTextContent("About Us");
    });

    it("shows Home link when showAfterScroll=true, showHomeTabOnScroll=true, and isScrolled=true", () => {
      render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/", showAfterScroll: true },
            ...defaultLinks,
          ]}
          showHomeTabOnScroll={true}
          isScrolled={true}
          theme={defaultTheme}
        />,
      );

      expect(screen.getByText("Home")).toBeInTheDocument();
    });

    it("always shows Home link when showAfterScroll=true and showHomeTabOnScroll=false", () => {
      render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/", showAfterScroll: true },
            ...defaultLinks,
          ]}
          showHomeTabOnScroll={false}
          isScrolled={false}
          theme={defaultTheme}
        />,
      );

      // Home link should be visible even when not scrolled if showHomeTabOnScroll is false
      expect(screen.getByText("Home")).toBeInTheDocument();
    });

    it("renders Home link with correct href when showHomeTabOnScroll is false", () => {
      render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/", showAfterScroll: true },
            ...defaultLinks,
          ]}
          showHomeTabOnScroll={false}
          theme={defaultTheme}
        />,
      );

      const home = screen.getByTestId("hot-link-0");
      expect(home).toHaveAttribute("href", "/");
      expect(home).toHaveTextContent("Home");
    });

    it("shows mega menu on hover over Home link when megaMenu exists", () => {
      render(
        <HotLinkBar
          links={[
            {
              label: "Home",
              url: "/",
              showAfterScroll: true,
              megaMenu: [{ type: "links" as const, title: "Home MM" }],
            },
            ...defaultLinks,
          ]}
          showHomeTabOnScroll={false}
          theme={defaultTheme}
        />,
      );

      const home = screen.getByTestId("hot-link-0");
      fireEvent.mouseEnter(home);

      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();
    });

    it("applies scrolled classes when isScrolled is true (bg white and text slate)", () => {
      render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/", showAfterScroll: true },
            ...defaultLinks,
          ]}
          isScrolled={true}
          showHomeTabOnScroll={false}
          theme={defaultTheme}
        />,
      );

      const barContainer = screen.getByTestId("hot-link-bar-container");
      expect(barContainer).toHaveClass("bg-white-500");

      const home = screen.getByTestId("hot-link-0");
      expect(home).toHaveClass("text-slate-900");
    });

    it("does not render sliding indicator when scrolled without activeIndex", () => {
      const { container } = render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/" },
            { label: "Buy", url: "/buy" },
          ]}
          isScrolled={true}
          theme={defaultTheme}
        />,
      );

      expect(
        container.querySelector(".absolute.bottom-0.h-1.bg-brand-blue-300"),
      ).toBeNull();
    });

    it("renders a single sliding indicator when scrolled and activeIndex provided", async () => {
      const { container } = render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/" },
            { label: "Buy", url: "/buy" },
          ]}
          activeIndex={1}
          isScrolled={true}
          theme={defaultTheme}
        />,
      );

      // Wait for requestAnimationFrame to complete and update indicator position
      await act(async () => {
        await new Promise((resolve) => requestAnimationFrame(resolve));
      });

      // Sliding indicator exists once at the bottom with brand-blue background
      const slider = container.querySelector(
        ".absolute.bottom-0.h-1.bg-brand-blue-300",
      ) as HTMLElement | null;
      expect(slider).toBeInTheDocument();

      // Verify indicator positioning was attempted (covers lines 68-69)
      // In jsdom, offsetWidth/offsetLeft are 0, so we just verify the element exists
      // and the requestAnimationFrame callback executed
      expect(slider).toHaveStyle("width: 0px"); // jsdom limitation
      expect(slider).toHaveStyle("left: 0px"); // jsdom limitation

      // Verify only one indicator exists (not multiple placeholders)
      const indicators = container.querySelectorAll(".h-1");
      expect(indicators.length).toBe(1); // Only the sliding indicator
    });

    it("does not update indicator when ref for activeIndex is missing (covers line 63 false branch)", async () => {
      const { container } = render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/" },
            { label: "Buy", url: "/buy" },
          ]}
          // activeIndex points beyond available link refs -> linkRefs.current[activeIndex] is undefined
          activeIndex={5}
          isScrolled={true}
          theme={defaultTheme}
        />,
      );

      // Wait for requestAnimationFrame to complete
      await new Promise((resolve) => requestAnimationFrame(resolve));

      const slider = container.querySelector(
        ".absolute.bottom-0.h-1.bg-brand-blue-300",
      ) as HTMLElement | null;
      expect(slider).toBeInTheDocument();
      // Since ref was missing, indicatorStyle remains at defaults
      expect(slider).toHaveStyle("width: 0px");
      expect(slider).toHaveStyle("left: 0px");
    });

    it("does not render underline when not scrolled", () => {
      const { container } = render(
        <HotLinkBar
          links={[
            { label: "Home", url: "/" },
            { label: "Buy", url: "/buy" },
          ]}
          activeIndex={1}
          isScrolled={false}
          theme={defaultTheme}
        />,
      );

      // No underline divs when not scrolled
      const underlines = container.querySelectorAll(".h-1");
      expect(underlines.length).toBe(0);
    });
  });

  it("renders all links", () => {
    render(<HotLinkBar links={defaultLinks} theme={defaultTheme} />);

    expect(screen.getByText("About Us")).toBeInTheDocument();
    expect(screen.getByText("Contact")).toBeInTheDocument();
    expect(screen.getByText("Help")).toBeInTheDocument();
  });

  it("renders links with correct href attributes", () => {
    render(<HotLinkBar links={defaultLinks} theme={defaultTheme} />);

    const aboutLink = screen.getByTestId("hot-link-0");
    expect(aboutLink).toHaveAttribute("href", "/about");

    const contactLink = screen.getByTestId("hot-link-1");
    expect(contactLink).toHaveAttribute("href", "/contact");
  });

  it("renders link with correct href attribute", () => {
    const linksWithClick = [{ label: "About Us", url: "/about" }];

    render(<HotLinkBar links={linksWithClick} theme={defaultTheme} />);

    const link = screen.getByTestId("hot-link-0");
    expect(link).toHaveAttribute("href", "/about");
    expect(link).toHaveTextContent("About Us");
  });

  it("renders link with # when url is empty", () => {
    const linksWithEmptyUrl = [{ label: "No URL", url: "" }];

    render(<HotLinkBar links={linksWithEmptyUrl} theme={defaultTheme} />);

    const link = screen.getByTestId("hot-link-0");
    expect(link).toHaveAttribute("href", "#");
    expect(link).toHaveTextContent("No URL");
  });

  it("renders with correct background color", () => {
    render(<HotLinkBar links={defaultLinks} theme={defaultTheme} />);

    const barContainer = screen.getByTestId("hot-link-bar-container");
    expect(barContainer).toHaveClass("bg-brand-blue-300");
  });

  it("renders with correct text color", () => {
    render(<HotLinkBar links={defaultLinks} theme={defaultTheme} />);

    const link = screen.getByTestId("hot-link-0");
    expect(link).toHaveClass("text-white-500");
  });

  it("renders empty bar when no links provided", () => {
    render(<HotLinkBar links={[]} theme={defaultTheme} />);

    const bar = screen.getByTestId("hot-link-bar");
    expect(bar).toBeInTheDocument();
    expect(bar.children.length).toBe(0);
  });

  it("handles null links gracefully", () => {
    render(
      <HotLinkBar links={null as unknown as HotLink[]} theme={defaultTheme} />,
    );

    const bar = screen.getByTestId("hot-link-bar");
    expect(bar).toBeInTheDocument();
    expect(bar.children.length).toBe(0);
  });

  it("handles undefined links gracefully", () => {
    render(
      <HotLinkBar
        links={undefined as unknown as HotLink[]}
        theme={defaultTheme}
      />,
    );

    const bar = screen.getByTestId("hot-link-bar");
    expect(bar).toBeInTheDocument();
    expect(bar.children.length).toBe(0);
  });

  it("does not prevent default when onClick is not provided", () => {
    const linksWithoutClick = [{ label: "About Us", url: "/about" }];

    render(<HotLinkBar links={linksWithoutClick} theme={defaultTheme} />);

    const link = screen.getByText("About Us");
    const clickEvent = new MouseEvent("click", { bubbles: true });
    const preventDefaultSpy = jest.spyOn(clickEvent, "preventDefault");

    link.dispatchEvent(clickEvent);

    expect(preventDefaultSpy).not.toHaveBeenCalled();
  });

  it("renders link with megaMenu with correct href", () => {
    const linksWithMegaMenu = [
      {
        label: "Buy Used Car",
        url: "/buy",
        megaMenu: [
          {
            type: "slider" as const,
            title: "Popular Brands",
          },
        ],
      },
    ];

    render(<HotLinkBar links={linksWithMegaMenu} theme={defaultTheme} />);

    const link = screen.getByTestId("hot-link-0");
    expect(link).toHaveAttribute("href", "/buy");
    expect(link).toHaveTextContent("Buy Used Car");
  });

  describe("Mega Menu", () => {
    const linksWithMegaMenu = [
      {
        label: "Buy Used Car",
        url: "/buy",
        megaMenu: [
          {
            type: "slider" as const,
            title: "Buy Used Cars",
            sliderGridConfig: {
              items: [[{ id: "1", title: { text: "Nissan" } }]],
              cardsPerView: 12,
            },
          },
          {
            type: "links" as const,
            linkGroups: [
              {
                title: "Browse by city",
                links: [{ title: "Delhi NCR" }],
              },
            ],
          },
        ],
      },
      { label: "Sell car", url: "/sell" },
    ];

    it("does not show mega menu initially", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );
      expect(screen.queryByTestId("mega-menu")).not.toBeInTheDocument();
    });

    it("shows mega menu on hover over link with megaMenu", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(link);

      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();
      expect(screen.getByTestId("mega-menu")).toHaveAttribute(
        "data-open",
        "true",
      );
    });

    it("does not show mega menu on hover over link without megaMenu", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Sell car");
      fireEvent.mouseEnter(link);

      expect(screen.queryByTestId("mega-menu")).not.toBeInTheDocument();
    });

    it("hides mega menu after mouse leave with delay", async () => {
      jest.useFakeTimers();
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(link);

      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();

      fireEvent.mouseLeave(link);

      // Should still be visible immediately
      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();

      // Fast-forward time by 200ms
      act(() => {
        jest.advanceTimersByTime(200);
      });

      await waitFor(() => {
        expect(screen.queryByTestId("mega-menu")).not.toBeInTheDocument();
      });

      jest.useRealTimers();
    });

    it("renders mega menu sections correctly", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(link);

      expect(screen.getByTestId("section-slider")).toBeInTheDocument();
      expect(screen.getByTestId("section-links")).toBeInTheDocument();
      expect(screen.getByText("Buy Used Cars")).toBeInTheDocument();
    });

    it("switches between different mega menus", () => {
      const multiMegaMenuLinks = [
        {
          label: "Buy Used Car",
          url: "/buy",
          megaMenu: [
            {
              type: "slider" as const,
              title: "Buy Section",
            },
          ],
        },
        {
          label: "Sell Car",
          url: "/sell",
          megaMenu: [
            {
              type: "links" as const,
              title: "Sell Section",
            },
          ],
        },
      ];

      render(
        <HotLinkBar
          links={multiMegaMenuLinks as HotLink[]}
          theme={defaultTheme}
        />,
      );

      // Hover over first link
      const buyLink = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(buyLink);
      expect(screen.getByText("Buy Section")).toBeInTheDocument();

      // Hover over second link
      const sellLink = screen.getByText("Sell Car");
      fireEvent.mouseEnter(sellLink);
      expect(screen.getByText("Sell Section")).toBeInTheDocument();
      expect(screen.queryByText("Buy Section")).not.toBeInTheDocument();
    });

    it("clears timeout when hovering over link with mega menu again", () => {
      jest.useFakeTimers();
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");

      // First hover and leave
      fireEvent.mouseEnter(link);
      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();
      fireEvent.mouseLeave(link);

      // Hover again before timeout completes - this should clear the timeout (lines 12-14)
      fireEvent.mouseEnter(link);

      act(() => {
        jest.advanceTimersByTime(200);
      });

      // Menu should still be visible because we re-entered
      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();

      jest.useRealTimers();
    });

    it("clears timeout when hovering over mega menu before it closes", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(link);

      // Get mega menu while it's visible
      const megaMenu = screen.getByTestId("mega-menu");
      expect(megaMenu).toBeInTheDocument();

      // Hover over mega menu (lines 32-34) - this clears any pending timeout
      fireEvent.mouseEnter(megaMenu);

      // Leave link
      fireEvent.mouseLeave(link);

      // Menu should still be visible because we're hovering over it
      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();
    });

    it("sets active mega menu index to null when leaving mega menu", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(link);

      const megaMenu = screen.getByTestId("mega-menu");
      expect(megaMenu).toBeInTheDocument();

      // Leave mega menu - triggers handleMegaMenuMouseLeave (line 44)
      fireEvent.mouseLeave(megaMenu);

      // After leaving mega menu, it should be removed from DOM
      expect(screen.queryByTestId("mega-menu")).not.toBeInTheDocument();
    });

    it("clears timeout when mega menu is hovered after link mouseleave", () => {
      jest.useFakeTimers();
      const clearTimeoutSpy = jest.spyOn(global, "clearTimeout");

      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");

      // Hover over link to show mega menu
      fireEvent.mouseEnter(link);
      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();

      // Leave the link (this starts a timeout)
      fireEvent.mouseLeave(link);

      // Hover over the mega menu before timeout completes (lines 37-39)
      const megaMenu = screen.getByTestId("mega-menu");
      fireEvent.mouseEnter(megaMenu);

      // Verify clearTimeout was called
      expect(clearTimeoutSpy).toHaveBeenCalled();

      // Menu should still be visible
      expect(screen.getByTestId("mega-menu")).toBeInTheDocument();

      clearTimeoutSpy.mockRestore();
      jest.useRealTimers();
    });

    it("handles mega menu mouse leave correctly setting index to null", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
        />,
      );

      const link = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(link);

      const megaMenu = screen.getByTestId("mega-menu");
      expect(megaMenu).toBeInTheDocument();

      // Trigger handleMegaMenuMouseLeave explicitly (line 44)
      fireEvent.mouseLeave(megaMenu);

      // Mega menu should be closed (activeMegaMenuIndex set to null)
      expect(screen.queryByTestId("mega-menu")).not.toBeInTheDocument();
    });

    it("does not open mega menu when activity panel is open (covers line 27)", () => {
      render(
        <HotLinkBar
          links={linksWithMegaMenu as HotLink[]}
          theme={defaultTheme}
          isActivityPanelOpen={true}
        />,
      );

      const link = screen.getByText("Buy Used Car");
      fireEvent.mouseEnter(link);

      // Mega menu should not open because activity panel is open
      // This covers the early return on line 27
      expect(screen.queryByTestId("mega-menu")).not.toBeInTheDocument();
    });
  });
});
