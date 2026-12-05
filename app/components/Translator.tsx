"use client";
/*
 one song's page: connects everyone's parts
 lyrics (Sanj) → language + translate (Aziz) → synced player (Qifan) → save to library (Ignacio)
*/
import { useState } from "react";
import LyricTranslator from "./LyricTranslator";
import AddToLibraryButton from "./AddToLibraryButton";
import { SongPlayer } from "./musicplay/SongPlayer";
import type { Line } from "@/lib/lyric/lrc";

export type SongLines = {
    title: string;
    artist: string;
    duration: number; // seconds; the player uses it to pick the YouTube video with the right length
    lines: Line[]; // translated is "" until the translator fills it in
};

export default function Translator({ song }: { song: SongLines }) {
    const [lines, setLines] = useState(song.lines);
    const [songLang, setSongLang] = useState(""); // the language the lines were translated into ("" = not yet)
    const [message, setMessage] = useState("");
    const originalLyrics = song.lines.map((line) => line.original).join("\n");

    // Aziz's translator hands back one translated line per original line, in the same order
    function showTranslation(translated: string[], targetLang: string) {
        setLines((old) => old.map((line, i) => ({ ...line, translated: translated[i] ?? "" })));
        setSongLang(targetLang);
        setMessage("");
    }

    // typing in a translation changes just that line
    function editLine(index: number, text: string) {
        setLines((old) => old.map((line, i) => (i === index ? { ...line, translated: text } : line)));
    }

    return (
        <section>
            <h2>{song.title} by {song.artist}</h2>
            <LyricTranslator lyrics={originalLyrics} onTranslated={showTranslation} />
            {songLang && (
                <AddToLibraryButton
                    song={{
                        title: song.title,
                        artist: song.artist,
                        originalLyrics,
                        translatedLyrics: lines.map((line) => line.translated).join("\n"),
                        targetLanguage: songLang,
                    }}
                    onAdded={() => setMessage("Saved to your library")}
                />
            )}
            {message && <p>{message}</p>}
            <SongPlayer
                track={{ trackName: song.title, artistN: song.artist, duration: song.duration }}
                lines={lines}
                onEditLine={editLine}
            />
        </section>
    );
}
