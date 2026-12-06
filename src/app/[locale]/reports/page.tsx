import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAllReports } from "@/lib/mdx";
import ReportList from "@/components/ReportList";
import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Reports" });
    return { title: t("title"), description: t("intro"), alternates: pageAlternates(locale, "/reports") };
}

type Props = { params: Promise<{ locale: string }> };

export default async function ReportsPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations("Reports");

    const reports = await getAllReports(locale);

    return (
        <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="mt-4 text-lg text-muted">{t("intro")}</p>

        {reports.length === 0 ? (
            <p className="mt-8 rounded-lg border border-border bg-surface p-6 text-center text-muted">
            {t("empty")}
            </p>
        ) : (
            <ReportList reports={reports} locale={locale} />
        )}
        </section>
    );
}
