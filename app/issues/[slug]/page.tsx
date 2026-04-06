/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchIssueDetails } from "@/lib/github";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import TranslatedMarkdown from "@/components/TranslatedMarkdown";

export default async function IssuePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);
    const issue = await fetchIssueDetails(decodedSlug);
    
    if (!issue) return notFound();

    return (
        <main className="min-h-screen bg-[#0E0B16] text-slate-200 py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <Link href="/" className="inline-flex items-center text-violet-400 hover:text-violet-300 mb-8 transition">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to all issues
                </Link>
                
                <header className="border-b border-slate-800 pb-8 mb-12">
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
                </header>

                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="flex-1 min-w-0">
                        <TranslatedMarkdown initialContent={issue.content} issue={issue} />
                    </div>
                    
                    {/* Sticky Sidebar */}
                    <aside className="w-full lg:w-80 shrink-0 space-y-6 sticky top-8">
                        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 shadow-xl">
                            <h3 className="text-lg font-bold text-white mb-5">Running</h3>
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between border-b border-slate-700/50 pb-3">
                                    <span className="text-slate-400">is running</span>
                                    <span className="font-mono text-violet-400 font-semibold">{issue.frontmatter.runtime}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-700/50 pb-3">
                                    <span className="text-slate-400">Memory</span>
                                    <span className="font-mono text-violet-400 font-semibold">{issue.frontmatter.memory}</span>
                                </div>
                                {issue.frontmatter.date && issue.frontmatter.date !== "Unknown date" && (
                                    <div className="flex justify-between pb-1">
                                        <span className="text-slate-400">Solved</span>
                                        <span>{issue.frontmatter.date}</span>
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
