import { ObjectId } from "mongodb";
import getCollection, { LIBRARY_COLLECTION } from "@/lib/db";
import { SavedSong, SongInput } from "@/app/interfaces/SavedSong";

// read: all songs saved by this user, newest first
export async function getSongs(userId: string): Promise<SavedSong[]> {
    const collection = await getCollection(LIBRARY_COLLECTION);
    const docs = await collection.find({ userId: userId }).sort({ createdAt: -1 }).toArray();

    // mongodb uses _id, the app uses id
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

// create: save one translation for this user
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

// delete: filtering by user id means users can only delete their own songs
export async function deleteSong(userId: string, id: string): Promise<boolean> {
    const collection = await getCollection(LIBRARY_COLLECTION);
    const result = await collection.deleteOne({ _id: new ObjectId(id), userId: userId });
    return result.deletedCount === 1;
}
