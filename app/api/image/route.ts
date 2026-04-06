import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");
    const file = searchParams.get("file");

    if (!slug || !file) {
        return new NextResponse("Missing parameters", { status: 400 });
    }

    const OWNER = process.env.OWNER || "Umex10";
    const REP = process.env.REP || "dsa-exercises";
    const TK = process.env.TK;

    const headers: HeadersInit = {
        "Accept": "application/vnd.github.v3.raw",
    };
    if (TK) {
        headers["Authorization"] = `Bearer ${TK}`;
    }

    const fetchUrl = `https://api.github.com/repos/${OWNER}/${REP}/contents/${encodeURIComponent(slug)}/${encodeURIComponent(file)}`;
    
    try {
        const res = await fetch(fetchUrl, { headers });
        
        if (!res.ok) {
            console.error(`Failed to proxy image: ${res.statusText}`);
            return new NextResponse("Failed to fetch image", { status: res.status });
        }
        
        const arrayBuffer = await res.arrayBuffer();
        const contentType = file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg') ? 'image/jpeg' : 'image/png';
        
        return new NextResponse(arrayBuffer, {
            headers: {
                "Content-Type": contentType,
                "Cache-Control": "public, max-age=86400",
            },
        });
    } catch (e) {
        console.error(e);
        return new NextResponse("Internal server error fetching image", { status: 500 });
    }
}
