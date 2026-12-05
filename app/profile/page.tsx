//Sherman Lee


import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import "./profile.css";
import Library from "@/app/components/Library";
export const instant = false;

export default async function Profile() {
    //reads the cookies
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('google_user')?.value;

    //check if logged in, if not redirect to homepage login
    if (!userCookie) {
        redirect('/');
    }

    //convert cookies to object because earlier was made into string
    const user = JSON.parse(userCookie);

    //simple display of user info
    return (
        <main className = "profile-page">
            <div className = "profile-card">
                <h1 className = "profile-name">Welcome, {user.name}!</h1>

                <img
                    src = {user.picture}
                    alt = "Profile picture"
                    width = "100"
                    className = "profile-image"
                />

                <p className = "profile-email">Email: {user.email}</p>
                <Library />

                <h2 className = "profile-title">Music Translator</h2>

                <p className = "profile-success">You are successfully logged in!</p>

                <a href="/api/auth/logout" className = "logout-button">Logout</a>
            </div>
        </main>
    );
}
