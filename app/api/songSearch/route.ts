import { NextResponse } from "next/server";
import { searchSongs } from "@/lib/lcrlib";


export async function GET(request :Request) {
    
    const q = new URL(request.url).searchParams.get("q")?.trim();

    if (!q || q.length < 2) {           //no search or less than 2 char returns an empty list
        return NextResponse.json([]);
    }

    try {
        //searches lcrlib through our helper function and sends the songs back
        const songs = await searchSongs(q);
        return NextResponse.json(songs);
    } catch {
        return NextResponse.json({ error: "Could not search songs" }, { status: 500 });  
    }
}