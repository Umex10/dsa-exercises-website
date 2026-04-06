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
    
    // Parse plain text attributes from content
    const extractTextValue = (key: string): string | undefined => {
        const regex = new RegExp(`^${key}:\\s*(.*)$`, 'im');
        const match = rawMarkdown.match(regex); // Using rawMarkdown directly in case frontmatter parser messed up
        return match ? match[1].trim() : undefined;
    };
    
    const difficultyStr = data.difficulty || extractTextValue('Level') || extractTextValue('Difficulty');
    let difficulty: "Easy" | "Medium" | "Hard" | "Unknown" = "Unknown";
    
    if (difficultyStr) {
        if (/easy/i.test(difficultyStr)) difficulty = "Easy";
        else if (/medium/i.test(difficultyStr)) difficulty = "Medium";
        else if (/hard/i.test(difficultyStr)) difficulty = "Hard";
    }

    const titleStr = data.title || extractTextValue('Titel') || extractTextValue('Title');
    const tagsStr = data.tags || extractTextValue('Themen') || extractTextValue('Tags');
    const tagsArray = typeof tagsStr === 'string' ? tagsStr.split(',').map(s=>s.trim()).filter(Boolean) : (Array.isArray(tagsStr) ? tagsStr : []);

    return {
        frontmatter: {
            title: titleStr || formatSlug(slug),
            difficulty,
            tags: tagsArray,
            runtime: data.runtime || extractTextValue('Laufzeit') || extractTextValue('Runtime') || "Unknown",
            memory: data.memory || extractTextValue('Memory') || extractTextValue('Speicher') || "Unknown",
            leetcode_url: data.leetcode_url || extractTextValue('URL') || extractTextValue('Link') || "#",
            approach: data.approach || extractTextValue('Ansatz') || extractTextValue('Approach') || "",
            date: data.date || extractTextValue('Datum') || extractTextValue('Date') || "",
        },
        content,
    };
};
