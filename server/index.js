// server.js
import express from "express";
import fetch from "node-fetch"; // if Node 18+, you can remove this and use global fetch
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

// allow your frontend (http://localhost:5173) to call this backend
app.use(cors({ origin: "http://localhost:5173" }));
app.use(bodyParser.json());

// put these in environment variables in production!
const CLIENT_ID = "cuo3TfX_Mkd9D2a6QOdFDg";
const CLIENT_SECRET = "cK-dSAp_EqtFpXCCkW7PIxoOvq3G1w";
const REDIRECT_URI = "http://localhost:5173/";

// endpoint to exchange code for token
app.post("/exchange-reddit-code", async (req, res) => {
    try {
        console.log(req.body)
        const { code } = req.body;
        if (!code) {
            return res.status(400).json({ error: "missing_code" });
        }

        const auth = "Basic " + Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");

        const body = new URLSearchParams({
            grant_type: "authorization_code",
            code,
            redirect_uri: REDIRECT_URI
        });

        const tokenResp = await fetch("https://www.reddit.com/api/v1/access_token", {
            method: "POST",
            headers: {
                Authorization: auth,
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body
        });

        const json = await tokenResp.json();

        if (!tokenResp.ok) {
            console.error("Reddit error:", json);
            return res.status(tokenResp.status).json(json);
        }

        // return token data to the frontend
        res.json(json);
    } catch (err) {
        console.error("Server error:", err);
        res.status(500).json({ error: "server_error" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
