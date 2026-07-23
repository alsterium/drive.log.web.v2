import { describe, expect, it } from "vitest";
import { getTranslations, privacyTranslations, termsTranslations } from "@/app/_lib/translations";
import type { Translations } from "@/app/_types";

describe("translations", () => {
  describe("getTranslations", () => {
    it("returns ja translations", () => {
      const t: Translations = getTranslations("ja");
      expect(t).toBeDefined();
    });

    it("returns en translations", () => {
      const t: Translations = getTranslations("en");
      expect(t).toBeDefined();
    });

    it("ja nav.about is 概要", () => {
      expect(getTranslations("ja").nav.about).toBe("概要");
    });

    it("en nav.about is About", () => {
      expect(getTranslations("en").nav.about).toBe("About");
    });
  });

  describe("structure validation", () => {
    const langs = ["ja", "en"] as const;

    langs.forEach((lang) => {
      it(`${lang}: coreFeatures has 3 entries`, () => {
        expect(getTranslations(lang).coreFeatures.features).toHaveLength(3);
      });

      it(`${lang}: featureShowcase has 7 entries`, () => {
        expect(getTranslations(lang).featureShowcase.features).toHaveLength(7);
      });

      it(`${lang}: pricing has 2 plans`, () => {
        expect(getTranslations(lang).pricing.plans).toHaveLength(2);
      });

      it(`${lang}: all top-level keys exist`, () => {
        const t = getTranslations(lang);
        expect(t.nav).toBeDefined();
        expect(t.hero).toBeDefined();
        expect(t.coreFeatures).toBeDefined();
        expect(t.featureShowcase).toBeDefined();
        expect(t.screenshots).toBeDefined();
        expect(t.pricing).toBeDefined();
        expect(t.downloadCta).toBeDefined();
        expect(t.footer).toBeDefined();
      });

      it(`${lang}: coreFeatures bullets are non-empty arrays`, () => {
        const features = getTranslations(lang).coreFeatures.features;
        features.forEach((f: { title: string; description: string; bullets: string[] }) => {
          expect(f.bullets.length).toBeGreaterThan(0);
        });
      });

      it(`${lang}: featureShowcase imageIndexes values are valid`, () => {
        const features = getTranslations(lang).featureShowcase.features;
        features.forEach((f: { title: string; description: string; imageIndexes: number[] }) => {
          expect(f.imageIndexes.length).toBeGreaterThan(0);
          expect(
            f.imageIndexes.every((imageIndex) => Number.isInteger(imageIndex) && imageIndex >= 0),
          ).toBe(true);
        });
      });
    });
  });

  describe("privacyTranslations", () => {
    it("ja: sections are non-empty", () => {
      expect(privacyTranslations.ja.sections.length).toBeGreaterThan(0);
    });

    it("en: sections are non-empty", () => {
      expect(privacyTranslations.en.sections.length).toBeGreaterThan(0);
    });

    it("ja: title is correct", () => {
      expect(privacyTranslations.ja.title).toBe("プライバシーポリシー");
    });

    it("en: title is correct", () => {
      expect(privacyTranslations.en.title).toBe("Privacy Policy");
    });
  });

  describe("termsTranslations", () => {
    it("ja: sections are non-empty", () => {
      expect(termsTranslations.ja.sections.length).toBeGreaterThan(0);
    });

    it("en: sections are non-empty", () => {
      expect(termsTranslations.en.sections.length).toBeGreaterThan(0);
    });

    it("ja: title is correct", () => {
      expect(termsTranslations.ja.title).toBe("利用規約");
    });

    it("en: title is correct", () => {
      expect(termsTranslations.en.title).toBe("Terms of Service");
    });
  });
});
