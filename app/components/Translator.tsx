"use client";
/*
 the home page once logged in: connects everyone's parts
 search + lyrics (Sanj) → language + translate (Aziz) → synced player (Qifan) → save to library (Ignacio)
*/
import { useState } from "react";
import SongSearch from "./SongSearch";
import LyricTranslator from "./LyricTranslator";
import AddToLibraryButton from "./AddToLibraryButton";
import { SongPlayer } from "./musicplay/SongPlayer";
import type { Song } from "@/app/interfaces/Song";
import { parseLrc, type Line } from "@/lib/lyric/lrc";

// Sanj's song → the player's lines: timed lyrics when the song has them, plain lyrics otherwise (time: null)
function toLines(song: Song): Line[] {
    if (song.syncedLyrics) {
        return parseLrc(song.syncedLyrics).map((line) => ({ time: line.time, original: line.text, translated: "" }));
    }
    return (song.plainLyrics ?? "").split("\n").map((text) => ({ time: null, original: text.trim(), translated: "" }));
}

export default function Translator() {
    const [song, setSong] = useState<Song | null>(null);
    const [lines, setLines] = useState<Line[]>([]);
    const [songLang, setSongLang] = useState(""); // the language the lines were translated into ("" = not yet)
    const [message, setMessage] = useState("");
    const originalLyrics = lines.map((line) => line.original).join("\n");

    // Sanj's search bar hands over the song that was clicked, with its lyrics
    function open(picked: Song) {
        setSong(picked);
        setLines(toLines(picked));
        setSongLang("");
        setMessage("");
    }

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
            <SongSearch onSelect={open} />
            {song && (
                <>
                    <h2>{song.title} by {song.artist}</h2>
                    <LyricTranslator key={song.id} lyrics={originalLyrics} onTranslated={showTranslation} />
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
                        key={song.id} // new song → fresh player
                        track={{ trackName: song.title, artistN: song.artist, duration: song.duration }}
                        lines={lines}
                        onEditLine={editLine}
                    />
                </>
            )}
        </section>
    );
}
