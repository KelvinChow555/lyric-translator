//done by Qifan Zhou, the signed-in user for the profile route
//the user comes from Sherman's google_user cookie (read by Ignacio's lib/getUser.ts): { id, name, email, picture } or null
import getUser from "@/lib/getUser";
export { getUser };
export function notSignedIn() {
    return Response.json({ error: "Please sign in" }, { status: 401 });
}
