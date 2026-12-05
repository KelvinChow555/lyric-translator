"use server" //This is done by Qifan Zhou, the purpose is to fetch videoid and video from youtube api
import{cacheGet, cacheSet} from "@/lib/cache/redis";
import {seconds} from "@/app/api/audio/second";
export async function findVideoId(artist:string, track:string, duration: number): Promise<string | null> {
    const api = process.env.YOUTUBE_API_URL;
    const key = process.env.YOUTUBE_API_KEY; //api use to play audio
    const cacheKey = `music:${artist}:${track}`.toLowerCase();
    const cached = await cacheGet<string>(cacheKey);
    if(cached) return cached;
    //the program will first cached searched song in redish for 30 days which would allow a faster re-lookup
    const query = encodeURIComponent(`${artist} ${track}`); //this could eliminate space between word
    //youtube api require first to fetch the videoId and then use the videoId to fetch the actual video
    const searchRes = await fetch(`${api}/search?part=snippet&type=video&videoEmbeddable=true&maxResults=5&q=${query}&key=${key}`);
    if(!searchRes.ok){
        throw new Error(`Could not find search result: ${searchRes.status}`);
    };
    const search = await searchRes.json();
    const ids: string[] = search.items.map((item:{id:{videoId:string}})=>item.id.videoId);
    if(ids.length === 0) return null;
    //fetching the detail of videos and sort by different between the video length and the duration of the lyric which could eliminate wrong audio
    const detailsRes = await fetch (`${api}/videos?part=contentDetails&id=${ids.join(",")}&key=${key}`);
    if(!detailsRes.ok) {
        throw new Error(`Could not find details for video: ${detailsRes.status}`);
    }
    const details = await detailsRes.json();
    const videos:{id:string; contentDetails:{duration: string}}[] = details.items;
    videos.sort((a,b) => Math.abs(seconds(a) - duration)-Math.abs(seconds(b) - duration));
    const videoId = videos[0]?.id??ids[0];//take the best result and check whether its id match
    await cacheSet(cacheKey, videoId, 60*60*24*30);
    return videoId;
}
