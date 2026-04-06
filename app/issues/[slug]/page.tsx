/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchIssueDetails, fetchAllIssues } from "@/lib/github";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import TranslatedMarkdown from "@/components/TranslatedMarkdown";

export default async function IssuePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);
    
    // Fetch current issue and all issues (for pagination)
    const [issue, allIssues] = await Promise.all([
        fetchIssueDetails(decodedSlug),
        fetchAllIssues()
    ]);
    
    if (!issue) return notFound();

    const currentIndex = allIssues.findIndex(i => i.slug === decodedSlug);
    const prevIssue = currentIndex > 0 ? allIssues[currentIndex - 1] : null;
    const nextIssue = currentIndex !== -1 && currentIndex < allIssues.length - 1 ? allIssues[currentIndex + 1] : null;

    return (
        <main className="min-h-screen bg-[#0E0B16] text-slate-200 py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <Link href="/" className="inline-flex items-center text-violet-400 hover:text-violet-300 mb-8 transition">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to all issues
                </Link>
                
                <header className="border-b border-slate-800 pb-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-4">{issue.frontmatter.title}</h1>
                        <div className="flex flex-wrap gap-4 items-center">
                            <span className={`px-3 py-1 text-sm rounded-full font-semibold bg-slate-800 ${
                                issue.frontmatter.difficulty === "Easy" ? "text-green-400" :
                                issue.frontmatter.difficulty === "Medium" ? "text-yellow-400" : "text-red-400"
                            }`}>
                                {issue.frontmatter.difficulty}
                            </span>
                            
                            <a href={issue.frontmatter.leetcode_url} target="_blank" rel="noopener noreferrer" 
                               className="flex items-center text-slate-400 hover:text-white transition">
                                <ExternalLink className="w-4 h-4 mr-1" /> View on LeetCode
                            </a>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3 shrink-0 self-start md:self-end w-full md:w-auto">
                        {prevIssue && (
                            <Link href={`/issues/${prevIssue.slug}`} className="flex flex-col group p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 border border-slate-800 hover:border-slate-700 transition w-full md:w-48">
                                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold group-hover:text-violet-400 mb-1">Vorherige</span>
                                <span className="flex items-center text-slate-300 font-semibold group-hover:text-white truncate">
                                    <ArrowLeft className="w-4 h-4 mr-2 text-violet-500 shrink-0" />
                                    <span className="truncate">{prevIssue.frontmatter.title}</span>
                                </span>
                            </Link>
                        )}
                        
                        {nextIssue && (
                            <Link href={`/issues/${nextIssue.slug}`} className="flex flex-col items-end text-right group p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 border border-slate-800 hover:border-slate-700 transition w-full md:w-48">
                                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold group-hover:text-violet-400 mb-1">Nächste</span>
                                <span className="flex items-center justify-end text-slate-300 font-semibold group-hover:text-white w-full truncate">
                                    <span className="truncate">{nextIssue.frontmatter.title}</span>
                                    <ArrowRight className="w-4 h-4 ml-2 text-violet-500 shrink-0" />
                                </span>
                            </Link>
                        )}
                    </div>
                </header>

                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="flex-1 min-w-0">
                        {/* Approach Block */}
                        {issue.frontmatter.approach && (
                            <div className="bg-slate-800/40 border border-slate-700/60 rounded-2xl mb-12 shadow-lg overflow-hidden">
                                <div className="p-6 border-l-4 border-l-violet-500 bg-violet-900/10">
                                    <span className="text-violet-400 font-bold uppercase tracking-wider text-[11px] mb-2 block">Ansatz / Approach</span>
                                    <p className="text-slate-300 leading-relaxed">{issue.frontmatter.approach}</p>
                                </div>
                            </div>
                        )}
                        
                        <TranslatedMarkdown initialContent={issue.content} issue={issue} code={issue.code} />
                        
                    </div>
                    
                    {/* Sticky Sidebar */}
                    <aside className="hidden lg:block w-80 shrink-0 space-y-6 sticky top-8">
                        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 shadow-xl backdrop-blur-sm">
                            <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                Leistungsdaten
                            </h3>
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between border-b border-slate-700/50 pb-3 items-center">
                                    <span className="text-slate-400 font-medium">Laufzeit / Runtime</span>
                                    <span className="font-mono text-violet-300 font-semibold bg-violet-900/30 px-2 py-0.5 rounded">{issue.frontmatter.runtime}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-700/50 pb-3 items-center">
                                    <span className="text-slate-400 font-medium">Speicher / Memory</span>
                                    <span className="font-mono text-violet-300 font-semibold bg-violet-900/30 px-2 py-0.5 rounded">{issue.frontmatter.memory}</span>
                                </div>
                                {issue.frontmatter.date && issue.frontmatter.date !== "Unknown date" && (
                                    <div className="flex justify-between pb-1 items-center">
                                        <span className="text-slate-400 font-medium">Datum / Solved</span>
                                        <span className="text-slate-300 font-medium">{issue.frontmatter.date}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}
