import "./page.css";
import { cookies } from "next/headers";
import SongSearch from "@/app/components/SongSearch";
export const instant = false; //reads the login cookie, same as the profile page (or `next build` fails)
//import Translator from "./components/Translator";

export default async function Home() {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("google_user")?.value;

    //if user is noy logged in, show the login page
    if (!userCookie) {
        return (
            <main className="home-page">
                <div className="home-card">
                    <h1>Music Translator</h1>

                    <p>Translate your favorite songs into different languages.</p>

                    <a href="/api/auth/login" className="login-button">Login with Google</a>
                </div>
            </main>
        );
    }

    //if logged in, show the translator home page
    return (
        <main className="home-page">
            <SongSearch/>
        </main>
    );
}
