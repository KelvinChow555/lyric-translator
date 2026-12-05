"use client";

import { useEffect, useState } from "react";
import { SavedSong } from "@/app/interfaces/SavedSong";

// the user's saved translations on the profile page
export default function Library() {
    const [songs, setSongs] = useState<SavedSong[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [openId, setOpenId] = useState<string | null>(null);

    // load the songs once when the component mounts
    useEffect(() => {
        fetch("/api/library")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setSongs(data);
                } else {
                    setError("Could not load your library");
                }
            })
            .catch(() => setError("Could not load your library"))
            .finally(() => setLoading(false));
    }, []);

    async function handleDelete(id: string) {
        const res = await fetch(`/api/library?id=${id}`, { method: "DELETE" });

        if (res.ok) {
            setSongs(songs.filter((song) => song.id !== id));
        }
    }

    return (
        <section>
            <h2>My Library</h2>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && songs.length === 0 && <p>No translated songs yet</p>}

            <ul>
                {songs.map((song) => (
                    <li key={song.id}>
                        <button onClick={() => setOpenId(openId === song.id ? null : song.id)}>
                            {song.title} by {song.artist} ({song.targetLanguage})
                        </button>
                        <button onClick={() => handleDelete(song.id)}>Delete</button>

                        {openId === song.id && (
                            <div>
                                <pre>{song.originalLyrics}</pre>
                                <pre>{song.translatedLyrics}</pre>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}
