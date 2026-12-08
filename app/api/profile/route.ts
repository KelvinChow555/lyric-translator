//This is done by Qifan Zhou, this put profile data into mongo and also handle update
import getCollection, {PROFILES_COLLECTION} from "@/lib/database/db";
import { getUser, notSignedIn } from "@/lib/userprofile/session";
export async function POST(req: Request) {//create profile
    const user = await getUser();
    if (!user) {
        return notSignedIn();
    }
    const {username, bios} = await req.json();
    const name = String(username ?? "").trim(); //trim once so the check and the saved name are the same
    if (!name) {
        return Response.json({error: "You must enter a Username"}, {status: 400}); //check whether the user input a username
    }
    const profile = await getCollection(PROFILES_COLLECTION);
    if (await profile.findOne({userid: user.id})) {
        return Response.json({error: "The user already exists"}, {status: 400}); //user id come from the Oauth part
    }
    if (await profile.findOne({username: name})) {
        return Response.json({error: "That username is taken"}, {status: 400}); //no repeat username allow
    }
    const res = await profile.insertOne({
        userid: user.id,
        username: name,
        bios: String(bios ?? "").slice(0, 280)
    });
    if (!res.acknowledged) {
        throw new Error("Failed to create user");
    }
    return Response.json({username: name}, {status: 201});
}
export async function PATCH(req: Request) {//edit the profile
    const user = await getUser();
    if (!user) {
        return notSignedIn();
    }
    const {bios} = await req.json();
    const profile = await getCollection(PROFILES_COLLECTION);
    const res = await profile.updateOne( {userid: user.id}, {$set: {bios: String(bios ?? "").slice(0, 280)}});
    if (res.matchedCount === 0) {
        return Response.json({error: "Create your profile first"}, {status: 404});
    }
    return Response.json({ok: true});
}