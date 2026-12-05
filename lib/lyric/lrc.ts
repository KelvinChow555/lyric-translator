// One row of lyrics. `time` is when the line starts (seconds), or null if the song has no timestamps.
//done by Qifan Zhou, define line type which help synced music and active line which help display the line that is currently playing
export type Line = { time: number | null; original: string; translated: string };
export function parseLrc(lrc: string) {
    const lines: { time: number; text: string }[] = [];
    for (const row of lrc.split("\n")) {
        const stamps = [...row.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
        const text = row.replace(/\[[^\]]*\]/g, "").trim();
        for (const stamp of stamps) {
            lines.push({ time: Number(stamp[1]) * 60 + Number(stamp[2]), text });
        }
    }
    return lines.sort((a, b) => a.time - b.time);
}
// Which line is being sung at `seconds`? The last line that has already started (-1 before the first).
export function findActiveLine(lines: Line[], seconds: number) {
    let active = -1;
    for (let i = 0; i < lines.length; i++) {
        const time = lines[i].time;
        if (time === null || time > seconds) break;
        active = i;
    }
    return active;
}
// turn second time in formal format
export function formatTime(seconds: number) {
    const s = Math.max(0, Math.floor(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}