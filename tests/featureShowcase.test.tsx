import { render, screen } from "@testing-library/react";
import FeatureShowcase from "@/app/_components/FeatureShowcase/FeatureShowcase";
import { LanguageProvider } from "@/app/_lib/languageContext";
import { vi, describe, it, expect } from "vitest";

vi.mock("next/image", () => ({ default: (props: Record<string, unknown>) => <img {...props} /> }));

describe("FeatureShowcase", () => {
  const renderWithProvider = (lang: "ja" | "en" = "ja") => {
    // Clear localStorage to prevent useEffect from overriding initialLang
    if (typeof window !== "undefined") {
      window.localStorage.clear();
    }
    return render(
      <LanguageProvider initialLang={lang}>
        <FeatureShowcase />
      </LanguageProvider>,
    );
  };

  it("renders 7 feature items", () => {
    renderWithProvider();
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings).toHaveLength(7);
  });

  it("renders correct section title in JA", () => {
    renderWithProvider("ja");
    expect(screen.getByRole("heading", { level: 2, name: "Drive.logの特徴" })).toBeInTheDocument();
  });

  it("renders correct section title in EN", () => {
    renderWithProvider("en");
    expect(screen.getByRole("heading", { level: 2, name: "All Features" })).toBeInTheDocument();
  });

  it("renders feature images", () => {
    renderWithProvider();
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(7);
  });

  it('has id="showcase" on section', () => {
    const { container } = renderWithProvider();
    // eslint-disable-next-line testing-library/no-node-access
    const section = container.querySelector("section#showcase");
    expect(section).toBeInTheDocument();
  });
});
