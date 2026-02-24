import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import CoreFeatures from "@/app/_components/CoreFeatures/CoreFeatures";
import { LanguageProvider } from "@/app/_lib/languageContext";

// next/image モック
vi.mock("next/image", () => ({ default: (props: Record<string, unknown>) => <img {...props} /> }));

describe("CoreFeatures", () => {
  const renderWithProvider = (lang = "ja") =>
    render(
      <LanguageProvider initialLang={lang as "ja" | "en"}>
        <CoreFeatures />
      </LanguageProvider>,
    );

  beforeEach(() => {
    localStorage.clear();
  });

  it("renders 3 feature cards", () => {
    renderWithProvider();
    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(3);
  });

  it("renders correct section title in JA", () => {
    renderWithProvider("ja");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("主要機能");
  });

  it("renders correct section title in EN", () => {
    renderWithProvider("en");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Core Features");
  });

  it("renders bullet lists for each card", () => {
    renderWithProvider();
    const lists = screen.getAllByRole("list");
    expect(lists.length).toBeGreaterThanOrEqual(3);
  });

  it('has id="features" on section element', () => {
    renderWithProvider();
    // eslint-disable-next-line testing-library/no-node-access
    const section = document.getElementById("features");
    expect(section).toBeInTheDocument();
  });
});
