//Ignacio Fernandez ifw@bu.edu
import { cookies } from "next/headers";
import { GoogleUser } from "@/types";

// get user from cookie
export default async function getUser(): Promise<GoogleUser | null> {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("google_user");

    if (!userCookie) {
        return null;
    }

    return JSON.parse(userCookie.value);
}
