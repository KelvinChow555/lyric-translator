import { Song } from "@/types";

const API_URL = "https://lrclib.net/api";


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

//json helper function to assist song search and actual lyric fetching
async function fetchJson(url: string, options: RequestInit = {}) {
    const res = await fetch(url,options);
    if (!res.ok) {
        throw new Error(`LRCLIB error ${res.status}`);
    }
    return res.json();
}

//searches the LCRLIB api for songs matching what the user has typed
export async function searchSongs(q: string): Promise<Song[]> {
    const data: LrclibTrack[] = await fetchJson(`https://lrclib.net/api/search?q=${q}`, { cache: "no-store" });

    return data
        .filter((t) => !t.instrumental && t.plainLyrics) //filters out instrumentals/songs with no lyrics
        .map((t) => ({id: t.id,                         //then converts search result into our Song format
            title: t.trackName,
            artist: t.artistName,
            album: t.albumName,
            duration: t.duration,
            synced: Boolean(t.syncedLyrics),
        }));
}

//called when search result is clicked, this function gets searched song and its lyrics by id
//revalidates once a day since lyrics don't change or update (ISR)
export async function getSong(id: string): Promise<Song> {
    const t: LrclibTrack = await fetchJson(`https://lrclib.net/api/get/${id}`, { next: { revalidate: 86400 } });
    
    return { id: t.id,
        title: t.trackName,
        artist: t.artistName,
        album: t.albumName,
        duration: t.duration,
        synced: Boolean(t.syncedLyrics),
        plainLyrics: t.plainLyrics ?? undefined,
        syncedLyrics: t.syncedLyrics ?? undefined, };
}





