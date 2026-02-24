import { render, screen } from "@testing-library/react";
import DownloadCTA from "@/app/_components/DownloadCTA/DownloadCTA";
import { LanguageProvider } from "@/app/_lib/languageContext";

describe("DownloadCTA", () => {
  const renderWithProvider = (lang: "ja" | "en" = "ja") => {
    if (typeof window !== "undefined") {
      window.localStorage.clear();
    }
    return render(
      <LanguageProvider initialLang={lang}>
        <DownloadCTA />
      </LanguageProvider>,
    );
  };

  it("renders download button with correct App Store link", () => {
    renderWithProvider();
    const link = screen.getByRole("link", { name: /App Storeでダウンロード/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "https://apps.apple.com/us/app/drive-log/id6748684990");
  });

  it("renders correct title in JA", () => {
    renderWithProvider("ja");
    expect(screen.getByText("今すぐDrive.logをダウンロード")).toBeInTheDocument();
  });

  it("renders correct title in EN", () => {
    renderWithProvider("en");
    expect(screen.getByText("Download Drive.log Now")).toBeInTheDocument();
  });

  it("renders iOS requirement text", () => {
    renderWithProvider("ja");
    expect(screen.getByText(/iOS 18.5以降が必要/i)).toBeInTheDocument();
  });

  it('has id="download" on section', () => {
    const { container } = renderWithProvider();
    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "download");
  });
});
