import { cacheLife } from "next/cache";
import { Song } from "@/app/interfaces/Song";

const BASE = "https://lrclib.net/api";
const HEADERS = { "User-Agent": "SongTranslator v0.1 (https://github.com/CS303-Final-Project-)" };


// what Lrclib sends back to us
type LrclibTrack = {
  id: number;
  trackName: string;
  artistName: string;
  albumName: string;
  duration: number;
  instrumental: boolean;
  plainLyrics: string | null;
  syncedLyrics: string | null;
};

async function fetchJson(url: string, options: RequestInit = {}) {
    const res = await fetch(url, { ...options, headers: HEADERS });
    if (!res.ok) {
        throw new Error(`LRCLIB error ${res.status}`);
    }
    return res.json();
}

export async function searchSongs(q: string): Promise<Song[]> {
    const data: LrclibTrack[] = await fetchJson(`${BASE}/search?q=${encodeURIComponent(q)}`, { cache: "no-store" });

    return data
        .filter((t) => !t.instrumental && t.plainLyrics)
        .map((t) => ({id: t.id,
            title: t.trackName,
            artist: t.artistName,
            album: t.albumName,
            duration: t.duration,
            synced: Boolean(t.syncedLyrics),
        }));
}

export async function getSong(id: string): Promise<Song> {
    "use cache";
    cacheLife("days");

    const t: LrclibTrack = await fetchJson(`${BASE}/get/${id}`);
    return { id: t.id,
        title: t.trackName,
        artist: t.artistName,
        album: t.albumName,
        duration: t.duration,
        synced: Boolean(t.syncedLyrics),
        plainLyrics: t.plainLyrics ?? undefined,
        syncedLyrics: t.syncedLyrics ?? undefined, };
}





