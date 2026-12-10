//Ignacio Fernandez ifw@bu.edu
import { ObjectId } from "mongodb";
import getUser from "@/lib/getUser";
import { getSongs, addSong, deleteSong } from "@/lib/library";

// get library
export async function GET() {
    const user = await getUser();
    if (!user) {
        return Response.json({ error: "Not logged in" }, { status: 401 });
    }

    try {
        const songs = await getSongs(user.id);
        return Response.json(songs);
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not load your library" }, { status: 500 });
    }
}

// add song
export async function POST(request: Request) {
    const user = await getUser();
    if (!user) {
        return Response.json({ error: "Not logged in" }, { status: 401 });
    }

    let body;
    try {
        body = await request.json();
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    if (!body.title || !body.artist || !body.originalLyrics || !body.translatedLyrics || !body.targetLanguage) {
        return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    try {
        const song = await addSong(user.id, body);
        return Response.json(song, { status: 201 });
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not save the song" }, { status: 500 });
    }
}

// delete song by id
export async function DELETE(request: Request) {
    const user = await getUser();
    if (!user) {
        return Response.json({ error: "Not logged in" }, { status: 401 });
    }

    const id = new URL(request.url).searchParams.get("id");
    if (!id || !ObjectId.isValid(id)) {
        return Response.json({ error: "Invalid song id" }, { status: 400 });
    }

    try {
        const deleted = await deleteSong(user.id, id);

        if (!deleted) {
            return Response.json({ error: "Song not found" }, { status: 404 });
        }

        return Response.json({ deleted: true });
    } catch (e) {
        console.log(e);
        return Response.json({ error: "Could not delete the song" }, { status: 500 });
    }
}
