import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const generatToken = createAsyncThunk(
    'login/userLogin',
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



export const loginSlice = createSlice({
    name: "login",
    initialState: {
        token:null,
    },
    
})
export const selectToken = (state) => state.login.token;