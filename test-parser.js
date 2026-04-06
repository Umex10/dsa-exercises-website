const raw = `# Anagram

Ansatz: Zwei Zeiger
Laufzeit: O(n)

Hier ist das Beispiel.
`;
let cleanedContent = raw;

const match = cleanedContent.match(/^\s*#\s+(.+)$/m);
if (match && match.index === 0) {
    const title = match[1].trim();
    cleanedContent = cleanedContent.replace(match[0], '');
    console.log("Extracted title:", title);
} else {
    // maybe it has spaces before?
    const match2 = cleanedContent.match(/^#\s+(.+)$/m);
    if (match2) {
        cleanedContent = cleanedContent.replace(match2[0], '');
        console.log("Extracted:", match2[1]);
    }
}
console.log("Remaining:", cleanedContent);
