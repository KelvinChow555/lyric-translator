//Qifan Zhou, this function handle song play and lyric display
"use client" //song play must run in client side since the audio goes out at the client computer
import { useEffect, useState } from "react";
import { useJukebox } from "react-youtube-jukebox";
import {SyncedLyrics} from "@/app/components/musicplay/SyncedLyric";
import { formatTime, type Line, findActiveLine} from "@/lib/lyric/lrc";
import { findVideoId } from "@/lib/youtube/music";
import styled from "styled-components";
//play controls stay at the top of the screen while the lyrics scroll under them
const ControlBar = styled.div`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  margin-bottom: 8px;
  background: #ffffff;
  border: 1px solid #cad2c5;
  border-radius: 10px;
  input[type="range"] {
    flex: 1;
    min-width: 160px;
    padding: 0;
    border: none;
    accent-color: #52796f;
  }
`;
const PlayButton = styled.button`
  min-width: 80px;
`;
//times line up as they change (all digits the same width)
const Time = styled.span`
  font-variant-numeric: tabular-nums;
  color: #5f6f6a;
  font-size: 14px;
`;
//the "Lyrics timing −0.5s 0s +0.5s" group
const TimingGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #5f6f6a;
  button {
    padding: 4px 10px;
    background: transparent;
    color: #354f52;
  }
  button:hover:not(:disabled) {
    background: #e7ede5;
    border-color: #52796f;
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
const ErrorText = styled.p`
  color: #a4363b;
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
                <PlayButton onClick={togglePlay} disabled={!videoId}>
                    {isPlaying ? "Pause" : "Play"}
                </PlayButton>
                <Time>{formatTime(currentTime)}</Time>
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
                <Time>{formatTime(track.duration)}</Time>
                <TimingGroup>
                    <span>Lyrics timing</span>
                    <button onClick={() => changeOffset(-0.5)}>−0.5s</button>
                    <Time>{offset}s</Time>
                    <button onClick={() => changeOffset(0.5)}>+0.5s</button>
                </TimingGroup>
            </ControlBar>
            <HiddenPlayer ref={playerMountRef} />
            {error && <ErrorText>{error}</ErrorText>}
            <SyncedLyrics
                lines={lines}
                activeLine={findActiveLine(lines, currentTime - offset)} // lyric time = song time minus the offset
                onEditLine={onEditLine}
            />
        </div>
    );
}