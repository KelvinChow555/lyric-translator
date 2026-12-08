"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import { SavedSong } from "@/types";

// "Loading...", "No translated songs yet", errors
const Status = styled.p`
    color: #5f6f6a;
`;

const List = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

// one saved song: title button and delete on one line, the lyrics open underneath
const Item = styled.li`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 6px;
    border: 1px solid #cad2c5;
    border-radius: 8px;
`;

const TitleButton = styled.button`
    flex: 1;
    min-width: 0;
    text-align: left;
    background: transparent;
    border-color: transparent;
    color: #2f3e46;

    &:hover:not(:disabled) {
        background: #e7ede5;
        border-color: transparent;
    }
`;

const DeleteButton = styled.button`
    background: transparent;
    border-color: transparent;
    color: #a4363b;

    &:hover:not(:disabled) {
        background: #f6e5e5;
        border-color: transparent;
    }
`;

// original and translation next to each other (stacked on a phone)
const Lyrics = styled.div`
    flex-basis: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    padding: 4px 10px 10px;

    pre {
        margin: 0;
        padding: 12px;
        background: #f3f6f2;
        border-radius: 8px;
        font: inherit;
        font-size: 15px;
        white-space: pre-wrap;
    }
`;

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

            {loading && <Status>Loading...</Status>}
            {error && <Status>{error}</Status>}
            {!loading && !error && songs.length === 0 && <Status>No translated songs yet</Status>}

            <List>
                {songs.map((song) => (
                    <Item key={song.id}>
                        <TitleButton onClick={() => setOpenId(openId === song.id ? null : song.id)}>
                            {song.title} by {song.artist} ({song.targetLanguage})
                        </TitleButton>
                        <DeleteButton onClick={() => handleDelete(song.id)}>Delete</DeleteButton>

                        {openId === song.id && (
                            <Lyrics>
                                <pre>{song.originalLyrics}</pre>
                                <pre>{song.translatedLyrics}</pre>
                            </Lyrics>
                        )}
                    </Item>
                ))}
            </List>
        </section>
    );
}
