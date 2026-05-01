import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import StepperBar from "./index";

describe("StepperBar", () => {
  it("renders the correct number of tracks", () => {
    render(<StepperBar totalSteps={6} completedSteps={3} />);
    const tracks = screen.getAllByTestId(/^stepper-bar-track-/);
    expect(tracks).toHaveLength(6);
  });

  it("fills completed tracks and leaves remaining empty", () => {
    render(<StepperBar totalSteps={4} completedSteps={2} />);
    const tracks = screen.getAllByTestId(/^stepper-bar-track-/);
    expect(tracks[0].firstChild).toBeTruthy();
    expect(tracks[1].firstChild).toBeTruthy();
    expect(tracks[2].firstChild).toBeFalsy();
    expect(tracks[3].firstChild).toBeFalsy();
  });

  it("renders zero completed steps", () => {
    render(<StepperBar totalSteps={5} completedSteps={0} />);
    const tracks = screen.getAllByTestId(/^stepper-bar-track-/);
    tracks.forEach((track) => expect(track.firstChild).toBeFalsy());
  });

  it("renders all steps completed", () => {
    render(<StepperBar totalSteps={3} completedSteps={3} />);
    const tracks = screen.getAllByTestId(/^stepper-bar-track-/);
    tracks.forEach((track) => expect(track.firstChild).toBeTruthy());
  });

  it("sets aria attributes for accessibility", () => {
    render(<StepperBar totalSteps={6} completedSteps={4} />);
    const bar = screen.getByTestId("stepper-bar");
    expect(bar).toHaveAttribute("role", "progressbar");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "6");
    expect(bar).toHaveAttribute("aria-valuenow", "4");
  });

  it("applies custom className", () => {
    render(
      <StepperBar totalSteps={3} completedSteps={1} className="my-custom" />,
    );
    const bar = screen.getByTestId("stepper-bar");
    expect(bar.className).toContain("my-custom");
  });
});
