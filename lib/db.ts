import { MongoClient, Collection } from "mongodb";

// connection string from the env local file
const MONGO_URI = process.env.MONGO_URI as string;

const DB_NAME = "music-translator";
export const LIBRARY_COLLECTION = "library-collection";

// one client reused for every request
let client: MongoClient | null = null;

export default async function getCollection(collectionName: string): Promise<Collection> {
    if (!MONGO_URI) {
        throw new Error("MONGO_URI is not set");
    }

    if (!client) {
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }

    return client.db(DB_NAME).collection(collectionName);
}
