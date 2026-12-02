import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { pages } from "@/lib/sections";
import { getAllReports, type ReportMeta } from "@/lib/mdx";
import { SITE_URL } from "@/lib/seo";

// Date de dernière mise à jour des pages fixes (à changer quand leur contenu change)
const PAGES_UPDATED = new Date("2026-12-02");

const url = (locale: string, path: string) => `${SITE_URL}/${locale}${path}`;

// Versions de langue d'une adresse (hreflang), avec x-default sur le français
function languages(path: string, locales: readonly string[] = routing.locales) {
  return {
    ...Object.fromEntries(locales.map((l) => [l, url(l, path)])),
    "x-default": url(locales.includes(routing.defaultLocale) ? routing.defaultLocale : locales[0], path),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  // Accueil + sections, dans chaque langue
  const paths = ["", ...pages.map((p) => `/${p.slug}`)];
  for (const path of paths) {
    for (const locale of routing.locales) {
      entries.push({
        url: url(locale, path),
        lastModified: PAGES_UPDATED,
        changeFrequency: path === "/reports" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
        alternates: { languages: languages(path) },
      });
    }
  }

  // Rapports : une adresse par langue où ils existent, reliées entre elles si traduites
  const byLocale = new Map<string, ReportMeta[]>();
  for (const locale of routing.locales) byLocale.set(locale, await getAllReports(locale));

  for (const [locale, reports] of byLocale) {
    for (const r of reports) {
      const path = `/reports/${r.disease}/${r.slug}`;
      const available = routing.locales.filter((l) =>
        byLocale.get(l)?.some((o) => o.disease === r.disease && o.slug === r.slug)
      );
      const date = new Date(r.date);
      entries.push({
        url: url(locale, path),
        lastModified: isNaN(date.getTime()) ? undefined : date,
        changeFrequency: "yearly",
        priority: 0.6,
        ...(available.length > 1 ? { alternates: { languages: languages(path, available) } } : {}),
      });
    }
  }

  return entries;
}
