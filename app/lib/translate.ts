/*
responsible: Aziz
sending the lyrics to the DeepL translate api
it runs only on the server, so the DeepL API key is never exposed to the browser
*/

"use server";

// function that takes the lyric lines and the chosen language, and returns the translated lines or an error
export async function translateLyrics(
    lines: string[],
    targetLang: string,
): Promise<{ lines: string[]; error: string | null }> {
    // get the deepl api key from .env.local
    const key = process.env.DEEPL_API_KEY;

    // stop early if the key is missing
    if (!key) {
        return { lines: [], error: "The server is missing its API key" };
    }

    // free deepl keys end in ":fx" and must use the free endpoint and paid keys use the normal one
    const baseUrl = key.endsWith(":fx") ? "https://api-free.deepl.com" : "https://api.deepl.com";

    // we keep only the lines that have text (empty lines are gaps between verses)
    const textLines = lines.filter((line) => line.trim() !== "");

    // stop early if there is nothing to translate
    if (textLines.length === 0) {
        return { lines: [], error: "No lyrics to translate" };
    }

    // trying the reques and catching it if deepl can't be reached
    try {
        // sending the lines and the target language to deepl
        const res = await fetch(`${baseUrl}/v2/translate`, {
            method: "POST",
            // tell deepl we are sending json, and include the api key
            headers: {
                "Content-Type": "application/json",
                Authorization: `DeepL-Auth-Key ${key}`,
            },
            // deepl takes an array of texts and returns the translations in the same order
            body: JSON.stringify({ text: textLines, target_lang: targetLang }),
            // always get a fresh translation instead of a cached one
            cache: "no-store",
        });

        // reading the translated texts from deepl's response
        const data: { translations: { text: string }[] } = await res.json();

        // going to the next translated line to use
        let next = 0;

        // rebuilding the full list, empty lines stay empty and other lines get their translation so the original and translated lyrics line up side by side
        const result = lines.map((line) =>
            line.trim() === "" ? "" : data.translations[next++].text,
        );

        // sending back the translated lines with no error
        return { lines: result, error: null };
    } catch {
        // deepl cant be reached
        return { lines: [], error: "Couldn't reach DeepL, please try again later" };
    }
}
