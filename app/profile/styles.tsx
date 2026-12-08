//started by sherman finished by Qifan
"use client";
import styled from "styled-components";
import { Card } from "@/app/styles/shared";
export const ProfileCard = styled(Card)`
    max-width: 640px;
    margin: 0 auto;
`;
// Google account info at the top, centered
export const AccountHeader = styled.header`
    text-align: center;
    padding-bottom: 24px;
    margin-bottom: 24px;
    border-bottom: 1px solid #cad2c5;
`;
export const Avatar = styled.img`
    width: 96px;
    height: 96px;
    border-radius: 50%;
    object-fit: cover;
    margin: 0 auto 16px;
    display: block;
    border: 3px solid #e7ede5;
`;
export const Email = styled.p`
    color: #5f6f6a;
    margin: 0;
`;
// Sherman's sign-off at the bottom of the card
export const Footer = styled.footer`
    text-align: center;
    margin-top: 32px;
    padding-top: 24px;
    border-top: 1px solid #cad2c5;

    h2 {
        font-size: 18px;
    }
`;
export const SuccessText = styled.p`
    color: #52796f;
`;
export const LogoutLink = styled.a`
    display: inline-block;
    padding: 8px 16px;
    border: 1px solid #cad2c5;
    border-radius: 8px;
    color: #2f3e46;
    text-decoration: none;

    &:hover {
        background: #e7ede5;
    }
`;
