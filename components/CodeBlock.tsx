"use client";
import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

export default function CodeBlock({ code, language = "java" }: { code: string, language?: string }) {
    const [html, setHtml] = useState("");

    useEffect(() => {
        if (!code) return;
        codeToHtml(code, {
            lang: language,
            theme: "github-dark",
        }).then(setHtml);
    }, [code, language]);

    if (!html) {
        return <pre className="p-4 bg-slate-800 text-white rounded-xl overflow-x-auto"><code className="language-java">{code}</code></pre>;
    }

    return (
        <div 
            className="rounded-xl overflow-hidden border border-slate-700 *:!m-0 *:!bg-slate-800/80 [&>pre]:!p-6 text-sm"
            dangerouslySetInnerHTML={{ __html: html }} 
        />
    );
}
