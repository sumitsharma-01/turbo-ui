import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import StateCard, { UpperZoneStateCard } from "./index";
import type { StateCardItem, StateCardStatus } from "./types";

const stepperItems: StateCardItem[] = [
  {
    id: "step-1",
    title: { text: "Step name" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "completed",
  },
  {
    id: "step-2",
    title: { text: "Step name" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "completed",
    size: "large",
    cta: {
      text: { text: "Get directions" },
    },
  },
  {
    id: "step-3",
    title: { text: "Step name" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "upcoming",
  },
  {
    id: "step-4",
    title: { text: "Step name" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "upcoming",
  },
];

const indexedStateCardItems: StateCardItem[] = [
  {
    id: "step-a",
    title: { text: "Step A" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "completed",
  },
  {
    id: "step-b",
    title: { text: "Step B" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "completed",
    size: "large",
    cta: { text: { text: "Get directions" } },
  },
  {
    id: "step-c",
    title: { text: "Step C" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "active",
  },
  {
    id: "step-d",
    title: { text: "Step D" },
    subtitle: { text: "Assigned at 3:15 PM" },
    variant: "upcoming",
  },
];

describe("StateCard", () => {
  it("uses parent size when configuration omits size", () => {
    render(<StateCard items={stepperItems.slice(0, 1)} size="large" />);
    expect(screen.getAllByText("Step name")[0]).toHaveClass("text-fs-190");
  });

  it("renders all items", () => {
    render(<StateCard items={stepperItems.slice(0, 3)} />);
    expect(screen.getAllByText("Step name")).toHaveLength(3);
    expect(screen.getAllByText("Assigned at 3:15 PM")).toHaveLength(3);
  });

  it("applies variant and size specific classes", () => {
    render(<StateCard items={stepperItems.slice(0, 3)} />);

    const firstTitle = screen.getAllByText("Step name")[0];
    const secondTitle = screen.getAllByText("Step name")[1];
    const thirdMeta = screen.getAllByText("Assigned at 3:15 PM")[2];

    expect(firstTitle).toHaveClass(
      "text-fs-150",
      "leading-180",
      "font-medium",
      "text-slate-900",
    );
    expect(secondTitle).toHaveClass(
      "text-fs-190",
      "leading-230",
      "font-semibold",
      "text-slate-900",
    );
    expect(thirdMeta).toHaveClass(
      "text-slate-400",
      "text-fs-110",
      "leading-170",
    );
  });

  it("keeps large-row text spacing between content block and CTA (not between title and subtitle)", () => {
    render(<StateCard items={stepperItems.slice(1, 2)} />);

    const row = screen.getByTestId("stepper-row-0");
    const content = row.querySelector(".py-80") as HTMLElement;
    const textGroup = content.firstElementChild as HTMLElement;

    expect(content).toHaveClass("gap-40");
    expect(textGroup).not.toHaveClass("gap-40");
  });

  it("renders disabled status with circle marker and no icon glyph", () => {
    render(
      <StateCard
        items={[
          {
            id: "done-row",
            title: { text: "Inspector on the way" },
            subtitle: { text: "Today, 4:15 PM" },
            status: "success",
            icon: "check-filled",
          },
          {
            id: "disabled-row",
            title: { text: "Inspection rescheduled" },
            subtitle: { text: "Reschedule now to get your car inspected" },
            status: "disabled",
            icon: "info-filled",
          },
        ]}
      />,
    );

    const row = screen.getByTestId("stepper-row-1");
    const disabledDot = screen.getByTestId("stepper-disabled-dot-1");
    expect(disabledDot).toBeInTheDocument();
    expect(
      screen.getByTestId("stepper-disabled-dot-top-marker-1"),
    ).toBeInTheDocument();
    expect(
      screen.queryByTestId("stepper-disabled-dot-bottom-marker-1"),
    ).not.toBeInTheDocument();
    expect(row.querySelector(".info-filled")).not.toBeInTheDocument();
    expect(disabledDot).toHaveClass(
      "w-120",
      "h-120",
      "border-2",
      "border-brand-blue-50",
    );
    expect(disabledDot.parentElement).toHaveClass("w-200", "h-200");
  });

  it("does not replace icon with disabled circle for upcoming variant alone", () => {
    render(
      <StateCard
        items={[
          {
            id: "upcoming-row",
            title: { text: "Upcoming step" },
            subtitle: { text: "Assigned at 3:15 PM" },
            variant: "upcoming",
            icon: "info-filled",
          },
        ]}
      />,
    );

    const row = screen.getByTestId("stepper-row-0");
    expect(
      screen.queryByTestId("stepper-disabled-dot-0"),
    ).not.toBeInTheDocument();
    expect(row.querySelector(".info-filled")).toBeInTheDocument();
  });

  it("keeps connector segments consistent between visible rows", () => {
    render(<StateCard items={stepperItems.slice(0, 3)} />);

    const rowOneTopConnector = screen.getByTestId("stepper-top-connector-0");
    const rowOneBottomConnector = screen.getByTestId(
      "stepper-bottom-connector-0",
    );
    const rowTwoTopConnector = screen.getByTestId("stepper-top-connector-1");
    const rowTwoBottomConnector = screen.getByTestId(
      "stepper-bottom-connector-1",
    );
    const rowThreeTopConnector = screen.getByTestId("stepper-top-connector-2");
    const rowThreeBottomConnector = screen.getByTestId(
      "stepper-bottom-connector-2",
    );

    expect(rowOneTopConnector).toHaveClass("opacity-0");
    expect(rowOneBottomConnector).toHaveClass("bg-green-600");
    expect(rowTwoTopConnector).toHaveClass("bg-green-600");
    expect(rowTwoBottomConnector).toHaveClass("bg-green-600");
    expect(rowThreeTopConnector).toHaveClass("bg-brand-blue-50");
    expect(rowThreeBottomConnector).toHaveClass("opacity-0");
  });

  it("supports explicit per-step connectorVariant override", () => {
    const singleItem: StateCardItem[] = [
      {
        id: "custom-middle",
        title: { text: "Custom middle" },
        subtitle: { text: "Assigned at 3:15 PM" },
        variant: "active",
        connectorVariant: "middle",
      },
    ];

    render(<StateCard items={singleItem} />);

    expect(screen.getByTestId("stepper-top-connector-0")).not.toHaveClass(
      "opacity-0",
    );
    expect(screen.getByTestId("stepper-bottom-connector-0")).not.toHaveClass(
      "opacity-0",
    );
    expect(screen.getByTestId("stepper-bottom-connector-0")).toHaveClass(
      "bg-brand-blue-300",
    );
  });

  it("triggers onCtaClick when CTA button is clicked", () => {
    const onCtaClick = jest.fn();
    render(
      <StateCard items={stepperItems.slice(0, 3)} onCtaClick={onCtaClick} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Get directions" }));

    expect(onCtaClick).toHaveBeenCalledTimes(1);
    expect(onCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      expect.objectContaining({
        id: "step-2",
      }),
      1,
    );
  });

  it("supports row visibility state for opacity transition", () => {
    const singleItem = stepperItems.slice(0, 1);
    const { rerender } = render(
      <StateCard items={singleItem} rowStateById={{ "step-1": "enter" }} />,
    );

    expect(screen.getByTestId("stepper-row-0")).toHaveClass("opacity-0");

    rerender(
      <StateCard items={singleItem} rowStateById={{ "step-1": "steady" }} />,
    );

    expect(screen.getByTestId("stepper-row-0")).toHaveClass("opacity-100");
  });

  it("derives step variant from deprecated status when variant is omitted", () => {
    const pair = (first: StateCardStatus, second: StateCardStatus) =>
      [
        {
          id: "a",
          title: { text: "A" },
          subtitle: { text: "s" },
          status: first,
        },
        {
          id: "b",
          title: { text: "B" },
          subtitle: { text: "s" },
          status: second,
        },
      ] satisfies StateCardItem[];

    const { rerender } = render(
      <StateCard items={pair("success", "disabled")} />,
    );
    expect(screen.getByTestId("stepper-bottom-connector-0")).toHaveClass(
      "bg-green-600",
    );

    rerender(<StateCard items={pair("disabled", "success")} />);
    expect(screen.getByTestId("stepper-bottom-connector-0")).toHaveClass(
      "bg-brand-blue-50",
    );

    rerender(<StateCard items={pair("warning", "success")} />);
    expect(screen.getByTestId("stepper-bottom-connector-0")).toHaveClass(
      "bg-amber-600",
    );

    rerender(<StateCard items={pair("error", "success")} />);
    expect(screen.getByTestId("stepper-bottom-connector-0")).toHaveClass(
      "bg-red-700",
    );

    rerender(<StateCard items={pair("default", "success")} />);
    expect(screen.getByTestId("stepper-bottom-connector-0")).toHaveClass(
      "bg-brand-blue-300",
    );
  });

  it("applies getTextStyle for plain string subtitle", () => {
    render(
      <StateCard
        items={[
          {
            id: "plain-sub",
            title: { text: "T" },
            subtitle: "Plain subtitle",
            variant: "active",
          },
        ]}
      />,
    );

    expect(screen.getByText("Plain subtitle")).toBeInTheDocument();
  });

  it("supports string title, TextConfig subtitle, and configuration-level size", () => {
    render(
      <StateCard
        configuration={{ size: "large" }}
        items={[
          {
            id: "rich",
            title: "Plain title",
            subtitle: {
              text: "Rich subtitle",
              color: "rgb(100, 100, 100)",
              italics: true,
            },
            variant: "active",
          },
        ]}
      />,
    );

    const title = screen.getByText("Plain title");
    expect(title).toHaveClass("text-fs-190");
    const subtitle = screen.getByText("Rich subtitle");
    expect(subtitle).toHaveStyle({
      color: "rgb(100, 100, 100)",
      fontStyle: "italic",
    });
  });

  it("uses deprecated step variant field as connector when it holds a connector token", () => {
    render(
      <StateCard
        items={[
          {
            id: "dep",
            title: { text: "T" },
            subtitle: { text: "S" },
            variant: "middle",
          },
        ]}
      />,
    );

    expect(screen.getByTestId("stepper-top-connector-0")).not.toHaveClass(
      "opacity-0",
    );
    expect(screen.getByTestId("stepper-bottom-connector-0")).not.toHaveClass(
      "opacity-0",
    );
  });

  it("renders CTA icon from IconConfig including color and fallback name", () => {
    render(
      <StateCard
        items={[
          {
            id: "cta-icon",
            title: { text: "T" },
            subtitle: { text: "S" },
            variant: "completed",
            cta: {
              text: { text: "Open" },
              icon: { name: "arrow-right-outline", color: "rgb(255, 0, 0)" },
            },
          },
          {
            id: "cta-icon-fallback",
            title: { text: "T2" },
            subtitle: { text: "S2" },
            variant: "completed",
            cta: {
              text: { text: "Next" },
              icon: { color: "rgb(0, 128, 0)" },
            },
          },
        ]}
      />,
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons[0].querySelector("i")).toHaveStyle({
      color: "rgb(255, 0, 0)",
    });
    expect(buttons[1].querySelector("i")).toHaveStyle({
      color: "rgb(0, 128, 0)",
    });
  });

  it("supports CTA label as TextConfig and string icon name", () => {
    render(
      <StateCard
        items={[
          {
            id: "cta-rich",
            title: { text: "T" },
            subtitle: { text: "S" },
            variant: "completed",
            cta: {
              text: {
                text: "Done",
                color: "rgb(10, 20, 30)",
                italics: false,
              },
              icon: "arrow-right-outline",
            },
          },
        ]}
      />,
    );

    const btn = screen.getByRole("button", { name: "Done" });
    expect(btn.querySelector("span")).toHaveStyle({ color: "rgb(10, 20, 30)" });
  });

  it("supports thankyou mock aliases and key-based id fallback", () => {
    const onCtaClick = jest.fn();

    render(
      <StateCard
        onCtaClick={onCtaClick}
        items={[
          {
            key: "inspection-booked-progress",
            state: { text: "Inspection booked" },
            description: {
              text: "03/02/2026 at 3:15 PM",
              color: "rgb(10, 20, 30)",
            },
            status: "ongoing",
            isActive: true,
            size: "medium",
            icon: "check-filled",
            cta: {
              title: "Get directions",
              rightIcon: "arrow-right-outline",
            },
          },
        ]}
      />,
    );

    expect(screen.getByText("Inspection booked")).toHaveClass("text-fs-150");
    expect(screen.getByText("03/02/2026 at 3:15 PM")).toHaveStyle({
      color: "rgb(10, 20, 30)",
    });
    expect(
      screen.getByTestId("stepper-row-0").querySelector(".check-filled"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("stepper-top-connector-0")).toHaveClass(
      "bg-brand-blue-300",
    );

    const cta = screen.getByRole("button", { name: "Get directions" });
    expect(cta.querySelector(".arrow-right-outline")).toBeInTheDocument();

    fireEvent.click(cta);

    expect(onCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      expect.objectContaining({
        id: "inspection-booked-progress",
        title: expect.objectContaining({ text: "Inspection booked" }),
        subtitle: expect.objectContaining({ text: "03/02/2026 at 3:15 PM" }),
      }),
      0,
    );
  });

  it("maps ongoing status to active when isActive is absent", () => {
    render(
      <StateCard
        items={[
          {
            id: "ongoing-only",
            title: { text: "Ongoing step" },
            subtitle: { text: "In progress" },
            status: "ongoing",
          },
        ]}
      />,
    );

    expect(
      screen.getByTestId("stepper-row-0").querySelector(".text-white-500"),
    ).toBeInTheDocument();
  });

  it("supports generated id fallback and object icon aliases for CTA", () => {
    const onCtaClick = jest.fn();

    render(
      <StateCard
        onCtaClick={onCtaClick}
        items={[
          {
            state: { text: "No id row" },
            description: { text: "No key row" },
            cta: {
              text: { text: "Open" },
              icon: { name: "arrow-right-outline", color: "rgb(1, 2, 3)" },
            },
          },
          {
            id: "fallback-icon-row",
            title: { text: "Fallback icon" },
            subtitle: { text: "Icon name missing" },
            cta: {
              text: { text: "Next" },
              icon: { color: "rgb(4, 5, 6)" },
            },
          },
        ]}
      />,
    );

    const openButton = screen.getByRole("button", { name: "Open" });
    expect(
      openButton.querySelector(".arrow-right-outline"),
    ).toBeInTheDocument();
    expect(openButton.querySelector("i")).toHaveStyle({
      color: "rgb(1, 2, 3)",
    });
    fireEvent.click(openButton);

    expect(onCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
      expect.objectContaining({ id: "state-step-0" }),
      0,
    );

    const nextButton = screen.getByRole("button", { name: "Next" });
    expect(
      nextButton.querySelector(".arrow-right-outline"),
    ).toBeInTheDocument();
    expect(nextButton.querySelector("i")).toHaveStyle({
      color: "rgb(4, 5, 6)",
    });
  });

  it("supports string icon names for step icons", () => {
    render(
      <StateCard
        items={[
          {
            id: "step-icon-alias",
            title: { text: "Step alias icon" },
            subtitle: { text: "Alias icon" },
            icon: "info-filled",
            status: "ongoing",
          },
          {
            id: "step-icon-plain",
            title: { text: "Step plain icon" },
            subtitle: { text: "Plain icon" },
            icon: "check-filled",
            status: "success",
          },
        ]}
      />,
    );

    expect(
      screen.getByTestId("stepper-row-0").querySelector(".info-filled"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("stepper-row-1").querySelector(".check-filled"),
    ).toBeInTheDocument();
  });

  it("handles missing title/subtitle and cta text gracefully", () => {
    render(
      <StateCard
        items={[
          {
            id: "empty-content",
            cta: {
              rightIcon: "down-arrow",
            },
          },
        ]}
      />,
    );

    const row = screen.getByTestId("stepper-row-0");
    const title = row.querySelector("p");
    const subtitle = row.querySelectorAll("p")[1];

    expect(title).toBeInTheDocument();
    expect(title?.textContent).toBe("");
    expect(subtitle).toBeInTheDocument();
    expect(subtitle?.textContent).toBe("");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});

describe("UpperZoneStateCard", () => {
  it("shows collapsed list by default", () => {
    render(
      <UpperZoneStateCard
        items={stepperItems}
        configuration={{ maxCollapsedItems: 3 }}
      />,
    );

    expect(screen.getAllByText("Step name")).toHaveLength(3);
  });

  it("expands list on toggle click in uncontrolled mode", () => {
    render(
      <UpperZoneStateCard
        items={stepperItems}
        configuration={{ maxCollapsedItems: 3 }}
      />,
    );

    fireEvent.click(screen.getByTestId("upper-zone-toggle"));

    expect(screen.getAllByText("Step name")).toHaveLength(4);
  });

  it("supports controlled expanded state", () => {
    const onToggle = jest.fn();

    render(
      <UpperZoneStateCard
        items={stepperItems}
        configuration={{ isExpanded: false }}
        onToggle={onToggle}
      />,
    );

    fireEvent.click(screen.getByTestId("upper-zone-toggle"));

    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getAllByText("Step name")).toHaveLength(3);
  });

  it("supports collapsed mode: n-1, n", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={2}
        configuration={{
          collapsedWindowMode: "previous-current",
        }}
      />,
    );

    expect(screen.getByText("Step B")).toBeInTheDocument();
    expect(screen.getByText("Step C")).toBeInTheDocument();
    expect(screen.queryByText("Step D")).not.toBeInTheDocument();
  });

  it("supports collapsed mode: n-2, n-1, n", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={2}
        configuration={{
          collapsedWindowMode: "previous-two-current",
        }}
      />,
    );

    expect(screen.getByText("Step A")).toBeInTheDocument();
    expect(screen.getByText("Step B")).toBeInTheDocument();
    expect(screen.getByText("Step C")).toBeInTheDocument();
    expect(screen.queryByText("Step D")).not.toBeInTheDocument();
  });

  it("forces selected step to use middle connector variant in collapsed view", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={2}
        configuration={{
          collapsedWindowMode: "previous-current",
        }}
      />,
    );

    const selectedBottomConnector = screen.getByTestId(
      "stepper-bottom-connector-1",
    );
    expect(selectedBottomConnector).toHaveClass("bg-brand-blue-300");
    expect(selectedBottomConnector).not.toHaveClass("opacity-0");
  });

  it("keeps connector edge-to-edge for windowed collapsed rows", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={2}
        configuration={{
          collapsedWindowMode: "previous-current",
        }}
      />,
    );

    const firstVisibleTopConnector = screen.getByTestId(
      "stepper-top-connector-0",
    );
    expect(firstVisibleTopConnector).not.toHaveClass("opacity-0");
  });

  it("reads widgetHeader and configuration inputs", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={2}
        widgetHeader={{
          title: "CURRENT STATUS",
          cta: { text: "View details" },
        }}
        configuration={{
          collapsedWindowMode: "previous-current",
          maxCollapsedItems: 2,
        }}
      />,
    );

    expect(screen.getByText("CURRENT STATUS")).toBeInTheDocument();
    expect(screen.getByText("View details")).toBeInTheDocument();
    expect(screen.getByText("Step B")).toBeInTheDocument();
    expect(screen.getByText("Step C")).toBeInTheDocument();
    expect(screen.queryByText("Step D")).not.toBeInTheDocument();
  });

  it("applies backgroundColor from configuration to top strip", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        configuration={{
          backgroundColor: "#123456",
        }}
      />,
    );

    expect(screen.getByTestId("upper-zone-top-strip")).toHaveStyle({
      backgroundColor: "rgb(18, 52, 86)",
    });
  });

  it("derives toggle size from widgetHeader variant", () => {
    const { rerender } = render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        widgetHeader={{
          cta: { text: "View details" },
          variant: "small",
        }}
      />,
    );

    expect(screen.getByTestId("upper-zone-toggle")).toHaveClass("text-fs-130");

    rerender(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        widgetHeader={{
          cta: { text: "View details" },
          variant: "large",
        }}
      />,
    );

    expect(screen.getByTestId("upper-zone-toggle")).toHaveClass("text-fs-150");
  });

  it("uses selectedIndex to set selected row large and other rows small", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={2}
        size="large"
        configuration={{
          collapsedWindowMode: "previous-current",
        }}
      />,
    );

    expect(screen.getByText("Step C")).toHaveClass("text-fs-190");
    expect(screen.getByText("Step B")).toHaveClass("text-fs-150");
  });

  it("renders upper zone rows when ids are omitted and key is provided", () => {
    render(
      <UpperZoneStateCard
        selectedIndex={1}
        items={[
          {
            key: "step-a",
            state: { text: "Step A" },
            description: { text: "Assigned A" },
            status: "success",
          },
          {
            key: "step-b",
            state: { text: "Step B" },
            description: { text: "Assigned B" },
            status: "ongoing",
          },
          {
            key: "step-c",
            state: { text: "Step C" },
            description: { text: "Assigned C" },
            status: "disabled",
          },
        ]}
      />,
    );

    expect(screen.getByText("Step B")).toBeInTheDocument();
    expect(screen.getByText("Assigned B")).toBeInTheDocument();
  });

  it("renders empty when items list is empty", () => {
    render(
      <UpperZoneStateCard
        items={[]}
        configuration={{ maxCollapsedItems: 3 }}
      />,
    );

    expect(screen.queryByTestId("stepper-row-0")).not.toBeInTheDocument();
  });

  it("hides the expand toggle when showToggle is false", () => {
    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        configuration={{ showToggle: false }}
      />,
    );

    expect(screen.queryByTestId("upper-zone-toggle")).not.toBeInTheDocument();
  });

  it("uses previous-current-next window at first and last selected index", () => {
    const { rerender } = render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={0}
        configuration={{ maxCollapsedItems: 3 }}
      />,
    );
    expect(screen.getByText("Step A")).toBeInTheDocument();
    expect(screen.getByText("Step B")).toBeInTheDocument();
    expect(screen.getByText("Step C")).toBeInTheDocument();
    expect(screen.queryByText("Step D")).not.toBeInTheDocument();

    rerender(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        selectedIndex={3}
        configuration={{ maxCollapsedItems: 3 }}
      />,
    );
    expect(screen.queryByText("Step A")).not.toBeInTheDocument();
    expect(screen.getByText("Step B")).toBeInTheDocument();
    expect(screen.getByText("Step C")).toBeInTheDocument();
    expect(screen.getByText("Step D")).toBeInTheDocument();
  });

  it("cancels pending list transition frame when transition effect re-runs", () => {
    const rafId = 4242;
    const rafSpy = jest
      .spyOn(window, "requestAnimationFrame")
      .mockReturnValue(rafId);
    const cancelSpy = jest.spyOn(window, "cancelAnimationFrame");

    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        configuration={{ maxCollapsedItems: 3 }}
      />,
    );

    fireEvent.click(screen.getByTestId("upper-zone-toggle"));

    expect(cancelSpy).toHaveBeenCalledWith(rafId);
    rafSpy.mockRestore();
    cancelSpy.mockRestore();
  });

  it("runs list transition requestAnimationFrame callback to steady row state", () => {
    const rafSpy = jest
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb: FrameRequestCallback) => {
        cb(0);
        return 0;
      });

    render(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        configuration={{ maxCollapsedItems: 3 }}
      />,
    );

    fireEvent.click(screen.getByTestId("upper-zone-toggle"));

    expect(rafSpy).toHaveBeenCalled();
    expect(screen.getByTestId("stepper-row-3")).toHaveClass("opacity-100");

    rafSpy.mockRestore();
  });

  it("runs height animation when card content scroll height changes", async () => {
    const three = indexedStateCardItems.slice(0, 3);
    const four = indexedStateCardItems;

    const { rerender } = render(
      <UpperZoneStateCard
        items={three}
        configuration={{ maxCollapsedItems: 3, isExpanded: false }}
      />,
    );

    const card = screen.getByTestId("upper-zone-card") as HTMLElement;
    const inner = card.firstElementChild as HTMLElement;
    let scrollHeight = 80;
    Object.defineProperty(inner, "scrollHeight", {
      configurable: true,
      get: () => scrollHeight,
    });

    const anim = {
      cancel: jest.fn(),
      onfinish: null as null | (() => void),
      oncancel: null as null | (() => void),
    };
    card.animate = jest.fn(() => anim) as unknown as typeof card.animate;

    scrollHeight = 200;
    rerender(
      <UpperZoneStateCard
        items={four}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() => expect(card.animate).toHaveBeenCalled());
    expect(typeof anim.onfinish).toBe("function");
    anim.onfinish!();
    expect(card.style.height).toBe("");
    expect(card.style.overflow).toBe("");
  });

  it("skips height animation when scroll height change is negligible", async () => {
    const { rerender } = render(
      <UpperZoneStateCard
        items={indexedStateCardItems.slice(0, 3)}
        configuration={{ maxCollapsedItems: 3, isExpanded: false }}
      />,
    );

    const card = screen.getByTestId("upper-zone-card") as HTMLElement;
    const inner = card.firstElementChild as HTMLElement;
    Object.defineProperty(inner, "scrollHeight", {
      configurable: true,
      get: () => 100,
    });

    const animateSpy = jest.fn();
    card.animate = animateSpy as unknown as typeof card.animate;

    rerender(
      <UpperZoneStateCard
        items={indexedStateCardItems.slice(0, 3)}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() =>
      expect(screen.getAllByText("Step A").length).toBeGreaterThan(0),
    );

    expect(animateSpy).not.toHaveBeenCalled();
  });

  it("updates height without Web Animations API when animate is missing", async () => {
    const three = indexedStateCardItems.slice(0, 3);
    const four = indexedStateCardItems;

    const { rerender } = render(
      <UpperZoneStateCard
        items={three}
        configuration={{ maxCollapsedItems: 3, isExpanded: false }}
      />,
    );

    const card = screen.getByTestId("upper-zone-card") as HTMLElement;
    const inner = card.firstElementChild as HTMLElement;
    let scrollHeight = 64;
    Object.defineProperty(inner, "scrollHeight", {
      configurable: true,
      get: () => scrollHeight,
    });

    // First layout pass records baseline height.
    scrollHeight = 240;
    (
      card as unknown as { animate?: typeof HTMLElement.prototype.animate }
    ).animate = undefined;

    rerender(
      <UpperZoneStateCard
        items={four}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() => expect(inner.scrollHeight).toBe(240));
  });

  it("cancels in-flight height animation when content height changes again", async () => {
    const three = indexedStateCardItems.slice(0, 3);
    const five = [
      ...indexedStateCardItems,
      {
        id: "step-e",
        title: { text: "Step E" },
        subtitle: { text: "Assigned at 3:15 PM" },
        variant: "upcoming" as const,
      },
    ];

    const { rerender } = render(
      <UpperZoneStateCard
        items={three}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    const card = screen.getByTestId("upper-zone-card") as HTMLElement;
    const inner = card.firstElementChild as HTMLElement;
    let scrollHeight = 70;
    Object.defineProperty(inner, "scrollHeight", {
      configurable: true,
      get: () => scrollHeight,
    });

    const firstAnim = {
      cancel: jest.fn(),
      onfinish: null as null | (() => void),
      oncancel: null as null | (() => void),
    };
    card.animate = jest.fn().mockReturnValueOnce(firstAnim).mockReturnValue({
      cancel: jest.fn(),
      onfinish: null,
      oncancel: null,
    }) as unknown as typeof card.animate;

    scrollHeight = 200;
    rerender(
      <UpperZoneStateCard
        items={indexedStateCardItems}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() => expect(card.animate).toHaveBeenCalledTimes(1));

    scrollHeight = 400;
    rerender(
      <UpperZoneStateCard
        items={five}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() => expect(firstAnim.cancel).toHaveBeenCalled());
    await waitFor(() => expect(card.animate).toHaveBeenCalledTimes(2));
  });

  it("cancels in-flight height animation when the card unmounts", async () => {
    const three = indexedStateCardItems.slice(0, 3);
    const four = indexedStateCardItems;

    const anim = {
      cancel: jest.fn(),
      onfinish: null as null | (() => void),
      oncancel: null as null | (() => void),
    };

    const { rerender, unmount } = render(
      <UpperZoneStateCard
        items={three}
        configuration={{ maxCollapsedItems: 3, isExpanded: false }}
      />,
    );

    const card = screen.getByTestId("upper-zone-card") as HTMLElement;
    const inner = card.firstElementChild as HTMLElement;
    let scrollHeight = 80;
    Object.defineProperty(inner, "scrollHeight", {
      configurable: true,
      get: () => scrollHeight,
    });

    card.animate = jest.fn(() => anim) as unknown as typeof card.animate;

    scrollHeight = 220;
    rerender(
      <UpperZoneStateCard
        items={four}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() => expect(card.animate).toHaveBeenCalled());
    unmount();
    expect(anim.cancel).toHaveBeenCalled();
  });

  it("still clears layout styles when a stale animation finishes", async () => {
    const three = indexedStateCardItems.slice(0, 3);
    const four = indexedStateCardItems;

    const anim1 = {
      cancel: jest.fn(),
      onfinish: null as null | (() => void),
      oncancel: null as null | (() => void),
    };
    const anim2 = {
      cancel: jest.fn(),
      onfinish: null as null | (() => void),
      oncancel: null as null | (() => void),
    };

    const { rerender } = render(
      <UpperZoneStateCard
        items={three}
        configuration={{ maxCollapsedItems: 3, isExpanded: false }}
      />,
    );

    const card = screen.getByTestId("upper-zone-card") as HTMLElement;
    const inner = card.firstElementChild as HTMLElement;
    let scrollHeight = 60;
    Object.defineProperty(inner, "scrollHeight", {
      configurable: true,
      get: () => scrollHeight,
    });

    card.animate = jest
      .fn()
      .mockReturnValueOnce(anim1)
      .mockReturnValueOnce(anim2) as unknown as typeof card.animate;

    scrollHeight = 180;
    rerender(
      <UpperZoneStateCard
        items={four}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() => expect(card.animate).toHaveBeenCalledTimes(1));

    scrollHeight = 320;
    rerender(
      <UpperZoneStateCard
        items={indexedStateCardItems.concat([
          {
            id: "extra",
            title: { text: "Extra" },
            subtitle: { text: "Assigned at 3:15 PM" },
            variant: "upcoming" as const,
          },
        ])}
        configuration={{ maxCollapsedItems: 3, isExpanded: true }}
      />,
    );

    await waitFor(() => expect(card.animate).toHaveBeenCalledTimes(2));
    expect(typeof anim1.onfinish).toBe("function");

    anim1.onfinish!();
    expect(card.style.height).toBe("");
  });
});
