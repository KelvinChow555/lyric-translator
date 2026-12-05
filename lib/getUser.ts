import { cookies } from "next/headers";
import { GoogleUser } from "@/app/interfaces/SavedSong";

// logged in user from the google_user cookie, or null if not logged in
export default async function getUser(): Promise<GoogleUser | null> {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("google_user")?.value;

    if (!userCookie) {
        return null;
    }

    return JSON.parse(userCookie);
}
