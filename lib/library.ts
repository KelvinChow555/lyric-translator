//Ignacio Fernandez ifw@bu.edu
import { ObjectId } from "mongodb";
import getCollection, { LIBRARY_COLLECTION } from "@/lib/database/db";
import { SavedSong, SongInput } from "@/types";

// get songs for user
export async function getSongs(userId: string): Promise<SavedSong[]> {
    const collection = await getCollection(LIBRARY_COLLECTION);
    const docs = await collection.find({ userId: userId }).sort({ createdAt: -1 }).toArray();

    return docs.map((doc) => ({
        id: doc._id.toString(),
        userId: doc.userId,
        title: doc.title,
        artist: doc.artist,
        originalLyrics: doc.originalLyrics,
        translatedLyrics: doc.translatedLyrics,
        targetLanguage: doc.targetLanguage,
        createdAt: doc.createdAt,
    }));
}

// save song
export async function addSong(userId: string, song: SongInput): Promise<SavedSong> {
    const collection = await getCollection(LIBRARY_COLLECTION);
    const newSong = {
        userId: userId,
        title: song.title,
        artist: song.artist,
        originalLyrics: song.originalLyrics,
        translatedLyrics: song.translatedLyrics,
        targetLanguage: song.targetLanguage,
        createdAt: new Date().toISOString(),
    };

    const result = await collection.insertOne(newSong);
    return { id: result.insertedId.toString(), ...newSong };
}

// delete song
export async function deleteSong(userId: string, id: string): Promise<boolean> {
    const collection = await getCollection(LIBRARY_COLLECTION);
    const result = await collection.deleteOne({ _id: new ObjectId(id), userId: userId });
    return result.deletedCount === 1;
}
