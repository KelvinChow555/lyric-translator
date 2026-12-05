//done by Qifan Zhou, this function handle lyric display and sync
"use client";
import { useEffect, useRef } from "react";
import type { Line } from "@/lib/lyric/lrc";
type Props = {
    lines: Line[];
    activeLine: number; // index of the line that is singing
    onEditLine?: (index: number, text: string) => void; // allow editing the translation
};
// Original and translation for each line. The current line is highlighted and kept on screen.
export function SyncedLyrics({ lines, activeLine, onEditLine }: Props) {
    const rows = useRef<(HTMLLIElement | null)[]>([]);
    // Scroll the current line to the middle of the screen (but not while the user is typing).
    useEffect(() => { if (activeLine < 0 || document.activeElement?.tagName === "TEXTAREA") return;
        rows.current[activeLine]?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, [activeLine]);
    return (
        // each <li> is a row with two columns (original left, translation right).
        // Hide the bullet point, highlight the current line, grey out lines already sung, and make
        // the textarea borderless so the translation looks like normal text you can click into and edit.
        <ul>
            {lines.map((line, i) => (
                <li key={i} ref={(el) => { rows.current[i] = el}} style={i === activeLine ? { background: "yellow" } : undefined}>
                    <p>{line.original || "♪"}</p>
                    {onEditLine ? ( <textarea rows={1} value={line.translated} onChange={(e) => onEditLine(i, e.target.value)} /> ) : ( <p>{line.translated}</p> )}
                </li>
            ))}
        </ul>
    );
}