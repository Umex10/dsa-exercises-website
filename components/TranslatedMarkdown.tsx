/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import CodeBlock from "@/components/CodeBlock";
import { Languages, Loader2 } from "lucide-react";

export default function TranslatedMarkdown({ initialContent, issue, code }: { initialContent: string, issue: any, code?: string }) {
    const [content, setContent] = useState(initialContent);
    const [translatedContent, setTranslatedContent] = useState<string | null>(null);
    const [currentLang, setCurrentLang] = useState<"de" | "en">("de");
    const [isTranslating, setIsTranslating] = useState(false);

    const toggleTranslation = async () => {
        if (currentLang === "en") {
            setContent(initialContent);
            setCurrentLang("de");
            return;
        }

        if (translatedContent) {
            setContent(translatedContent);
            setCurrentLang("en");
            return;
        }

        setIsTranslating(true);
        try {
            const res = await fetch("/api/translate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: initialContent, targetLang: "en" })
            });
            const data = await res.json();
            if (data.translatedText) {
                setTranslatedContent(data.translatedText);
                setContent(data.translatedText);
                setCurrentLang("en");
            } else {
                alert("Translation returned empty text.");
            }
        } catch (e) {
            console.error(e);
            alert("Translation failed.");
        } finally {
            setIsTranslating(false);
        }
    };

    return (
        <div className="relative">
            <div className="absolute -top-12 right-0 z-10">
                <button 
                    onClick={toggleTranslation} 
                    disabled={isTranslating}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-800/80 hover:bg-violet-600/90 border border-slate-700/50 hover:border-violet-500/50 disabled:opacity-50 text-slate-300 hover:text-white rounded-full transition-all font-medium backdrop-blur-sm"
                >
                    {isTranslating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Languages className="w-3.5 h-3.5" />}
                    {isTranslating 
                        ? "Translating..." 
                        : currentLang === "de" ? "English" : "Deutsch"}
                </button>
            </div>
            
            <div className="prose prose-invert prose-violet max-w-none">
                <ReactMarkdown
                    rehypePlugins={[rehypeRaw]}
                    components={{
                        img: ({ node, ...props }: any) => {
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
                    {content}
                </ReactMarkdown>
                
                {/* If code exists in separate file but not embedded in markdown, show it */}
                {code && code.trim() && !content.includes("```") && (
                    <div className="mt-8">
                        <h2 className="text-2xl font-bold text-violet-300 mt-12 mb-6 border-b border-slate-800 pb-2">Solution Code</h2>
                        <CodeBlock code={code} language="java" />
                    </div>
                )}
            </div>
        </div>
    );
}
