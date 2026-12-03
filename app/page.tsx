import "./page.css";

export default function Home() {
    return (
        <main className = "home-page">
            <div className = "home-card">
                <h1>Music Translator</h1>

                <p>Translate your favorite songs into different languages.</p>

                <a href="/api/auth/login" className = "login-button">Login with Google</a>
            </div>
        </main>
    );
}
