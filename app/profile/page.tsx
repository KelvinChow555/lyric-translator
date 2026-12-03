import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import "./profile.css";
export const instant = false;

export default async function Profile() {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('google_user')?.value;

    if (!userCookie) {
        redirect('/');
    }

    const user = JSON.parse(userCookie);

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

                <h2 className = "profile-title">Music Translator</h2>

                <p className = "profile-success">You are successfully logged in!</p>

                <a href="/api/auth/logout" className = "logout-button">Logout</a>
            </div>
        </main>
    );
}
