/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchIssueDetails } from "@/lib/github";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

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
                    <div className="flex-1 min-w-0 prose prose-invert prose-violet max-w-none">
                        <ReactMarkdown
                            rehypePlugins={[rehypeRaw]}
                            components={{
                                img: ({ node, ...props }: any) => {
                                    // Replace generic relative images with the proxied imageUrl
                                    const src = typeof props.src === "string" && props.src.includes("image.png") && issue.imageUrl ? issue.imageUrl : props.src as string;
                                    return <img {...props} src={src} alt={(props.alt as string) || "Stat Screenshot"} className="rounded-xl border border-slate-700 my-6 shadow-lg object-contain w-full" />;
                                },
                                aside: ({ node, ...props }) => (
                                    <aside className="bg-violet-900/30 border-l-4 border-violet-500 p-5 rounded-r-xl my-8 flex flex-col gap-3 shadow-lg shadow-violet-900/20 text-violet-200" {...props} />
                                ),
                                h1: ({ node, ...props }) => <h1 className="text-3xl font-extrabold text-white mt-10 mb-6" {...props} />,
                                h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-violet-300 mt-12 mb-6 border-b border-slate-800 pb-2" {...props} />,
                                h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-slate-200 mt-8 mb-4" {...props} />,
                                pre: ({ node, ...props }: any) => <div className="my-6" {...props} />,
                                code: ({ node, className, children, ...props }: any) => {
                                    const match = /language-(\w+)/.exec(className || "");
                                    const isInline = !className?.includes('language-');
                                    
                                    if (!isInline && match) {
                                        return <CodeBlock code={String(children).replace(/\n$/, "")} language={match[1]} />;
                                    }
                                    return <code className={`bg-slate-800 px-1.5 py-0.5 rounded text-violet-300 font-semibold before:hidden after:hidden ${className || ""}`} {...props}>{children}</code>;
                                }
                            }}
                        >
                            {issue.content}
                        </ReactMarkdown>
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
