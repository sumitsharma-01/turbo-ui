import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import LoanCard from "./index";

describe("LoanCard", () => {
  const mockDetails = [
    { label: "Loan Amount", value: "₹7,95,100" },
    { label: "EMI", value: "₹15,000" },
  ];

  it("renders title", () => {
    render(<LoanCard title="Honda City" details={mockDetails} />);
    expect(screen.getByRole("heading", { level: 5 })).toHaveTextContent(
      "Honda City",
    );
  });

  it("renders registration number when provided", () => {
    render(
      <LoanCard
        title="Test"
        registrationNumber="DL 10 CQ7291"
        details={mockDetails}
      />,
    );
    expect(screen.getByText("DL 10 CQ7291")).toBeInTheDocument();
  });

  it("renders description when provided without registration number", () => {
    render(
      <LoanCard
        title="ICICI Bank"
        description="1234 5678 9876 5432"
        details={mockDetails}
      />,
    );
    expect(screen.getByText("ICICI Bank")).toBeInTheDocument();
    expect(screen.getByText("1234 5678 9876 5432")).toBeInTheDocument();
  });

  it("shows RegPlate over description when both provided", () => {
    render(
      <LoanCard
        title="Test"
        registrationNumber="DL 10 CQ7291"
        description="1234 5678 9876 5432"
        details={mockDetails}
      />,
    );
    expect(screen.getByText("DL 10 CQ7291")).toBeInTheDocument();
    expect(screen.queryByText("1234 5678 9876 5432")).not.toBeInTheDocument();
  });

  it("renders all detail rows", () => {
    render(<LoanCard title="Test" details={mockDetails} />);
    expect(screen.getByText("Loan Amount")).toBeInTheDocument();
    expect(screen.getByText("EMI")).toBeInTheDocument();
    expect(screen.getByText("₹7,95,100")).toBeInTheDocument();
    expect(screen.getByText("₹15,000")).toBeInTheDocument();
  });

  it("renders image when provided", () => {
    render(
      <LoanCard
        title="Test"
        image={{ url: "https://example.com/car.jpg", alt: "Car" }}
        details={mockDetails}
      />,
    );
    const img = screen.getByRole("img", { name: "Car" });
    expect(img).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  it("renders image with empty alt when alt not provided", () => {
    const { container } = render(
      <LoanCard
        title="Test"
        image={{ url: "https://example.com/car.jpg" }}
        details={mockDetails}
      />,
    );
    const img = container.querySelector(
      'img[src="https://example.com/car.jpg"]',
    );
    expect(img).toHaveAttribute("alt", "");
  });

  it("does not render image or placeholder when image not provided", () => {
    render(<LoanCard title="Test" details={mockDetails} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByText("image 68x48")).not.toBeInTheDocument();
  });

  it("renders image from fallbackUrl when url not provided", () => {
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        image={{
          fallbackUrl: "https://example.com/fallback.jpg",
          alt: "Fallback",
        }}
      />,
    );
    const img = screen.getByRole("img", { name: "Fallback" });
    expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("uses fallbackUrl on image error when url fails", () => {
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        image={{
          url: "https://example.com/broken.jpg",
          fallbackUrl: "https://example.com/fallback.jpg",
          alt: "Car",
        }}
      />,
    );
    const img = screen.getByRole("img", { name: "Car" });
    expect(img).toHaveAttribute("src", "https://example.com/broken.jpg");
    fireEvent.error(img);
    expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("does not set src on image error when fallbackUrl not provided", () => {
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        image={{ url: "https://example.com/broken.jpg", alt: "Car" }}
      />,
    );
    const img = screen.getByRole("img", { name: "Car" });
    expect(img).toHaveAttribute("src", "https://example.com/broken.jpg");
    fireEvent.error(img);
    expect(img).toHaveAttribute("src", "https://example.com/broken.jpg");
  });

  it("does not set src again on image error when already showing fallbackUrl", () => {
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        image={{
          fallbackUrl: "https://example.com/fallback.jpg",
          alt: "Fallback",
        }}
      />,
    );
    const img = screen.getByRole("img", { name: "Fallback" });
    expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
    fireEvent.error(img);
    expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
  });

  it("calls onClick when card is clicked", () => {
    const handleClick = jest.fn();
    render(
      <LoanCard title="Test" details={mockDetails} onClick={handleClick} />,
    );
    fireEvent.click(screen.getByTestId("loan-card"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders arrow button when onClick and rightIcon provided", () => {
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        onClick={() => {}}
        rightIcon="chevron-right-outline"
      />,
    );
    expect(screen.getByTestId("loan-card-arrow")).toBeInTheDocument();
  });

  it("does not render arrow button when rightIcon not provided (even with onClick)", () => {
    render(<LoanCard title="Test" details={mockDetails} onClick={() => {}} />);
    expect(screen.queryByTestId("loan-card-arrow")).not.toBeInTheDocument();
  });

  it("renders custom right icon when rightIcon prop provided", () => {
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        onClick={() => {}}
        rightIcon="edit-outline"
      />,
    );
    const button = screen.getByTestId("loan-card-arrow");
    const icon = button.querySelector("i[class*='edit-outline']");
    expect(icon).toBeInTheDocument();
  });

  it("does not render arrow button when onClick not provided", () => {
    render(<LoanCard title="Test" details={mockDetails} />);
    expect(screen.queryByTestId("loan-card-arrow")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <LoanCard title="Test" details={mockDetails} className="custom-class" />,
    );
    const wrapper = container.querySelector('[data-testid="loan-card"]');
    expect(wrapper).toHaveClass("custom-class");
  });

  it("applies iconButtonClassName to the icon button", () => {
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        onClick={() => {}}
        rightIcon="chevron-right-outline"
        iconButtonClassName="bg-slate-100"
      />,
    );
    const button = screen.getByTestId("loan-card-arrow");
    expect(button).toHaveClass("bg-slate-100");
  });

  it("renders without details section when details empty", () => {
    render(<LoanCard title="Test" details={[]} />);
    expect(screen.getByRole("heading", { level: 5 })).toHaveTextContent("Test");
    expect(screen.queryByText("Loan Amount")).not.toBeInTheDocument();
  });

  it("arrow button click triggers onClick", () => {
    const handleClick = jest.fn();
    render(
      <LoanCard
        title="Test"
        details={mockDetails}
        onClick={handleClick}
        rightIcon="chevron-right-outline"
      />,
    );
    fireEvent.click(screen.getByTestId("loan-card-arrow"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick when Enter key is pressed on card", () => {
    const handleClick = jest.fn();
    render(
      <LoanCard title="Test" details={mockDetails} onClick={handleClick} />,
    );
    const card = screen.getByTestId("loan-card");
    fireEvent.keyDown(card, { key: "Enter" });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick when Space key is pressed on card", () => {
    const handleClick = jest.fn();
    render(
      <LoanCard title="Test" details={mockDetails} onClick={handleClick} />,
    );
    const card = screen.getByTestId("loan-card");
    fireEvent.keyDown(card, { key: " " });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when other key is pressed on card", () => {
    const handleClick = jest.fn();
    render(
      <LoanCard title="Test" details={mockDetails} onClick={handleClick} />,
    );
    const card = screen.getByTestId("loan-card");
    fireEvent.keyDown(card, { key: "a" });
    expect(handleClick).not.toHaveBeenCalled();
  });
});
