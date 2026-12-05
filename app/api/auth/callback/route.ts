//sherman
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    //retrieves the authorization code and state
    const code = request.nextUrl.searchParams.get("code");
    const state = request.nextUrl.searchParams.get("state");

    //verify the state
    const savedState = request.cookies.get("oauth_state")?.value;
    //retrieve original state from cookies, then check if google provide auth code, state, and does it match our saved state
    //if it fails we redirect the user to the homepage with an error
    //prevents someone from completing an oauth login that doesn't match the login request
    if (!code || !state || state !== savedState) {
        return NextResponse.redirect(   new URL("/?error=invalid_oauth", request.url));
    }

    //exchange authorization code for access token
    //POST is used to send info to google endpoint
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                client_id: process.env.GOOGLE_CLIENT_ID!,
                client_secret: process.env.GOOGLE_CLIENT_SECRET!,
                code: code,
                redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
                grant_type: "authorization_code",
            }),
        }
    );
    //exchange for an access token so we can request info from googles api
    const tokenData = await tokenResponse.json();

    //check if request succeeded and whether google provides access token
    if (!tokenResponse.ok || !tokenData.access_token) {
        return NextResponse.redirect(new URL("/?error=invalid_token", request.url));
    }

    //get Google user information
    //send access token to google to determine if our app is authorized to retrieve requested info
    const userResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo",
        {
            headers: {
                Authorization: `Bearer ${tokenData.access_token}`,
            },
        }
    );

    if (!userResponse.ok) {
        return NextResponse.redirect(new URL("/?error=invalid_user", request.url)
        );
    }

    //prepare for redirect and then delete cookies of temporary oauth state
    const userData = await userResponse.json();
    const response = NextResponse.redirect(new URL("/profile", request.url) //change to "/" later that way we redirect to translator rather than profile page
    );

    response.cookies.delete("oauth_state");

    //create cookie of users basic information
    response.cookies.set("google_user", JSON.stringify({
            id: userData.sub,
            name: userData.name,
            email: userData.email,
            picture: userData.picture,
        }),
        {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 3600,
        }
    );

    return response;
}
