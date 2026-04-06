"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import CodeBlock from "@/components/CodeBlock";
import { Languages, Loader2 } from "lucide-react";

export default function TranslatedMarkdown({ initialContent, issue }: { initialContent: string, issue: any }) {
    const [content, setContent] = useState(initialContent);
    const [translatedContent, setTranslatedContent] = useState<string | null>(null);
    const [currentLang, setCurrentLang] = useState<"de" | "en">("de");
    const [isTranslating, setIsTranslating] = useState(false);

    const toggleTranslation = async () => {
        if (currentLang === "en") {
            // Switch back to German
            setContent(initialContent);
            setCurrentLang("de");
            return;
        }

        // Switch to English
        if (translatedContent) {
            // Already translated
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
                    className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white rounded-lg transition-colors font-medium shadow-lg shadow-violet-900/20"
                >
                    {isTranslating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Languages className="w-4 h-4" />}
                    {isTranslating 
                        ? "Translating..." 
                        : currentLang === "de" ? "Translate to English" : "Switch to German"}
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
            </div>
        </div>
    );
}
