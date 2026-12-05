// the song page that Sanj's search results link to (/song/123)
// loads the lyrics with Sanj's getSong, turns them into lines for the synced player, and shows the Translator
import { redirect, notFound } from "next/navigation";
import getUser from "@/lib/getUser";
import { getSong } from "@/lib/lcrlib";
import { parseLrc, type Line } from "@/lib/lyric/lrc";
import Translator from "@/app/components/Translator";
export const instant = false;

export default async function SongPage({ params }: PageProps<"/song/[id]">) {
    //only logged-in users can translate, same as the home page
    if (!(await getUser())) {
        redirect("/");
    }
    const { id } = await params;
    let song;
    try {
        song = await getSong(id);
    } catch {
        notFound(); //LRCLIB has no song with this id
    }
    //timed lyrics when the song has them (the player follows the music), plain lyrics otherwise (time: null)
    const lines: Line[] = song.syncedLyrics
        ? parseLrc(song.syncedLyrics).map((line) => ({ time: line.time, original: line.text, translated: "" }))
        : (song.plainLyrics ?? "").split("\n").map((text) => ({ time: null, original: text.trim(), translated: "" }));

    return (
        <main className="home-page">
            <Translator song={{ title: song.title, artist: song.artist, duration: song.duration, lines }} />
        </main>
    );
}
