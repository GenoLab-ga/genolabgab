import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["fr", "en"],
    defaultLocale: "fr",
    // Pas d'en-tête HTTP "Link" hreflang : son x-default pointe vers l'URL sans
    // préfixe (/arboviruses…), qui redirige en 307. Les hreflang sont déjà
    // déclarés dans les metadata (pageAlternates) et le sitemap.
    alternateLinks: false,
});
