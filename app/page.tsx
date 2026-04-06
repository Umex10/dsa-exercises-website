import { fetchAllIssues } from "@/lib/github";
import FilterBar from "@/components/FilterBar";

export const revalidate = 60;

export default async function Home() {
    const issues = await fetchAllIssues();
    
    return (
        <main className="min-h-screen bg-[#0E0B16] text-slate-200">
            <div className="max-w-6xl mx-auto px-4 py-16">
                <header className="mb-12">
                    <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-500 mb-6 tracking-tight">
                        DSA Solutions
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                        An archive of my LeetCode solutions — documented, {"'running'"} analysis and short notes to remember in each issue.
                    </p>
                </header>
                
                <FilterBar issues={issues} />
            </div>
        </main>
    );
}
