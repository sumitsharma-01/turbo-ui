import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import Modal from "./index";

describe("Modal", () => {
  const onClose = jest.fn();

  beforeEach(() => {
    onClose.mockClear();
  });

  it("does not render when closed", () => {
    const { queryByTestId } = render(
      <Modal isOpen={false} onClose={onClose} title="Test">
        body
      </Modal>,
    );
    expect(queryByTestId("modal-overlay")).toBeNull();
  });

  it("renders title in h5 and children when open", () => {
    render(
      <Modal isOpen onClose={onClose} title="My Modal">
        <p>Child content</p>
      </Modal>,
    );
    const title = screen.getByText("My Modal");
    expect(title.tagName.toLowerCase()).toBe("h5");
    expect(screen.getByText("Child content")).toBeInTheDocument();
  });

  it("calls onClose when backdrop is clicked", () => {
    render(
      <Modal isOpen onClose={onClose} title="Close Test">
        body
      </Modal>,
    );
    fireEvent.click(screen.getByTestId("modal-backdrop"));
    expect(onClose).toHaveBeenCalled();
  });

  it("does not trigger close when clicking inside content", () => {
    render(
      <Modal isOpen onClose={onClose} title="Inside Click">
        <button>Inner</button>
      </Modal>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Inner" }));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("applies width and height props to wrapper/body", () => {
    render(
      <Modal
        isOpen
        onClose={onClose}
        title="Sized"
        width="720px"
        contentHeight="280px"
        contentMaxHeight="320px"
      >
        body
      </Modal>,
    );
    const wrapper = screen.getByTestId("modal-wrapper");
    expect(wrapper).toHaveStyle({ width: "720px" });
    expect(screen.getByTestId("modal-body")).toHaveStyle({
      height: "280px",
      maxHeight: "320px",
    });
  });

  it("calls onClose when close button is clicked", () => {
    render(
      <Modal isOpen onClose={onClose} title="Close Button">
        content
      </Modal>,
    );
    fireEvent.click(screen.getByTestId("modal-close"));
    expect(onClose).toHaveBeenCalled();
  });

  it("renders without title when not provided", () => {
    render(
      <Modal isOpen onClose={onClose}>
        no title
      </Modal>,
    );
    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.getByText("no title")).toBeInTheDocument();
  });
});
