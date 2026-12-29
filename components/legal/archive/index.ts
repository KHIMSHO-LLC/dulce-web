import type { AppLocale } from "@/i18n/routing";
import type { LegalDoc } from "@/lib/legalVersions";
import { PrivacyDe20261225 } from "./PrivacyDe20261225";
import { PrivacyEn20261225 } from "./PrivacyEn20261225";
import { PrivacyEs20261225 } from "./PrivacyEs20261225";
import { PrivacyFr20261225 } from "./PrivacyFr20261225";
import { PrivacyIt20261225 } from "./PrivacyIt20261225";
import { PrivacyDe20261215 } from "./PrivacyDe20261215";
import { PrivacyEn20261215 } from "./PrivacyEn20261215";
import { PrivacyEs20261215 } from "./PrivacyEs20261215";
import { PrivacyFr20261215 } from "./PrivacyFr20261215";
import { PrivacyIt20261215 } from "./PrivacyIt20261215";
import { PrivacyDe20261212 } from "./PrivacyDe20261212";
import { PrivacyEn20261212 } from "./PrivacyEn20261212";
import { PrivacyEs20261212 } from "./PrivacyEs20261212";
import { PrivacyFr20261212 } from "./PrivacyFr20261212";
import { PrivacyIt20261212 } from "./PrivacyIt20261212";
import { PrivacyDe20261211 } from "./PrivacyDe20261211";
import { PrivacyEn20261211 } from "./PrivacyEn20261211";
import { PrivacyEs20261211 } from "./PrivacyEs20261211";
import { PrivacyFr20261211 } from "./PrivacyFr20261211";
import { PrivacyIt20261211 } from "./PrivacyIt20261211";
import { PrivacyDe20261201 } from "./PrivacyDe20261201";
import { PrivacyEn20261201 } from "./PrivacyEn20261201";
import { PrivacyEs20261201 } from "./PrivacyEs20261201";
import { PrivacyFr20261201 } from "./PrivacyFr20261201";
import { PrivacyIt20261201 } from "./PrivacyIt20261201";
import { PrivacyDe20261129 } from "./PrivacyDe20261129";
import { PrivacyEn20261129 } from "./PrivacyEn20261129";
import { PrivacyEs20261129 } from "./PrivacyEs20261129";
import { PrivacyFr20261129 } from "./PrivacyFr20261129";
import { PrivacyIt20261129 } from "./PrivacyIt20261129";
import { PrivacyDe20261127 } from "./PrivacyDe20261127";
import { PrivacyEn20261127 } from "./PrivacyEn20261127";
import { PrivacyEs20261127 } from "./PrivacyEs20261127";
import { PrivacyFr20261127 } from "./PrivacyFr20261127";
import { PrivacyIt20261127 } from "./PrivacyIt20261127";
import { PrivacyDe20261126 } from "./PrivacyDe20261126";
import { PrivacyEn20261126 } from "./PrivacyEn20261126";
import { PrivacyEs20261126 } from "./PrivacyEs20261126";
import { PrivacyFr20261126 } from "./PrivacyFr20261126";
import { PrivacyIt20261126 } from "./PrivacyIt20261126";
import { PrivacyDe20261125 } from "./PrivacyDe20261125";
import { PrivacyEn20261125 } from "./PrivacyEn20261125";
import { PrivacyEs20261125 } from "./PrivacyEs20261125";
import { PrivacyFr20261125 } from "./PrivacyFr20261125";
import { PrivacyIt20261125 } from "./PrivacyIt20261125";
import { PrivacyDe20261124 } from "./PrivacyDe20261124";
import { PrivacyEn20261124 } from "./PrivacyEn20261124";
import { PrivacyEs20261124 } from "./PrivacyEs20261124";
import { PrivacyFr20261124 } from "./PrivacyFr20261124";
import { PrivacyIt20261124 } from "./PrivacyIt20261124";
import { PrivacyDe20261116 } from "./PrivacyDe20261116";
import { PrivacyEn20261116 } from "./PrivacyEn20261116";
import { PrivacyEs20261116 } from "./PrivacyEs20261116";
import { PrivacyFr20261116 } from "./PrivacyFr20261116";
import { PrivacyIt20261116 } from "./PrivacyIt20261116";
import { TermsDe20261116 } from "./TermsDe20261116";
import { TermsEn20261116 } from "./TermsEn20261116";
import { TermsEs20261116 } from "./TermsEs20261116";
import { TermsFr20261116 } from "./TermsFr20261116";
import { TermsIt20261116 } from "./TermsIt20261116";
import { PrivacyDe20261110 } from "./PrivacyDe20261110";
import { PrivacyEn20261110 } from "./PrivacyEn20261110";
import { PrivacyEs20261110 } from "./PrivacyEs20261110";
import { PrivacyFr20261110 } from "./PrivacyFr20261110";
import { PrivacyIt20261110 } from "./PrivacyIt20261110";
import { TermsDe20261105 } from "./TermsDe20261105";
import { TermsEn20261105 } from "./TermsEn20261105";
import { TermsEs20261105 } from "./TermsEs20261105";
import { TermsFr20261105 } from "./TermsFr20261105";
import { TermsIt20261105 } from "./TermsIt20261105";

