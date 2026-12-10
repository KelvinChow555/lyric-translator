//Ignacio Fernandez ifw@bu.edu
"use client";

import { SavedSong, AddToLibraryButtonProps } from "@/types";

// add to library button
export default function AddToLibraryButton({ song, onAdded }: AddToLibraryButtonProps) {
    async function handleClick() {
        const res = await fetch("/api/library", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(song),
        });

        if (res.ok) {
            const saved: SavedSong = await res.json();
            onAdded(saved);
        }
    }

    return <button onClick={handleClick}>Add to Library</button>;
}
