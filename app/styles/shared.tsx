"use client";
import styled from "styled-components";

// normal page: one centered column
export const Page = styled.main`
    width: 100%;
    max-width: 880px;
    margin: 0 auto;
    padding: 32px 16px 64px;
`;

// page with a single card in the middle of the screen (login, create profile)
export const CenteredPage = styled.main`
    min-height: calc(100vh - 72px);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 32px 16px;
`;

// white box with a soft border
export const Card = styled.div`
    width: 100%;
    background: #ffffff;
    border: 1px solid #cad2c5;
    border-radius: 10px;
    padding: 32px;

    @media (max-width: 600px) {
        padding: 20px;
    }
`;

// a link that looks like a button
export const ButtonLink = styled.a`
    display: inline-block;
    padding: 10px 20px;
    border-radius: 8px;
    background: #52796f;
    color: #ffffff;
    font-weight: 500;
    text-decoration: none;
    transition: background-color 0.15s ease;

    &:hover {
        background: #354f52;
    }
`;

// grey secondary text
export const Muted = styled.p`
    color: #5f6f6a;
`;

// a narrower centered card (login, create profile)
export const SmallCard = styled(Card)`
    max-width: 440px;
    text-align: center;
`;