/**
 * Earlier versions of the legal texts, copied unchanged from what was live (git `main`), so the
 * "Previous version" link in the change box works. Add a folder entry here and in
 * lib/legalVersions.ts each time a new version is published.
 */
type Doc = () => React.JSX.Element;
type ByLocale = Partial<Record<AppLocale, Doc>> & { en: Doc };

export const ARCHIVED: Record<LegalDoc, Record<string, ByLocale>> = {
  privacy: {
    "2026-12-25": {
      es: PrivacyEs20261225,
      en: PrivacyEn20261225,
      de: PrivacyDe20261225,
      fr: PrivacyFr20261225,
      it: PrivacyIt20261225,
    },
    "2026-12-15": {
      es: PrivacyEs20261215,
      en: PrivacyEn20261215,
      de: PrivacyDe20261215,
      fr: PrivacyFr20261215,
      it: PrivacyIt20261215,
    },
    "2026-12-12": {
      es: PrivacyEs20261212,
      en: PrivacyEn20261212,
      de: PrivacyDe20261212,
      fr: PrivacyFr20261212,
      it: PrivacyIt20261212,
    },
    "2026-12-11": {
      es: PrivacyEs20261211,
      en: PrivacyEn20261211,
      de: PrivacyDe20261211,
      fr: PrivacyFr20261211,
      it: PrivacyIt20261211,
    },
    "2026-12-01": {
      es: PrivacyEs20261201,
      en: PrivacyEn20261201,
      de: PrivacyDe20261201,
      fr: PrivacyFr20261201,
      it: PrivacyIt20261201,
    },
    "2026-11-29": {
      es: PrivacyEs20261129,
      en: PrivacyEn20261129,
      de: PrivacyDe20261129,
      fr: PrivacyFr20261129,
      it: PrivacyIt20261129,
    },
    "2026-11-27": {
      es: PrivacyEs20261127,
      en: PrivacyEn20261127,
      de: PrivacyDe20261127,
      fr: PrivacyFr20261127,
      it: PrivacyIt20261127,
    },
    "2026-11-26": {
      es: PrivacyEs20261126,
      en: PrivacyEn20261126,
      de: PrivacyDe20261126,
      fr: PrivacyFr20261126,
      it: PrivacyIt20261126,
    },
    "2026-11-25": {
      es: PrivacyEs20261125,
      en: PrivacyEn20261125,
      de: PrivacyDe20261125,
      fr: PrivacyFr20261125,
      it: PrivacyIt20261125,
    },
    "2026-11-24": {
      es: PrivacyEs20261124,
      en: PrivacyEn20261124,
      de: PrivacyDe20261124,
      fr: PrivacyFr20261124,
      it: PrivacyIt20261124,
    },
    "2026-11-16": {
      es: PrivacyEs20261116,
      en: PrivacyEn20261116,
      de: PrivacyDe20261116,
      fr: PrivacyFr20261116,
      it: PrivacyIt20261116,
    },
    "2026-11-10": {
      es: PrivacyEs20261110,
      en: PrivacyEn20261110,
      de: PrivacyDe20261110,
      fr: PrivacyFr20261110,
      it: PrivacyIt20261110,
    },
  },
  terms: {
    "2026-11-16": {
      es: TermsEs20261116,
      en: TermsEn20261116,
      de: TermsDe20261116,
      fr: TermsFr20261116,
      it: TermsIt20261116,
    },
    "2026-11-05": {
      es: TermsEs20261105,
      en: TermsEn20261105,
      de: TermsDe20261105,
      fr: TermsFr20261105,
      it: TermsIt20261105,
    },
  },
};
