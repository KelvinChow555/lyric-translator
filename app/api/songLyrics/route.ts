// the lyrics for one song: Sanj's SongSearch calls /api/songLyrics?id=123 when a result is clicked
// returns the Song with plainLyrics and syncedLyrics filled in (Sanj's getSong, cached for days)
import { getSong, searchSongs } from "@/lib/lcrlib";
import type { Song } from "@/types";

// LRCLIB often has several copies of the same song, and some copies have no timestamps.
// If the picked copy has none, use a timed copy of the same song (same title and artist,
// closest length) so the lyrics can follow the music.
async function findTimedCopy(song: Song): Promise<Song | null> {
    const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
    const copies = (await searchSongs(`${song.artist} ${song.title}`))
        .filter((s) => s.synced && same(s.title, song.title) && same(s.artist, song.artist))
        .sort((a, b) => Math.abs(a.duration - song.duration) - Math.abs(b.duration - song.duration));
    return copies.length > 0 ? getSong(String(copies[0].id)) : null;
}

export async function GET(request: Request) {
    const id = new URL(request.url).searchParams.get("id")?.trim();

    if (!id || !/^\d+$/.test(id)) {
        return Response.json({ error: "Missing song id" }, { status: 400 });
    }

    try {
        const song = await getSong(id);
        if (!song.syncedLyrics) {
            const timed = await findTimedCopy(song).catch(() => null);
            if (timed) {
                return Response.json(timed);
            }
        }
        return Response.json(song);
    } catch {
        return Response.json({ error: "Could not load the lyrics" }, { status: 500 });
    }
}
