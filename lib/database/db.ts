import { MongoClient, Db, Collection } from "mongodb";
const MONGO_URI = process.env.MONGO_URI as string;
if (!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is undefined");
}
const DB_NAME = "lyric-translator";
export const PROFILES_COLLECTION = "profiles-collection";
export const LIBRARY_COLLECTION = "library-collection"; // Ignacio
let client: MongoClient | null = null;
let db: Db | null = null;
async function connect(): Promise<Db> {
    if (!client) {
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}
export default async function getCollection(
    collectionName: string,
): Promise<Collection> {
    if (!db) {
        db = await connect();
    }
    return db.collection(collectionName);
}