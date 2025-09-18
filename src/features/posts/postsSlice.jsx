import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

function getImageUrlFromRedditData(data) {
    // 1) si thumbnail est une vraie URL -> on la prend
    if (typeof data.thumbnail === "string" && data.thumbnail.startsWith("http")) {
        return data.thumbnail;
    }

    // 2) sinon, on tente l'image "preview" (meilleure qualité)
    const url = data?.preview?.images?.[0]?.source?.url;
    if (typeof url === "string") {
        // Reddit encode souvent "&" en "&amp;", on corrige
        return url.replace(/&amp;/g, "&");
    }

    // 3) pas d’image disponible
    return null;
}

function transformPost(json) {
    const children = json?.data?.children ?? [];
    const posts = children.map((child) => {
        const data = child.data;
        return {
            id: data.id,
            title: data.title,
            author: data.author,
            content: data.selftext ?? "",
            score: data.score ?? 0,
            permalink: data.permalink ?? "#",
            imageUrl: getImageUrlFromRedditData(data),
        };
    })
    return posts.filter(p => p.id && p.title);
}

const token = "eyJhbGciOiJSUzI1NiIsImtpZCI6IlNIQTI1NjpzS3dsMnlsV0VtMjVmcXhwTU40cWY4MXE2OWFFdWFyMnpLMUdhVGxjdWNZIiwidHlwIjoiSldUIn0.eyJzdWIiOiJsb2lkIiwiZXhwIjoxNzU4MjI0MDkwLjMwNDY1NCwiaWF0IjoxNzU4MTM3NjkwLjMwNDY1NCwianRpIjoiR2NJRkFaWHI2clBNNU9VZzRYTXZiZ1kwekluSkh3IiwiY2lkIjoiY3VvM1RmWF9Na2Q5RDJhNlFPZEZEZyIsImxpZCI6InQyXzF5MDVsN28xenAiLCJsY2EiOjE3NTgxMzc2OTAyOTEsInNjcCI6ImVKeUtWdEpTaWdVRUFBRF9fd056QVNjIiwiZmxvIjo2fQ.drczesv7FpcCQ-YYDRMf9ExgoC523AvbXa4yZnmiDqbMRJCUCpzcLRbBvlPExo3GobRPKbY-qRO8nenK_CYjvlwLbHqFl21SCQInJVc_HMr99VbHh1fMuAV7keTlgAwpvpcIT9et1YXBAQ3cRI-I_d_9RSZd30Rh955I0S4vQCG4PAMfUBpLUimqFoKqMmVrG6w1MeNgAxQHZ36fNE_kbznggDDncWR9-gzCD5otltcP73dHx2hBU6W9DSzG6CzXX7Mh0Mvo5VYFb6t0rB8LpJXvZORqCrNq5aiXeKLuN4tQPYUDKs3EbPRW584XSGZVdOEPxTZH0D3waoqeeMkpPw";
export const loadPosts = createAsyncThunk(
    'posts/loadPosts',
    async () => {
        const response = await fetch('https://oauth.reddit.com/best?count=3', {
            headers: {
                "Authorization": `bearer ${token}`,
                "User-Agent": "reddit-client-tuto/1.0"
            }
        });
        if (!response.ok) {
            throw new Error("Erreur API Reddit");
        }
        const json = await response.json();
        return transformPost(json);
    }

)




export const postsSlice = createSlice({
    name: "posts",
    initialState: {
        posts: [

        ],
        isLoadingPosts: false,
        failedToLoad: false,
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadPosts.pending, (state) => {
                state.isLoadingPosts = true
                state.failedToLoad = false

            })
            .addCase(loadPosts.rejected, (state) => {
                state.isLoadingPosts = false
                state.failedToLoad = true
            })
            .addCase(loadPosts.fulfilled, (state, action) => {
                state.isLoadingPosts = false
                state.failedToLoad = false
                state.posts = action.payload
            })

    }

})
export const selectPost = (state) => state.posts.posts;
export const selectLoadingPosts = (state) => state.posts.isLoadingPosts;
export const selectfailedToLoad = (state) => state.posts.failedToLoad;
export default postsSlice.reducer;
