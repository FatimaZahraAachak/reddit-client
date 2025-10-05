import { useEffect } from "react";
import { FaReddit } from "react-icons/fa"
import { generatToken, selectTokenLoadedSuccessfully } from "../features/posts/loginSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


const REDDIT_CLIENT_ID = "cuo3TfX_Mkd9D2a6QOdFDg"; // put in .env
const REDIRECT_URI = "http://localhost:5173/";   // must match Reddit app
const SCOPES = "identity read submit"; // pick what you need
const DURATION = "permanent"; // "temporary" or "permanent"
const STATE_KEY = "reddit_oauth_state";



function generateState(length = 16) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    return Array.from({ length }).map(() => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export default function RedditAuthButton() {
    const navigate = useNavigate();
    const tokenSuccess = useSelector(selectTokenLoadedSuccessfully);

    function startAuth() {
        const state = generateState(24);
        localStorage.setItem(STATE_KEY, state);

        const params = new URLSearchParams({
            client_id: REDDIT_CLIENT_ID,
            response_type: "code",              // use "token" for implicit (client-only) flow
            state,
            redirect_uri: REDIRECT_URI,
            duration: DURATION,
            scope: SCOPES
        });


        // Authorization URL (opens Reddit's authorize page)
        const url = `https://www.reddit.com/api/v1/authorize?${params.toString()}`;
        window.location.href = url;
    }
    const dispatch = useDispatch();
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/posts")
        }
        const currentUrl = new URL(window.location);
        const code = currentUrl.searchParams.get("code");
        if (code) {
            dispatch(generatToken(code));
        }

    }, [dispatch, tokenSuccess])

    return (
        <div>
            <header className="app-header">
                <div className="brand">
                    <FaReddit size={32} color="#ff4500" />
                    <h1>Reddit Minimal</h1>
                </div>
            </header>
            <button onClick={startAuth}> se connecter </button>
        </div >

    );
}
