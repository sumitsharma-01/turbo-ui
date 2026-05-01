import React from "react";
import { render, screen } from "@testing-library/react";
import SnackbarSlider from "./index";
import type { SnackbarSliderItem } from "./index";

describe("SnackbarSlider", () => {
  const items = [
    {
      id: "1",
      title: { text: "Orbit", color: "rgba(163, 154, 255, 1)" },
      description: "1 challans are pending! on 2021 AURA",
      carImage: "https://example.com/1.jpg",
      themeColor: "rgba(64, 49, 229, 1)",
      cta: { text: "View" },
    },
    {
      id: "2",
      title: { text: "Deals", color: "#FFD700" },
      description: "Big savings on your shortlisted cars",
      carImage: "https://example.com/2.jpg",
      themeColor: "rgba(0, 122, 255, 1)",
      cta: { text: "Explore" },
    },
  ];

  it("renders a slider of Snackbar items", () => {
    render(<SnackbarSlider items={items} />);
    expect(screen.getByText("Orbit")).toBeInTheDocument();
    expect(screen.getByText("Deals")).toBeInTheDocument();
    expect(
      screen.getByText("1 challans are pending! on 2021 AURA"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Big savings on your shortlisted cars"),
    ).toBeInTheDocument();
  });

  it("renders when an item is missing id (fallback key path 1)", () => {
    const itemsNoId = [
      {
        // id intentionally omitted
        title: { text: "NoId", color: "#000" },
        description: "Missing id item",
        carImage: "https://example.com/x.jpg",
        themeColor: "rgba(0,0,0,1)",
        cta: { text: "Open" },
      } as unknown as {
        id?: string;
        title: { text: string; color: string };
        description: string;
        carImage?: string;
        themeColor?: string;
        cta?: { text?: string; title?: string };
      },
      ...items,
    ];
    render(<SnackbarSlider items={itemsNoId} />);
    expect(screen.getByText("Missing id item")).toBeInTheDocument();
  });

  it("renders when an item is missing id and title (fallback key path 2)", () => {
    const itemNoIdNoTitle: Partial<SnackbarSliderItem> = {
      // title intentionally undefined to trigger fallback
      title: undefined as unknown as SnackbarSliderItem["title"],
      description: "No id and no title",
      themeColor: "rgba(10,10,10,1)",
      carImage: "https://example.com/y.jpg",
      cta: { text: "OK" },
    };
    render(
      <SnackbarSlider
        items={[itemNoIdNoTitle as SnackbarSliderItem, ...items]}
      />,
    );
    expect(screen.getByText("No id and no title")).toBeInTheDocument();
  });
});
