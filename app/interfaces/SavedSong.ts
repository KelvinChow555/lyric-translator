// a translation saved in a user's library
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

// what the translation page sends when it saves a song
export type SongInput = {
    title: string;
    artist: string;
    originalLyrics: string;
    translatedLyrics: string;
    targetLanguage: string;
};

// the user stored in the google_user cookie
export type GoogleUser = {
    id: string;
    name: string;
    email: string;
    picture: string;
};
