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

const token = "eyJhbGciOiJSUzI1NiIsImtpZCI6IlNIQTI1NjpzS3dsMnlsV0VtMjVmcXhwTU40cWY4MXE2OWFFdWFyMnpLMUdhVGxjdWNZIiwidHlwIjoiSldUIn0.eyJzdWIiOiJsb2lkIiwiZXhwIjoxNzU4Nzg1NDM2LjcwNDM3NSwiaWF0IjoxNzU4Njk5MDM2LjcwNDM3NSwianRpIjoiaGtIT21TbDFjZlBvUERUaG14b29ySC0yNVFqc3RRIiwiY2lkIjoiY3VvM1RmWF9Na2Q5RDJhNlFPZEZEZyIsImxpZCI6InQyXzF5ZzZndTVyOGEiLCJsY2EiOjE3NTg2OTkwMzY2OTEsInNjcCI6ImVKeUtWdEpTaWdVRUFBRF9fd056QVNjIiwiZmxvIjo2fQ.HCL2w1xcUvbIEpP9boW22jWWCk6bvTMEN55nSxR9zm_oGZKTTxFUr5fycXDDHBrVIX5pZGj2IAwodcoIENGPwcs_tVL-j1OEkjcsJuYzCdNtDq0XXD3vwXaooSM5PL0UxzBXbN0UIvdYL2O2t5IHawQ6JrQCCtfSrrQNhWSM5oHAmvzM3Dj7lpL0h8bkMy8XSsugeZ0wozyGl12QrRxAi83bRiN8DkLXnIk2AFzdyYJsQezEAWRze8BJQQwdeQ6hvxNHoZ6RV-LVvNk_MwxBmkvtZtSox6XEcVMd4KhAAumn4PPW49FJUq79wdE442IXs_SCRX2sNZoK4ll8-XngGQ";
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

export const searchPosts = createAsyncThunk(
    'posts/searchPosts',
    async ({ searchTerm, category }) => {
        const q = encodeURIComponent(searchTerm.trim());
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
