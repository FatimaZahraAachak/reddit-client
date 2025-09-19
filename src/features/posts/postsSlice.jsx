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

const token = "eyJhbGciOiJSUzI1NiIsImtpZCI6IlNIQTI1NjpzS3dsMnlsV0VtMjVmcXhwTU40cWY4MXE2OWFFdWFyMnpLMUdhVGxjdWNZIiwidHlwIjoiSldUIn0.eyJzdWIiOiJsb2lkIiwiZXhwIjoxNzU4MzU3MjQ4LjU4MDQ2MywiaWF0IjoxNzU4MjcwODQ4LjU4MDQ2MywianRpIjoiUXFQNGhxY1QwVVdsM18wSlI1cnVDeHdGNWh4OVhRIiwiY2lkIjoiY3VvM1RmWF9Na2Q5RDJhNlFPZEZEZyIsImxpZCI6InQyXzF5M3lncmpqbXUiLCJsY2EiOjE3NTgyNzA4NDg1NjUsInNjcCI6ImVKeUtWdEpTaWdVRUFBRF9fd056QVNjIiwiZmxvIjo2fQ.YDdtJ_Ow3LH2jO6TO39gvbVnmNM1QYmhWq7nX_E0uBohIlo2Lj8uUXR5PR4RLc9zqJorqZiQJu1W0hnxBsYsjHACuGVyrTHO-9-IoEkMenYU3GabDwIeU176cQaE-O3xVVSgs-R681zR8UE4-k8GB_bHgOX37DpSXOz2jJ8eX2ynpBstanh3inp5-ZO6qfRqduW83QpdEbompe0QaUt0TtLpyyrD1LZu66qrHgq43EYwGFqanknESPU8OzjWr9Ztzf0V-uYl8xSNZyxhs6yA-XIxXZVSsPEsyxj_-ydIzeKfH4ecXP_JYEKgNfS0Zvu-mov_VEkjjBM0hrUNXTheoA";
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
export const selectFilteredPosts = (state) => {
    const term = String(state.posts.searchTerm).trim().toLowerCase();
    const all = state.posts.posts;
    if (!term) return all;
    return all.filter((p) => {
        const title = String(p?.title ?? "").toLowerCase;
        const author = String(p?.author ?? "").toLowerCase;
        const content = String(p?.author ?? "").toLowerCase;
        return (
            title.includes(term) ||
            author.includes(term) ||
            content.includes(term)
        );
    })
}




export const postsSlice = createSlice({
    name: "posts",
    initialState: {
        posts: [

        ],
        isLoadingPosts: false,
        failedToLoad: false,
        searchTerm: "",
    },

    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        }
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
export const selectSearchTerm = (state) => state.posts.searchTerm;
export const { setSearchTerm } = postsSlice.actions;
export default postsSlice.reducer;
