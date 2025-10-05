import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const generatToken = createAsyncThunk(
    'login/userLogin',
    async (code) => {
        try {
            const response = await fetch("http://localhost:3000/exchange-reddit-code", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    code
                })
            });
            if (!response.ok) {
                throw new Error("Erreur API Reddit");
            }
            const json = await response.json();
            const token = json.access_token;
            localStorage.setItem("token", token);
            return token;
        } catch (error) {
            console.error(error);
        }

    }
)





export const loginSlice = createSlice({
    name: "login",
    initialState: {
        isLoadingToken: false,
        failedToLoadToken: false,
        tokenLoadedSuccessfully: false
    },
    extraReducers: (builder) => {
        builder
            .addCase(generatToken.pending, (state) => {
                state.isLoadingToken = true
                state.failedToLoadToken = false
                state.tokenLoadedSuccessfully = false
            })
            .addCase(generatToken.rejected, (state) => {
                state.isLoadingToken = false
                state.failedToLoadToken = true
                state.tokenLoadedSuccessfully = false
            })
            .addCase(generatToken.fulfilled, (state) => {
                state.isLoadingToken = false
                state.failedToLoadToken = false
                state.tokenLoadedSuccessfully = true

            })
    }
})

export const selectIsLoadingToken = (state) => state.login.isLoadingToken;
export const selectFailedToLoadToken = (state) => state.login.failedToLoadToken;
export const selectTokenLoadedSuccessfully = (state) => state.login.tokenLoadedSuccessfully;

export default loginSlice.reducer;
