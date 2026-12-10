// shared types for the whole app, import them with: import type { Song } from "@/types";

/* done by: Sanj
a song from the lyrics api, used by the song search and when a song is opened
*/
export type Song = {
    id: number;
    title: string;
    artist: string;
    album: string;
    duration: number; // in seconds
    synced: boolean; // true if the song has timestamped lyrics
    plainLyrics?: string; // only filled in when a song is opened (/api/songLyrics)
    syncedLyrics?: string; // only filled in when a song is opened, LRC format
};

/*
responsible: Aziz
choosing the language option in the language dropdown
*/
export type Language = {
    code: string; // DeepL target language code
    name: string; // name shown to the user
};

// Ignacio: a translation saved in a user's library
export type SavedSong = {
    id: string;
    userId: string;
    title: string;
    artist: string;
    originalLyrics: string;
    translatedLyrics: string;
    targetLanguage: string;
    createdAt: string;
};

// Ignacio: what the translation page sends when it saves a song
export type SongInput = {
    title: string;
    artist: string;
    originalLyrics: string;
    translatedLyrics: string;
    targetLanguage: string;
};

// the user stored in the google_user cookie (Sherman's login)
export type GoogleUser = {
    id: string;
    name: string;
    email: string;
    picture: string;
};
// Ignacio: add to library button props
export type AddToLibraryButtonProps = {
    song: SongInput;
    onAdded: (song: SavedSong) => void;
};
