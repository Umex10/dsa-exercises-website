import { gunzipSync } from "node:zlib";
import { Issue, parseMarkdown } from "./parser";

const OWNER = process.env.OWNER || "Umex10";
const REP = process.env.REP || "dsa-exercises";
const BRANCH = process.env.BRANCH || "main";

// The whole solutions repo is downloaded once as a tarball from codeload.github.com.
// Unlike api.github.com this needs no token and has no per-IP rate limit, which matters on
// shared build servers. Images are linked from raw.githubusercontent.com.

export const rawUrl = (path: string) =>
    `https://raw.githubusercontent.com/${OWNER}/${REP}/${BRANCH}/${path
        .split("/")
        .map(encodeURIComponent)
        .join("/")}`;

type RepoFiles = Map<string, Buffer>;

/** Minimal ustar/pax reader: returns repo-relative path -> file contents. */
function untar(tar: Buffer): RepoFiles {
    const files: RepoFiles = new Map();
    let offset = 0;
    let paxPath: string | null = null;

    const str = (start: number, len: number) =>
        tar.toString("utf8", start, start + len).split("\0")[0];

    while (offset + 512 <= tar.length) {
        const name = str(offset, 100);
        if (!name) break; // two empty blocks mark the end
        const size = parseInt(str(offset + 124, 12).trim() || "0", 8);
        const type = str(offset + 156, 1) || "0";
        const prefix = str(offset + 345, 155);
        const body = tar.subarray(offset + 512, offset + 512 + size);

        if (type === "x") {
            const match = /\d+ path=([^\n]+)\n/.exec(body.toString("utf8"));
            paxPath = match ? match[1] : null;
        } else if (type === "0") {
            const full = paxPath ?? (prefix ? `${prefix}/${name}` : name);
            // strip the "<repo>-<branch>/" folder GitHub puts around everything
            files.set(full.split("/").slice(1).join("/"), Buffer.from(body));
            paxPath = null;
        } else if (type !== "g") {
            paxPath = null;
        }
        offset += 512 + Math.ceil(size / 512) * 512;
    }
    return files;
}

let cache: { at: number; files: Promise<RepoFiles> } | null = null;
const MAX_AGE = 60 * 60 * 1000;

function loadRepo(): Promise<RepoFiles> {
    if (cache && Date.now() - cache.at < MAX_AGE) return cache.files;
    const files = (async () => {
        const res = await fetch(
            `https://codeload.github.com/${OWNER}/${REP}/tar.gz/refs/heads/${BRANCH}`,
            { next: { revalidate: 3600 } },
        );
        if (!res.ok) throw new Error(`Downloading ${OWNER}/${REP} failed: ${res.status}`);
        return untar(gunzipSync(Buffer.from(await res.arrayBuffer())));
    })();
    cache = { at: Date.now(), files };
    files.catch(() => (cache = null));
    return files;
}

/** Groups the files of every top-level folder: folder name -> file paths. */
function groupByFolder(files: RepoFiles): Map<string, string[]> {
    const folders = new Map<string, string[]>();
    for (const path of files.keys()) {
        const [folder, ...rest] = path.split("/");
        if (rest.length !== 1) continue; // only files directly inside a folder
        if (!folders.has(folder)) folders.set(folder, []);
        folders.get(folder)!.push(path);
    }
    return folders;
}

function buildIssue(slug: string, paths: string[], files: RepoFiles): Issue | null {
    const md = paths.find((f) => f.toLowerCase().endsWith(".md"));
    // Some solutions only exist as numbered attempts (First-Try.txt, New-Try3.txt); use the latest one.
    const java =
        paths.find((f) => f.toLowerCase().endsWith(".java")) ??
        paths.filter((f) => f.toLowerCase().endsWith(".txt")).sort().at(-1);
    const img = paths.find((f) => /\.(png|jpe?g)$/i.test(f));
    if (!md && !java) return null;

    const text = (p?: string) => (p ? files.get(p)?.toString("utf8") ?? "" : "");
    const parsed = parseMarkdown(text(md), slug);

    return {
        slug,
        frontmatter: parsed.frontmatter,
        content: parsed.content,
        code: text(java),
        imageUrl: img ? rawUrl(img) : undefined,
    };
}

async function safeLoad(): Promise<RepoFiles | null> {
    try {
        return await loadRepo();
    } catch (e) {
        console.error(e);
        return null;
    }
}

export async function fetchAllIssues(): Promise<Issue[]> {
    const files = await safeLoad();
    if (!files) return [];
    return [...groupByFolder(files)]
        .map(([slug, paths]) => buildIssue(slug, paths, files))
        .filter((p): p is Issue => p !== null)
        .sort((a, b) => a.frontmatter.title.localeCompare(b.frontmatter.title));
}

export async function fetchIssueDetails(slug: string): Promise<Issue | null> {
    const files = await safeLoad();
    const paths = files && groupByFolder(files).get(slug);
    return files && paths ? buildIssue(slug, paths, files) : null;
}
