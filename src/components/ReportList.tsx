import { Link } from "@/i18n/navigation";
import type { ReportMeta } from "@/lib/mdx";

// Couleur de pastille par maladie (même palette que le menu)
const diseaseColors: Record<ReportMeta["disease"], string> = {
    arboviruses: "bg-arbo",
    tuberculosis: "bg-tb",
    malaria: "bg-malaria",
    "antibiotic-resistance": "bg-amr",
};

// Liste de rapports : titre, résumé, date, temps de lecture, jeu de données, tags.
// Partagée par /reports et les pages de section maladie.
export default function ReportList({ reports, locale }: { reports: ReportMeta[]; locale: string }) {
    return (
        <ul className="mt-8 space-y-6">
        {reports.map((report) => (
            <li
            key={`${report.disease}/${report.slug}`}
            className="rounded-lg border border-border bg-white p-6 shadow-sm transition hover:border-primary"
            >
            <div className="flex items-start gap-4">
            <span className={`mt-1 h-3 w-3 flex-shrink-0 rounded-full ${diseaseColors[report.disease]}`} />
            <div className="flex-1">
            <Link
            href={`/reports/${report.disease}/${report.slug}`}
            className="text-xl font-semibold hover:text-primary"
            >
            {report.title}
            </Link>
            <p className="mt-2 text-sm text-muted">{report.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
            <time dateTime={report.date}>{new Date(report.date).toLocaleDateString(locale)}</time>
            <span>·</span>
            <span>{report.readingTime}</span>
            {report.dataset && (
                <>
                <span>·</span>
                <span className="rounded-full bg-surface px-2 py-0.5">{report.dataset}</span>
                </>
            )}
            </div>
            {report.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                {report.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border bg-surface px-3 py-1 text-xs">
                    {tag}
                    </span>
                ))}
                </div>
            )}
            </div>
            </div>
            </li>
        ))}
        </ul>
    );
}
