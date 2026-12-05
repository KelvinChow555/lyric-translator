

/*
search bar for choosing a song, each result links to its song page
*/

"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import useSWR from "swr";
import { Song } from "@/app/interfaces/Song";

// how swr fetches: call the url, throw if it failed, return the json
const fetcher = async (url: string) => {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error("Search failed");
    }
    return res.json();
};

export default function SongSearch() {
    const [q, setQ] = useState(""); // what's typed right now
    const [searchText, setSearchText] = useState(""); // what we actually search for

    // copy q into searchText 300ms after the user stops typing
    useEffect(() => {
        const timer = setTimeout(() => setSearchText(q.trim()), 300);
        return () => clearTimeout(timer);
    }, [q]);

    // null means "don't fetch", so short searches never hit the api
    const url = searchText.length >= 2 ? `/api/searchSongs?q=${encodeURIComponent(searchText)}` : null;
    const { data, error, isLoading } = useSWR<Song[]>(url, fetcher);

    return (
        <section>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a song or artist" />

            {isLoading && <p>Searching...</p>}
            {error && <p>Something went wrong</p>}
            {data && data.length === 0 && <p>No songs found</p>}

            <ul>
                {url &&
                    data?.map((song) => (
                        <li key={song.id}>
                            <Link href={`/song/${song.id}`}>
                                {song.title} by {song.artist} {song.synced && <span>(synced)</span>}
                            </Link>
                        </li>
                    ))}
            </ul>
        </section>
    );
}