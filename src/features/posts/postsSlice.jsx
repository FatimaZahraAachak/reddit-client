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
            title: String(data.title ?? ""),
            author: String(data.author ?? ""),
            content: data.selftext ?? "",
            score: Number(data.score ?? 0),
            permalink: data.permalink ?? "#",
            imageUrl: getImageUrlFromRedditData(data),
        };
    })
    return posts.filter(p => p.id && p.title);
}


export const loadPosts = createAsyncThunk(
    'posts/loadPosts',
    async () => {
        const token = localStorage.getItem("token");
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

export const searchPosts = createAsyncThunk(
    'posts/searchPosts',
    async ({ searchTerm }) => {
        const q = encodeURIComponent(searchTerm.trim());
        const token = localStorage.getItem("token");
        const response = await fetch(`https://oauth.reddit.com/search?q=${q}`, {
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
        isLoadingSearchPosts: false,
        failedSearchPosts: false,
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

            .addCase(searchPosts.pending, (state) => {
                state.isLoadingSearchPosts = true
                state.failedSearchPosts = false
            })
            .addCase(searchPosts.rejected, (state) => {
                state.isLoadingSearchPosts = false
                state.failedSearchPosts = true
            })
            .addCase(searchPosts.fulfilled, (state, action) => {
                state.isLoadingSearchPosts = false
                state.failedSearchPosts = false
                state.posts = action.payload

            })
    }

})

export const selectLoadingPosts = (state) => state.posts.isLoadingPosts;
export const selectfailedToLoad = (state) => state.posts.failedToLoad;
export const selectPosts = (state) => state.posts.posts;
export const selectLoadingSearchPosts = (state) => state.posts.isLoadingSearchPosts;
export const selectFailedSearchPosts = (state) => state.posts.failedSearchPosts;
export default postsSlice.reducer;
