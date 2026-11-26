import { fetchIssueDetails, fetchAllIssues } from "@/lib/github";
import { notFound } from "next/navigation";
import Link from "next/link";
import TranslatedMarkdown from "@/components/TranslatedMarkdown";

export const revalidate = 3600;

const levelText: Record<string, string> = {
    Easy: "text-easy",
    Medium: "text-medium",
    Hard: "text-hard",
};

const known = (v?: string) => (v && v !== "Unknown" && v !== "Unknown date" ? v : "");

export async function generateStaticParams() {
    const issues = await fetchAllIssues();
    return issues.map((i) => ({ slug: i.slug }));
}

export default async function IssuePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);

    const [issue, allIssues] = await Promise.all([fetchIssueDetails(decodedSlug), fetchAllIssues()]);
    if (!issue) return notFound();

    const i = allIssues.findIndex((x) => x.slug === decodedSlug);
    const prev = i > 0 ? allIssues[i - 1] : null;
    const next = i !== -1 && i < allIssues.length - 1 ? allIssues[i + 1] : null;
    const f = issue.frontmatter;

    const facts = [
        { term: "Level", value: f.difficulty === "Unknown" ? "" : f.difficulty, className: levelText[f.difficulty] },
        { term: "Approach", value: f.approach },
        { term: "Time", value: known(f.runtime), mono: true },
        { term: "Space", value: known(f.memory), mono: true },
        { term: "Solved", value: known(f.date) },
    ].filter((x) => x.value);

    return (
        <main className="flex-1">
            <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
                <Link href="/" className="text-sm font-medium text-muted hover:text-ink">
                    All problems
                </Link>

                <header className="mt-6 border-b border-ink pb-8">
                    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{f.title}</h1>
                    {f.leetcode_url && f.leetcode_url !== "#" && (
                        <a
                            href={f.leetcode_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-block text-sm font-medium underline decoration-rule underline-offset-4 hover:decoration-ink"
                        >
                            Open the problem on LeetCode
                        </a>
                    )}
                </header>

                <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_16rem]">
                    <div className="min-w-0">
                        <TranslatedMarkdown initialContent={issue.content} issue={issue} code={issue.code} />
                    </div>

                    <aside className="lg:sticky lg:top-8 lg:self-start">
                        <dl className="divide-y divide-rule border-y border-rule text-sm">
                            {facts.map((x) => (
                                <div key={x.term} className="flex justify-between gap-4 py-3">
                                    <dt className="text-muted">{x.term}</dt>
                                    <dd className={`text-right font-medium ${x.mono ? "font-mono" : ""} ${x.className ?? ""}`}>
                                        {x.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </aside>
                </div>

                <nav className="mt-16 flex flex-col justify-between gap-4 border-t border-rule pt-6 text-sm sm:flex-row" aria-label="More problems">
                    {prev ? (
                        <Link href={`/issues/${encodeURIComponent(prev.slug)}`} className="group">
                            <span className="block text-muted">Previous</span>
                            <span className="font-semibold group-hover:underline">{prev.frontmatter.title}</span>
                        </Link>
                    ) : <span />}
                    {next && (
                        <Link href={`/issues/${encodeURIComponent(next.slug)}`} className="group sm:text-right">
                            <span className="block text-muted">Next</span>
                            <span className="font-semibold group-hover:underline">{next.frontmatter.title}</span>
                        </Link>
                    )}
                </nav>
            </div>
        </main>
    );
}
