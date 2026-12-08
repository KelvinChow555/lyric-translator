//done by Qifan Zhou, this function handle lyric display and sync
"use client";
import { useEffect, useRef } from "react";
import styled from "styled-components";
import type { Line } from "@/lib/lyric/lrc";
type Props = {
    lines: Line[];
    activeLine: number; // index of the line that is singing
    onEditLine?: (index: number, text: string) => void; // allow editing the translation
};

// hide the bullet points
const LyricList = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;
`;
const Original = styled.p`
    margin: 0;
    font-size: 18px;
    font-weight: 500;
`;
// each row has two columns (original left, translation right), stacked on a phone
// the current line is highlighted, lines already sung are greyed out
const Row = styled.li<{ $sung: boolean }>`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 24px;
    padding: 10px 16px;
    border-left: 4px solid transparent;
    border-radius: 0 8px 8px 0;
    opacity: ${(props) => (props.$sung ? 0.5 : 1)};
    transition: background-color 0.2s ease, opacity 0.2s ease;

    &[aria-current="true"] {
        background: #e7ede5;
        border-left-color: #52796f;
    }
    &[aria-current="true"] ${Original} {
        font-weight: 600;
    }

    @media (max-width: 640px) {
        grid-template-columns: 1fr;
    }
`;
// the textarea has no border so the translation looks like normal text you can click into and edit
const TranslationInput = styled.textarea`
    width: 100%;
    padding: 0 0 2px;
    border: none;
    border-bottom: 1px dashed transparent;
    border-radius: 0;
    background: transparent;
    color: #5f6f6a;
    line-height: 1.5;
    resize: none;
    field-sizing: content; /* grows to fit long translations where the browser supports it */

    &:hover {
        border-bottom-color: #cad2c5;
    }
    &:focus-visible {
        outline: none;
        border-bottom: 1px solid #52796f;
        color: #2f3e46;
    }
`;
const TranslationText = styled.p`
    margin: 0;
    color: #5f6f6a;
`;

// Original and translation for each line. The current line is highlighted and kept on screen.
export function SyncedLyrics({ lines, activeLine, onEditLine }: Props) {
    const rows = useRef<(HTMLLIElement | null)[]>([]);
    // Scroll the current line to the middle of the screen (but not while the user is typing).
    useEffect(() => { if (activeLine < 0 || document.activeElement?.tagName === "TEXTAREA") return;
        rows.current[activeLine]?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, [activeLine]);
    return (
        <LyricList>
            {lines.map((line, i) => (
                <Row key={i} ref={(el) => { rows.current[i] = el}} aria-current={i === activeLine ? "true" : undefined} $sung={activeLine >= 0 && i < activeLine}>
                    <Original>{line.original || "♪"}</Original>
                    {onEditLine ? ( <TranslationInput rows={1} aria-label={`Translation of line ${i + 1}`} value={line.translated} onChange={(e) => onEditLine(i, e.target.value)} /> ) : ( <TranslationText>{line.translated}</TranslationText> )}
                </Row>
            ))}
        </LyricList>
    );
}
