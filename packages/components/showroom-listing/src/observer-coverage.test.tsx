/* eslint-disable @typescript-eslint/no-explicit-any */
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import React from "react";

// Mock styles to stable class names
jest.mock("./styles", () => ({
  wrapperClass: jest.fn(() => "wrapper-class"),
  listingContainerClass: jest.fn(() => "listing-container-class"),
}));

// Mock ShowroomCard to a simple element to avoid dependency complexity
jest.mock("@cspl/showroom-card", () => {
  return function MockShowroomCard() {
    return <div data-testid="showroom-card">Card</div>;
  };
});

// Mock Observer to invoke the callback with visibility changes on mount
jest.mock("@cspl/observer", () => {
  return function MockObserver({ callback, children }: any) {
    React.useEffect(() => {
      // First, item enters view
      callback?.([{ isIntersecting: true }]);
      // Then, item leaves view
      callback?.([{ isIntersecting: false }]);
      // Then, item enters view again (to simulate scrolling back upwards)
      callback?.([{ isIntersecting: true }]);
    }, [callback]);
    return <div data-testid="observer-mock">{children}</div>;
  };
});

// Import the component under test AFTER mocks
import ShowroomListing from "./index";

const configuration = {
  backgroundColor: "#fff",
  theme: "light" as const,
  addExtraPadding: false,
};

const items = [
  { id: "1", title: "One" } as any,
  { id: "2", title: "Two" } as any,
];

describe("ShowroomListing observer/onView behavior", () => {
  it("calls onView when items enter view and again when re-entering after leaving", () => {
    const onView = jest.fn();

    render(
      <ShowroomListing
        configuration={configuration}
        items={items as any}
        onView={onView}
      />,
    );

    // Our mock Observer calls callback with: true, false, true for each item
    // So onView should be called twice per item (on the two "true" events)
    expect(onView).toHaveBeenCalledTimes(items.length * 2);

    // Ensure calls contain correct indices at least once
    const calledIndices = onView.mock.calls
      .map((args: any[]) => args[1])
      .sort();
    // Should contain [0,0,1,1] in some order
    expect(calledIndices.filter((i: number) => i === 0).length).toBe(2);
    expect(calledIndices.filter((i: number) => i === 1).length).toBe(2);
  });

  it("does not crash when onView is undefined and observer fires callbacks", () => {
    expect(() =>
      render(
        <ShowroomListing configuration={configuration} items={items as any} />,
      ),
    ).not.toThrow();
  });
});
