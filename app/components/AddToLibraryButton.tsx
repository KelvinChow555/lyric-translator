"use client";

import { SavedSong, SongInput } from "@/app/interfaces/SavedSong";

type AddToLibraryButtonProps = {
    song: SongInput;
    onAdded?: (song: SavedSong) => void;
};

// button that saves a translation, the translation page can use it after translating
export default function AddToLibraryButton({ song, onAdded }: AddToLibraryButtonProps) {
    async function handleClick() {
        const res = await fetch("/api/library", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(song),
        });

        if (res.ok) {
            const saved: SavedSong = await res.json();
            onAdded?.(saved);
        }
    }

    return <button onClick={handleClick}>Add to Library</button>;
}
