import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Screenshots from "@/app/_components/Screenshots/Screenshots";
import { LanguageProvider } from "@/app/_lib/languageContext";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

describe("Screenshots", () => {
  beforeEach(() => {
    if (typeof window !== "undefined") {
      window.localStorage.clear();
      document.documentElement.lang = "";
    }
  });

  const renderWithProvider = (lang: "ja" | "en" = "ja") =>
    render(
      <LanguageProvider initialLang={lang}>
        <Screenshots />
      </LanguageProvider>,
    );

  it("renders 6 screenshot slides", () => {
    renderWithProvider();
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(6);
    expect(images[0]).toHaveAttribute("src", "/images/screenshot-1-placeholder.svg");
    expect(images[0]).toHaveAttribute("alt", "Screenshot 1");
  });

  it("renders correct section title in JA", () => {
    renderWithProvider("ja");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("スクリーンショット");
  });

  it("renders correct section title in EN", () => {
    renderWithProvider("en");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Screenshots");
  });

  it('has id="screenshots" on section', () => {
    renderWithProvider();
    const section = document.getElementById("screenshots");
    expect(section).toBeInTheDocument();
    expect(section?.tagName).toBe("SECTION");
  });

  it("carousel has scroll snap region with aria-label", () => {
    renderWithProvider("ja");
    const region = screen.getByRole("region", { name: "スクリーンショット" });
    expect(region).toBeInTheDocument();
  });
});
