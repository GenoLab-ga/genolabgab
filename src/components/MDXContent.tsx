import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

// remark-gfm : tableaux, listes de tâches, barré et liens automatiques (GitHub Flavored Markdown)
export default function MDXContent({ source }: { source: string }) {
    return (
        <div className="prose prose-slate max-w-none prose-headings:tracking-tight prose-a:text-primary">
        <MDXRemote source={source} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>
    );
}
