
//sanj

"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import styled from "styled-components";
import { Song } from "@/types";


// how swr fetches: call the url, throw if it failed, return the json
const fetcher = async (url: string) => {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error("Search failed");
    }
    return res.json();
};

//search box
const SearchInput = styled.input`
    width: 100%;
    padding: 12px 16px;
    font-size: 17px;
    border: 2px solid #2f3e46;
    border-radius: 8px;
    background-color: #ffffff;
    color: #2f3e46;
`;

//"Searching...", "No songs found", errors
const Status = styled.p`
    margin: 12px 0 0;
    color: #5f6f6a;
`;

//results under the box, one row each
const ResultList = styled.ul`
    list-style: none;
    margin: 12px 0 0;
    padding: 0;
    border: 1px solid #cad2c5;
    border-radius: 8px;
    overflow: hidden;

    &:empty {
        display: none;
    }
`;
//styling for search results
const ResultButton = styled.button`
    display: block;
    width: 100%;
    padding: 12px 16px;
    border: none;
    border-bottom: 1px solid #cad2c5;
    border-radius: 0;
    background: #ffffff;
    color: #5f6f6a;
    font-weight: normal;
    text-align: left;

    li:last-child & {
        border-bottom: none;
    }
    &:hover:not(:disabled) {
        background: #e7ede5;
    }
    strong {
        color: #2f3e46;
        font-weight: 600;
    }
`;

const SyncedTag = styled.span`
    font-size: 13px;
    color: #52796f;
`;

export default function SongSearch({ onSelect }: { onSelect?: (song: Song) => void }) {
    const [q, setQ] = useState(""); // what's typed right now
    const [searchText, setSearchText] = useState(""); // what we actually search for
    const [loadingLyrics, setLoadingLyrics] = useState(false);  //true while clicked song's lyrics are loading
    const [lyricsError, setLyricsError] = useState("");  //error message for lyrics that fail to load

    // copy q into searchText 300ms after the user stops typing
    useEffect(() => {
        const timer = setTimeout(() => setSearchText(q.trim()), 300);
        return () => clearTimeout(timer);
    }, [q]);

    // null means "don't fetch", so short searches never hit the api
    const url = searchText.length >= 2 ? `/api/songSearch?q=${encodeURIComponent(searchText)}` : null;
    const { data, error, isLoading } = useSWR<Song[]>(url, fetcher);

    // when a result is clicked, get that song with its lyrics, then hand it to the parent
    async function handleClick(picked: Song) {
        setLoadingLyrics(true);
        setLyricsError("");
        try {
            const res = await fetch(`/api/songLyrics?id=${picked.id}`);  //asks our route for the song's lyrics
            if (!res.ok) {
                throw new Error();
            }
            const fullSong: Song = await res.json();
            onSelect?.(fullSong);       //picked song is sent to translator
        } catch {
            setLyricsError("Could not load the lyrics");
        } finally {
            setLoadingLyrics(false);        //runs either way and stops showing error message
        }
    }

    return (
        <section>
            <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a song or artist" />

            {isLoading && <Status>Searching...</Status>}
            {error && <Status>Something went wrong</Status>}
            {data && data.length === 0 && <Status>No songs found</Status>}
            {loadingLyrics && <Status>Loading lyrics...</Status>}
            {lyricsError && <Status>{lyricsError}</Status>}

            <ResultList>
                {url &&
                    data?.map((song) => (
                        <li key={song.id}>
                            <ResultButton type="button" onClick={() => handleClick(song)}>
                                <strong>{song.title}</strong> by {song.artist} {song.synced && <SyncedTag>(synced)</SyncedTag>}
                            </ResultButton>
                        </li>
                    ))}
            </ResultList>
        </section>
    );
}