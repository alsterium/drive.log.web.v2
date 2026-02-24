import { render, screen } from "@testing-library/react";
import Hero from "../app/_components/Hero/Hero";
import { LanguageProvider } from "../app/_lib/languageContext";
import { vi, describe, it, expect } from "vitest";

vi.mock("next/image", () => ({
  default: ({ priority, ...props }: any) => <img {...props} />,
}));

describe("Hero Component", () => {
  it("renders correctly", () => {
    render(
      <LanguageProvider>
        <Hero />
      </LanguageProvider>,
    );

    expect(screen.getByText("すべてのドライブを、記録に残す")).toBeInTheDocument();

    const link = screen.getByRole("link", { name: "App Storeでダウンロード" });
    expect(link).toHaveAttribute("href", "https://apps.apple.com/us/app/drive-log/id6748684990");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");

    const image = screen.getByAltText("Drive.log app screenshot");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/images/hero-screenshot-placeholder.svg");
  });
});
