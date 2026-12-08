//this is done by Qifan Zhou, a helper function use in music.ts that convert time into seconds
export function seconds(video: { contentDetails: { duration: string } }) {
    //a helper function which could convert the duration into second which use to sort video at the end
    const [, h = 0, m = 0, s = 0] = video.contentDetails.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) ?? [];
    return Number(h) * 3600 + Number(m) * 60 + Number(s);
}