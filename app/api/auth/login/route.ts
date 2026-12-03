import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';

export async function GET(request: NextRequest) {
    const state = randomBytes(32).toString('hex');

    const googleURL = new URL("https://accounts.google.com/o/oauth2/v2/auth"
    );

    googleURL.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID!);
    googleURL.searchParams.set("redirect_uri", process.env.GOOGLE_REDIRECT_URI!);
    googleURL.searchParams.set("response_type", "code");
    googleURL.searchParams.set("scope", "openid email profile");
    googleURL.searchParams.set("state", state);

    const response = NextResponse.redirect(googleURL);

    response.cookies.set("oauth_state", state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 600,
    });

    return response;
}
