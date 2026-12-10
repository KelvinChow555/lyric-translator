"use client";
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
    *, *::before, *::after {
        box-sizing: border-box;
    }
    html {
        -webkit-font-smoothing: antialiased;
    }
    body {
        margin: 0;
        min-height: 100vh;
        display: flex;         
        flex-direction: column; 
        background: #f3f6f2;
        color: #2f3e46;
        font-family: system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
        font-size: 16px;
        line-height: 1.5;
    }
    h1, h2, h3 {
        margin: 0 0 12px;
        line-height: 1.25;
        font-weight: 600;
    }
    h1 { font-size: 28px; }
    h2 { font-size: 22px; }
    h3 { font-size: 18px; }
    p {
        margin: 0 0 12px;
    }
    a {
        color: #354f52;
    }
    button {
        font: inherit;
        font-weight: 500;
        padding: 8px 16px;
        border: 1px solid #52796f;
        border-radius: 8px;
        background: #52796f;
        color: #ffffff;
        cursor: pointer;
        transition: background-color 0.15s ease;
    }
    button:where(:hover:not(:disabled)) {
        background: #354f52;
        border-color: #354f52;
    }
    button:where(:disabled) {
        opacity: 0.5;
        cursor: not-allowed;
    }

    input, textarea, select {
        font: inherit;
        color: #2f3e46;
        background: #ffffff;
        border: 1px solid #cad2c5;
        border-radius: 8px;
        padding: 8px 12px;
    }
    
    :focus-visible {
        outline: 2px solid #52796f;
        outline-offset: 2px;
    }

    footer {
        margin-top: auto;
        padding: 16px;
        text-align: center;
    }

    @media (prefers-reduced-motion: reduce) {
        * {
            transition: none !important;
            scroll-behavior: auto !important;
        }
    }
`;

export default GlobalStyle;
