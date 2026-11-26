import matter from "gray-matter";

// Basic frontmatter types
export type IssueFrontmatter = {
    title: string;
    difficulty: "Easy" | "Medium" | "Hard" | "Unknown";
    tags: string[];
    runtime: string;
    memory: string;
    leetcode_url: string;
    approach: string;
    date: string;
};

export type Issue = {
    slug: string;
    frontmatter: IssueFrontmatter;
    content: string;
    code: string;
    imageUrl?: string;
};

// Helper to format folder name into a nice title if title is missing
const formatSlug = (slug: string) => {
    return slug
        .replace(/[-_]/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

export const parseMarkdown = (rawMarkdown: string, slug: string): { frontmatter: IssueFrontmatter; content: string } => {
    // Try to parse gray-matter first
    const { data, content } = matter(rawMarkdown);
    let cleanedContent = content.trim();
    
    let approach = data.approach || "";
    let runtime = data.runtime || "";
    let difficultyStr = data.difficulty || "";
    let memory = data.memory || "";
    let leetcodeUrl = data.leetcode_url || "";
    let dateStr = data.date || "";
    let titleStr = data.title || "";
    let tagsStr = data.tags || "";

    // Remove leading H1 title (e.g. "# Anagram") from the markdown body to avoid duplication in UI
    const titleMatch = cleanedContent.match(/^\s*#\s+(.+)$/m);
    if (titleMatch) {
        if (!titleStr) titleStr = titleMatch[1].trim(); // Fallback to this title if no frontmatter title
        cleanedContent = cleanedContent.replace(titleMatch[0], '');
    }

    const allKeys = ['Notes','Notizen','Text','Ansatz','Approach','Laufzeit','Runtime','Level','Difficulty','Memory','Speicher','URL','Link','Titel','Title','Themen','Tags','Datum','Date'];
    const keysRegexStr = allKeys.join('|');

    // Extract function that removes the matched string from the content
    const extract = (keys: string[]) => {
        // Find "Key: value" until next "Key:", a newline, or end of line/string
        const regex = new RegExp(`\\b(?:${keys.join('|')}):\\s*([\\s\\S]*?)(?=(?:\\s*\\b(?:${keysRegexStr}):)|\\n|$)`, 'i');
        const match = cleanedContent.match(regex);
        if (match) {
            cleanedContent = cleanedContent.replace(match[0], ''); // remove from markdown
            return match[1].trim();
        }
        return undefined;
    };

    // Notion export leftovers: private Notion links are dropped, 'Text' holds the time complexity
    extract(['Notes', 'Notizen']);

    // Extract all metrics sequentially
    approach = approach || extract(['Ansatz', 'Approach']) || "";
    runtime = runtime || extract(['Laufzeit', 'Runtime', 'Text']) || "Unknown";
    difficultyStr = difficultyStr || extract(['Level', 'Difficulty']) || "";
    memory = memory || extract(['Memory', 'Speicher']) || "Unknown";
    leetcodeUrl = leetcodeUrl || extract(['URL', 'Link']) || "#";
    dateStr = dateStr || extract(['Datum', 'Date']) || "";
    titleStr = titleStr || extract(['Titel', 'Title']) || "";
    tagsStr = tagsStr || extract(['Themen', 'Tags']) || "";

    // Secondary fallback for any remaining metrics that were line-by-line
    const extractAndRemove = (regexKey: string, assign: (val: string) => void) => {
        const regex = new RegExp(`^(?:${regexKey}):\\s*(.*)$`, 'im');
        const match = cleanedContent.match(regex);
        if (match) {
            assign(match[1].trim());
            const globalRegex = new RegExp(`^(?:${regexKey}):\\s*(.*)$`, 'gim');
            cleanedContent = cleanedContent.replace(globalRegex, '').trim();
        }
    };

    if (difficultyStr === "") extractAndRemove('Level|Difficulty', val => difficultyStr = val);
    if (runtime === "Unknown") extractAndRemove('Laufzeit|Runtime|Text', val => runtime = val);
    if (memory === "Unknown") extractAndRemove('Memory|Speicher', val => memory = val);
    if (leetcodeUrl === "#") extractAndRemove('URL|Link', val => leetcodeUrl = val);
    if (approach === "") extractAndRemove('Ansatz|Approach', val => approach = val);

    let difficulty: "Easy" | "Medium" | "Hard" | "Unknown" = "Unknown";
    if (difficultyStr) {
        if (/easy/i.test(difficultyStr)) difficulty = "Easy";
        else if (/medium/i.test(difficultyStr)) difficulty = "Medium";
        else if (/hard/i.test(difficultyStr)) difficulty = "Hard";
    }

    const tagsArray = typeof tagsStr === 'string' ? tagsStr.split(',').map(s=>s.trim()).filter(Boolean) : (Array.isArray(tagsStr) ? tagsStr : []);

    // Drop empty note fields left over from the Notion export (e.g. "Nochmal:")
    cleanedContent = cleanedContent.replace(/^\s*(?:\*\*)?(?:Nochmal|Merksatz):(?:\*\*)?\s*$(?!\n\s*\S)/gim, '');
    cleanedContent = cleanedContent.replace(/^Nochmal:\s*$/gim, '');
    cleanedContent = cleanedContent.replace(/^[\s\r\n]+/, '');

    return {
        frontmatter: {
            title: titleStr || formatSlug(slug),
            difficulty,
            tags: tagsArray,
            runtime,
            memory,
            leetcode_url: leetcodeUrl,
            approach,
            date: dateStr,
        },
        content: cleanedContent,
    };
};
