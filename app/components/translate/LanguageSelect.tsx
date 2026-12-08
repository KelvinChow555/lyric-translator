/*
responsible: Aziz
dropdown that lets the user choose which language to translate the lyrics into
the new choice through onChange, so the Translate button knows which language to use
*/

"use client";

import styled from "styled-components";
import type { Language } from "@/types";

// initializing languages supported by DeepL as targets, using DeepL's codes
const LANGUAGES: Language[] = [
    { code: "AR", name: "Arabic" },
    { code: "ZH", name: "Chinese" },
    { code: "EN-US", name: "English" },
    { code: "FR", name: "French" },
    { code: "DE", name: "German" },
    { code: "IT", name: "Italian" },
    { code: "JA", name: "Japanese" },
    { code: "KO", name: "Korean" },
    { code: "PT-BR", name: "Portuguese" },
    { code: "RU", name: "Russian" },
    { code: "ES", name: "Spanish" },
    { code: "TR", name: "Turkish" },
];


// styling: the label text sits next to the dropdown
const Label = styled.label`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
`;

const Select = styled.select`
    min-width: 160px;
    padding: 8px 12px;
    border: 1px solid #2f3e46;
    cursor: pointer;
`;

export default function LanguageSelect(props: { value: string; onChange: (code: string) => void }) {
    return (
        <Label>
            Translate to:
            {/* controlled dropdown: the parent state decides which option is selected */}
            <Select value={props.value} onChange={(e) => props.onChange(e.target.value)}>
                {/* builds one option per language */}
                {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                        {lang.name}
                    </option>
                ))}
            </Select>
        </Label>
    );
}
