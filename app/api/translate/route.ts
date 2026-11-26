/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { text, targetLang = 'en' } = await req.json();
        
        // Use a more robust regex for code blocks, and we'll use a placeholder object
        const placeholders = new Map<string, string>();
        let counter = 0;

        let processedText = text;

        // 1. Extract code blocks with backticks
        processedText = processedText.replace(/```[\s\S]*?```/g, (match: string) => {
            const key = `___CODE_BLOCK_${counter++}___`;
            placeholders.set(key, match);
            return `\n\n${key}\n\n`;
        });

        // 2. Extract inline code with backticks
        processedText = processedText.replace(/`[^`\n]+`/g, (match: string) => {
            const key = `___INLINE_CODE_${counter++}___`;
            placeholders.set(key, match);
            return ` ${key} `;
        });

        // 3. Extract pure HTML tags / React components (like <aside> or <img>) 
        // to prevent Google Translate from breaking them
        processedText = processedText.replace(/<[^>]+>/g, (match: string) => {
            const key = `___HTML_TAG_${counter++}___`;
            placeholders.set(key, match);
            return key;
        });

        const params = new URLSearchParams();
        params.append('q', processedText);
        
        const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=de&tl=${targetLang}&dt=t`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: params.toString(),
        });
        
        if (!response.ok) {
            console.error('Translation failed', response.statusText);
            return NextResponse.json({ error: "Translation failed" }, { status: response.status });
        }
        
        const json = await response.json();
        let translatedText = '';
        if (json && json[0]) {
            translatedText = json[0].map((item: any) => item[0]).join('');
        } else {
            translatedText = processedText;
        }

        // Google Translate might add spaces inside our placeholders. 
        // Lets fix `___ CODE_BLOCK_0 ___` back to `___CODE_BLOCK_0___`
        translatedText = translatedText.replace(/___\s*(CODE_BLOCK\_\d+|INLINE_CODE\_\d+|HTML_TAG\_\d+)\s*___/g, '___$1___');

        // Google Translate drops the space after heading hashes and pads bold markers
        translatedText = translatedText
            .replace(/^(#{1,6})(?=[^#\s])/gm, '$1 ')
            .replace(/\*\*\s+([^*\n]+?)\s+\*\*/g, '**$1**');

        // 4. Restore everything from placeholders
        placeholders.forEach((value, key) => {
            // Because Google Translate might add spaces around it depending on punctuation, do a global replace
            translatedText = translatedText.split(key).join(value);
        });
        
        return NextResponse.json({ translatedText });
    } catch (error) {
        console.error('Translation API error:', error);
        return NextResponse.json({ error: "Translation failed" }, { status: 500 });
    }
}
