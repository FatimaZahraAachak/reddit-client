import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
const token = 'eyJhbGciOiJSUzI1NiIsImtpZCI6IlNIQTI1NjpzS3dsMnlsV0VtMjVmcXhwTU40cWY4MXE2OWFFdWFyMnpLMUdhVGxjdWNZIiwidHlwIjoiSldUIn0.eyJzdWIiOiJsb2lkIiwiZXhwIjoxNzU4MDE1OTEyLjMxMzk2MSwiaWF0IjoxNzU3OTI5NTEyLjMxMzk2LCJqdGkiOiJUMGdFWkgxQkd6bVlNdlR0TUUwMmthV1ZzOVE2YUEiLCJjaWQiOiJjdW8zVGZYX01rZDlEMmE2UU9kRkRnIiwibGlkIjoidDJfMXh1N290cGVsMCIsImxjYSI6MTc1NzkyOTUxMjMwMCwic2NwIjoiZUp5S1Z0SlNpZ1VFQUFEX193TnpBU2MiLCJmbG8iOjZ9.e6eEw8oPVhdBPQUMHzu2buy9E3IhWSij2wlcziiIO1sNQ57QtYlVO4pXM8kJ7mh9li0X-OhoQ0CcJzBe33VFAo4GeTLzF1nme99Hn7F1XZS5EBkL8HoIxFMC0I-AvW1qFaxBipnKyKMlgmSCAj8NoBKOXlboLZP7aNAkHH4msIGrz43FbKj_mjEIojwIkeOKEzCad5-k7vTTRBKoEAHTWtRJLvE5_0ABdS0hNzTKxhJGc-DhYTAF2kN8RLU9A8cI-U_NYKNqqmBrLbpeBmwVR_Temij3r77M1necyMvxAf9OAzxj6bQaAFZIAjsQsKvTTfmxEqYzr8pKH4RqJcDwGg';
export const loadPosts = createAsyncThunk(
    'posts/loadPosts',
    async () => {
        const response = await fetch('https://oauth.reddit.com/best?count=3', {
            headers: {
                "Authorization": `bearer ${token}`,
                "User-Agent": "reddit-client-tuto/1.0"
            }
        });
        const json = await response.json();
        return json;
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
