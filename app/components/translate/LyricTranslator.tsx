"use client";
/*
 responsible: Aziz
 combining the language dropdown and the translate button, calling deepl through
 the server function, and showing the original and translated lyrics side by side
 */

import { useState } from "react";
import styled from "styled-components";
import LanguageSelect from "./LanguageSelect";
import { translateLyrics } from "@/lib/translate";

// styling the outer box that holds the whole translator: language, button and any error in one row
const Wrapper = styled.section`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
`;

// styling the translate button (colors come from the global button style)
const Button = styled.button`
    padding: 9px 20px;
`;

// styling the error message
const ErrorText = styled.p`
    flex-basis: 100%;
    margin: 0;
    color: #a4363b;
`;

// styling the row that places the original and translated lyrics next to each other
const Columns = styled.div`
    flex-basis: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 12px;
`;

// styling one column of lyrics
const Column = styled.div`
    flex: 1 1 280px;
    padding: 16px;
    background-color: #ffffff;
    border: 1px solid #cad2c5;
    border-radius: 8px;
`;

// creating the component, receiving the lyrics as one string from the parent
// onTranslated is optional: the home page passes it so the synced player shows the translation
export default function LyricTranslator(props: { lyrics: string; onTranslated?: (lines: string[], targetLang: string) => void }) {
    // storing the language chosen in the dropdown (spanish by default)
    const [targetLang, setTargetLang] = useState("ES");
    // storing the translated lines returned by deepl
    const [translated, setTranslated] = useState<string[]>([]);
    // storing the error message to show if the translation fails
    const [error, setError] = useState<string | null>(null);
    // tracking whether we are waiting for deepl, so the button can't be clicked twice
    const [loading, setLoading] = useState(false);

    // splitting the lyrics into lines so each line can be shown next to its translation
    const originalLines = props.lyrics.split("\n");

    // handling the click on the translate button
    async function handleTranslate() {
        // showing the loading state and clearing any old error
        setLoading(true);
        setError(null);
        // sending the lines and chosen language to the server function
        const result = await translateLyrics(originalLines, targetLang);
        // saving the translated lines and any error that came back
        setTranslated(result.lines);
        setError(result.error);
        // giving the translated lines to the parent (same order and count as the original lines)
        if (!result.error) props.onTranslated?.(result.lines, targetLang);
        // turning the loading state off
        setLoading(false);
    }

    // returning what the user sees on the page
    return (
        <Wrapper>
            {/* showing the dropdown to choose the language, connected to targetLang */}
            <LanguageSelect value={targetLang} onChange={setTargetLang} />

            {/* showing the translate button, disabled while waiting for deepl */}
            <Button type="button" onClick={handleTranslate} disabled={loading}>
                {loading ? "Translating..." : "Translate"}
            </Button>

            {error && <ErrorText>{error}</ErrorText>}

            {/* showing the side by side view after a successful translation */}
            {/* when the parent shows the lyrics itself (the synced player), skip these columns */}
            {translated.length > 0 && !props.onTranslated && (
                <Columns>
                    {/* displaying the original lyrics in the left column one paragraph per line */}
                    <Column>
                        <h3>Original</h3>
                        {originalLines.map((line, i) => (
                            <p key={i}>{line}</p>
                        ))}
                    </Column>

                    {/* displaying the translated lyrics in the right column in the same order */}
                    <Column>
                        <h3>Translated</h3>
                        {translated.map((line, i) => (
                            <p key={i}>{line}</p>
                        ))}
                    </Column>
                </Columns>
            )}
        </Wrapper>
    );
}
