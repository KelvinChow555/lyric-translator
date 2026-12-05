// the lyrics for one song: Sanj's SongSearch calls /api/songLyrics?id=123 when a result is clicked
// returns the Song with plainLyrics and syncedLyrics filled in (Sanj's getSong, cached for days)
import { getSong } from "@/lib/lcrlib";

export async function GET(request: Request) {
    const id = new URL(request.url).searchParams.get("id")?.trim();

    if (!id || !/^\d+$/.test(id)) {
        return Response.json({ error: "Missing song id" }, { status: 400 });
    }

    try {
        const song = await getSong(id);
        return Response.json(song);
    } catch {
        return Response.json({ error: "Could not load the lyrics" }, { status: 500 });
    }
}
