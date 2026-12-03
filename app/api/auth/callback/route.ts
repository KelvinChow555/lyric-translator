import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const code = request.nextUrl.searchParams.get("code");
    const state = request.nextUrl.searchParams.get("state");

    const savedState = request.cookies.get("oauth_state")?.value;

    if (!code || !state || state !== savedState) {
        return NextResponse.redirect(   new URL("/?error=invalid_oauth", request.url));
    }

    // Exchange authorization code for access token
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

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
        return NextResponse.redirect(new URL("/?error=invalid_token", request.url));
    }

    // Get Google user information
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

    const userData = await userResponse.json();
    const response = NextResponse.redirect(new URL("/profile", request.url)
    );

    response.cookies.delete("oauth_state");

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
