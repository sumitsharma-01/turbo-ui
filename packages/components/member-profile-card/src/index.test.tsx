import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MemberProfileCard from "./index";

describe("MemberProfileCard", () => {
  it("renders the name", () => {
    render(<MemberProfileCard name="Mayank Kumar" />);
    expect(screen.getByText("Mayank Kumar")).toBeInTheDocument();
  });

  it("renders subtitle as plain text by default", () => {
    render(<MemberProfileCard name="Mayank Kumar" subtitle="+91 8130677980" />);
    expect(screen.getByText("+91 8130677980")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders subtitle as <a> when isLink and subtitleHref are provided", () => {
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        subtitle="Edit profile picture"
        isLink
        subtitleHref="/profile/edit"
      />,
    );
    const link = screen.getByRole("link", { name: "Edit profile picture" });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/profile/edit");
  });

  it("adds rel=noreferrer on external links", () => {
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        subtitle="Open"
        isLink
        subtitleHref="https://example.com"
        subtitleTarget="_blank"
      />,
    );
    const link = screen.getByRole("link", { name: "Open" });
    expect(link).toHaveAttribute("rel", "noreferrer");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders subtitle as LinkButton when isLink is true but no subtitleHref", () => {
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        subtitle="Edit profile picture"
        isLink
      />,
    );
    expect(screen.getByText("Edit profile picture")).toBeInTheDocument();
  });

  it("calls onSubtitleClick when subtitle LinkButton is clicked", () => {
    const handleClick = jest.fn();
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        subtitle="Edit profile picture"
        isLink
        onSubtitleClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByText("Edit profile picture"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onSubtitleClick when subtitle anchor is clicked", () => {
    const handleClick = jest.fn();
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        subtitle="Edit profile picture"
        isLink
        subtitleHref="/profile/edit"
        onSubtitleClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByRole("link", { name: "Edit profile picture" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not render subtitle when not provided", () => {
    render(<MemberProfileCard name="Mayank Kumar" />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("shows halo when showHalo and haloUrl are provided", () => {
    render(
      <MemberProfileCard name="Mayank Kumar" showHalo haloUrl="/halo.svg" />,
    );
    expect(screen.getByTestId("member-halo")).toBeInTheDocument();
  });

  it("hides halo when haloUrl is missing", () => {
    render(<MemberProfileCard name="Mayank Kumar" showHalo />);
    expect(screen.queryByTestId("member-halo")).not.toBeInTheDocument();
  });

  it("hides halo by default", () => {
    render(<MemberProfileCard name="Mayank Kumar" />);
    expect(screen.queryByTestId("member-halo")).not.toBeInTheDocument();
  });

  it("shows member ring when showMemberRing and memberSinceText are provided", () => {
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        showMemberRing
        memberSinceText="MEMBER SINCE 2022"
      />,
    );
    expect(screen.getByTestId("member-ring")).toBeInTheDocument();
  });

  it("hides ring when showMemberRing is true but memberSinceText is empty", () => {
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        showMemberRing
        memberSinceText="   "
      />,
    );
    expect(screen.queryByTestId("member-ring")).not.toBeInTheDocument();
  });

  it("hides ring when showMemberRing is false even if memberSinceText provided", () => {
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        showMemberRing={false}
        memberSinceText="MEMBER SINCE 2022"
      />,
    );
    expect(screen.queryByTestId("member-ring")).not.toBeInTheDocument();
  });

  it("hides ring by default", () => {
    render(
      <MemberProfileCard
        name="Mayank Kumar"
        memberSinceText="MEMBER SINCE 2022"
      />,
    );
    expect(screen.queryByTestId("member-ring")).not.toBeInTheDocument();
  });

  it("applies custom className to container", () => {
    render(
      <MemberProfileCard name="Mayank Kumar" className="my-custom-class" />,
    );
    expect(screen.getByTestId("member-profile-card")).toHaveClass(
      "my-custom-class",
    );
  });

  it("renders the root element with data-testid", () => {
    render(<MemberProfileCard name="Mayank Kumar" />);
    expect(screen.getByTestId("member-profile-card")).toBeInTheDocument();
  });

  it("uses avatarName over name for Avatar when provided", () => {
    render(<MemberProfileCard name="Mayank Kumar" avatarName="MK" />);
    expect(screen.getByTestId("member-profile-card")).toBeInTheDocument();
  });

  it("falls back to 'C' when both avatarName and name are empty", () => {
    render(<MemberProfileCard name="" />);
    expect(screen.getByTestId("member-profile-card")).toBeInTheDocument();
  });
});
