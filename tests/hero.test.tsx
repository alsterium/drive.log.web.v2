import { render, screen } from "@testing-library/react";
import Hero from "../app/_components/Hero/Hero";
import { LanguageProvider } from "../app/_lib/languageContext";
import { vi, describe, it, expect } from "vitest";
import type { ComponentProps } from "react";

vi.mock("next/image", () => ({
  default: (props: ComponentProps<"img"> & { priority?: boolean }) => {
    const { priority, ...imageProps } = props;
    void priority;
    return <img {...imageProps} />;
  },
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

    const video = document.querySelector("video");
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveProperty("muted", true);
    expect(video?.querySelector("source")).toHaveAttribute("src", "/images/hero.webm");
  });
});
