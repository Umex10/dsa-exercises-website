import { Issue } from "@/lib/parser";

export default function StatsBar({ issues }: { issues: Issue[] }) {
    const easy = issues.filter(p => p.frontmatter.difficulty === "Easy").length;
    const medium = issues.filter(p => p.frontmatter.difficulty === "Medium").length;
    const hard = issues.filter(p => p.frontmatter.difficulty === "Hard").length;
    
    return (
        <div className="flex items-center gap-6 bg-slate-800/50 p-4 rounded-xl border border-slate-700 mb-8">
            <div className="flex flex-col">
                <span className="text-slate-400 text-sm">Total Solved</span>
                <span className="text-2xl font-bold text-white">{issues.length}</span>
            </div>
            <div className="w-px h-10 bg-slate-700"></div>
            <div className="flex gap-4">
                <div className="flex gap-2 items-center text-green-400">
                    <div className="w-3 h-3 rounded-full bg-green-400"></div> Easy: {easy}
                </div>
                <div className="flex gap-2 items-center text-yellow-400">
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div> Medium: {medium}
                </div>
                <div className="flex gap-2 items-center text-red-400">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div> Hard: {hard}
                </div>
            </div>
        </div>
    );
}
