//Sherman Lee: login check, Google account info (name, picture, email) and logout link
//Qifan Zhou: username and bio from MongoDB, new users are sent to /createprofile, edit bio (ProfileComponent)
//Ignacio Fernandez Weiss: saved translations (Library)
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Library from "@/app/components/library/Library";
import getCollection, {PROFILES_COLLECTION} from "@/lib/database/db"; //Qifan Zhou
import {ProfileComponent} from "@/app/components/profile/ProfileComponent"; //Qifan Zhou
import { Page } from "@/app/styles/shared";
import { ProfileCard, AccountHeader, Avatar, Email, Footer, SuccessText, LogoutLink } from "./styles";
import { connection } from "next/server";
export const instant = false;

export default async function Profile() {
    //reads the cookies
    await connection();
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
        <Page>
            <ProfileCard>
                <AccountHeader>
                    <Avatar
                        src = {user.picture}
                        alt = "Profile picture"
                    />

                    <h1>Welcome, {user.name}!</h1>

                    <Email>Email: {user.email}</Email>
                </AccountHeader>
                {/* Qifan Zhou: username, bio and the edit button (the picture is already shown above) */}
                <ProfileComponent profile={{username: profile.username, bios: profile.bios, avatarUrl: null}}/>
                <Library />

                <Footer>
                    <h2>Music Translator</h2>

                    <SuccessText>You are successfully logged in!</SuccessText>

                    <LogoutLink href="/api/auth/logout">Logout</LogoutLink>
                </Footer>
            </ProfileCard>
        </Page>
    );
}
