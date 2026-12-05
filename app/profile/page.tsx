//Sherman Lee: login check, Google account info (name, picture, email) and logout link
//Qifan Zhou: username and bio from MongoDB, new users are sent to /createprofile, edit bio (ProfileComponent)
//Ignacio Fernandez Weiss: saved translations (Library)
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import "./profile.css";
import Library from "@/app/components/Library";
import getCollection, {PROFILES_COLLECTION} from "@/lib/databse/db"; //Qifan Zhou
import {ProfileComponent} from "@/app/components/profile/ProfileComponent"; //Qifan Zhou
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

    //Qifan Zhou: find this user's profile in mongo, if there is none yet send them to create one
    const profileCollection = await getCollection(PROFILES_COLLECTION);
    const profile = await profileCollection.findOne({userid: user.id});
    if (!profile) {
        redirect('/createprofile');
    }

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
                {/* Qifan Zhou: username, bio and the edit button (the picture is already shown above) */}
                <ProfileComponent profile={{username: profile.username, bios: profile.bios, avatarUrl: null}}/>
                <Library />

                <h2 className = "profile-title">Music Translator</h2>

                <p className = "profile-success">You are successfully logged in!</p>

                <a href="/api/auth/logout" className = "logout-button">Logout</a>
            </div>
        </main>
    );
}
