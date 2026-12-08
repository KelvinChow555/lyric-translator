//sherman
import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';

export async function GET(request: NextRequest) {
    const state = randomBytes(32).toString('hex');
    //use randombyte to create a random value for the state to protect from CRSF attacks
    //ensures login request is from the orignal user

    const googleURL = new URL("https://accounts.google.com/o/oauth2/v2/auth"
    );
    //google authorization endpoint

    googleURL.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID!);
    //identifies our application to google
    googleURL.searchParams.set("redirect_uri", process.env.GOOGLE_REDIRECT_URI!);
    //tells google where to send the user after authentification
    googleURL.searchParams.set("response_type", "code");
    //tells google we want authorization code
    googleURL.searchParams.set("scope", "openid email profile");
    //specify info we want
    googleURL.searchParams.set("state", state);
    //sends randomly generated state to google

    const response = NextResponse.redirect(googleURL);
    //creates an HTTP redirect to googles auth page where the user can login

    response.cookies.set("oauth_state", state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 600,
    });
    //save generated state in cookies so we can compare it with the state google sends back

    return response;
}
