//sherman
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    //construct a redirect to homepage
    const response = NextResponse.redirect(new URL('/', request.url));

    //delete all cookies with user info
    response.cookies.delete('google_user');
    response.cookies.delete("oauth_state");

    return response;
}
