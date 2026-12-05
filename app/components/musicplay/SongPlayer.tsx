//Qifan Zhou, this function handle song play and lyric display
"use client" //song play must run in client side since the audio goes out at the client computer
import { useEffect, useState } from "react";
import { useJukebox } from "react-youtube-jukebox";
import {SyncedLyrics} from "@/app/components/musicplay/SyncedLyric";
import { formatTime, type Line, findActiveLine} from "@/lib/lyric/lrc";
import { findVideoId } from "@/app/api/audio/music";
import styled from "styled-components";
const ControlBar = styled.div`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  background: white;
  border-bottom: 1px solid #ddd;
  input[type="range"] {
    flex: 1;
    min-width: 160px;
  }
`;
const HiddenPlayer = styled.div`
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
`;

type Props = {
    track: { trackName: string; artistN: string; duration: number };
    lines: Line[];
    savedVideoId?: string | null; // a saved work already knows its video
    savedOffset?: number;
    onEditLine?: (index: number, text: string) => void; // allow editing
    onVideoChange?: (videoId: string, offset: number) => void; // so the Save button can store them
};
export function SongPlayer({ track,lines, savedVideoId = null, savedOffset = 0, onEditLine, onVideoChange }: Props) {
    const [videoId, setVideoId] = useState(savedVideoId);
    const [offset, setOffset] = useState(savedOffset); // fixes videos with a longer intro
    const [error, setError] = useState("");
    // The jukebox plays the video's sound with a hidden player so the video don't need to be display
    const { currentTime, isPlaying, isMuted, setVolume, togglePlay, seek, playerMountRef } = useJukebox({
        tracks: videoId ? [{ videoId, title: track.trackName, artist: track.artistN }] : [],
        autoplay: false,
    }).player;
    // The jukebox starts muted, turn the sound up to full.
    useEffect(() => {
        if (isMuted) setVolume(100);
    }, [isMuted, setVolume]);

    // Find a YouTube video for this song.
    useEffect(() => {
        if (savedVideoId) return;
        async function loadVideo() {
            try {
                const id = await findVideoId(track.artistN, track.trackName, track.duration);
                if (id) {
                    setVideoId(id);
                    onVideoChange?.(id, savedOffset);
                } else {
                    setError("Couldn't find this song on YouTube");
                }
            } catch {
                setError("Couldn't reach YouTube. Try again.");
            }
        }
        loadVideo();
    }, [track.artistN, track.trackName]);
    //allow user to change offset and sync the lyric and audio manually
    function changeOffset(seconds: number) {
        setOffset(offset + seconds);
        if (videoId) onVideoChange?.(videoId, offset + seconds);
    }
    return (
        <div>
            <ControlBar>
                <button onClick={togglePlay} disabled={!videoId}>
                    {isPlaying ? "Pause" : "Play"}
                </button>
                <span>{formatTime(currentTime)}</span>
                <input
                    type="range"
                    aria-label="Seek"
                    min={0}
                    max={track.duration}
                    step={0.1}
                    value={currentTime}
                    onChange={(e) => seek(Number(e.target.value))}
                    disabled={!videoId}
                />
                <span>{formatTime(track.duration)}</span>
                <span>Lyrics timing</span>
                <button onClick={() => changeOffset(-0.5)}>−0.5s</button>
                <span>{offset}s</span>
                <button onClick={() => changeOffset(0.5)}>+0.5s</button>
            </ControlBar>
            <HiddenPlayer ref={playerMountRef} />
            {error && <p>{error}</p>}
            <SyncedLyrics
                lines={lines}
                activeLine={findActiveLine(lines, currentTime - offset)} // lyric time = song time minus the offset
                onEditLine={onEditLine}
            />
        </div>
    );
}