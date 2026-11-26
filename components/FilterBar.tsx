"use client";
import { useState } from "react";
import Link from "next/link";
import { Issue } from "@/lib/parser";
import { Search } from "lucide-react";

const LEVELS = ["Easy", "Medium", "Hard"] as const;

const levelText: Record<string, string> = {
    Easy: "text-easy",
    Medium: "text-medium",
    Hard: "text-hard",
};

const known = (v?: string) => (v && v !== "Unknown" ? v : "");

export default function FilterBar({ issues }: { issues: Issue[] }) {
    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState<string | null>(null);

    const q = search.trim().toLowerCase();
    const filtered = issues.filter((p) => {
        const f = p.frontmatter;
        if (q && !`${f.title} ${f.approach} ${f.tags.join(" ")}`.toLowerCase().includes(q)) return false;
        if (difficulty && f.difficulty !== difficulty) return false;
        return true;
    });

    return (
        <section className="mt-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <label className="flex flex-1 items-center gap-2 rounded-md border border-rule bg-white px-3 py-2 focus-within:border-ink">
                    <Search className="h-4 w-4 text-muted" aria-hidden />
                    <span className="sr-only">Search problems</span>
                    <input
                        className="w-full bg-transparent outline-none placeholder:text-muted"
                        placeholder="Search by name or approach, e.g. two pointers"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>
                <div className="flex gap-1 rounded-md border border-rule bg-white p-1" role="group" aria-label="Filter by difficulty">
                    {LEVELS.map((d) => (
                        <button
                            key={d}
                            onClick={() => setDifficulty(difficulty === d ? null : d)}
                            aria-pressed={difficulty === d}
                            className={`rounded px-3 py-1.5 text-sm font-medium ${
                                difficulty === d ? "bg-ink text-paper" : "text-muted hover:text-ink"
                            }`}
                        >
                            {d}
                        </button>
                    ))}
                </div>
            </div>

            <p className="mt-6 text-sm text-muted" aria-live="polite">
                {filtered.length === issues.length
                    ? `${issues.length} problems`
                    : `${filtered.length} of ${issues.length} problems`}
            </p>

            <table className="mt-3 w-full border-collapse text-left">
                <thead className="hidden border-b border-ink text-sm text-muted sm:table-header-group">
                    <tr>
                        <th className="py-3 pr-4 font-medium">Problem</th>
                        <th className="py-3 pr-4 font-medium">Approach</th>
                        <th className="py-3 pr-4 font-medium">Level</th>
                        <th className="py-3 font-medium">Time</th>
                    </tr>
                </thead>
                <tbody>
                    {filtered.map((p) => {
                        const f = p.frontmatter;
                        return (
                            <tr key={p.slug} className="group block border-b border-rule py-3 sm:table-row sm:py-0">
                                <td className="block sm:table-cell sm:py-3.5 sm:pr-4">
                                    <Link
                                        href={`/issues/${encodeURIComponent(p.slug)}`}
                                        className="font-semibold underline-offset-4 group-hover:underline"
                                    >
                                        {f.title}
                                    </Link>
                                </td>
                                <td className="inline sm:table-cell sm:py-3.5 sm:pr-4 text-muted">
                                    {f.approach || "–"}
                                </td>
                                <td className={`inline sm:table-cell sm:py-3.5 sm:pr-4 font-medium ${levelText[f.difficulty] ?? "text-muted"}`}>
                                    <span className="sm:hidden">, </span>
                                    {f.difficulty === "Unknown" ? "–" : f.difficulty}
                                </td>
                                <td className="hidden sm:table-cell sm:py-3.5 font-mono text-sm">
                                    {known(f.runtime) || "–"}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {filtered.length === 0 && (
                <p className="py-10 text-muted">
                    No problem matches &ldquo;{search}&rdquo;. Try a different word or clear the level filter.
                </p>
            )}
        </section>
    );
}
