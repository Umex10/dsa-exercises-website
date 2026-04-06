"use client";
import React, { useState } from "react";
import { Issue } from "@/lib/parser";
import IssueCard from "./IssueCard";
import StatsBar from "./StatsBar";
import { Search } from "lucide-react";

export default function FilterBar({ issues }: { issues: Issue[] }) {
    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState<string | null>(null);

    const filtered = issues.filter(p => {
        if (search && !p.frontmatter.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (difficulty && p.frontmatter.difficulty !== difficulty) return false;
        return true;
    });

    return (
        <div className="w-full">
            <StatsBar issues={issues} />
            <div className="flex gap-4 items-center my-6">
                <div className="flex bg-slate-800 rounded-md p-2">
                    <Search className="text-slate-400 mr-2" />
                    <input 
                        className="bg-transparent outline-none text-white w-64" 
                        placeholder="Search issues..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    {["Easy", "Medium", "Hard"].map(diff => (
                        <button
                            key={diff}
                            onClick={() => setDifficulty(difficulty === diff ? null : diff)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                                difficulty === diff ? "bg-violet-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                            }`}
                        >
                            {diff}
                        </button>
                    ))}
                </div>
                <div className="ml-auto text-slate-400">
                    Showing {filtered.length} of {issues.length}
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(p => (
                    <IssueCard key={p.slug} issue={p} />
                ))}
            </div>
        </div>
    );
}
