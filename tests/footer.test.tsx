import { render, screen } from "@testing-library/react";
import Footer from "@/app/_components/Footer/Footer";
import { LanguageProvider } from "@/app/_lib/languageContext";

describe("Footer", () => {
  const renderWithProvider = (lang: "ja" | "en" = "ja") => {
    if (typeof window !== "undefined") {
      window.localStorage.clear();
    }
    return render(
      <LanguageProvider initialLang={lang}>
        <Footer />
      </LanguageProvider>,
    );
  };

  it("renders copyright text", () => {
    renderWithProvider();
    expect(screen.getByText(/© 2026 Drive.log/i)).toBeInTheDocument();
  });

  it("renders privacy link", () => {
    renderWithProvider();
    const link = screen.getByRole("link", { name: /プライバシーポリシー/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/privacy");
  });

  it("renders terms link", () => {
    renderWithProvider();
    const link = screen.getByRole("link", { name: /利用規約/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/terms");
  });

  it("renders support link", () => {
    renderWithProvider();
    const link = screen.getByRole("link", { name: /サポート/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "https://apps.apple.com/us/app/drive-log/id6748684990");
  });

  it("renders correct privacy label in EN", () => {
    renderWithProvider("en");
    expect(screen.getByText("Privacy Policy")).toBeInTheDocument();
  });
});
