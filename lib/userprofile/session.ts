import { headers } from "next/headers";
import { auth } from "@/lib/auth";
// The signed-in user.
export async function getUser() {
    const session = await auth.api.getSession({ headers: await headers() });
    return session?.user ?? null;
}
export function notSignedIn() {
    return Response.json({ error: "Please sign in" }, { status: 401 });
}
