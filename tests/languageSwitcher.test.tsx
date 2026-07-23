import { render, screen, fireEvent, renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import React from "react";
import { LanguageProvider, useLanguage } from "@/app/_lib/languageContext";
import LanguageSwitcher from "@/app/_components/LanguageSwitcher/LanguageSwitcher";

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value.toString();
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

describe("LanguageContext", () => {
  beforeEach(() => {
    localStorageMock.clear();
    document.documentElement.lang = "";
    vi.clearAllMocks();
  });

  it("provides default language as 'ja'", () => {
    const TestComponent = () => {
      const { lang } = useLanguage();
      return <div>Current: {lang}</div>;
    };

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>,
    );

    expect(screen.getByText("Current: ja")).toBeInTheDocument();
  });

  it("applies a valid language stored in localStorage after mounting", async () => {
    localStorageMock.getItem.mockReturnValue("en");

    const TestComponent = () => {
      const { lang } = useLanguage();
      return <div>Current: {lang}</div>;
    };

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText("Current: en")).toBeInTheDocument();
    });
  });

  it("ignores invalid language in localStorage", () => {
    localStorageMock.getItem.mockReturnValue("fr");

    const TestComponent = () => {
      const { lang } = useLanguage();
      return <div>Current: {lang}</div>;
    };

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>,
    );

    expect(screen.getByText("Current: ja")).toBeInTheDocument();
  });

  it("updates localStorage and document.documentElement when language changes", () => {
    const TestComponent = () => {
      const { setLang } = useLanguage();
      return <button onClick={() => setLang("en")}>Switch</button>;
    };

    render(
      <LanguageProvider>
        <TestComponent />
      </LanguageProvider>,
    );

    fireEvent.click(screen.getByText("Switch"));

    expect(localStorageMock.setItem).toHaveBeenCalledWith("lang", "en");
    expect(document.documentElement.lang).toBe("en");
  });

  it("throws error when useLanguage is used outside provider", () => {
    const consoleSpy = vi.spyOn(console, "error");
    consoleSpy.mockImplementation(() => {});

    expect(() => renderHook(() => useLanguage())).toThrow(
      "useLanguage must be used within a LanguageProvider",
    );

    consoleSpy.mockRestore();
  });
});

describe("LanguageSwitcher", () => {
  it("renders correctly with current language active", () => {
    render(
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>,
    );

    const jaButton = screen.getByRole("button", { name: "Switch to Japanese" });
    const enButton = screen.getByRole("button", { name: "Switch to English" });

    expect(jaButton).toBeInTheDocument();
    expect(enButton).toBeInTheDocument();
    expect(jaButton).toHaveAttribute("aria-pressed", "true");
    expect(enButton).toHaveAttribute("aria-pressed", "false");
  });

  it("toggles language when clicked", () => {
    render(
      <LanguageProvider>
        <LanguageSwitcher />
      </LanguageProvider>,
    );

    const enButton = screen.getByRole("button", { name: "Switch to English" });
    fireEvent.click(enButton);

    const jaButton = screen.getByRole("button", { name: "Switch to Japanese" });
    expect(jaButton).toHaveAttribute("aria-pressed", "false");
    expect(enButton).toHaveAttribute("aria-pressed", "true");
  });
});
