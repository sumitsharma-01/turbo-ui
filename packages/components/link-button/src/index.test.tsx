import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import LinkButton from "./index";

describe("LinkButton", () => {
  it("renders from widgetHeader.cta.text", () => {
    render(<LinkButton widgetHeader={{ cta: { text: "Test Content" } }} />);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies brand tone styling by default", () => {
    render(<LinkButton widgetHeader={{ cta: { text: "Default" } }} />);
    const element = screen.getByText("Default").parentElement;
    expect(element?.className).toMatch(
      /text-lego-color-text-brand-primary-rest/,
    );
    expect(element?.className).toMatch(
      /active:text-lego-color-text-brand-primary-hover/,
    );
  });

  it("renders empty label when cta.text is missing", () => {
    const { container } = render(<LinkButton />);
    // LinkButton renders as anchor tag with no href, so it has no role
    const linkElement = container.querySelector("a");
    expect(linkElement).toBeInTheDocument();
    expect(linkElement).toHaveTextContent("");
  });

  // it("applies icon sizes for xs/sm/md/lg", () => {
  //   render(
  //     <div>
  //       <LinkButton
  //         size="xs"
  //         widgetHeader={{ cta: { text: "XS", leadingIcon: "•" } }}
  //       />
  //       <LinkButton
  //         size="sm"
  //         widgetHeader={{ cta: { text: "SM", leadingIcon: "•" } }}
  //       />
  //       <LinkButton
  //         size="md"
  //         widgetHeader={{ cta: { text: "MD", leadingIcon: "•" } }}
  //       />
  //       <LinkButton
  //         size="lg"
  //         widgetHeader={{ cta: { text: "LG", leadingIcon: "•" } }}
  //       />
  //     </div>,
  //   );
  //   expect(screen.getAllByText("•")[0].className).toMatch(/w-120 h-120/);
  //   expect(screen.getAllByText("•")[1].className).toMatch(/w-160 h-160/);
  //   expect(screen.getAllByText("•")[2].className).toMatch(/w-160 h-160/);
  //   expect(screen.getAllByText("•")[3].className).toMatch(/w-180 h-180/);
  // });

  it("applies disabled styling when disabled", () => {
    render(
      <LinkButton disabled widgetHeader={{ cta: { text: "Disabled" } }} />,
    );
    const element = screen.getByText("Disabled").parentElement;
    expect(element?.className).toMatch(/cursor-not-allowed/);
    expect(element?.className).toMatch(/text-slate-300/);
    expect(element?.className).toMatch(/pointer-events-none/);
  });

  it("applies pill type with capsule border", () => {
    const { container } = render(
      <LinkButton
        type="pill"
        tone="inverse"
        widgetHeader={{
          cta: { text: "Add vehicle", leadingIcon: "circle-plus-add-filled" },
        }}
      />,
    );
    const link = container.querySelector("a");
    expect(link?.className).toMatch(/rounded-full/);
    expect(link?.className).toMatch(/border-solid/);
    expect(link?.className).toMatch(/border-current/);
    expect(link?.className).toMatch(/py-60/);
  });

  it("applies neutral and inverse tones", () => {
    render(
      <div>
        <LinkButton
          tone="neutral"
          widgetHeader={{ cta: { text: "Neutral" } }}
        />
        <div className="bg-slate-900">
          <LinkButton
            tone="inverse"
            widgetHeader={{ cta: { text: "Inverse" } }}
          />
        </div>
      </div>,
    );
    expect(screen.getByText("Neutral").parentElement?.className).toMatch(
      /text-slate-900/,
    );
    expect(screen.getByText("Neutral").parentElement?.className).toMatch(
      /active:text-slate-800/,
    );
    expect(screen.getByText("Inverse").parentElement?.className).toMatch(
      /text-white/,
    );
    expect(screen.getByText("Inverse").parentElement?.className).toMatch(
      /active:text-white/,
    );
  });

  it("applies error tone styling", () => {
    render(
      <LinkButton tone="error" widgetHeader={{ cta: { text: "Error" } }} />,
    );
    const element = screen.getByText("Error").parentElement;
    expect(element?.className).toMatch(/text-red-700/);
    expect(element?.className).toMatch(/active:text-red-600/);
  });

  it("applies grey tone styling", () => {
    render(<LinkButton tone="grey" widgetHeader={{ cta: { text: "Grey" } }} />);
    const element = screen.getByText("Grey").parentElement;
    expect(element?.className).toMatch(/text-slate-500/);
    expect(element?.className).toMatch(/active:text-slate-600/);
  });

  it("renders leading and trailing icons from widgetHeader.cta", () => {
    render(
      <LinkButton
        widgetHeader={{
          cta: {
            text: "Icon Link",
            leadingIcon: "star",
            trailingIcon: "arrow-right",
          },
        }}
      />,
    );
    const leadingIcon = document.querySelector(".icon-star");
    const trailingIcon = document.querySelector(".icon-arrow-right");
    expect(leadingIcon).toBeInTheDocument();
    expect(trailingIcon).toBeInTheDocument();
    expect(leadingIcon).toHaveClass("icon", "icon-star", "star");
    expect(trailingIcon).toHaveClass("icon", "icon-arrow-right", "arrow-right");
  });

  it("invokes onLinkClick when clicked", () => {
    const handler = jest.fn();
    render(
      <LinkButton
        onLinkClick={handler}
        widgetHeader={{ cta: { text: "Click me" } }}
      />,
    );
    fireEvent.click(screen.getByText("Click me"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("invokes onLinkClick even when disabled", () => {
    const handler = jest.fn();
    render(
      <LinkButton
        disabled
        onLinkClick={handler}
        widgetHeader={{ cta: { text: "Disabled Click" } }}
      />,
    );
    fireEvent.click(screen.getByText("Disabled Click"));
    expect(handler).toHaveBeenCalled();
  });
});
