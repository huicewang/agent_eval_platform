import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Logo from "./Logo";
import { PRODUCT_NAME } from "@/constants/brand";
import { ThemeProvider } from "@/contexts/theme-provider";
import { THEME_MODE } from "@/constants/theme";

// Vitest cannot resolve public-dir absolute imports; stand in for the asset.
vi.mock("/images/logo-danwen.png", () => ({ default: "logo-danwen.png" }));

const renderLogo = (expanded: boolean, theme: THEME_MODE = THEME_MODE.LIGHT) =>
  render(
    <ThemeProvider defaultTheme={theme}>
      <Logo expanded={expanded} />
    </ThemeProvider>,
  );

describe("Logo", () => {
  it("renders the 但问智测 logo image", () => {
    renderLogo(true);
    const img = screen.getByRole("img", { name: `${PRODUCT_NAME} logo` });
    expect(img).toHaveAttribute("src", "logo-danwen.png");
  });

  it("collapses to a square mark when not expanded", () => {
    renderLogo(false);
    const img = screen.getByRole("img", { name: `${PRODUCT_NAME} logo` });
    expect(img.className).toContain("w-[18px]");
  });

  it("keeps the same logo in the dark theme until an inverted asset exists", () => {
    const { unmount } = renderLogo(true, THEME_MODE.LIGHT);
    expect(
      screen.getByRole("img", { name: `${PRODUCT_NAME} logo` }),
    ).toHaveAttribute("src", "logo-danwen.png");
    unmount();

    renderLogo(true, THEME_MODE.DARK);
    expect(
      screen.getByRole("img", { name: `${PRODUCT_NAME} logo` }),
    ).toHaveAttribute("src", "logo-danwen.png");
  });
});
