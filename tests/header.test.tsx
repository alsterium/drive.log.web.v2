import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Header from "../app/_components/Header/Header";
import { LanguageProvider } from "../app/_lib/languageContext";

// Mock next/image since it's not supported in jsdom
vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />,
}));

// Mock ResizeObserver for any layout dependencies (optional but good practice)
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

describe("Header Component", () => {
  const renderHeader = () => {
    return render(
      <LanguageProvider>
        <Header />
      </LanguageProvider>,
    );
  };

  it("renders logo with correct alt text", () => {
    renderHeader();
    const logo = screen.getByAltText("Drive.log");
    expect(logo).toBeInTheDocument();
  });

  it("renders all nav links with correct hrefs", () => {
    renderHeader();
    const links = [
      { text: "概要", href: "#about" },
      { text: "機能", href: "#features" },
      { text: "料金", href: "#pricing" },
      { text: "ダウンロード", href: "#download" },
    ];

    links.forEach(({ href }) => {
      const link = screen.getByRole("link", {
        name: (content, element) => {
          return element.getAttribute("href") === href;
        },
      });
      expect(link).toBeInTheDocument();
    });
  });

  it("hamburger button has correct aria attributes", () => {
    renderHeader();
    const hamburger = screen.getByLabelText("Toggle navigation menu");
    expect(hamburger).toBeInTheDocument();
    expect(hamburger).toHaveAttribute("aria-expanded", "false");
    expect(hamburger).toHaveAttribute("aria-controls", "mobile-nav");
  });

  it("toggles menu state when hamburger is clicked", () => {
    renderHeader();
    const hamburger = screen.getByLabelText("Toggle navigation menu");

    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes menu when a nav link is clicked", () => {
    renderHeader();
    const hamburger = screen.getByLabelText("Toggle navigation menu");

    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute("aria-expanded", "true");

    const aboutLink = screen.getByRole("link", { name: "概要" });
    fireEvent.click(aboutLink);

    expect(hamburger).toHaveAttribute("aria-expanded", "false");
  });

  it("applies scrolled class when window is scrolled", () => {
    renderHeader();
    const header = screen.getByRole("banner");

    expect(header).not.toHaveClass("scrolled");

    fireEvent.scroll(window, { target: { scrollY: 100 } });

    expect(header.className).toContain("scrolled");
  });
});
