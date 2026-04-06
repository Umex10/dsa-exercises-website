import React from "react";
import { Issue } from "@/lib/parser";
import Link from "next/link";
import { Clock, Cpu, Calendar } from "lucide-react";

export default function IssueCard({ issue }: { issue: Issue }) {
    const { title, difficulty, tags, runtime, memory, date } = issue.frontmatter;
    
    let diffColor = "text-slate-400 bg-slate-400/10";
    if (difficulty === "Easy") diffColor = "text-green-400 bg-green-400/10";
    if (difficulty === "Medium") diffColor = "text-yellow-400 bg-yellow-400/10";
    if (difficulty === "Hard") diffColor = "text-red-400 bg-red-400/10";

    return (
        <Link href={`/issues/${encodeURIComponent(issue.slug)}`}>
            <div className="bg-slate-800/50 hover:bg-slate-800 border-slate-700/50 hover:border-violet-500/50 border rounded-xl p-5 transition-all cursor-pointer group hover:-translate-y-1 h-full flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-bold text-white group-hover:text-violet-400 leading-tight pr-4">{title}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full font-semibold whitespace-nowrap ${diffColor}`}>
                            {difficulty}
                        </span>
                    </div>
                    {tags && tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {tags.map((t: string) => (
                                <span key={t} className="text-xs px-2 py-1 bg-slate-700 rounded-md text-slate-300">
                                    {t}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
                
                <div className="flex justify-between items-end mt-5 border-t border-slate-700 pt-4">
                    <div className="flex flex-col gap-2.5">
                        {runtime && runtime !== "Unknown" && (
                            <div className="flex items-center text-slate-200 text-sm font-medium">
                                <Clock className="w-5 h-5 mr-2.5 text-violet-400" />
                                {runtime}
                            </div>
                        )}
                        {memory && memory !== "Unknown" && (
                            <div className="flex items-center text-slate-200 text-sm font-medium">
                                <Cpu className="w-5 h-5 mr-2.5 text-violet-400" />
                                {memory}
                            </div>
                        )}
                        {(!runtime || runtime === "Unknown") && (!memory || memory === "Unknown") && (
                            <span className="text-sm text-slate-500 italic">Stats pending</span>
                        )}
                    </div>
                    {date && date !== "Unknown date" && (
                        <div className="flex items-center text-xs text-slate-500 mb-0.5">
                            <Calendar className="w-3.5 h-3.5 mr-1.5" />
                            {date}
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}
