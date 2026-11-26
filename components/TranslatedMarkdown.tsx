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
        <div>
            <div className="mb-6 flex justify-end">
                <button
                    onClick={toggleTranslation}
                    disabled={isTranslating}
                    className="inline-flex items-center gap-2 rounded-md border border-rule bg-white px-3 py-1.5 text-sm font-medium text-muted hover:border-ink hover:text-ink disabled:opacity-60"
                >
                    {isTranslating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Languages className="h-3.5 w-3.5" />}
                    {isTranslating ? "Translating" : currentLang === "de" ? "Read in English" : "Auf Deutsch lesen"}
                </button>
            </div>

            <div className="max-w-none leading-relaxed">
                <ReactMarkdown
                    rehypePlugins={[rehypeRaw]}
                    components={{
                        img: ({ node, ...props }: any) => {
                            const src = typeof props.src === "string" && props.src.includes("image.png") && issue.imageUrl ? issue.imageUrl : props.src as string;
                            return <img {...props} src={src} alt={(props.alt as string) || "LeetCode result"} className="my-6 w-full rounded-md border border-rule object-contain" />;
                        },
                        aside: ({ node, ...props }) => (
                            <aside className="my-8 flex flex-col gap-3 border-l-2 border-accepted bg-white py-4 pl-5 pr-4" {...props} />
                        ),
                        p: ({ node, ...props }) => <p className="my-4" {...props} />,
                        a: ({ node, ...props }) => <a className="underline decoration-rule underline-offset-4 hover:decoration-ink" {...props} />,
                        ul: ({ node, ...props }) => <ul className="my-4 list-disc space-y-1 pl-6" {...props} />,
                        ol: ({ node, ...props }) => <ol className="my-4 list-decimal space-y-1 pl-6" {...props} />,
                        h1: ({ node, ...props }) => <h2 className="mt-10 mb-4 text-2xl font-semibold" {...props} />,
                        h2: ({ node, ...props }) => <h2 className="mt-10 mb-4 text-xl font-semibold" {...props} />,
                        h3: ({ node, ...props }) => <h3 className="mt-8 mb-3 text-lg font-semibold" {...props} />,
                        pre: ({ node, ...props }: any) => <div className="my-6" {...props} />,
                        code: ({ node, className, children, ...props }: any) => {
                            const match = /language-(\w+)/.exec(className || "");
                            const isInline = !className?.includes("language-");

                            if (!isInline && match) {
                                return <CodeBlock code={String(children).replace(/\n$/, "")} language={match[1]} />;
                            }
                            return <code className={`rounded bg-rule/60 px-1.5 py-0.5 font-mono text-[0.9em] ${className || ""}`} {...props}>{children}</code>;
                        }
                    }}
                >
                    {content}
                </ReactMarkdown>

                {code && code.trim() && !content.includes("```") && (
                    <div className="mt-8">
                        <h2 className="mt-10 mb-4 text-xl font-semibold">Solution</h2>
                        <CodeBlock code={code} language="java" />
                    </div>
                )}
            </div>
        </div>
    );
}
