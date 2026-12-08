"use client";
/*
 the home page once logged in: connects everyone's parts
 search + lyrics (Sanj) → language + translate (Aziz) → synced player (Qifan) → save to library (Ignacio)
*/
import { useState } from "react";
import styled from "styled-components";
import SongSearch from "@/app/components/search/SongSearch";
import LyricTranslator from "./LyricTranslator";
import AddToLibraryButton from "@/app/components/library/AddToLibraryButton";
import { SongPlayer } from "@/app/components/musicplay/SongPlayer";
import type { Song } from "@/types";
import { parseLrc, type Line } from "@/lib/lyric/lrc";

// the song you picked, under the search bar
const SongPanel = styled.section`
    margin-top: 32px;
    padding: 24px;
    background: #ffffff;
    border: 1px solid #cad2c5;
    border-radius: 10px;

    @media (max-width: 600px) {
        padding: 16px;
    }
`;
const Artist = styled.span`
    font-weight: normal;
    color: #5f6f6a;
`;
// language + Translate on the left, Add to Library on the right
const Toolbar = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
`;
const SavedText = styled.p`
    color: #52796f;
    font-weight: 500;
`;
// shown when LRCLIB has no timed copy of the song at all
const NoTimingNote = styled.p`
    padding: 10px 14px;
    border-radius: 8px;
    background: #e7ede5;
    color: #5f6f6a;
    font-size: 15px;
`;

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
    const hasTiming = lines.some((line) => line.time !== null); // false = plain lyrics only, nothing can light up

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
            <h1>Translate a song</h1>
            <SongSearch onSelect={open} />
            {song && (
                <SongPanel>
                    <h2>{song.title} <Artist>by {song.artist}</Artist></h2>
                    <Toolbar>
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
                    </Toolbar>
                    {message && <SavedText>{message}</SavedText>}
                    {!hasTiming && (
                        <NoTimingNote>LRCLIB has no timing for this song, so the lyrics can&apos;t follow the music.</NoTimingNote>
                    )}
                    <SongPlayer
                        key={song.id} // new song → fresh player
                        track={{ trackName: song.title, artistN: song.artist, duration: song.duration }}
                        lines={lines}
                        onEditLine={editLine}
                    />
                </SongPanel>
            )}
        </section>
    );
}
