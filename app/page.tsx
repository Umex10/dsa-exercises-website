import { fetchAllIssues } from "@/lib/github";
import FilterBar from "@/components/FilterBar";

export const revalidate = 3600;

export default async function Home() {
    const issues = await fetchAllIssues();
    const count = (d: string) => issues.filter((i) => i.frontmatter.difficulty === d).length;
    const levels = [
        { name: "Easy", n: count("Easy"), color: "bg-easy" },
        { name: "Medium", n: count("Medium"), color: "bg-medium" },
        { name: "Hard", n: count("Hard"), color: "bg-hard" },
        { name: "Not rated yet", n: count("Unknown"), color: "bg-rule" },
    ].filter((l) => l.n > 0);

    return (
        <main className="flex-1">
            <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
                <header className="max-w-2xl">
                    <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                        {issues.length > 0 ? issues.length : "My"} LeetCode problems, solved in Java
                    </h1>
                    <p className="mt-5 text-lg leading-relaxed text-muted">
                        Every problem I have worked through, with the idea behind the solution,
                        its time and space complexity, and the code. The notes are in German;
                        each problem page can switch to English.
                    </p>
                    <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                        <a className="underline decoration-rule underline-offset-4 hover:decoration-ink" href="https://github.com/Umex10/dsa-exercises">Solutions repository</a>
                        <a className="underline decoration-rule underline-offset-4 hover:decoration-ink" href="https://github.com/Umex10/dsa-exercises-website">Source of this site</a>
                        <a className="underline decoration-rule underline-offset-4 hover:decoration-ink" href="https://github.com/Umex10">GitHub profile</a>
                    </p>
                </header>

                {issues.length > 0 && (
                    <section aria-label="Difficulty breakdown" className="mt-12">
                        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-rule">
                            {levels.map((l) =>
                                l.n > 0 ? (
                                    <div key={l.name} className={l.color} style={{ width: `${(l.n / issues.length) * 100}%` }} />
                                ) : null,
                            )}
                        </div>
                        <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                            {levels.map((l) => (
                                <div key={l.name} className="flex items-center gap-2">
                                    <span className={`h-2.5 w-2.5 rounded-full ${l.color}`} aria-hidden />
                                    <dt className="text-muted">{l.name}</dt>
                                    <dd className="font-semibold tabular-nums">{l.n}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}

                {issues.length === 0 ? (
                    <p className="mt-16 rounded-md border border-rule bg-white p-6 text-muted">
                        The problem list could not be loaded from GitHub right now. Try again in a few minutes,
                        or browse the solutions directly in the{" "}
                        <a className="text-ink underline" href="https://github.com/Umex10/dsa-exercises">repository</a>.
                    </p>
                ) : (
                    <FilterBar issues={issues} />
                )}
            </div>
        </main>
    );
}
