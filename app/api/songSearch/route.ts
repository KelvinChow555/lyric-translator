import { NextResponse } from "next/server";
import { searchSongs } from "@/lib/lcrlib";


export async function GET(request :Request) {
    
    const q = new URL(request.url).searchParams.get("q")?.trim();

    if (!q || q.length < 2) {
        return NextResponse.json([]);
    }

    try {
        const songs = await searchSongs(q);
        return NextResponse.json(songs);
    } catch {
        return NextResponse.json({ error: "Could not search songs" }, { status: 500 });
    }
}