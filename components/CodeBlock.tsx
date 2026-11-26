"use client";
import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

export default function CodeBlock({ code, language = "java" }: { code: string, language?: string }) {
    const [html, setHtml] = useState("");

    useEffect(() => {
        if (!code) return;
        codeToHtml(code, {
            lang: language,
            theme: "github-light-default",
        }).then(setHtml);
    }, [code, language]);

    if (!html) {
        return <pre className="overflow-x-auto rounded-md border border-rule bg-white p-5 font-mono text-sm"><code className="language-java">{code}</code></pre>;
    }

    return (
        <div 
            className="overflow-hidden rounded-md border border-rule text-sm *:!m-0 *:!bg-white [&>pre]:overflow-x-auto [&>pre]:!p-5 [&_code]:font-mono"
            dangerouslySetInnerHTML={{ __html: html }} 
        />
    );
}
