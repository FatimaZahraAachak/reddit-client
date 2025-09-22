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

const token = "eyJhbGciOiJSUzI1NiIsImtpZCI6IlNIQTI1NjpzS3dsMnlsV0VtMjVmcXhwTU40cWY4MXE2OWFFdWFyMnpLMUdhVGxjdWNZIiwidHlwIjoiSldUIn0.eyJzdWIiOiJsb2lkIiwiZXhwIjoxNzU4NTMxOTYwLjcyOTQxNywiaWF0IjoxNzU4NDQ1NTYwLjcyOTQxNywianRpIjoiNlh4bnhZSWEwUUZaMi1SY0dockxMZVRlUkRvX0x3IiwiY2lkIjoiY3VvM1RmWF9Na2Q5RDJhNlFPZEZEZyIsImxpZCI6InQyXzF5OHkwajdveWciLCJsY2EiOjE3NTg0NDU1NjA3MTEsInNjcCI6ImVKeUtWdEpTaWdVRUFBRF9fd056QVNjIiwiZmxvIjo2fQ.VBN9u1t3fwk3ca7JhVTXy-G-EbKYpzbmCwS4676vvwxurilI8PXt3tk5qSCvjdS4sDOXfIRbgnzu2C1DvFO9tHNBCY6HNZODOhRYNc_IEqpDYZTiQeyxPaV1o57crYyPcSXgya5xPcrKQE9dkKlwTWZ-BdVn1sah46jCY-tM30z2l_AApQMFwgNSTApytDrTKs85mOfu7woBRmN6lISgHSwEiK6GtTvgf2KHFDTiUTdk7n6ynADfVTsMGNqAlaY1_lRcyqKF-vu7nx4hKXKU13ysbcqVXtiGIZ-CKbSyoat6S7glPC2d1stCEUz6rYkNcWdSVsEk0gRQKfypgy__Tw";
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
    async (searchTerm) => {
        const q = encodeURIComponent(searchTerm.trim());
        const response = await fetch(`https://oauth.reddit.com/search?q=${q}&limit=25&type=link`, {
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
        const title = String(p?.title ?? "").toLowerCase();
        const author = String(p?.author ?? "").toLowerCase();
        const content = String(p?.content ?? "").toLowerCase();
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
        isLoadingSearchPosts: false,
        failedSearchPosts: false,
        searchTerm: "",
        activeCategory: "all",
    },

    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        },
        setActiveCategory: (state, action) => {
            state.activeCategory = action.payload;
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
export const selectSearchTerm = (state) => state.posts.searchTerm;
export const { setSearchTerm } = postsSlice.actions;
export const { setActiveCategory } = postsSlice.actions;
export const selectLoadingSearchPosts = (state) => state.posts.isLoadingSearchPosts;
export const selectFailedSearchPosts = (state) => state.posts.failedSearchPosts;
export const selectActiveCategory = (state) => state.posts.activeCategory;
export default postsSlice.reducer;
