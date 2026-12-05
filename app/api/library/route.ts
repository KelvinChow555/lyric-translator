import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import getUser from "@/lib/getUser";
import { getSongs, addSong, deleteSong } from "@/lib/library";

// get: list the logged in user's songs
export async function GET() {
    const user = await getUser();
    if (!user) {
        return NextResponse.json({ error: "Not logged in" }, { status: 401 });
    }

    try {
        const songs = await getSongs(user.id);
        return NextResponse.json(songs);
    } catch {
        return NextResponse.json({ error: "Could not load your library" }, { status: 500 });
    }
}

// post: save a translation
export async function POST(request: Request) {
    const user = await getUser();
    if (!user) {
        return NextResponse.json({ error: "Not logged in" }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));

    // every field is required
    if (!body.title || !body.artist || !body.originalLyrics || !body.translatedLyrics || !body.targetLanguage) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    try {
        const song = await addSong(user.id, body);
        return NextResponse.json(song, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Could not save the song" }, { status: 500 });
    }
}

// delete: remove one of the logged in user's songs, the id comes from the url
export async function DELETE(request: Request) {
    const user = await getUser();
    if (!user) {
        return NextResponse.json({ error: "Not logged in" }, { status: 401 });
    }

    const id = new URL(request.url).searchParams.get("id");
    if (!id || !ObjectId.isValid(id)) {
        return NextResponse.json({ error: "Invalid song id" }, { status: 400 });
    }

    try {
        const deleted = await deleteSong(user.id, id);

        // not found, or it belongs to another user
        if (!deleted) {
            return NextResponse.json({ error: "Song not found" }, { status: 404 });
        }

        return NextResponse.json({ deleted: true });
    } catch {
        return NextResponse.json({ error: "Could not delete the song" }, { status: 500 });
    }
}
