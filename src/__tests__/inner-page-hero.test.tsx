import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "@jest/globals";
import { InnerPageHero } from "@/components/sections/inner-page-hero";

describe("InnerPageHero", () => {
  it("renders accessible copy and a page-specific image in a split hero", () => {
    render(
      <InnerPageHero
        id="test-hero"
        label="Capabilities"
        title="Aircraft engineering"
        description="Engineering support for complex aircraft projects."
        imageSrc="/images/heroes/capabilities.jpg"
        imageAlt="Engineer reviewing an aircraft system"
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Aircraft engineering", level: 1 }),
    ).toHaveAttribute("id", "test-hero");
    expect(screen.getByText("Capabilities")).toBeInTheDocument();
    expect(
      screen.getByText("Engineering support for complex aircraft projects."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Engineer reviewing an aircraft system",
      }),
    ).toHaveAttribute("src", expect.stringContaining("capabilities.jpg"));
  });
});
