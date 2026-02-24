import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Pricing from "@/app/_components/Pricing/Pricing";
import { LanguageProvider } from "@/app/_lib/languageContext";

describe("Pricing", () => {
  const renderWithProvider = (lang: "ja" | "en" = "ja") => {
    if (typeof window !== "undefined") {
      window.localStorage.clear();
    }
    return render(
      <LanguageProvider initialLang={lang}>
        <Pricing />
      </LanguageProvider>,
    );
  };

  it("renders 2 pricing cards", () => {
    renderWithProvider();
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("Premium")).toBeInTheDocument();
  });

  it("renders correct section title in JA", () => {
    renderWithProvider("ja");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("料金プラン");
  });

  it("renders correct section title in EN", () => {
    renderWithProvider("en");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Pricing");
  });

  it("renders Free and Premium plan names", () => {
    renderWithProvider();
    expect(screen.getByRole("heading", { name: "Free" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Premium" })).toBeInTheDocument();
  });

  it("renders trial info on Premium plan", () => {
    renderWithProvider("ja");
    expect(screen.getByText("14日間無料トライアル")).toBeInTheDocument();

    document.body.innerHTML = "";

    renderWithProvider("en");
    expect(screen.getByText("14-day free trial")).toBeInTheDocument();
  });

  it('has id="pricing" on section', () => {
    const { container } = renderWithProvider();
    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "pricing");
  });
});
