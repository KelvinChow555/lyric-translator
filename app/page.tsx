//sherman
import { cookies } from "next/headers";
import Translator from "@/app/components/translate/Translator";
import { Page, CenteredPage, SmallCard, ButtonLink, Muted } from "@/app/styles/shared";
export const instant = false; //reads the login cookie, same as the profile page (or `next build` fails)

export default async function Home() {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("google_user")?.value;

    //if user is noy logged in, show the login page
    if (!userCookie) {
        return (
            <CenteredPage>
                <SmallCard>
                    <h1>Music Translator</h1>

                    <Muted>Translate your favorite songs into different languages.</Muted>

                    <ButtonLink href="/api/auth/login">Login with Google</ButtonLink>
                </SmallCard>
            </CenteredPage>
        );
    }

    //if logged in, show the translator home page
    return (
        <Page>
            <Translator/>
        </Page>
    );
}
