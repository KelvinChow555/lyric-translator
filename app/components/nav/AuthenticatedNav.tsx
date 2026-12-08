//sherman
import { cookies } from "next/headers";
import Nav from "./Nav";

//navigation for once we are logged in
//if not logged in don't show nav
export default async function AuthenticatedNav() {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("google_user")?.value;

    if (!userCookie) {
        return null;
    }

    return <Nav />;
}
