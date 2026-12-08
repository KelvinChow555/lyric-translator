//sherman
"use client";

import Link from "next/link";
import styled from "styled-components";
import { usePathname } from "next/navigation";

//main nav bar styling
const Navigation = styled.nav`
    width: 100%;
    padding: 18px 5%;
    background-color: #2f3e46;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: space-between;
    align-items: center;
`;

//styling for music translator logo
const Logo = styled(Link)`
    color: white;
    font-size: 24px;
    font-weight: bold;
    text-decoration: none;

    @media (max-width: 480px) {
        font-size: 20px;
    }
`;

//container for nav links
const Links = styled.div`
    display: flex;
    gap: 25px;
`;

//styling for home and profile links
//the active page has full opacity, while inactive links are slightly faded
const NavLink = styled(Link)<{ $active: boolean }>`
    color: white;
    text-decoration: none;
    font-size: 16px;
    opacity: ${(props) => (props.$active ? "1" : "0.7")};

    &:hover {
        opacity: 1;
    }
`;

//styling for logout button to match other nav links
const LogoutButton = styled.button`
    color: white;
    text-decoration: none;
    font-size: 16px;
    background: none;
    border: none;
    padding: 0;
    font-weight: normal;
    cursor: pointer;
    opacity: 0.7;

    &:hover {
        opacity: 1;
    }
`;

export default function Nav() {
    const pathname = usePathname();
    //get current url path to determine which nav links are active
    //provide nav methods for redirecting after logout
    async function handleLogout() {
        await fetch("/api/auth/logout");
        //full page load so the layout re-reads the cookie (router.replace + refresh left the nav bar showing after logging out from /profile)
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full page load is the point here
        window.location.href = "/";
    }
    //log user out and delete user cookies
    //redirect user to homepage and refresh so next.js checks updated login cookie

    //nav bar
    return (
        <Navigation>
            <Logo href="/">Music Translator</Logo>

            <Links>
                <NavLink href="/" $active={pathname === "/"}>Home</NavLink>

                <NavLink href="/profile" $active={pathname === "/profile"}>Profile</NavLink>

                <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
            </Links>
        </Navigation>
    );
}
