//Done by Qifan Zhou, cache function use in youtube api wrapper
import { createClient, RedisClientType } from "redis";
const REDIS_URL = process.env.REDIS_URL;
if(!REDIS_URL) {
    throw new Error("Redis URL is required");
}
let client: RedisClientType | null = null;
let connectPromise: Promise<RedisClientType> | null = null;
export async function getRedisClient(): Promise<RedisClientType> {
    if(!client) {
        client = createClient({ url: REDIS_URL, socket: { connectTimeout: 2000, reconnectStrategy: false } }); //if Redis is down, fail after 2s instead of retrying forever
        client.on("error", (err) => {
            console.error("Redis error:", err);
        });
    }
    if(!client.isOpen) {
        if(!connectPromise) {
            connectPromise = client
                .connect()
                .finally(() => {
                    connectPromise = null;
                });
        }
        await connectPromise;
    }
    return client;
}
// Get a cached value If Redis is down it returns null, so the app still works.
export async function cacheGet<T>(key: string): Promise<T | null> {
    try {
        const redis = await getRedisClient();
        const value = await redis.get(key);
        return value ? (JSON.parse(value) as T) : null;
    } catch (err) {
        console.error("cacheGet failed", err);
        return null;
    }
}
// Save a value for `seconds`. If Redis is down, skip it.
export async function cacheSet(key: string, value: unknown, seconds: number) {
    try {
        const redis = await getRedisClient();
        await redis.set(key, JSON.stringify(value), { expiration: { type: "EX", value: seconds } });
    } catch (err) {
        console.error("cacheSet failed", err);
    }
}
// Remove a cached value
export async function cacheDelete(key: string) {
    try {
        const redis = await getRedisClient();
        await redis.del(key);
    } catch (err) {
        console.error("cacheDelete failed", err);
    }
}