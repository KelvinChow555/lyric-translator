/* done by: Sanj 
contains a song from the lyrics api, which is used by song search and the song page
*/

export type Song = {
    id: number;
    title: string;
    artist: string;
    album: string;
    duration: number; // in seconds
    synced: boolean; // true if the song has timestamped lyrics
    plainLyrics?: string; // only filled in on the song page
    syncedLyrics?: string; // only filled in on the song page, LRC format
};
